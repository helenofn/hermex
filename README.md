# Hermex

Locadora de veículos. Monorepo com pnpm workspaces:

| App | Stack | Endereço local |
|---|---|---|
| `apps/web` | Next.js 16 (App Router), Tailwind 4, NextAuth 4, Apollo Client | http://localhost:3000 |
| `apps/api` | NestJS 12, GraphQL code first, Prisma 7 | http://localhost:3001/graphql |
| banco | PostgreSQL 17 (Docker) | localhost:5433 |

## Primeira execução

Requisitos: Node 24.15 ou superior, pnpm 12 e Docker.

1. Instale as dependências com `pnpm install`.
2. Copie cada `.env.example` para `.env` (na raiz, em `apps/api` e em `apps/web`) e preencha os valores vazios.
3. Suba o banco, aplique as migrations e crie os dados iniciais: `pnpm db:up`, `pnpm db:migrate` e `pnpm db:seed`.
4. Inicie os dois apps com `pnpm dev`.

### Credenciais do Google

Em [Google Cloud > Credenciais](https://console.cloud.google.com/apis/credentials), crie um ID do cliente OAuth do tipo "Aplicativo da Web" com:

- Origem autorizada: `http://localhost:3000`
- URI de redirecionamento: `http://localhost:3000/api/auth/callback/google`

Use o ID em `GOOGLE_CLIENT_ID` nos **dois** apps (a API recusa tokens emitidos para outro cliente) e a chave em `GOOGLE_CLIENT_SECRET` em `apps/web/.env`.

## Comandos (sempre na raiz)

| Comando | O que faz |
|---|---|
| `pnpm dev`, `dev:web`, `dev:api` | Inicia em modo de desenvolvimento |
| `pnpm build`, `lint`, `test` | Roda nos dois apps. Há variantes `:web` e `:api` |
| `pnpm db:up`, `db:down` | Sobe e derruba o Postgres, mantendo os dados |
| `pnpm db:migrate` | Cria e aplica migrations e gera o client do Prisma |
| `pnpm db:seed` | Cria os dados iniciais (categorias e locais). Pode rodar mais de uma vez |
| `pnpm db:studio` | Abre o Prisma Studio |
| `pnpm codegen` | Gera os tipos do front a partir de `apps/api/schema.gql` |
| `pnpm storybook`, `storybook:build` | Abre o catálogo de componentes em :6006, ou gera a versão estática |

`pnpm test:api` precisa do banco no ar: os testes e2e criam e removem os próprios registros no banco de desenvolvimento.

## Como a autenticação funciona

1. O NextAuth faz o login com o Google e recebe um ID token.
2. No callback `jwt`, o servidor do Next envia esse token à mutation `loginWithGoogle`.
3. A API valida o token, cria ou atualiza o usuário e devolve um token próprio, válido por 24 h.
4. O token da API fica no cookie criptografado e httpOnly do NextAuth, fora do alcance do JavaScript do navegador.

Na API, toda operação exige autenticação, exceto as marcadas com `@Public()`. O `proxy.ts` do front só redireciona cedo quem não tem sessão.

### Buscar dados no front

- **Server components:** `query` de `@/lib/apollo/server`.
- **Client components:** hooks do Apollo, que passam por `/api/graphql`. Para dados autenticados, envolva o componente com `PreloadQuery` (do mesmo arquivo), pois a renderização no servidor não tem acesso ao cookie.

Depois de mudar o schema da API, inicie a API (ela regrava o `schema.gql`) e rode `pnpm codegen`.

## Componentes (atomic design)

`apps/web/src/components` tem `atoms`, `molecules`, `organisms` e `templates`. O nível "pages" é o próprio `src/app`.
