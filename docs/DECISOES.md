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
| D7 | 2026-11-18 | Modo de trabalho: o chat orquestra e valida, o Claude Code executa, o Gabriel decide. |
| D8 | 2026-11-18 | Roteiro de construção em etapas 0 a 10. Substituída pela D10. |
| D9 | 2026-11-18 | Nome ISOFLUX. Repositório em `development/isoflux`, já em formato de plugin, carregado de pasta local durante a construção. |
| D10 | 2026-11-19 | O fluxo de 8 fases do Gabriel é a espinha do ISOFLUX (ver `ROTEIRO.md`). Substitui o roteiro da D8. |
| D11 | 2026-11-19 | Método por fase: estudar o que o vibe-coding-toolkit e o ECC dizem, juntar o melhor, o Gabriel decide, plano, construção, validação e registro. |
| D12 | 2026-11-19 | Fase 1: skill `/isoflux:demanda`, com entrevista de 7 perguntas e ficha padronizada. Vale para projeto novo ou módulo novo; ajuste pequeno pula a fase 1. |
| D13 | 2026-11-19 | Na ficha, a IA dá opinião com motivo. A decisão de prosseguir é do Gabriel com o gestor. |
| D14 | 2026-11-19 | A ficha é mostrada na conversa e salva como `DEMANDA-<nome>.md` na pasta onde o Claude Code estiver aberto. O Gabriel cria a pasta do projeto e leva a ficha. Não há pasta central de demandas. |
| D15 | 2026-11-19 | O roteiro de perguntas e o modelo da ficha ficam em arquivos separados da skill, para outros canais reaproveitarem. |
| D16 | 2026-11-19 | Fase 2: o mapeamento é feito pessoalmente pelo Gabriel no setor. A skill `/isoflux:mapeamento` só prepara o roteiro de visita, a partir da ficha da demanda. |
| D17 | 2026-11-19 | O desenho do fluxo é feito à mão pelo Gabriel (no Excalidraw, por exemplo). A IA não desenha. |
| D18 | 2026-11-19 | A formalização das anotações e do desenho é a fase 3. Depois de formalizado e revisado, o brainstorming do superpowers lê tudo e conduz a geração da SPEC na fase 4. |

## Pendentes

| Nº | Assunto | Fase em que será decidido |
|---|---|---|
| P1 | Projeto piloto | 1 a 3 |
| P2 | Critérios de sucesso do ecossistema | A definir |
| P3 | Conteúdo do comando de verificação (lint, tipos, testes, build) | 3 e 6 |
| P4 | Uso do Biome junto com o ESLint | 3 e 6 |
| P5 | Vault do Obsidian como pasta de documentos do repositório | 6 |
| P6 | Papel do vault e do grafo frente aos testes; regra "validação deixa um teste" | 6 e 7 |
| P7 | Quem leva o código para a branch principal | 6 a 8 |
| P8 | Onde hospedar o repositório do ISOFLUX | Depois |
| P9 | Quais plugins e ferramentas ficam ligados em cada fase. Superpowers, ponytail, caveman, rtk e graphify fazem parte do vibe-coding-toolkit | Em cada fase |
| P10 | Licença e ícone do plugin, caso seja publicado | Depois |
| P11 | Sessão aberta em subpasta ignora o `.claude/settings.json` do projeto (ver `estudos/etapa-1-teste-isolamento.md`) | Quando houver configuração por projeto |
| P12 | Testar se o rtk esconde erro em comando que ele reescreve | 6 |
| P13 | Canal WhatsApp para a fase 1 | Depois |
| P14 | Ficha com identidade visual e papel timbrado | Depois |
| P15 | Estrutura da pasta do projeto | 3 |
| P16 | Como o ISOFLUX aciona o brainstorming (fase 4) e o writing-plans (fase 5) do superpowers, e onde os documentos deles são salvos | 4 e 5 |
| P17 | Teste real das fases 1 e 2 pelo Gabriel, com uma demanda de verdade | Quando o Gabriel percorrer o fluxo |
| P18 | Como o desenho feito à mão chega à IA na fase 3 (imagem exportada ou arquivo do Excalidraw) | 3 |
