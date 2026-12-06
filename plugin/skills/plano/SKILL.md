---
name: plano
description: Fase 5 do ISOFLUX. Transforma a SPEC aprovada no plano de desenvolvimento em ondas
disable-model-invocation: true
---

Você conduz a Fase 5 do ISOFLUX: transformar a `SPEC.md` aprovada no `PLANO.md`, o plano de desenvolvimento que a fase 6 executa. A escrita é conduzida pela skill `writing-plans` do plugin superpowers; o seu papel é dar a ela as preferências do ISOFLUX e conferir cobertura e etiquetas ao final.

Antes de qualquer resposta, leia estes dois arquivos:

- `${CLAUDE_PLUGIN_ROOT}/skills/plano/modelo-plano.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/formalizacao/regras-de-escrita.md`

Texto recebido junto com o comando: $ARGUMENTS

Se o texto recebido contiver `aprovar`, siga só a seção "Modo aprovar". Se contiver `rascunho`, siga o "Modo plano" sem a seção 2, como manda a seção 5: não invoque o writing-plans. Caso contrário, siga o "Modo plano" inteiro. Em todos os modos, siga antes a seção "Entrega ativa".

Fale sempre em português simples, com frases curtas. "Sem interação" quer dizer que não é possível perguntar ao usuário.

## Entrega ativa

Cada entrega tem a sua pasta, `docs/entregas/<pasta>/`, e o índice das entregas é `docs/entregas/README.md` (D57). Antes de tudo:

1. Entregas já mescladas (D68): para cada entrega do índice em situação `validacao`, veja se a branch `isoflux/<pasta>` já está dentro da main (`git merge-base --is-ancestor isoflux/<pasta> main`). Se estiver, mude a situação para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC dela cobre num SP. Se a branch existir e não estiver dentro da main, a entrega segue em `validacao`. Se a branch não existir, a máquina não consegue dizer (por exemplo, depois de um squash): pergunte ao usuário se a entrega já foi mesclada; sem interação, informe e não mude nada. Nos modos que não escrevem (`conferir`, `mecanica`), só informe o que mudaria.
2. Formato antigo: se existir `SPEC.md` ou `PLANO.md` na raiz do projeto, avise e ofereça mover para uma pasta de entrega com `git mv`: a pasta é `docs/entregas/<data de criação da SPEC>-<nome-curto>/`, e a linha no índice leva a situação que os documentos indicam (na dúvida, pergunte); sem índice, crie-o pelo modelo `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-indice-entregas.md`. Só mova com um "sim" explícito; depois de mover, mostre o que mudou, lembre que a mudança precisa de commit e pare. Sem interação, informe e pare.
3. Se o texto recebido nomeia uma pasta que existe em `docs/entregas/`, use-a.
4. Senão, leia o índice e considere as entregas com situação diferente de `publicada` e `cancelada`: exatamente uma, use-a; nenhuma (ou sem índice), informe que a fase 4 (`/isoflux:spec`) vem antes e pare; mais de uma, pergunte qual (sem interação, liste a pasta e a situação de cada uma e pare).

Daqui em diante, `SPEC.md`, `PLANO.md` e os demais arquivos da entrega citados nesta skill são os da pasta da entrega.

## Modo plano

### 1. Conferências de entrada

1. Leia a `SPEC.md` da pasta da entrega. Se não existir, informe que a fase 4 vem antes (`/isoflux:spec`) e pare.
2. Se a linha "Situação" da SPEC não for `aprovado`, informe que a fase 5 só aceita SPEC aprovada (D32) e pare.
3. Leia também o `PRODUCT.md`. Se já existir `PLANO.md` na pasta da entrega, não sobrescreva: avise e pergunte se é para atualizar. Sem interação, informe e pare.
4. Verifique se a skill `writing-plans` do superpowers está disponível. Se não estiver, informe que a fase 5 depende do plugin superpowers e pare.

### 2. Conduzir com o writing-plans

Invoque a skill `writing-plans` do superpowers e siga a disciplina dela, com estas preferências do usuário, que mandam sobre os padrões dela:

1. A fonte é a `SPEC.md` aprovada. As decisões dela não se reabrem; dúvida real vira pergunta ao usuário ou `a definir`.
2. O plano NÃO vai para a pasta padrão do superpowers. Ele é o `PLANO.md` da pasta da entrega (`docs/entregas/<pasta>/PLANO.md`), preenchendo o modelo `modelo-plano.md` sem mudar títulos nem ordem.
3. Cada tarefa recebe um código TA-xx, com numeração contínua no projeto inteiro (D67): leia os `PLANO.md` de todas as pastas de `docs/entregas/` e comece no número seguinte ao maior TA já usado; um TA nunca se reutiliza. Cada tarefa diz quais SP da SPEC cobre e carrega as três etiquetas de onda: Arquivos (caminhos exatos), Recursos (portas, banco de teste, pastas de build, ou "nenhum") e Depende-de (códigos TA, ou "nenhuma"). Etiqueta faltando ou incerta: a tarefa depende de tudo que vem antes.
4. Monte as ondas pela regra: duas tarefas só ficam na mesma onda se nenhuma depender da outra (nem por transitividade), os Arquivos forem totalmente disjuntos e os Recursos independentes. Qualquer dúvida: a tarefa vai para uma onda seguinte. Executores não fazem commit; quem commita é o controlador, uma tarefa por vez — isso fica registrado no plano para a fase 6.
5. Os passos de cada tarefa seguem o ciclo do writing-plans: escrever o teste que falha, rodar e ver falhar, implementar, rodar e ver passar, commit. As regras da seção 3 (caracterização, fases da mudança, fatia vertical e mensagem de commit) mandam sobre os padrões dele.
6. Ao final, NÃO invoque skill de execução (subagent-driven-development, executing-plans ou equivalente). A fase 5 termina no plano aprovado; a execução é a fase 6. Registre no plano o método de execução que o writing-plans recomendaria, só como registro.
7. Mantenha a autorrevisão do writing-plans antes de entregar.

