---
name: ajuda
description: Mostra a versão do ISOFLUX e as fases disponíveis
disable-model-invocation: true
---

Leia o arquivo `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` e informe ao usuário, em português:

1. O nome e a versão do ISOFLUX carregado.
2. As fases disponíveis nesta versão:
   - Fase 1, demanda: `/isoflux:demanda`. Entrevista sobre uma demanda nova e gera a ficha padronizada.
   - Fase 2, mapeamento: `/isoflux:mapeamento`. Lê a ficha da demanda e prepara o roteiro de visita ao setor.
   - Fase 3a, formalização: `/isoflux:formalizacao`. Formaliza o material da visita no `PRODUCT.md` e organiza a pasta. Com `revisar`, confere e marca como revisado.
   - Fase 3b, base técnica: `/isoflux:base`. Cria a base técnica do projeto conforme o perfil.
   - Fase 4, SPEC: `/isoflux:spec`. Conduz o brainstorming sobre o `PRODUCT.md` revisado e gera a `SPEC.md`. Com `aprovar`, confere a cobertura e marca como aprovada.
   - Fase 5, plano: `/isoflux:plano`. Transforma a SPEC aprovada no `PLANO.md` em ondas. Com `rascunho`, gera direto da SPEC; com `aprovar`, confere e marca como aprovado.
   - Fase 6, desenvolvimento: `/isoflux:dev`. Executa o `PLANO.md` aprovado pelo motor completo ou pelo caminho curto. Com `conferir`, mostra o briefing de execução sem despachar nada.
3. As fases 7 e 8 ainda não foram construídas.

Não faça mais nada além de informar.
