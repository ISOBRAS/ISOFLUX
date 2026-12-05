# Estudo de qualidade: mattpocock/skills e wize-development-kit

Estudo feito para elevar a qualidade técnica das fases 4 a 8 do ISOFLUX. O que foi adotado entra como conteúdo próprio do ISOFLUX, em português, com crédito às duas fontes. As decisões são a D57 a D66 e a pendência P27 (ver `DECISOES.md`). A construção vai em 6 etapas (ver `ROTEIRO.md`).

## 1. Fontes

| Sigla | Repositório | Revisão | Licença | O que é |
|---|---|---|---|---|
| MP | mattpocock/skills | `e4d08bbd9e963d9c2ffabefe892a6b2e7f3d1ed1` (e4d08bb) | MIT, © 2026 Matt Pocock | Coleção de skills pequenas e combináveis de engenharia para agentes, distribuída como plugin do Claude Code. Não impõe um processo. |
| WZ | qwize-br/wize-development-kit | `51bb6337a3907a6ad048a931f0a9f42931708567` (51bb633, versão 0.29.0) | MIT, © 2026 Qwize, com um anexo que cita a inspiração no BMAD | Kit instalado por `npx`, adaptado do BMAD: 10 personas levam o projeto do brief ao PRD, à arquitetura e ao código testado, com os artefatos em `.wize/`. |

Como a origem foi conferida: busca por palavra-chave, em inglês e em português, nas duas revisões, mais a leitura das skills que pareciam relevantes, só por leitura (`gh api`). Nas tabelas, "não encontrado" quer dizer que a ideia não apareceu por esse caminho. A pasta `skills/in-progress/` do MP não é publicada no plugin dele. Os caminhos do WZ são os de `src/`, a fonte original.

Nada foi copiado: o texto do ISOFLUX é próprio, em português. O crédito das ideias adotadas fica registrado aqui.

## 2. O que o ISOFLUX já tinha e por isso não foi adotado

| Ideia | Onde aparece nas fontes | O que o ISOFLUX já usa |
|---|---|---|
| Escada de reuso: precisa existir? já existe no código? biblioteca padrão? dependência? código mínimo | WZ: `src/method-skills/4-implementation/wize-agent-dev/persona.md`. O próprio README do WZ diz que ela segue os degraus do Ponytail. | Ponytail, ativo nos projetos (D44) |
| Teto de ciclos de correção | WZ: `wize-code-review/steps/step-04-present.md` e `wize-dev-story/workflow.md`. MP: só em `skills/in-progress/software-factory/`. | Laço de correção do motor do superpowers (D43, D45) |
| Revisão por tarefa: conformidade com a SPEC e qualidade | MP: `skills/engineering/implement/` e `skills/engineering/code-review/`. WZ: `wize-code-review/workflow.md`. | Revisor por tarefa do `subagent-driven-development` do superpowers (D43) |
| Veredito da entrega | WZ: `src/tea-skills/wize-tea-gate/` (PASS, CONCERNS, FAIL, WAIVED). Nenhuma das fontes usa SHIP / NÃO SHIP. | Veredito SHIP / SHIP COM AJUSTES / NÃO SHIP / INCONCLUSIVO da fase 7 (D46) |

## 3. O que foi adotado

