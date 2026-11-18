# Decisões do ISOFLUX

## Aprovadas

| Nº | Data | Decisão |
|---|---|---|
| D1 | 2026-11-17 | Regras e verificações moram no repositório de cada projeto. O plugin instala e conduz. O CI é a autoridade final. |
| D2 | 2026-11-17 | Stack padrão: a do vibe-coding-toolkit (Next.js App Router, TypeScript, Tailwind, ESLint, Vitest, Drizzle com PostgreSQL, Zod, Pino). A lista fica fixada e versionada no ISOFLUX. |
| D3 | 2026-11-17 | Documento de produto único: `PRODUCT.md`, com seções fixas. |
| D4 | 2026-11-17 | Projeto de referência para o caminho de projeto existente: Portal do Representante. |
| D5 | 2026-11-18 | Arquitetura em três camadas: plugin no Claude Code, repositório do projeto, CI. |
| D6 | 2026-11-18 | Escopo inicial: uso só pelo Gabriel, só no Claude Code, para projetos novos e existentes. |
| D7 | 2026-11-18 | Modo de trabalho: o chat orquestra e valida, o Claude Code executa, o Gabriel decide. Ciclo por campo: estudo, decisão, construção, validação, registro. |
| D8 | 2026-11-18 | Roteiro de construção em etapas 0 a 10 (ver `ROTEIRO.md`). |
| D9 | 2026-11-18 | Nome ISOFLUX. Repositório em `development/isoflux`, já em formato de plugin, carregado de pasta local durante a construção. |

## Pendentes

| Nº | Assunto | Etapa em que será decidido |
|---|---|---|
| P1 | Projeto piloto | 1 |
| P2 | Critérios de sucesso do ecossistema | 1 |
| P3 | Conteúdo do comando de verificação (lint, tipos, testes, build) | 1 |
| P4 | Uso do Biome junto com o ESLint | 1 |
| P5 | Vault do Obsidian como pasta de documentos do repositório | 5 |
| P6 | Papel do vault e do grafo frente aos testes; regra "validação deixa um teste" | 5 e 6 |
| P7 | Quem leva o código para a branch principal | 7 |
| P8 | Onde hospedar o repositório do ISOFLUX | 10 |
| P9 | Quais plugins e travas do ambiente convivem com o ISOFLUX | 1 |
| P10 | Licença e ícone do plugin, caso seja publicado | 10 |
