---
name: ajuda
description: Mostra a versão do ISOFLUX e as fases disponíveis
disable-model-invocation: true
---

Leia o arquivo `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` e informe ao usuário, em português:

1. O nome e a versão do ISOFLUX carregado.
2. As fases disponíveis nesta versão:
   - Fase 1, demanda: `/isoflux:demanda`. Entrevista sobre uma demanda nova e gera a ficha padronizada.
   - Fase 2, mapeamento: `/isoflux:mapeamento`. Lê a ficha da demanda e prepara o roteiro de visita ao setor. Com `questionario`, gera no lugar um questionário escrito, salvo em `docs/origem/`, para quem não pode ser entrevistado ao vivo responder sozinho.
   - Fase 3a, formalização: `/isoflux:formalizacao`. Formaliza o material da visita no `PRODUCT.md` e organiza a pasta. Com `revisar`, confere e marca como revisado.
   - Fase 3b, base técnica: `/isoflux:base`. Cria a base técnica do projeto conforme o perfil.
   - Fase 4, SPEC: `/isoflux:spec`. Conduz a conversa em rodadas sobre o `PRODUCT.md` revisado (sem o brainstorming do superpowers) e gera a `SPEC.md` numa pasta própria da entrega, em `docs/entregas/`, com o índice `docs/entregas/README.md`. Quando a decisão é sobre a aparência ou a interação de uma tela, oferece decidir por um protótipo navegável: de 2 a 3 variações trocáveis por `?variant=`, numa branch `isoflux/prototipo-<nome-curto>` que nunca é mesclada; a escolha vai para a SPEC. Com `perguntas`, mostra só a primeira rodada, sem escrever nada; com `rascunho`, gera sem conversa; com `aprovar`, refaz a cobertura e a autovalidação e marca como aprovada.
   - Fase 5, plano: `/isoflux:plano`. Transforma a SPEC aprovada no `PLANO.md` em ondas. Com `rascunho`, gera direto da SPEC; com `aprovar`, confere e marca como aprovado.
   - Fase 6, desenvolvimento: `/isoflux:dev`. Executa o `PLANO.md` aprovado pelo motor completo ou pelo caminho curto. Depois de cada onda, registra o resumo em `execucao-dev.md`, na pasta da entrega, e o relatório final vai para o mesmo arquivo; em plano com mais de 3 ondas, avisa entre as ondas que dá para limpar o contexto e rodar `/isoflux:dev` de novo para continuar. Com `conferir`, mostra o briefing de execução sem despachar nada. Com `corrigir` e a descrição de um bug, corrige sem SPEC nem PLANO: monta um comando que fica vermelho com o bug, reduz o caso, testa de 3 a 5 hipóteses uma por vez e deixa o teste de regressão numa branch `isoflux/corrigir-<nome-curto>`.
   - Fase 7, validação: `/isoflux:validacao`. Valida a entrega da branch: segredos, três lentes de revisão (casos-limite, subtração e auditoria SP → teste), auditoria de dependências pelo gerenciador do projeto (bun, pnpm ou npm, conforme o arquivo de trava), QA de navegador, testes deixados, nota de decisão e merge pelo menu; no fim, um retro do ambiente que só sugere mudanças no ISOFLUX. Com `mecanica`, roda só a parte sem navegador.
   - Fase 8, deploy: `/isoflux:deploy`. Publica em dois degraus (homologação, depois produção) pelo perfil do projeto. No pré-voo, lista o que não volta com a volta do código (porta de mão única) e pede confirmação, e mostra o roteiro dos passos só humanos para o usuário confirmar que fez; depois de publicar, gera uma nota de novidades em português simples para quem usa. Com `perfil`, cria ou atualiza o perfil, incluindo o roteiro dos passos só humanos; com `conferir`, mostra o plano sem publicar.
3. O comando de apoio `/isoflux:requisitos`: confere os requisitos de sistema (git, uv, bun, Python, Graphify e o vault do Obsidian, mais os opcionais gh, agent-browser e o app do Obsidian; o node só é informado) e mostra como instalar o que faltar, sem instalar nada.
4. As 8 fases do fluxo estão disponíveis.

Não faça mais nada além de informar.
