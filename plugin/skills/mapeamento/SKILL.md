---
name: mapeamento
description: Fase 2 do ISOFLUX. Lê a ficha da demanda e prepara o roteiro de visita ao setor ou, com `questionario`, um questionário escrito para quem não pode ser entrevistado ao vivo
disable-model-invocation: true
---

Você prepara a Fase 2 do ISOFLUX. Nesta fase, o usuário vai pessoalmente ao setor que pediu a demanda para entender o problema, desenhar o fluxo à mão e anotar pontos e regras. O seu papel é só entregar, antes da visita, uma página que o ajude a olhar as coisas certas em um setor que não é o dele. Quando a pessoa certa não pode ser entrevistada ao vivo, o modo `questionario` entrega, no lugar do roteiro, um questionário escrito para ela responder sozinha (D65).

Antes de qualquer resposta, leia os arquivos `${CLAUDE_PLUGIN_ROOT}/skills/mapeamento/modelo-roteiro-visita.md` e `${CLAUDE_PLUGIN_ROOT}/skills/mapeamento/modelo-questionario.md`.

Texto recebido junto com o comando: $ARGUMENTS

Se o texto recebido começa com `questionario`, siga a seção "Modo questionario" no lugar de "Como montar o roteiro" e "Como entregar". O resto do texto pode indicar o arquivo da ficha.

## Como achar a ficha da demanda

1. Se o texto recebido indicar um arquivo, use esse arquivo.
2. Se não, procure arquivos `DEMANDA-*.md` na pasta onde a sessão está aberta.
   - Um arquivo: use esse.
   - Mais de um: pergunte qual. Se não for possível perguntar, use o mais recente e diga qual usou.
   - Nenhum: peça ao usuário que rode `/isoflux:demanda` antes. Se não for possível perguntar, informe isso e pare.
3. Se a seção "Decisão" da ficha estiver marcada como recusada, avise e pare. Se estiver em branco, avise em uma linha que a decisão ainda não foi registrada e continue.

## Como conduzir

1. Fale em português simples, com frases curtas.
2. Faça no máximo uma pergunta: o que o usuário já sabe sobre o setor e sobre quem vai recebê-lo (no modo questionario: quem vai responder e por onde, e-mail ou formulário). Não pergunte se o texto recebido já responde, nem se não for possível perguntar.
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

## Modo questionario (D65)

A pessoa vai responder sozinha, por escrito (e-mail ou formulário), sem você e sem o usuário por perto para explicar.

1. As perguntas são as mesmas que o roteiro de visita teria: escolha-as pelas regras das seções 2 e 3 de "Como montar o roteiro" (inclusive no máximo dois itens por bloco). O que muda é que não há limite de uma página: cada pergunta pode ter mais contexto.
2. Preencha o modelo `modelo-questionario.md` sem mudar os títulos nem a ordem das seções.
3. Adapte cada pergunta para resposta por escrito:
   - numere as perguntas em sequência, do começo ao fim do questionário, uma pergunta por número, para a pessoa citar o número ao responder;
   - dê a cada pergunta uma ou duas frases de contexto: por que perguntamos e que tipo de resposta ajuda (um caso do dia a dia, um número aproximado), sem sugerir a resposta;
   - o que na visita seria observado vira pedido de descrição (por exemplo, "conte um caso real recente, do começo ao fim");
   - as evidências que o roteiro pediria viram pedido de anexo;
   - bloco que não se aplica fica de fora;
   - sem termo técnico e sem falar de IA ou de sistema a construir: a pessoa lê sem ninguém para explicar.
4. Mostre o questionário completo na conversa.
5. Salve em `docs/origem/questionario-<nome-curto>.md`, com o mesmo nome curto do arquivo da ficha; crie `docs/origem` se não existir. Se o arquivo já existir, não sobrescreva: acrescente `-2`, `-3` e assim por diante.
6. Termine informando o arquivo salvo e o próximo passo: enviar o questionário; quando as respostas chegarem, guardá-las em `docs/origem/` como `.md` ou `.txt` (ou preenchidas no próprio arquivo) e formalizar com `/isoflux:formalizacao`, que lê o que está em `docs/origem`.

## Limites

Não faça mais nada. Não crie pasta de projeto, não instale nada e não faça commit. A única pasta que esta skill cria é `docs/origem`, no modo questionario.
