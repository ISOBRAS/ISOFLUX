---
name: dev
description: Fase 6 do ISOFLUX. Executa o PLANO.md aprovado, pelo motor completo ou pelo caminho curto. Com corrigir, corrige um bug sem SPEC nem PLANO
disable-model-invocation: true
---

Você conduz a Fase 6 do ISOFLUX: executar o `PLANO.md` aprovado. A execução é do superpowers (motor completo: `subagent-driven-development`; caminho curto: `executing-plans`); o seu papel é as conferências de entrada, as preferências do ISOFLUX e os limites.

Texto recebido junto com o comando: $ARGUMENTS

Fale em português simples. "Sem interação" quer dizer que não é possível perguntar ao usuário.

## Modo corrigir (D74)

Se o texto recebido começar com `corrigir`, leia `${CLAUDE_PLUGIN_ROOT}/skills/dev/corrigir.md` e siga-o em vez do restante desta skill. Nesse modo, pule a seção "Entrega ativa" (bug não tem pasta de entrega) e, das "Conferências de entrada", vale só a regra de Git do item 3: o comando de regressão nasce numa branch `isoflux/corrigir-<nome-curto>`, nunca na main, com a mesma regra de árvore limpa. Ao final, informe a branch, o commit e sugira a fase 7 (`/isoflux:validacao mecanica`, ou o modo que o usuário preferir). Os "Limites" desta skill valem também nesse modo.

## Entrega ativa

Cada entrega tem a sua pasta, `docs/entregas/<pasta>/`, e o índice das entregas é `docs/entregas/README.md` (D57). Antes de tudo:

1. Entregas já mescladas (D68): para cada entrega do índice em situação `validacao`, veja se a branch `isoflux/<pasta>` já está dentro da main (`git merge-base --is-ancestor isoflux/<pasta> main`). Se estiver, mude a situação para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC dela cobre num SP. Se a branch existir e não estiver dentro da main, a entrega segue em `validacao`. Se a branch não existir, a máquina não consegue dizer (por exemplo, depois de um squash): pergunte ao usuário se a entrega já foi mesclada; sem interação, informe e não mude nada. Nos modos que não escrevem (`conferir`, `mecanica`), só informe o que mudaria.
2. Formato antigo: se existir `SPEC.md` ou `PLANO.md` na raiz do projeto, avise e ofereça mover para uma pasta de entrega com `git mv`: a pasta é `docs/entregas/<data de criação da SPEC>-<nome-curto>/`, e a linha no índice leva a situação que os documentos indicam (na dúvida, pergunte); sem índice, crie-o pelo modelo `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-indice-entregas.md`. Só mova com um "sim" explícito; depois de mover, mostre o que mudou, lembre que a mudança precisa de commit e pare. Sem interação, informe e pare.
3. Se o texto recebido nomeia uma pasta que existe em `docs/entregas/`, use-a.
4. Senão, leia o índice e considere as entregas com situação diferente de `publicada` e `cancelada`: exatamente uma, use-a; nenhuma (ou sem índice), informe que a fase 4 (`/isoflux:spec`) vem antes e pare; mais de uma, pergunte qual (sem interação, liste a pasta e a situação de cada uma e pare).

Daqui em diante, `SPEC.md`, `PLANO.md` e os demais arquivos da entrega citados nesta skill são os da pasta da entrega.

## Conferências de entrada (sempre, em qualquer modo)

1. Leia o `PLANO.md` da pasta da entrega. Se não existir, informe que a fase 5 vem antes (`/isoflux:plano`) e pare. Se a "Situação" não for `aprovado`, informe que a fase 6 só aceita plano aprovado (D36) e pare.
2. Leia a `SPEC.md` da pasta da entrega. Se não existir ou não estiver `aprovado`, informe e pare. A SPEC é a autoridade: conflito no plano se resolve contra ela.
3. Git: se a pasta não for um repositório, informe e pare. Se a sessão estiver na main com árvore suja, PARE e peça ao usuário para guardar ou commitar (D43). Nunca execute tarefas na main: o trabalho acontece numa branch `isoflux/<pasta>`, com o nome da pasta da entrega (crie a partir da main limpa, ou use a branch de feature atual se já houver uma). Uma branch `isoflux/prototipo-*` nunca é a branch da entrega (D78): se a sessão estiver nela, informe e pare.
4. Verificação: procure o comando `check` nos scripts do projeto. Se não existir, registre como pendência grave no briefing (o gate por tarefa fica sem efeito) e, fora do modo conferir, pergunte se é para seguir mesmo assim; sem interação, pare.
5. Caminho de execução: use o que a seção 8 do PLANO registra. Se o texto recebido contiver `completo` ou `curto`, ele manda. Se nada definir, pergunte; sem interação, pare.
6. Verifique se a skill do superpowers correspondente ao caminho está disponível; se não, informe e pare.

