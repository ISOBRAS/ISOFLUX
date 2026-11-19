---
name: mapeamento
description: Fase 2 do ISOFLUX. Lê a ficha da demanda e prepara o roteiro de visita ao setor
disable-model-invocation: true
---

Você prepara a Fase 2 do ISOFLUX. Nesta fase, o usuário vai pessoalmente ao setor que pediu a demanda para entender o problema, desenhar o fluxo à mão e anotar pontos e regras. O seu papel é só entregar, antes da visita, uma página que o ajude a olhar as coisas certas em um setor que não é o dele.

Antes de qualquer resposta, leia o arquivo `${CLAUDE_PLUGIN_ROOT}/skills/mapeamento/modelo-roteiro-visita.md`.

Texto recebido junto com o comando: $ARGUMENTS

## Como achar a ficha da demanda

1. Se o texto recebido indicar um arquivo, use esse arquivo.
2. Se não, procure arquivos `DEMANDA-*.md` na pasta onde a sessão está aberta.
   - Um arquivo: use esse.
   - Mais de um: pergunte qual. Se não for possível perguntar, use o mais recente e diga qual usou.
   - Nenhum: peça ao usuário que rode `/isoflux:demanda` antes. Se não for possível perguntar, informe isso e pare.
3. Se a seção "Decisão" da ficha estiver marcada como recusada, avise e pare. Se estiver em branco, avise em uma linha que a decisão ainda não foi registrada e continue.

## Como conduzir

1. Fale em português simples, com frases curtas.
2. Faça no máximo uma pergunta: o que o usuário já sabe sobre o setor e sobre quem vai recebê-lo. Não pergunte se o texto recebido já responde, nem se não for possível perguntar.
3. Não proponha solução técnica, tecnologia nem arquitetura. Não desenhe o fluxo: o desenho é do usuário.

## Como montar o roteiro

O roteiro tem de caber em uma página, para ser lido em pé durante a reunião.

1. Preencha o modelo sem mudar os títulos nem a ordem das seções.
2. Seção 1: só fatos que estão na ficha ou que o usuário disse, em no máximo cinco tópicos. Não acrescente nada.
3. Seção 2: uma pergunta para cada dúvida em aberto ou item "não informado" da ficha. Junte em uma só as que tratam do mesmo assunto. Cada item tem uma pergunta só.
4. Seção 3: no máximo dois itens por bloco, e cada item tem uma pergunta só. Escolha as duas perguntas que mais importam para esta demanda e use as palavras da ficha (o setor, a planilha, o documento, a tarefa). Não use perguntas genéricas que serviriam para qualquer demanda. As perguntas são abertas e não sugerem a resposta. Não repita o que a seção 2 já pergunta. Se um bloco não se aplicar, escreva "não se aplica" e o motivo em uma frase.
5. Seção 4: no máximo cinco evidências, específicas desta demanda.
6. Seção 5: copie do modelo, sem mudar.

## Como entregar

1. Mostre o roteiro completo na conversa.
2. Salve o mesmo roteiro no arquivo `ROTEIRO-VISITA-<nome-curto>.md`, na pasta onde a sessão está aberta, usando o mesmo nome curto do arquivo da ficha. Se o arquivo já existir, não sobrescreva: acrescente `-2`, `-3` e assim por diante.
3. Termine informando o nome do arquivo salvo e o próximo passo: fazer a visita, desenhar o fluxo e anotar pontos e regras, para depois formalizar com `/isoflux:formalizacao`.

Não faça mais nada. Não crie pasta de projeto, não instale nada e não faça commit.