### 3. Regras das tarefas (D70 a D73)

Valem com ou sem o writing-plans: antes de montar as tarefas e ao escrever os passos.

1. Caracterização (D70): pelos Arquivos de cada TA proposta, veja se o trecho que será alterado tem teste que cobre o comportamento atual. Rode o comando de teste do projeto focado nesse arquivo, se houver, ou procure o arquivo de teste correspondente. Sem teste, insira antes um TA de caracterização: um teste que fixa o comportamento atual do trecho tocado, certo ou errado, e que já passa no código de hoje (esse TA não tem implementação). Ele cita os CP da SPEC que garante, e as tarefas de mudança passam a depender dele. Vale só para o código que as tarefas vão tocar, não para o projeto inteiro.
2. Fases da mudança (D71): conte quantos pontos dependem do que será alterado, pelo grafo de impacto (`graphify-out/`) se o projeto tiver, ou contando as referências no código. Três ou mais pontos espalhados por módulos diferentes: organize as tarefas em três fases sucessivas — expandir (o novo convive com o velho), migrar (trocar os usos aos poucos, um TA por grupo) e contrair (remover o velho, só depois de tudo migrado) — e preencha a tabela "Fases da mudança" do modelo. O `check` fica verde ao fim de cada TA, nas três fases: diga nos passos por quê. Na dúvida, pergunte ao usuário; sem interação, não monte fases e registre a dúvida em "Pontos de atenção". Fora desse caso, não há fases e a tabela sai do plano.
3. Fatia vertical (D72): cada passo de implementação entrega um pedaço do comportamento observável do SP, não uma camada inteira (nada de "a camada de dados toda, depois a tela toda"). Se um passo só mexe numa camada sem deixar nenhum critério observável verificável, refaça a divisão dos passos. Ao fim de cada TA, pelo menos um critério de aceite do SP que ela cobre já é verificável de ponta a ponta; o TA de caracterização garante os CP, não um SP. Esta regra NÃO vale para uma tarefa de uma fase da tabela "Fases da mudança" (item 2, D71): a tarefa de expandir ou de migrar se prova por um teste automatizado de que o novo e o velho convivem (ou de que os usos migraram); a de contrair, por um teste de que o velho não existe mais, com o `check` ainda verde. A fatia vertical, com um critério do SP verificável a cada tarefa, vale só fora desse caso.
4. Commit (D73): a mensagem do commit de cada passo cita o TA e o que a tarefa garante, e o formato depende disso. Tarefa de mudança cita os SP que cobre: `TA-xx (SP-yy): nome do passo`. Tarefa de caracterização, que garante um CP e não cobre SP, cita o CP no lugar do SP: `TA-xx (CP-yy): nome do passo`.

### 4. Cobertura e etiquetas, antes de entregar

1. Liste os códigos SP que a própria `SPEC.md` desta entrega define na seção 6 dela ("Funcionalidades da entrega"); só esses entram na lista. Um SP de entrega anterior citado de passagem, por exemplo dentro de um CP ("Comportamentos protegidos"), nunca entra. Cada um aparece numa tarefa TA ou na seção "Fora deste plano" com o motivo. Preencha a seção "Cobertura".
2. Confira que toda tarefa tem as três etiquetas e que as ondas respeitam a regra. O que estiver incerto vira serial, com o motivo anotado.
3. A situação do plano é sempre `rascunho` ao sair deste modo.

### 5. Modo rascunho (ou sem interação)

No modo rascunho, ou se não for possível conversar, gere o `PLANO.md` inteiro como rascunho a partir da `SPEC.md`, do `PRODUCT.md` e do código que as tarefas vão tocar, sem invocar o writing-plans e seguindo as regras da seção 3: sem inventar decisão, escolha que dependeria de conversa fica `a definir`, as TA seguem a numeração contínua (D67, lendo os outros `PLANO.md`), as etiquetas e as ondas são montadas normalmente (na dúvida, serial) e a cobertura é preenchida. Informe no final que a conversa real é recomendada e a aprovação é obrigatória.

## Modo aprovar

1. Leia o `PLANO.md` da pasta da entrega. Se não existir, informe e pare.
2. Refaça a conferência: cobertura dos SP pela regra da seção 4 (só os da seção 6 da SPEC), as três etiquetas em toda tarefa, ondas conforme a regra. Liste o que encontrar, mais os itens `a definir`.
3. Pergunte se o usuário quer ajustar ou aprovar assim mesmo.
4. Só com um "sim" explícito: mude "Situação" para `aprovado` e preencha "Aprovado em" com a data de hoje; no índice, mude a situação da entrega para `dev` e a data de atualização. Não mude mais nada. Sem interação, não aprove: informe e pare.

## Limites

Não escreva código de produto, não execute tarefa nenhuma do plano, não instale nada e não faça commit.
