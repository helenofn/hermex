import { INestApplication, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import type { TokenPayload } from 'google-auth-library';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { GoogleTokenVerifier } from '../src/auth/google-token.verifier.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

// Usa o banco de desenvolvimento: só cria e remove registros com este prefixo.
const PREFIX = `e2e-${Date.now()}`;
const LOGIN = /* GraphQL */ `
  mutation ($idToken: String!) {
    loginWithGoogle(idToken: $idToken) {
      accessToken
      expiresAt
      user {
        id
        email
        name
      }
    }
  }
`;
const ME = '{ me { id email name } }';

describe('API (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  const verify = vi.fn<GoogleTokenVerifier['verify']>();

  const claims = (over: Partial<TokenPayload> = {}) =>
    ({
      sub: `${PREFIX}-ana`,
      email: `${PREFIX}-ana@example.com`,
      email_verified: true,
      name: 'Ana',
      ...over,
    }) as TokenPayload;

  const gql = (query: string, variables = {}, token?: string) => {
    const req = request(app.getHttpServer()).post('/graphql');
    if (token) req.set('Authorization', `Bearer ${token}`);
    return req.send({ query, variables });
  };
  const login = () => gql(LOGIN, { idToken: 'token' });
  const cleanUp = async () => {
    await prisma.user.deleteMany({
      where: { googleId: { startsWith: PREFIX } },
    });
    await prisma.category.deleteMany({
      where: { name: { startsWith: PREFIX } },
    });
    await prisma.location.deleteMany({
      where: { name: { startsWith: PREFIX } },
    });
  };

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(GoogleTokenVerifier)
      .useValue({ verify })
      .compile();
    app = module.createNestApplication();
    await app.init();
    prisma = app.get(PrismaService);
  });

  beforeEach(() => {
    verify.mockReset();
  });
  afterEach(cleanUp);
  afterAll(() => app.close());

  it('health responde sem autenticação', async () => {
    const { body } = await gql('{ health }');
    expect(body.data).toEqual({ health: true });
  });

  it('categories lista por nome, sem autenticação', async () => {
    const names = ['c', 'a', 'b'].map((letter) => `${PREFIX}-${letter}`);
    await prisma.category.createMany({ data: names.map((name) => ({ name })) });

    const { body } = await gql('{ categories { id name } }');
    expect(body.errors).toBeUndefined();

    // O banco também pode ter as categorias do seed.
    const created = body.data.categories.filter((c: { name: string }) =>
      c.name.startsWith(PREFIX),
    );
    expect(created).toEqual(
      [...names].sort().map((name) => ({ id: expect.any(String), name })),
    );
  });

  it('locations lista por nome, sem autenticação', async () => {
    const locations = ['c', 'a', 'b'].map((letter) => ({
      name: `${PREFIX}-${letter}`,
      address: `Rua ${letter}, 1`,
      city: 'Curitiba',
      state: 'PR',
    }));
    await prisma.location.createMany({ data: locations });

    const { body } = await gql('{ locations { id name address city state } }');
    expect(body.errors).toBeUndefined();

    // O banco também pode ter os locais do seed.
    const created = body.data.locations.filter((l: { name: string }) =>
      l.name.startsWith(PREFIX),
    );
    const [c, a, b] = locations;
    expect(created).toEqual(
      [a, b, c].map((location) => ({ id: expect.any(String), ...location })),
    );
  });

  it('o banco recusa dois locais com o mesmo nome', async () => {
    const data = {
      name: `${PREFIX}-repetido`,
      address: 'Rua 1',
      city: 'Curitiba',
      state: 'PR',
    };
    await prisma.location.create({ data });
    await expect(prisma.location.create({ data })).rejects.toMatchObject({
      code: 'P2002',
    });
  });

  it('o primeiro login cria o usuário e o token dá acesso a me', async () => {
    verify.mockResolvedValue(claims());
    const { body } = await login();
    const { accessToken, user } = body.data.loginWithGoogle;

    const me = await gql(ME, {}, accessToken);
    expect(me.body.data.me).toEqual(user);
    expect(user.email).toBe(`${PREFIX}-ana@example.com`);
  });

  it('o segundo login atualiza o perfil sem duplicar o usuário', async () => {
    verify.mockResolvedValueOnce(claims());
    const first = await login();
    verify.mockResolvedValueOnce(claims({ name: 'Ana Maria' }));
    const second = await login();

    expect(second.body.data.loginWithGoogle.user).toEqual({
      ...first.body.data.loginWithGoogle.user,
      name: 'Ana Maria',
    });
    const total = await prisma.user.count({
      where: { googleId: { startsWith: PREFIX } },
    });
    expect(total).toBe(1);
  });

  it('recusa e-mail não verificado sem criar o usuário', async () => {
    verify.mockResolvedValue(claims({ email_verified: false }));
    const { body } = await login();
    expect(body.errors[0].extensions.code).toBe('UNAUTHENTICATED');
    const user = await prisma.user.findUnique({
      where: { googleId: `${PREFIX}-ana` },
    });
    expect(user).toBeNull();
  });

  it('não vincula outra conta Google pelo mesmo e-mail', async () => {
    verify.mockResolvedValueOnce(claims());
    await login();
    verify.mockResolvedValueOnce(claims({ sub: `${PREFIX}-outra` }));
    const { body } = await login();
    expect(body.data).toBeNull();
    expect(body.errors[0].message).toMatch(/já vinculado/);
  });

  it('recusa um token do Google inválido', async () => {
    verify.mockRejectedValue(new UnauthorizedException());
    const { body } = await login();
    expect(body.errors[0].extensions.code).toBe('UNAUTHENTICATED');
  });

  it('me recusa token ausente, adulterado, expirado e de usuário removido', async () => {
    verify.mockResolvedValue(claims());
    const { accessToken, user } = (await login()).body.data.loginWithGoogle;
    const jwt = app.get(JwtService, { strict: false });
    const expired = await jwt.signAsync({ sub: user.id }, { expiresIn: -60 });

    const code = async (token?: string) =>
      (await gql(ME, {}, token)).body.errors?.[0].extensions.code;

    expect(await code()).toBe('UNAUTHENTICATED');
    expect(await code(`${accessToken}x`)).toBe('UNAUTHENTICATED');
    expect(await code(expired)).toBe('UNAUTHENTICATED');
    expect(await code(accessToken)).toBeUndefined();

    await cleanUp();
    expect(await code(accessToken)).toBe('UNAUTHENTICATED');
  });
});
