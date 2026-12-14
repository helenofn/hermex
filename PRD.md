# Hermex

Uma locadora de veículos

## monorepo

PNPM workspaces
Com atalhos no package.json usando o --filter para evitar navegar entre pastas antes de executar comandos.
apps/web (front-end)
apps/api (Back-end)

## Front-end

App Next.js (criado via NPX)
Estilos com tailwind
Organização de componentes: atomic design
Preparado para autenticação
Router: App Router
Autenticação: NextAuth.js
Nãi usar o midlwware.js e sim o proxy.js

## Back-end

Nest.js (criado usando cli do próprio nest)
com graphql: code first
ORM: prisma
Banco de dados: postgres (docker-compose.yaml para levantar o banco, com volume montado)


