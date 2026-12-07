# Roteiro de construção

O ISOFLUX segue o fluxo de trabalho do Gabriel, em 8 fases. Cada fase é construída no mesmo ciclo: estudo do que o vibe-coding-toolkit e o ECC dizem, junção do melhor, decisão do Gabriel, plano, construção, validação e registro.

| Fase | O que acontece | Portão | Situação |
|---|---|---|---|
| 1. Demanda | Chega a demanda; entrevista e ficha padronizada para decidir se prossegue | Aprovada? Se não, recusa | Construída e validada pelo orquestrador; falta o teste real do Gabriel |
| 2. Mapeamento | O Gabriel vai ao setor, entende o problema, desenha o fluxo à mão e anota pontos e regras. A skill prepara o roteiro de visita | | Construída e validada pelo orquestrador; falta o teste real do Gabriel |
| 3. Formalização | 3a: formalizar as anotações e o desenho no `PRODUCT.md`, revisar e organizar a pasta. 3b: criar a base técnica conforme o perfil (`/isoflux:base`) | `PRODUCT.md` revisado | 3a validada; 3b construída, aguardando validação do piloto |
| 4. SPEC | Gerar a SPEC com IA (fase crítica). A skill `/isoflux:spec` conduz a conversa em rodadas sobre o `PRODUCT.md` revisado (D64); decisão sobre a aparência ou a interação de uma tela pode ser tomada num protótipo navegável, numa branch que nunca é mesclada (D78); a SPEC cita os códigos e tem cobertura conferida | SPEC aprovada? Se não, ajusta e reavalia | Construída, aguardando validação |
| 5. Plano | A skill `/isoflux:plano` aciona o writing-plans do superpowers sobre a SPEC aprovada; tarefas com etiquetas e ondas do toolkit; cobertura conferida | Plano aprovado | Construída, aguardando validação |
| 6. Desenvolvimento | `/isoflux:dev` executa o plano aprovado: motor completo (subagentes + ondas) ou caminho curto inline; check por tarefa; branch, nunca a main; resumo de cada onda e relatório final em `execucao-dev.md`, com aviso de que dá para limpar o contexto entre as ondas de plano grande (D79); modo `conferir` mostra o briefing | Check por tarefa; revisão final | Construída, aguardando validação; execução real pendente do piloto do Gabriel |
| 7. Validação | `/isoflux:validacao`: segredos e revisão do diff, QA de navegador em 4 fases (completo na primeira entrega, incremental depois), validação do Gabriel, teste E2E deixado por fluxo aprovado, nota de decisão + grafo, merge pelo menu | Aprovada? Se não, ajustes viram plano curto e voltam à fase 6 | Construída, aguardando validação |
| 8. Deploy | `/isoflux:deploy`: pré-voo, tag e backup, homologação com fumaça, aprovação do Gabriel, produção com fumaça, volta documentada; perfil de deploy por projeto | "Publicar em produção?" com sim explícito | Construída, aguardando validação |

## Elevação de qualidade das fases 4 a 8 (D57 a D66)

Estudo de duas fontes, mattpocock/skills e qwize-br/wize-development-kit (ver `estudos/estudo-qualidade-matt-wize.md`). O que foi adotado entra como conteúdo próprio do ISOFLUX, em 6 etapas, uma de cada vez.

| Etapa | O que entra | Decisões | Situação |
|---|---|---|---|
| 1. Registro e estrutura | Registro das decisões e do estudo; uma pasta por entrega em `docs/entregas/`, com índice e regra da entrega ativa; textos desatualizados | D57 | Concluída |
| 2. SPEC (fase 4) | Conversa em rodadas com resposta recomendada e autovalidação, no lugar do brainstorming; seções "Desenho e costuras" e "Comportamentos protegidos" | D58, D59, D64 | Concluída |
| 3. Plano (fase 5) | Teste de caracterização primeiro em código sem teste; fatia vertical; expandir/contrair para mudança larga, detectada pelo grafo; commit cita TA e SP | D59, D65 | Concluída |
| 4. Desenvolvimento (fase 6) e base | `/isoflux:dev corrigir` para bug; lint contra dependência circular e de fronteira de integração | D60, D61 | Concluída |
| 5. Validação (fase 7) | Três lentes de revisão (casos-limite, subtração, SP → teste) e `npm audit`; retro do ambiente, que só propõe | D62, D65 | Concluída |
| 6. Deploy (fase 8) e fase 2 | O que não volta com a volta do código, nota de novidades e roteiro guiado no modo perfil; questionário assíncrono na fase 2 | D63, D65 | Concluída |

A D66 (as skills reconhecem a situação e redirecionam) vale para todas as etapas: cada skill revista passa a redirecionar.

## Ajustes depois da elevação

| Ajuste | O que entra | Decisões | Situação |
|---|---|---|---|
| Protótipo de tela e documento de execução | Fase 4: protótipo navegável de tela, com 2 a 3 variações numa branch `isoflux/prototipo-<nome-curto>` que nunca é mesclada, e a escolha registrada na SPEC. Fase 6: resumo de cada onda em `execucao-dev.md`, aviso de que dá para limpar o contexto em plano com mais de 3 ondas e relatório final no mesmo arquivo | D78, D79 | Concluído, aguardando validação |

## Empacotamento (D80 a D92)

O ISOFLUX vira um plugin instalado por projeto, que traz o que usa de terceiros e confere os requisitos da máquina. São 3 etapas, uma de cada vez.

| Etapa | O que entra | Decisões | Situação |
|---|---|---|---|
| A. Levantamento | Ambiente global, mapa do plugin, MCP do Obsidian, Graphify, requisitos de sistema, escopos de instalação e computador novo (`estudos/levantamento-empacotamento.md`) | D80 a D84 | Concluída |
| B. Empacotamento | Marketplace no próprio repositório, dependências, `vault_path`, servidor MCP do Obsidian, hooks do plugin, `/isoflux:requisitos` e README com a instalação por projeto (`estudos/testes-etapa-B-empacotamento.md`) | D85 a D92 | Concluída; falta o push do repositório privado (Gabriel) e o teste de instalação real num projeto |
| C. Manutenção | Ciclo de manutenção do plugin, ciclo de vida dos artefatos da entrega (D84), Obsidian só pelo MCP nas skills (D81), notas no vault (D92), versão 0.19.0 | D81, D84, D92 | Pendente |

## Assuntos que atravessam as fases

- Projeto existente: diagnóstico e adoção gradual, aplicado ao Portal do Representante (D4).
- Evolução do plugin: versão, atualização dos projetos e testes do ecossistema.
