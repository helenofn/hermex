# Hermex: fundação do monorepo + login com Google

## Contexto

O `PRD.md` descreve a Hermex, uma locadora de veículos, e define a stack. A pasta ainda não tem código. Esta entrega cria a base funcionando de ponta a ponta (web → API → Postgres), com login real. As funcionalidades da locadora (veículos, clientes, locações) ficam para a próxima etapa, pois o PRD ainda não traz as regras de negócio.

**Definido por você**
- Escopo: fundação + login. Login só com Google, aberto a qualquer conta, sem papéis.
- NextAuth v4 estável, Apollo Client no front, Postgres na porta 5433.
- O Node será atualizado para o 24 LTS.

**Propostas minhas, que o PRD não cobre**
- Web na porta 3000 e API na 3001.
- TypeScript nos dois apps, então `proxy.ts` em vez de `proxy.js`.
- Interface em pt-BR.
- Sessão de 24 h, sem refresh token: ao expirar, o usuário entra de novo.
- `git init` na raiz, sem nenhum commit.

## Pré-requisitos (seus)

1. **Antes de começar:** instalar o Node 24 LTS (24.15 ou superior) e reabrir o VS Code.
2. **Para testar o login real:** criar um OAuth Client do tipo "Web" no Google Cloud, com o redirect `http://localhost:3000/api/auth/callback/google`. Depois, preencher o ID e o secret nos arquivos `.env`. Isso não bloqueia a implementação.

## Versões a fixar

Nem toda versão `latest` do npm serve aqui:

| Pacote | Versão | Motivo |
|---|---|---|
| `prisma`, `@prisma/client`, `@prisma/adapter-pg` | 7.10.1 | o `latest` de `prisma` é um 8.0 RC |
| `@apollo/server` | 5.5.x | `@nestjs/apollo` 14 não aceita a 6 |
| `@as-integrations/express5` | 1.1.2 | a 2.x exige Apollo Server 6 |
| `graphql` | 16.x | Apollo Server 5 não aceita a 17 |
| `typescript` | 6.0.x | Nest GraphQL e typescript-eslint não aceitam a 7 |

`graphql` e `typescript` ficam no `catalog` do pnpm, para os dois apps usarem a mesma versão. Demais: Next 16.5, Nest 12, Tailwind 4, next-auth 4.24, `@apollo/client` 4.3.

## Implementação

### 1. Raiz
- `pnpm-workspace.yaml` (`apps/*` + catalog), `.gitignore`, `.nvmrc`, `README.md` com o passo a passo.
- `package.json` (`hermex`, privado, com `engines` e `packageManager`). Atalhos com `--filter`:
  - `dev` (os dois em paralelo), `dev:web`, `dev:api`
  - `build`, `lint`, `test`, e as variantes `:web` e `:api`
  - `db:up`, `db:down`, `db:migrate` (migrate + generate, pois o Prisma 7 não gera sozinho), `db:generate`, `db:studio`
  - `codegen`
- `docker-compose.yaml`: Postgres 17, `5433:5432`, volume nomeado `hermex_pgdata`, healthcheck, credenciais vindas do `.env` da raiz.
- Um `.env.example` na raiz e em cada app. Os `.env` reais ficam fora do git.

### 2. API (`apps/api`)
Gerar: `npx @nestjs/cli@latest new api --directory apps/api -p pnpm --skip-git --no-observe --skip-skills --no-interactive` (ESM + Vitest, o padrão do Nest 12).

- **Config:** `ConfigModule` global, que valida as variáveis obrigatórias na inicialização.
- **Prisma:** `prisma/schema.prisma` (generator `prisma-client`, saída em `src/generated/prisma`), arquivo de config do Prisma 7 e `PrismaService` com `PrismaPg`.
- **Model `User`:** `id`, `googleId` (único), `email` (único), `name`, `picture`, `createdAt`, `updatedAt`.
- **GraphQL code first:** `autoSchemaFile` gera `apps/api/schema.gql`, versionado porque o codegen do front depende dele.
- **`users/`:** `@ObjectType User` (sem expor `googleId`) e `UsersService`.
- **`auth/`:**
  - mutation `loginWithGoogle(idToken)`: valida assinatura, audience e `email_verified` com `google-auth-library`, cria ou atualiza o usuário pelo `googleId` e devolve `accessToken`, `expiresAt` e `user`
  - `GqlAuthGuard` global, com `@Public()` para exceções, e decorator `@CurrentUser()`
  - query protegida `me`
- Query pública `health`, que também testa o banco.

### 3. Web (`apps/web`)
Gerar: `npx create-next-app@latest apps/web --ts --tailwind --eslint --app --src-dir --use-pnpm --disable-git --no-agent-feedback --yes`.

- **Atomic design:** `src/components/{atoms,molecules,organisms,templates}`. O nível "pages" é o próprio `src/app`. Só os componentes usados agora: `Button`, `Avatar`, `UserMenu`, `GoogleSignInButton`, `Header`, `AuthTemplate`, `DashboardTemplate`.
- **NextAuth:** `src/lib/auth.ts` (`authOptions`) e `src/app/api/auth/[...nextauth]/route.ts`. No login, o callback `jwt` troca o `id_token` do Google pelo token da API. Esse token fica só no cookie criptografado e httpOnly, nunca no objeto `session`.
- **`src/proxy.ts`:** protege `/dashboard` com `withAuth` e trata token da API expirado como não autenticado. A documentação do v4 ainda só cita `middleware`; se `withAuth` falhar no `proxy.ts`, uso `getToken` com redirect. O proxy é só a primeira barreira: a API valida todas as chamadas.
- **Apollo Client** (`@apollo/client-integration-nextjs`):
  - server components: `registerApolloClient` chama a API direto, com o token no header
  - client components: `ApolloNextAppProvider` chama `src/app/api/graphql/route.ts`, que repassa à API e anexa o token no servidor; assim o navegador não vê o token e a API dispensa CORS
  - dados autenticados para client components são pré-carregados com `PreloadQuery`
- **Codegen:** `client-preset` lendo `../api/schema.gql`.
- **Telas:** `/` (apresentação simples), `/login` e `/dashboard` (dados do usuário vindos de `me`, e sair).

### 4. Fluxo do login

```
Navegador → Google → NextAuth (id_token) → loginWithGoogle na API
→ API valida e grava o User → JWT da API → cookie httpOnly do NextAuth
→ /dashboard → query me com Bearer → Postgres
```

## Verificação

1. `pnpm install` sem conflito de peer dependencies; `pnpm build`, `pnpm lint` e `pnpm test` passando.
2. `pnpm db:up` com container saudável na 5433, sem afetar o `code-connect-postgres`. `pnpm db:migrate` cria a tabela, e os dados continuam lá após `db:down` e `db:up`.
3. API: `health` responde; `me` sem token retorna `UNAUTHENTICATED`; `loginWithGoogle` com token inválido é recusado.
4. Testes da API com o verificador do Google simulado: primeiro login cria o usuário, o segundo não duplica, e e-mail não verificado é recusado.
5. Web: `/dashboard` sem sessão redireciona para `/login`; `/api/auth/session` não contém o token da API.
6. Login real com Google até o `/dashboard`, e sair. Depende das suas credenciais; sem elas, informo que este item ficou sem teste.

## Fora desta entrega

Models e regras da locadora, papéis e permissões, refresh token, CI e deploy.
