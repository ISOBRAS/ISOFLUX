# Modo corrigir: correção de bug (D74)

Este arquivo é seguido quando o texto recebido pelo `/isoflux:dev` começa com `corrigir`. O resto do texto é a descrição do bug. Correção de bug não tem SPEC nem PLANO e não tem pasta de entrega: não crie pasta, não mexa no índice `docs/entregas/README.md`.

Fale em português simples. "Sem interação" quer dizer que não é possível perguntar ao usuário.

A regra de ouro: sem um comando que fique vermelho com o bug, não há correção. Nada de teorizar nem de mudar código "por garantia".

## 1. Antes de começar

1. Descrição: se o texto depois de `corrigir` estiver vazio, peça a descrição do bug (o que acontece, o que deveria acontecer, como chegar lá) e pare. Sem interação, informe e pare.
2. Git, com a mesma regra de árvore limpa das "Conferências de entrada" da skill (D43): se a pasta não for um repositório, informe e pare. Árvore suja: PARE e peça ao usuário para guardar ou commitar. Nunca trabalhe na main.
3. Branch: crie a branch `isoflux/corrigir-<nome-curto>` a partir da main (`git switch -c isoflux/corrigir-<nome-curto> main`). O nome curto sai da descrição: duas a quatro palavras, minúsculas, sem acento, separadas por hífen. Se a branch já existir, acrescente `-2`, `-3`. Se a sessão estava em outra branch, diga qual era. Tudo daqui em diante (o comando de regressão e a correção) acontece nessa branch.

## 2. Entrega aberta no mesmo código (aviso, não bloqueia)

Não siga a seção "Entrega ativa" da skill neste modo. Dela, use só a ideia de entrega aberta: no índice `docs/entregas/README.md`, se existir, as entregas com situação diferente de `publicada` e `cancelada`.

Assim que souber em que arquivos o bug está (em geral, depois da fase 1 abaixo), veja se alguma entrega aberta toca esses arquivos: pelas linhas "Arquivos" das tarefas do `PLANO.md` dela e, se a branch `isoflux/<pasta>` existir, pelo `git diff --name-only main...isoflux/<pasta>`. Se tocar, o aviso aparece na sua resposta assim que os arquivos em comum forem descobertos, antes de seguir para a fase 3: qual entrega, a situação dela, quais arquivos em comum e que o merge das duas pode conflitar. Depois siga: bug pode ser urgente. Repita o aviso no relatório final. O aviso vem nos dois momentos, não só no final.

## 3. As cinco fases

### Fase 1: um comando que fica vermelho com o bug

Construa um comando que fica vermelho exatamente com o bug descrito e mostre a saída dele.

- Prefira um teste no framework de testes do projeto, no lugar e no padrão dos testes que já existem, para que o `check` do projeto o rode sempre. Script ou chamada (por exemplo, `curl` numa rota local) só quando o bug não cabe num teste automatizado; nesse caso, diga como rodar.
- "Exatamente com o bug": o comando falha mostrando o sintoma descrito (o valor errado, o erro, a tela errada). Falha por outro motivo (erro de sintaxe, import errado, dado de teste mal montado) não conta: conserte o comando.
- Comece pelo exemplo literal da descrição. Se ele não reproduzir o sintoma, procure uma variação mínima de entrada que produza o mesmo sintoma (o mesmo tipo de erro ou de saída errada descrito), começando pelas que a descrição sugere (valores-limite, ordem dos passos).
- Achou uma variação: mostre o caso encontrado e pergunte explicitamente se é esse o bug, antes de seguir para a fase 2. Sem interação, registre no relatório a suposição de que é esse o bug e siga. Não achou nenhuma variação que reproduza: vá para a seção 4 (Sem reprodução).
- Mostre ao usuário o comando e o trecho da saída que prova o bug.

Se nenhum comando ficar vermelho, PARE aqui (seção 4). Não siga para as hipóteses.

### Fase 2: reduzir ao mínimo

Corte o caso (entradas, passos, dados) até o menor que ainda fica vermelho. Rode a cada corte. Mostre o caso mínimo e a saída dele.

### Fase 3: de 3 a 5 hipóteses

Levante de 3 a 5 hipóteses para a causa, cada uma com uma previsão testável, no formato: "se for X, mudar Y faz o comando ficar verde". Ordene da mais provável para a menos provável.

Cada hipótese é uma mudança atômica: uma causa, uma correção pontual. Duas alterações independentes (por exemplo, trocar um operador e mudar uma forma de arredondamento ao mesmo tempo) são duas hipóteses, testadas em ordem, nunca uma só.

Mostre a lista ao usuário ANTES de testar qualquer uma e espere a resposta: ele pode mudar a ordem, cortar ou acrescentar. Sem interação, registre a lista no relatório e siga.

### Fase 4: testar na ordem, uma mudança por vez

Para cada hipótese, na ordem: faça só a mudança Y dela e rode o comando.

- Ficou verde: a hipótese está confirmada. Vá para a fase 5.
- Continua vermelho: desfaça a mudança antes de testar a próxima. Nunca acumule duas mudanças.

Se nenhuma deixar o comando verde, desfaça tudo, relate o que cada uma mostrou e pare: peça mais informação ou uma nova rodada de hipóteses com o usuário. Sem interação, pare com o relato.

### Fase 5: corrigir e deixar o teste de regressão

1. Escreva a correção na causa confirmada, com a menor mudança que resolve. Não aproveite para refatorar nem para mexer em outra coisa.
2. O comando que ficou vermelho fica no repositório como teste de regressão, citando o bug no nome ou num comentário (por exemplo, "regressão: total ignorava o desconto no valor-limite de 100").
3. Rode o comando de novo e mostre que ficou verde. Depois rode o `check` do projeto inteiro pelo caminho que o rtk não reescreve (prefixo `bash -c`), se existir. `check` vermelho = a correção não terminou (D43: nunca acumule estado quebrado).
4. Faça um commit na branch, com o teste e a correção juntos, e a mensagem citando o bug (por exemplo, `corrigir: total ignora desconto no valor-limite`).

## 4. Sem reprodução: pare e peça informação

Se a fase 1 não conseguir um comando vermelho (o código se comporta certo nos casos tentados, ou o bug depende de algo que você não alcança, como um sistema externo ou dados de produção):

1. Não invente causa e não mude código de produto.
2. Apague os arquivos de tentativa que criou, volte para a branch de origem e apague a branch de correção que acabou de criar (ela não tem commit).
3. Relate o que tentou: os comandos e as saídas, mostrando que ficaram verdes ou por que não deu para rodar.
4. Peça o que falta para reproduzir: acesso, log, passo a passo de reprodução, os dados de entrada reais, o ambiente onde acontece.

## 5. Relatório final

Informe:

- A branch e o commit (hash e mensagem).
- O comando de regressão: a saída vermelha antes e a verde depois.
- Se o exemplo literal da descrição não reproduziu: a variação usada e a resposta do usuário (ou, sem interação, a suposição de que é esse o bug).
- O caso mínimo da fase 2.
- As hipóteses, o resultado de cada uma testada e qual foi confirmada.
- O resultado do `check` (ou que o projeto não tem `check`).
- O aviso de entrega aberta no mesmo código, se houver.
- O próximo passo: a fase 7 antes do merge, com `/isoflux:validacao mecanica` (ou o modo que o usuário preferir). O merge é do Gabriel, na fase 7.

## 6. Limites

Valem os limites da skill: não faça merge, não faça push, não altere a main, não mexa em `.claude/` nem em `.isoflux.json` do projeto, não instale nada. Não mexa em `docs/entregas/`.
