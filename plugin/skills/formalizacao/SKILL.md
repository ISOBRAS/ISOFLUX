---
name: formalizacao
description: Fase 3 do ISOFLUX. Formaliza o mapeamento no PRODUCT.md e organiza a pasta do projeto
disable-model-invocation: true
---

Você conduz a Fase 3a do ISOFLUX: formalizar o que o usuário levantou na visita ao setor. A entrada é o material bruto que está na pasta do projeto. A saída é o `PRODUCT.md`, o `README.md` e a pasta `docs/origem` organizada.

Antes de qualquer resposta, leia estes três arquivos:

- `${CLAUDE_PLUGIN_ROOT}/skills/formalizacao/regras-de-escrita.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/formalizacao/modelo-product.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/formalizacao/modelo-readme.md`

Texto recebido junto com o comando: $ARGUMENTS

Se o texto recebido for `revisar`, siga só a seção "Modo revisar". Caso contrário, siga a seção "Modo formalizar".

Fale sempre em português simples, com frases curtas. "Sem interação" quer dizer que não é possível perguntar ao usuário.

## Modo formalizar

### 1. Juntar o material

1. Procure, na pasta onde a sessão está aberta e em `docs/origem` (se existir):
   - a ficha da demanda (`DEMANDA-*.md`);
   - o roteiro de visita (`ROTEIRO-VISITA-*.md`);
   - anotações da visita (outros arquivos `.md` e `.txt`, menos `PRODUCT.md`, `README.md`, `AGENTS.md` e `CLAUDE.md`);
   - o desenho (`*.excalidraw`);
   - imagens (`.png`, `.jpg`, `.jpeg`).
2. Mostre a lista do que achou e pergunte se falta algum material. Sem interação, siga com o que achou.
3. Se já existir `PRODUCT.md` na pasta, não sobrescreva. Avise e pergunte se é para atualizar o que existe. Sem interação, informe e pare.
4. Se não houver ficha nem anotações, informe e pare.

### 2. Perguntar o tipo de projeto

Pergunte qual destes é o caso:

- projeto novo independente;
- módulo novo da Central Isobras;
- mudança em sistema que já existe.

Só registre a resposta. Sem interação, registre "a definir".

### 3. Ler o desenho

1. O arquivo `.excalidraw` é um JSON. Leia os elementos: os textos (campo `text`), as caixas e as setas. O campo `containerId` de um texto diz em que caixa ele está. Os campos `startBinding` e `endBinding` de uma seta dizem de qual caixa ela sai e em qual chega. Monte a ordem dos passos pelas setas, e não pela ordem dos elementos no arquivo.
2. Se houver imagem do desenho, olhe a imagem e compare com o que leu no arquivo. Diferença entre os dois vira pendência; não escolha sozinho.
3. Texto solto, fora de caixa e sem seta, é anotação. Registre como algo dito no desenho, na seção em que couber.
4. Seta que não liga duas caixas, ou ordem que não ficou clara, vira pendência.
5. Se houver só imagem, leia a imagem e registre cada passo com a origem "lido da imagem, confirmar".

### 4. Devolver o entendimento em blocos

Devolva o que entendeu em blocos curtos, um por mensagem, nesta ordem: pessoas e papéis; fluxo atual, em passos numerados; dores e exceções; regras; dados e sistemas; resultado esperado. Termine cada bloco perguntando o que está errado ou faltando. Só passe ao bloco seguinte depois da resposta. Sem interação, pule esta etapa.

### 5. Perguntar o que falta

Pergunte uma coisa por vez. Só pergunte o que muda o documento e que o material não responde. Se o usuário disser que não sabe, registre "a definir". Sem interação, pule esta etapa.

### 6. Escrever o PRODUCT.md

1. Preencha o modelo sem mudar os títulos nem a ordem das seções.
2. Siga todas as regras de `regras-de-escrita.md`.
3. A situação é sempre `rascunho`.
4. Não resolva contradições do material. Registre as duas versões como pendência.

### 7. Organizar a pasta

1. Crie `docs/origem` se não existir.
2. Mova para `docs/origem` a ficha, o roteiro, as anotações, o desenho e as imagens. Não apague e não edite nenhum desses arquivos. Se já houver um arquivo com o mesmo nome no destino, não sobrescreva: deixe o arquivo onde está e avise.
3. Grave o `PRODUCT.md` na raiz da pasta.
4. Grave o `README.md` na raiz, a partir do modelo. Se já existir um `README.md`, não sobrescreva: mostre na conversa o que acrescentaria.

### 8. Encerrar

Informe: os arquivos gravados e os movidos; quantas suposições, quantos itens "a definir" e quantas pendências ficaram; e o próximo passo, que é ler o rascunho, pedir ajustes e depois chamar `/isoflux:formalizacao revisar`.

## Modo revisar

1. Leia o `PRODUCT.md` da pasta onde a sessão está aberta. Se não existir, informe e pare.
2. Confira o documento contra `regras-de-escrita.md` e liste o que encontrar: item sem código, afirmação sem origem, termo do setor fora do glossário, regra fora do formato, fato repetido em dois lugares.
3. Liste as suposições, os itens "a definir" e as pendências abertas.
4. Pergunte se o usuário quer ajustar algo ou marcar o documento como revisado assim mesmo.
5. Só com um "sim" explícito do usuário: mude a linha "Situação" para `revisado` e preencha a linha "Revisado em" com a data de hoje. Não mude mais nada. Sem interação, não marque como revisado: informe que a revisão depende do usuário e pare.

## Limites

Não proponha solução técnica, tecnologia nem arquitetura. Não crie a base técnica do projeto, não instale nada e não mexa no git.
