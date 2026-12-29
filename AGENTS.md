# AGENTS.md

## Sobre o projeto

**clone-tabnews-with-ia** é uma reimplementação do [TabNews](https://www.tabnews.com.br) construída com o auxílio de agentes de IA.

## Stack

- **Next.js** (App Router, diretório `app/`)
- **React**
- **JavaScript** (sem TypeScript)

As versões das dependências estão no `package.json`.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm start` — servidor de produção
- `npm run lint` — verifica o código com ESLint
- `npm run format` — formata o código com Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos
- `npm run services:up` — sobe o PostgreSQL local no Docker (`infra/compose.yaml`)
- `npm run services:stop` — para o container do banco
- `npm run services:down` — remove o container do banco (os dados ficam no volume)
- `npm test` — faz o build, sobe o servidor, roda os testes com Vitest e desliga o servidor (requer o banco rodando)
- `npm run test:watch` — roda o Vitest em modo watch (requer `npm run build` antes)

## Banco de dados

- PostgreSQL rodando no Docker, configurado em `infra/compose.yaml`.
- As credenciais locais ficam em `.env.development` (fora do Git): `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_USER`, `POSTGRES_PASSWORD` e `POSTGRES_DB`.
- O acesso ao banco passa por `infra/database.js`.

## Regras

- **Toda rota precisa de um teste E2E.** O teste deve fazer requisições HTTP ao servidor de verdade (iniciado pelo `tests/global-setup.mjs`), que por sua vez acessa o banco de dados de verdade. Não use mocks do servidor nem do banco.
- Os testes ficam em `tests/integration/`, espelhando o caminho da rota (ex.: `/api/v1/status` → `tests/integration/api/v1/status/get.test.js`).
- **Siga o GitHub Flow.** Toda mudança começa em uma branch nova criada a partir da `main` atualizada (`git switch main && git pull` antes de `git switch -c <branch>`). Nunca faça commit direto na `main`; a mudança entra por Pull Request.
- **Depois do merge, apague a branch** local (`git branch -d <branch>`) e remota (`git push origin --delete <branch>`), e volte para a `main` atualizada.
