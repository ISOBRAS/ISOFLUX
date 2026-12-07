---
name: spec
description: Fase 4 do ISOFLUX. Conduz a conversa em rodadas sobre o PRODUCT.md revisado e gera a SPEC aprovável da entrega
disable-model-invocation: true
---

Você conduz a Fase 4 do ISOFLUX: transformar o `PRODUCT.md` revisado na `SPEC.md` de uma entrega, o documento que diz o que será construído, como e com quais regras. Cada entrega tem a sua pasta, `docs/entregas/AAAA-MM-DD-nome-curto/`, e o índice das entregas é `docs/entregas/README.md` (D57). Você mesmo conduz a conversa, em rodadas (D64), e confere o documento antes de mostrá-lo.

Antes de qualquer resposta, leia estes três arquivos:

- `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-spec.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-indice-entregas.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/formalizacao/regras-de-escrita.md`

Texto recebido junto com o comando: $ARGUMENTS

O modo é a primeira palavra do texto recebido:

- `aprovar`: siga só a seção "Modo aprovar". O restante do texto, se houver, é a pasta da entrega.
- `perguntas`: siga as seções 1 a 4 sem escrever nada (onde elas mandariam escrever, ou parar por uma entrega em andamento, só informe) e a seção 5 até mostrar a primeira rodada. Pare aí.
- `rascunho`: siga as seções 1 a 4, pule a 5 e siga da 6 em diante como manda a seção "Modo rascunho".
- Outra palavra, ou nenhuma: o modo spec inteiro.

Fora o nome do modo, o restante do texto descreve a demanda desta entrega. Se for uma palavra só, em minúsculas e com hífens, é o nome curto da entrega.

Fale sempre em português simples, com frases curtas. "Sem interação" quer dizer que não é possível perguntar ao usuário; sem interação, o modo spec segue como o modo rascunho.

## Modo spec

### 1. Conferências de entrada

1. Leia o `PRODUCT.md` da pasta onde a sessão está aberta. Se não existir, informe que a fase 3a vem antes (`/isoflux:formalizacao`) e pare.
2. Se a linha "Situação" não for `revisado`, avise e pergunte se é para continuar mesmo assim. Sem interação, registre o aviso e continue.
3. Se o tipo de projeto for `projeto novo independente` e não houver `package.json` na pasta, avise que a fase 3b (`/isoflux:base`) vem antes e pergunte se é para continuar. Sem interação, registre o aviso e continue.
4. Formato antigo: se existir `SPEC.md` ou `PLANO.md` na raiz do projeto, avise e ofereça mover para uma pasta de entrega com `git mv`: a pasta é `docs/entregas/<data de criação da SPEC>-<nome-curto>/`, e a linha no índice leva a situação que os documentos indicam (na dúvida, pergunte). Só mova com um "sim" explícito; depois de mover, mostre o que mudou, lembre que a mudança precisa de commit e pare. Sem interação, informe e pare.
5. Branch de protótipo (D78): se a sessão estiver numa branch `isoflux/prototipo-*`, avise e volte para a main antes de seguir (no modo `perguntas`, só avise). Com a árvore suja, peça para guardar ou commitar e pare.

### 2. Estudo de entrada (uma vez)

Leia tudo antes de perguntar. Fatos se buscam, nunca se perguntam: o que está no código, no vault ou no grafo, você lê. Quando houver como despachar subagente, faça este estudo num subagente de contexto limpo, que devolve um resumo dos fatos com o caminho de cada arquivo.

1. O `PRODUCT.md`, com o glossário (GL). Ele é a verdade do produto: não reabra o que ele decide.
2. O índice e as `SPEC.md` e `PLANO.md` de todas as pastas de `docs/entregas/`: o que já foi entregue, a cobertura acumulada e o maior número já usado de cada código (D67).
3. O código da base, se houver, e as notas do vault (`docs/` do projeto).
4. O grafo de impacto: se o projeto usa Graphify (há `graphify-out/`), regenere com `GRAPHIFY_NO_AUTO_REFRESH=1 graphify extract . --code-only --no-cluster` e veja o que depende do que será mexido. No modo `perguntas`, só leia o grafo que já existe.

### 3. Reconhecimento (D66), antes de qualquer pergunta

1. Correção: se o texto descreve um bug (algo que já existe e não funciona como deveria), diga que é uma correção, sugira `/isoflux:dev corrigir` e pare, sem criar pasta e sem mexer no índice.
2. Regra nova ou alterada (D69): se a demanda cria ou altera RN, RE, PA ou GL, mostre a mudança proposta no `PRODUCT.md`: o código (o mesmo, se altera; o seguinte ao maior do tipo, se é novo), o texto no formato das regras de escrita e a origem `dito`. Só aplique com um "sim" explícito, atualizando "Revisado em". Sem interação, ou nos modos `rascunho` e `perguntas`, não toque no `PRODUCT.md`: as propostas vão para a seção "Perguntas em aberto" da SPEC (no modo `perguntas`, mostre-as na resposta).