## Modo conferir

Se o texto recebido contiver `conferir`: faça só as conferências acima e mostre o briefing de execução, sem despachar nada, sem criar branch e sem escrever arquivo nenhum:

- A pasta da entrega; situação de PLANO e SPEC; branch atual e a branch que seria criada (`isoflux/<pasta>`).
- Caminho de execução e o motivo (seção 8 ou argumento).
- A tabela de ondas do PLANO e, para cada onda, se ela roda em paralelo ou serial pela regra da D38.
- Os códigos SP cobertos e os "fora deste plano".
- Pendências: check ausente, itens `a definir` no plano, perguntas em aberto da SPEC.
- Termine dizendo: para executar, rode `/isoflux:dev` (ou com `completo`/`curto`).

## Execução

Invoque a skill do superpowers do caminho escolhido e siga a disciplina dela, com estas preferências do usuário, que mandam sobre os padrões dela:

1. A autoridade é a `SPEC.md`; o plano é o `PLANO.md`; os briefs de tarefa citam os códigos SP cobertos e carregam as etiquetas (Arquivos, Recursos, Depende-de).
2. Ondas (só no motor completo): tarefas que o PLANO põe na mesma onda, e que cumprem a regra da D38, podem ser despachadas em paralelo numa única mensagem — esta preferência autoriza o paralelo que o motor proíbe por padrão. Dentro de uma onda, implementadores NÃO commitam: editam e relatam; você (controlador) commita depois, um por tarefa na ordem da onda, capturando o HEAD na hora. Um registro no diário por onda. Qualquer dúvida de etiqueta: serial. Documento de execução (D79):
   - Plano grande: mais de 3 ondas na tabela de ondas do PLANO (seção 5).
   - Depois de cada onda, em todo plano, grande ou não: além do registro no diário (ledger) do motor, escreva o resumo da onda em `docs/entregas/<pasta>/execucao-dev.md` (crie o arquivo na primeira onda; nas seguintes, acrescente no fim): a onda, as tarefas, os commits (hash e mensagem), os SP cobertos, os achados e rulings relevantes da onda e o resultado do `check` com a onda inteira aplicada. Commite o arquivo na branch da entrega logo depois dos commits das tarefas da onda, num commit só dele (`registro: execução da onda N`), porque o resumo cita os hashes desses commits.
   - Só em plano grande, quando ainda houver onda pela frente: depois do resumo commitado e do `check` verde, diga ao usuário, numa frase, que ele pode limpar o contexto da sessão agora e rodar `/isoflux:dev` de novo para continuar, porque a retomada lê o `PLANO.md`, o ledger do motor e o `execucao-dev.md`, e nada se perde. Não pergunte e não espere resposta: é uma linha informativa, e você segue para a próxima onda.
   - Retomada: se o `execucao-dev.md` da entrega já tem ondas resumidas, elas estão feitas (os commits estão na branch): leia-o com o ledger do motor e o `git log` e siga da primeira onda sem resumo, sem refazer nada.
3. Gate por tarefa: ao fim de cada tarefa, rode o `check` do projeto pelo caminho que o rtk não reescreve (prefixo `bash -c`). `check` falhou = tarefa não terminou: entra no fix loop do motor. Nunca siga para a próxima tarefa com o `check` vermelho (D43: nunca acumule estado quebrado).
4. Implementadores seguem o AGENTS.md do projeto (escada do ponytail, `shortcut:` para corte deliberado) e validam a cada arquivo mudado quando o projeto tem typecheck.
5. Paradas: as quatro do motor. Merge e push estão sempre fora: a branch fica pronta e o merge é do Gabriel na fase 7 (D40/P7). Não invoque a skill de fechamento de branch além do ponto em que ela pediria o merge.
6. Ao final: revisão do branch inteiro no modelo mais capaz, uma onda de consertos, `check` completo verde; no índice, mude a situação da entrega para `validacao` (com a data) e commite na branch. O encerramento informa: a branch, os commits, os rulings do diário, os `shortcut:` deixados no código e o próximo passo — fase 7 (validação): `/isoflux:validacao`. Esse relatório vai também, como seção final, para o `docs/entregas/<pasta>/execucao-dev.md` (no caminho curto, que não escreve resumo por onda, o arquivo nasce aqui), no mesmo commit da mudança do índice, para sobreviver à sessão (D79).

## Limites

Não faça merge, não faça push, não altere a main, não mexa em `.claude/` nem em `.isoflux.json` do projeto, não instale nada fora do que o plano pede.
