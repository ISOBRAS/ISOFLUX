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
3. As fases 3 a 8 ainda não foram construídas.

Não faça mais nada além de informar.