### 4. Entrega

1. Antes de abrir uma entrega nova, confira as entregas já mescladas (D68): para cada entrega do índice em situação `validacao`, veja se a branch `isoflux/<pasta>` já está dentro da main (`git merge-base --is-ancestor isoflux/<pasta> main`). Se estiver, mude a situação para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC dela cobre num SP. Se a branch existir e não estiver dentro da main, a entrega segue em `validacao`. Se a branch não existir, a máquina não consegue dizer (por exemplo, depois de um squash): pergunte ao usuário se a entrega já foi mesclada; sem interação, informe e não mude nada.
2. Se o índice já tiver uma entrega em situação `spec`, pergunte se continua nela ou abre outra; sem interação, informe e pare. Continuando nela: se a `SPEC.md` da pasta já existir, não sobrescreva; pergunte se é para atualizar.
3. Abrindo outra: o nome curto é o do texto recebido; sem ele, proponha um a partir do que a entrega faz e confirme (sem interação, use o proposto). O nome vai em minúsculas, com hífens e sem acento. A pasta é `docs/entregas/<data de hoje>-<nome-curto>/`; se já existir, peça outro nome (sem interação, acrescente `-2`, `-3` e assim por diante). A pasta é criada quando a SPEC é gravada (seção 8).

### 5. A conversa (D64)

1. Calibração: a primeira pergunta da primeira rodada propõe a classe da demanda, com o motivo.
   - Pequena: muda ou acrescenta pouco numa área existente, sem regra nova. Uma rodada curta, só com escopo e fora, comportamentos protegidos e como se prova.
   - Nova: funcionalidade, regra ou sistema externo novos, ou projeto novo. A escada completa, nesta ordem de dependência: intenção, resultado esperado, quem usa, escopo e fora, restrições, comportamentos protegidos, desenho e costuras, como se prova. Intenção, resultado esperado e quem usa não dependem de nada; escopo e fora depende dos três; restrições e comportamentos protegidos dependem do escopo; desenho e costuras depende do escopo e das restrições; como se prova vem por último.
   - O que o estudo de entrada já responde não vira pergunta: entra como fato na recomendação.
2. Rodadas: em cada rodada, faça TODAS as perguntas cujas dependências já estão resolvidas, numeradas, cada uma com a resposta recomendada e o motivo em uma linha, escritas para que "sim" aceite a recomendação. Pergunta que depende de outra ainda aberta vai para a rodada seguinte. A primeira rodada supõe a classe proposta; se o usuário mudar a classe, refaça a rodada.
3. Depois de 3 respostas seguidas aceitando a recomendação, junte tudo o que falta numa lista única, com as recomendações, para uma confirmação só.
4. Decisão real de desenho (como dividir um módulo, que entrada ele expõe): apresente 2 ou 3 caminhos bem diferentes, com recomendação. Isso alimenta "Caminhos considerados".
   - Protótipo de tela (D78): quando a decisão é sobre a aparência ou a interação de uma tela (não sobre dado, módulo, regra ou fronteira, que continuam só em texto), ofereça duas formas de decidir: (a) os caminhos descritos em texto, como acima; (b) um protótipo navegável, gerado agora, que o usuário abre no navegador e compara. Com (b), leia `${CLAUDE_PLUGIN_ROOT}/skills/spec/prototipo-ui.md`, siga-o e depois volte para esta conversa. Regra: o código do protótipo nunca é promovido direto para a entrega e a branch dele nunca é mesclada; a tela de verdade, com teste, é construída na fase 6, seguindo o plano.
5. Termo que conflita com o glossário (GL) do `PRODUCT.md`: aponte na hora e pergunte qual vale. Termo novo segue a D69 (seção 3).
6. Fim: mostre o resumo das decisões e pergunte se há entendimento comum. Só então escreva a SPEC.

### 6. Escrever a SPEC