| Decisão | O que entra no ISOFLUX | Origem |
|---|---|---|
| D57 | Uma pasta por entrega, com índice | MP: uma pasta por funcionalidade (`skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md`). WZ: a spec é sempre uma pasta (`src/core-skills/wize-spec/skill.md`). O WZ tem um índice de artefatos (`src/core-skills/wize-index-docs/`); o índice de entregas, com situação e cobertura acumulada, é do ISOFLUX. |
| D58 | Seção "Desenho e costuras": módulos de entrada simples e regra escondida, tipo de cada dependência, porta com adaptador real e adaptador falso | MP: `skills/engineering/codebase-design/SKILL.md` e `DEEPENING.md`. Não aparece no WZ. O caso do Sankhya é do ISOFLUX. |
| D59 | Seção "Comportamentos protegidos": contratos, dados existentes, permissões | WZ: `src/method-skills/4-implementation/wize-create-story/workflow.md`. Não aparece no MP. O teste de caracterização é a técnica do Michael Feathers (*Working Effectively with Legacy Code*), o mesmo autor do conceito de costura que o MP cita. |
| D60 | Correção de bug: comando que fica vermelho, reduzir o caso, 3 a 5 hipóteses, correção com teste de regressão | MP: `skills/engineering/diagnosing-bugs/SKILL.md`. WZ, parcial: `wize-investigate` (3 causas, sem reduzir o caso). A volta pela fase 7 em modo curto é do ISOFLUX. |
| D61 | Lint contra dependência circular e de fronteira de integração | Dependência circular: MP, numa skill ainda não publicada (`skills/in-progress/setup-ts-deep-modules/`, com dependency-cruiser). Fronteira de integração: generalização da regra `quality/no-direct-data-access` do vibe-coding-toolkit (o mesmo mecanismo, aplicado a sistema externo); parente da `setup-ts-deep-modules` do MP, ainda em teste. |
| D62 | Três lentes de revisão (casos-limite, subtração, SP → teste) e `npm audit` | WZ: lentes de casos-limite, de subtração e de auditoria dos critérios (`wize-code-review/workflow.md`); mapa de cada critério para os testes (`src/tea-skills/wize-tea-trace/`); `npm audit` na linha de base (`wize-document-project`). MP, parcial: o eixo da spec na revisão (`skills/engineering/code-review/SKILL.md`). Incluir os comportamentos protegidos na auditoria é do ISOFLUX. |
| D63 | Fase 8: o que não volta, nota de novidades, roteiro guiado | Roteiro guiado para os passos que só o humano faz: MP (`skills/engineering/wizard/SKILL.md`). Nota de novidades para quem usa: WZ, parcial (`wize-changelog`). Cuidado com decisão difícil de desfazer: MP, de forma geral (`skills/engineering/pr/SKILL.md`). As categorias (dado em sistema externo, mensagem enviada, migração) e a confirmação explícita no pré-voo são do ISOFLUX. |
| D64 | Conversa da fase 4 em rodadas, com resposta recomendada, profundidade calibrada e lote depois de 3 "como você recomendar"; autovalidação; códigos nunca reutilizados | Resposta recomendada: MP (`skills/productivity/grilling/SKILL.md`). Profundidade calibrada e modo em lote: WZ (`src/core-skills/wize-grill/skill.md`). Autovalidação em duas passadas (coerência e preservação) e códigos nunca reutilizados: WZ (`src/core-skills/wize-spec/skill.md`). Trocar o brainstorming do superpowers por isso é decisão do ISOFLUX. |
| D65 | Fatia vertical; expandir/contrair; commit cita TA e SP; questionário assíncrono; retro do ambiente | Fatia vertical e expandir/contrair: MP (`skills/engineering/to-tickets/SKILL.md`); detectar a mudança larga pelo grafo é do ISOFLUX (Graphify, D41). Commit que cita o critério: WZ (`wize-dev-story/workflow.md`), adaptado para TA e SP. Questionário assíncrono: MP (`skills/productivity/to-questionnaire/`). Retro do ambiente que só propõe: MP (`skills/engineering/retro/`), lá sob demanda; amarrá-la ao fim da fase 7 é do ISOFLUX. O WZ tem retro de sprint, de equipe. |
| D66 | Comando só pelo usuário; as skills redirecionam | MP: `.agents/invocation.md` (a skill só é chamada pelo humano e, quando cabe outra, orienta o humano a chamá-la). WZ, parcial: roteador por intenção (`src/orchestrator-skills/wize-help/`). |
| P27 | Linha de base de projeto existente: visão geral, arquitetura, convenções, dependências, pontos de risco | WZ: `src/method-skills/1-analysis/wize-document-project/workflow.md`. Guardada para a fase 9, junto com a P23. |

## 4. O que foi rejeitado e por quê

Os motivos ligam cada rejeição às decisões que o ISOFLUX já tem.

| Ideia | Fonte | Por que não entra |
|---|---|---|
| Personas (10 agentes especializados) | WZ | O ISOFLUX tem um usuário (D6) e um executor; as fases já separam as responsabilidades (D10). Personas acrescentam encenação sem ganho. |
| PRD separado | WZ (o MP trocou o seu `to-prd` por `to-spec`) | O produto já tem um documento só, o `PRODUCT.md` (D3), e cada entrega tem a sua SPEC (D32, D57). Um PRD duplicaria os dois. |
| Épicos e sprints | WZ | São ferramentas de equipe com cadência fixa. O ISOFLUX trabalha por entrega (D51, D57) e por ondas dentro do plano (D38). |
| 4 documentos de teste por story | WZ (design, trace, review e gate, em `src/tea-skills/`) | Papel demais por entrega. O teste mora no código (passos teste-primeiro, D36), a validação deixa um teste (D47) e a fase 7 audita SP → teste (D62). |
| Instalador | WZ (`npx wize-dev-kit install`) | O ISOFLUX é um plugin do Claude Code (D5, D9) e a base técnica sai da fase 3b (D30). Um instalador repetiria o que o plugin já faz. |
| Interrogatório sem limite | MP (o `grilling` não limita o número de perguntas) | Cansa o usuário e não tem fim. A D64 fica com a resposta recomendada e põe limite: profundidade pelo tamanho da demanda e lote depois de 3 "como você recomendar". |

## 5. O que não foi possível conferir

- A busca foi por palavra-chave. Uma ideia escrita com outras palavras pode ter escapado.
- O estudo confirma que cada ideia aparece nas fontes. Não confirma de qual arquivo o orquestrador tirou cada uma.
- As cópias geradas do WZ (`.cursor/`, `.kimi/`, `.opencode/`, `.wize/agents/`) não foram lidas.
- O efeito jurídico do anexo BMAD na licença do WZ não foi avaliado.
