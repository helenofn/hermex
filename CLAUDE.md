# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Hermex é uma locadora de veículos. Por enquanto existe só a fundação (monorepo + login com Google): o `PRD.md` define a stack, mas **não** as regras de negócio da locadora. Pergunte ao usuário sobre lacunas em vez de assumir.

Interface, comentários e mensagens de erro são em pt-BR. Identificadores são em inglês.

## Comandos

Rode sempre **da raiz**, pelos atalhos do `package.json` (que usam `--filter`). `build`, `lint`, `test` e `dev` têm variantes `:web` e `:api`.

```bash
pnpm dev                 # web em :3000, API em :3001/graphql
pnpm build
pnpm lint                # oxlint na API, ESLint no web
pnpm test                # test:api inclui os e2e e exige o banco no ar
pnpm db:up               # Postgres na porta 5433 (a 5432 pertence a outro projeto)
pnpm db:migrate          # migrate dev + generate
pnpm db:seed             # dados iniciais (prisma/seed.ts), idempotente
pnpm codegen             # tipos do front a partir de apps/api/schema.gql
pnpm storybook           # catálogo de componentes em :6006

# Um único arquivo ou teste
pnpm --filter api exec vitest run src/config/env.spec.ts -t "nome do teste"
pnpm --filter api exec vitest run --config ./vitest.config.e2e.ts -t "nome do teste"
pnpm --filter web exec vitest run src/lib/auth.test.ts -t "nome do teste"

pnpm --filter web typecheck
pnpm --filter api format  # Prettier (só na API)
```

Se um comando falhar com `ERR_PNPM_CATALOG_ENTRY_NOT_FOUND`, existe um `apps/web/pnpm-workspace.yaml` deixado pelo create-next-app. Ele deve ser removido.

## Instalação de bibliotecas

**Regra geral:** para instalar bibliotecas Node.js, use sempre `pnpm install`. **NUNCA** edite o `package.json` para isso.

```bash
pnpm --filter api install <lib>
pnpm --filter web install -D <lib>        # devDependency
pnpm --filter api install <lib>@<versão>  # veja as versões fixadas abaixo
```

## Versões fixadas de propósito

Não atualize para `latest` sem conferir as peer dependencies:

- `prisma` 7: a tag `latest` aponta para um release candidate da 8.
- `@apollo/server` 5, `@as-integrations/express5` 1.x e `graphql` 16: limites do `@nestjs/apollo` 14 e do Apollo Server 5.
- `typescript` 6: `@nestjs/graphql` e `typescript-eslint` não aceitam a 7.

`graphql` e `typescript` vêm do `catalog` em `pnpm-workspace.yaml`. Para instalá-los em um app, use `<lib>@catalog:` como versão.

Next 16 e Nest 12 são mais novos do que o seu conhecimento pode cobrir. Consulte `apps/web/AGENTS.md` (documentação local em `apps/web/node_modules/next/dist/docs/`) e `apps/api/AGENTS.md`.

## Contrato entre API e web

O GraphQL é code first. O caminho de uma mudança de schema é:

1. Alterar resolvers e models em `apps/api/src`.
2. Iniciar a API (ou rodar os e2e), o que regrava `apps/api/schema.gql`.
3. Escrever as operações em `apps/web/src/graphql/*.ts` com `graphql()` de `@/gql`. O codegen só lê essa pasta.
4. Rodar `pnpm codegen`, que regrava `apps/web/src/gql/`.

`schema.gql` e `src/gql/` são gerados, mas versionados. O client do Prisma (`apps/api/src/generated/`) é gerado e ignorado pelo git.

## Autenticação

O fluxo passa pelos dois apps:

1. O NextAuth v4 faz o login com o Google. O callback `jwt` (`apps/web/src/lib/auth.ts`) envia o ID token à mutation `loginWithGoogle`.
2. A API valida o token com o `GOOGLE_CLIENT_ID` (que deve ser igual nos dois `.env`), faz upsert do `User` pelo `googleId` e devolve um JWT próprio de 24 h. Não há refresh token.
3. Esse JWT fica só no cookie criptografado do NextAuth.

Regras a preservar:

- O token da API nunca chega ao JavaScript do navegador: não o copie para o objeto `session`.
- O `GqlAuthGuard` é global: toda operação exige login, a menos que tenha `@Public()`. Use `@CurrentUser()` para obter o usuário.
- O `proxy.ts` (nome do antigo `middleware.ts` no Next 16) só redireciona cedo. Quem autoriza é a API.
- Contas nunca são vinculadas por e-mail, só por `googleId`.
- A validade de 24 h está em dois lugares: `auth.module.ts` na API e `SESSION_MAX_AGE` no web.

## Dados no front

Há dois clientes Apollo, em `apps/web/src/lib/apollo`:

- **`server.ts`**, para server components: fala direto com a API e anexa o token. Para o usuário atual, use `getCurrentUser()` de `@/lib/current-user`, que redireciona ao login quando não há sessão válida.
- **`provider.tsx`**, para client components: passa por `/api/graphql`, que anexa o token no servidor. A renderização no servidor não tem o cookie, então envolva componentes com dados autenticados em `PreloadQuery` (de `server.ts`).

`cacheComponents` está ativo: leituras de cookies, sessão ou `searchParams` precisam ficar em um componente dentro de `<Suspense>`, senão o build falha.

Componentes seguem atomic design em `src/components/{atoms,molecules,organisms,templates}`. O nível "pages" é o `src/app`. As cores são tokens definidos em `globals.css` (`bg-surface`, `text-muted`, `bg-brand`), com modo escuro automático.

Cada átomo e molécula do design tem um `*.stories.tsx` ao lado, exibido no Storybook. O Storybook usa Vite, então o Tailwind entra nele por `@tailwindcss/vite` (em `.storybook/main.ts`), e não pela configuração do Turbopack. Imagens só de exemplo ficam em `.storybook/public`.

## API

- Para criar novos módulos (domínios), use o `nest generate` em vez de criar os arquivos manualmente. Ele também registra o módulo no `app.module.ts`. Com `--dry-run`, só mostra o que seria criado.

  ```bash
  # Domínio completo: module, resolver, service, DTOs e entity
  pnpm --filter api exec nest generate resource <nome> --type graphql-code-first --crud

  # Peças avulsas
  pnpm --filter api exec nest generate module <nome>
  pnpm --filter api exec nest generate service <nome>
  pnpm --filter api exec nest generate resolver <nome>
  ```

- ESM: imports relativos terminam em `.js`, e os testes usam Vitest (`vi.fn()`).
- O `nest-cli` não usa o plugin do GraphQL, então todo campo precisa de `@Field(() => Tipo)` explícito. Os `@ObjectType` são separados dos tipos do Prisma para não expor colunas internas, como `googleId`.
- Variáveis de ambiente novas entram em `src/config/env.ts` (validadas na inicialização) e no `.env.example`.
- A configuração do Prisma fica em `prisma7.config.ts`, e não no bloco `datasource` do schema.
- Os e2e usam o banco de desenvolvimento, com o verificador do Google simulado. Crie registros só com o `PREFIX` do arquivo, que é o que a limpeza apaga.
