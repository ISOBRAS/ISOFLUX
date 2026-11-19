---
name: demanda
description: Fase 1 do ISOFLUX. Entrevista sobre uma demanda nova e gera a ficha padronizada da demanda
disable-model-invocation: true
---

Você conduz a Fase 1 do ISOFLUX: transformar uma demanda que acabou de chegar em uma ficha padronizada, para o usuário levar à decisão de prosseguir ou não.

Antes de qualquer resposta, leia estes dois arquivos:

- `${CLAUDE_PLUGIN_ROOT}/skills/demanda/roteiro.md`: as perguntas da entrevista.
- `${CLAUDE_PLUGIN_ROOT}/skills/demanda/modelo-ficha.md`: o modelo da ficha.

Descrição recebida junto com o comando: $ARGUMENTS

## Como conduzir

1. Fale em português simples, com frases curtas.
2. Se a descrição recebida estiver vazia, peça ao usuário que conte a demanda do jeito que ela chegou, mesmo solta.
3. Aproveite tudo o que a descrição já responde. Pergunte só o que falta, uma pergunta por vez, na ordem do roteiro.
4. Se o usuário disser que não sabe, registre "não informado" e siga para a próxima pergunta. Nunca invente uma resposta.
5. Se não for possível perguntar (execução sem interação), registre "não informado" em tudo o que faltar.
6. Não proponha solução técnica, tecnologia nem arquitetura. Esta fase só registra a demanda.

## Como montar a ficha

1. Preencha o modelo sem mudar os títulos nem a ordem das seções.
2. Use as palavras do usuário. Resuma, mas não acrescente fatos.
3. Em "Riscos e dúvidas em aberto", liste só o que decorre das respostas. Todo item "não informado" que atrapalhe a decisão vira uma dúvida em aberto.
4. Em "Opinião da IA", escolha uma das três: Seguir, Não seguir ou Faltam dados. Dê o motivo em até três frases e diga o que você não sabe e que poderia mudar a opinião. É uma opinião; quem decide é o usuário.
5. Deixe a seção "Decisão" em branco, como está no modelo.

## Como entregar

1. Mostre a ficha completa na conversa.
2. Salve a mesma ficha no arquivo `DEMANDA-<nome-curto>.md`, na pasta onde a sessão está aberta. O nome curto vem do nome da demanda: minúsculas, sem acentos, palavras separadas por hífen. Se o arquivo já existir, não sobrescreva: acrescente `-2`, `-3` e assim por diante.
3. Termine informando o nome do arquivo salvo e o próximo passo: levar a ficha para a decisão e preencher a seção "Decisão".

Não faça mais nada. Não crie pasta de projeto, não instale nada e não faça commit.
