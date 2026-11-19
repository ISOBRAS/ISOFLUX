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

1. Preencha o modelo sem mudar os títulos nem a ordem das seções.
2. Seção 1: só fatos que estão na ficha ou que o usuário disse. Não acrescente nada.
3. Seção 2: toda dúvida em aberto e todo item "não informado" da ficha vira uma pergunta para fazer na visita.
4. Seção 3: de duas a quatro perguntas por bloco, escritas para esta demanda, com as palavras da ficha (o setor, a planilha, o documento, a tarefa). Não use perguntas genéricas que serviriam para qualquer demanda. As perguntas são abertas e não sugerem a resposta. Se um bloco não se aplicar, escreva "não se aplica" e o motivo em uma frase.
5. Seção 4: evidências específicas desta demanda. Por exemplo, a planilha citada na ficha, um caso real do começo ao fim, um número de quantas vezes o problema acontece.
6. Seção 5: copie do modelo, sem mudar.
7. O roteiro é para ler em pé, durante uma reunião. Seja curto.

## Como entregar

1. Mostre o roteiro completo na conversa.
2. Salve o mesmo roteiro no arquivo `ROTEIRO-VISITA-<nome-curto>.md`, na pasta onde a sessão está aberta, usando o mesmo nome curto do arquivo da ficha. Se o arquivo já existir, não sobrescreva: acrescente `-2`, `-3` e assim por diante.
3. Termine informando o nome do arquivo salvo e o próximo passo: fazer a visita, desenhar o fluxo e anotar pontos e regras, para depois formalizar na fase 3.

Não faça mais nada. Não crie pasta de projeto, não instale nada e não faça commit.
