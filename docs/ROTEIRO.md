# Roteiro de construção

O ISOFLUX segue o fluxo de trabalho do Gabriel, em 8 fases. Cada fase é construída no mesmo ciclo: estudo do que o vibe-coding-toolkit e o ECC dizem, junção do melhor, decisão do Gabriel, plano, construção, validação e registro.

| Fase | O que acontece | Portão | Situação |
|---|---|---|---|
| 1. Demanda | Chega a demanda; entrevista e ficha padronizada para decidir se prossegue | Aprovada? Se não, recusa | Construída e validada pelo orquestrador; falta o teste real do Gabriel |
| 2. Mapeamento | O Gabriel vai ao setor, entende o problema, desenha o fluxo à mão e anota pontos e regras. A skill prepara o roteiro de visita | | Construída e validada pelo orquestrador; falta o teste real do Gabriel |
| 3. Formalização | 3a: formalizar as anotações e o desenho no `PRODUCT.md`, revisar e organizar a pasta. 3b: criar a base técnica conforme o perfil (`/isoflux:base`) | `PRODUCT.md` revisado | 3a validada; 3b construída, aguardando validação do piloto |
| 4. SPEC | Gerar a SPEC com IA (fase crítica). A skill `/isoflux:spec` aciona o brainstorming do superpowers sobre o `PRODUCT.md` revisado; a SPEC cita os códigos e tem cobertura conferida | SPEC aprovada? Se não, ajusta e reavalia | Construída, aguardando validação |
| 5. Plano | A skill `/isoflux:plano` aciona o writing-plans do superpowers sobre a SPEC aprovada; tarefas com etiquetas e ondas do toolkit; cobertura conferida | Plano aprovado | Construída, aguardando validação |
| 6. Desenvolvimento | `/isoflux:dev` executa o plano aprovado: motor completo (subagentes + ondas) ou caminho curto inline; check por tarefa; branch, nunca a main; modo `conferir` mostra o briefing | Check por tarefa; revisão final | Construída, aguardando validação; execução real pendente do piloto do Gabriel |
| 7. Validação | `/isoflux:validacao`: segredos e revisão do diff, QA de navegador em 4 fases (completo na primeira entrega, incremental depois), validação do Gabriel, teste E2E deixado por fluxo aprovado, nota de decisão + grafo, merge pelo menu | Aprovada? Se não, ajustes viram plano curto e voltam à fase 6 | Construída, aguardando validação |
| 8. Deploy | `/isoflux:deploy`: pré-voo, tag e backup, homologação com fumaça, aprovação do Gabriel, produção com fumaça, volta documentada; perfil de deploy por projeto | "Publicar em produção?" com sim explícito | Construída, aguardando validação |

## Assuntos que atravessam as fases

- Projeto existente: diagnóstico e adoção gradual, aplicado ao Portal do Representante (D4).
- Evolução do plugin: versão, atualização dos projetos e testes do ecossistema.