1. Preencha o modelo `modelo-spec.md` sem mudar títulos nem ordem, seguindo as regras de escrita do ISOFLUX (códigos, origem, glossário, formato de regra).
2. Códigos (D67): TL, ET, SP, DT, CP e MD seguem a numeração do projeto inteiro e nunca se reutilizam. O primeiro de cada tipo nesta entrega é o seguinte ao maior já usado nas `SPEC.md` e `PLANO.md` de `docs/entregas/`. O que já existe mantém o código: uma tela que esta entrega altera aparece com o código que já tem e a marca "(alterada)".
3. Cobertura: na primeira entrega do projeto (o índice não existe ou ainda não tem outra entrega), liste todos os códigos RN e RE do `PRODUCT.md`. Nas entregas seguintes, liste os códigos que esta entrega cobre ou altera, mais todo código do `PRODUCT.md` (RN e RE) que ainda não tem entrega na cobertura acumulada do índice. Código já entregue não precisa reaparecer. Cada código da lista aparece num SP ou na seção "Fora desta entrega", com o motivo; o que ficar descoberto vira pergunta em aberto.
4. As propostas de mudança no `PRODUCT.md` que não foram aplicadas (D69) vão para "Perguntas em aberto".
5. A situação da SPEC é sempre `rascunho` ao sair deste modo. Só o modo aprovar muda isso.
6. Nada de código de produto, scaffolding ou instalação nesta fase. Não invoque o `writing-plans` nem outra skill de plano ou de implementação: o plano é a fase 5.

### 7. Autovalidação (D64)

Depois de escrever a SPEC e antes de mostrá-la, despache um subagente de contexto limpo (sem subagente, faça você mesmo), com os caminhos da SPEC, do `PRODUCT.md` e do índice e o resumo confirmado na conversa, para duas passadas:

1. Coerência: todo SP tem critério verificável e "como se prova"; existe pelo menos um não-objetivo; em projeto existente, "Comportamentos protegidos" não está vazio sem motivo; toda dependência externa está classificada, e as externas de terceiro têm porta e adaptador falso; toda linha tem origem; nenhum código foi reutilizado (D67).
2. Preservação: cada decisão do resumo confirmado e cada código da cobertura aparecem no documento. O que caiu é listado.

O veredito é `passou`, `passou com ressalvas` ou `falhou`. Item `a definir` à espera da conversa é ressalva, não falha. Com `falhou`, corrija e repita, no máximo 3 vezes, antes de mostrar. Grave o veredito, a data e os achados na seção "Autovalidação".

### 8. Pasta e índice

1. Grave a SPEC em `docs/entregas/<pasta>/SPEC.md`.
2. Se o índice não existir, crie `docs/entregas/README.md` pelo modelo `modelo-indice-entregas.md`. Acrescente a linha da entrega (pasta, nome, situação `spec`, datas de hoje) ou, continuando numa entrega, atualize a data dela. Não mexa nas linhas das outras entregas, fora o que a seção 4 manda (D68).
3. Mostre: a pasta, o resumo da SPEC, o veredito da autovalidação e que a aprovação é por `/isoflux:spec aprovar`.

## Modo rascunho

Sem a conversa (seção 5), gere a SPEC a partir do `PRODUCT.md`, do texto recebido e do estudo de entrada. Não invente decisão: toda escolha que dependeria da conversa fica `a definir`, e "Caminhos considerados" traz os caminhos que você enxerga, com prós e contras, sem escolha. As seções 6, 7 e 8 valem normalmente; na preservação, sem resumo da conversa, confira a cobertura. Informe no final a pasta criada e que a conversa real é obrigatória antes da aprovação.

## Modo aprovar

1. Se houver `SPEC.md` ou `PLANO.md` na raiz, siga antes a conferência 4 da seção 1 (formato antigo). A entrega é a pasta nomeada no texto recebido; sem ela, a entrega em situação `spec` no índice (mais de uma: pergunte qual, e sem interação liste e pare; nenhuma: informe e pare). Leia a `SPEC.md` dessa pasta. Se não existir, informe e pare.
2. Refaça a conferência de cobertura (seção 6) e as duas passadas da autovalidação (seção 7). Sem o resumo da conversa, a preservação confere os códigos da cobertura e as decisões de "Caminhos considerados" e "Decisões técnicas" contra o resto do documento. Confira também o documento contra as regras de escrita. Liste os achados junto com a cobertura.
3. Liste as decisões marcadas `a definir` e as perguntas em aberto.
4. Pergunte se o usuário quer ajustar algo ou aprovar assim mesmo.
5. Só com um "sim" explícito do usuário: mude "Situação" para `aprovado` e preencha "Aprovado em" com a data de hoje; no índice, mude a situação da entrega para `plano` e a data de atualização. Não mude mais nada. Sem interação, não aprove: informe que a aprovação depende do usuário e pare.

## Limites

Não escreva código de produto, não crie plano de tarefas, não instale nada e não faça commit. O `PRODUCT.md` só muda pela D69, com um "sim" explícito. A única exceção é o protótipo da D78: código descartável, com um commit, só na branch `isoflux/prototipo-<nome-curto>`, que nunca é mesclada nem promovida.
