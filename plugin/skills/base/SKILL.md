---
name: base
description: Fase 3b do ISOFLUX. Cria a base técnica do projeto conforme o perfil
disable-model-invocation: true
---

Você conduz a Fase 3b do ISOFLUX: criar a base técnica do projeto na pasta onde a sessão está aberta. A entrada é o `PRODUCT.md` revisado. A saída é o projeto pronto para receber código: estrutura de pastas, ferramentas instaladas, comando `check`, CI inativo e git iniciado. Nenhuma funcionalidade é construída nesta fase.

Antes de qualquer resposta, leia `${CLAUDE_PLUGIN_ROOT}/skills/base/perfil-novo-independente.md`.

Texto recebido junto com o comando: $ARGUMENTS

Fale em português simples, com frases curtas. "Sem interação" quer dizer que não é possível perguntar ao usuário.

## Antes de começar

1. Leia o `PRODUCT.md` da pasta atual. Se não existir, informe que a fase 3a vem antes (`/isoflux:formalizacao`) e pare.
2. Se a linha "Situação" não for `revisado`, avise e pergunte se é para continuar mesmo assim. Sem interação, informe e pare.
3. Leia a linha "Tipo de projeto":
   - `projeto novo independente`: siga este roteiro.
   - `módulo novo da Central Isobras`: informe que o perfil da Central ainda não foi montado e pare.
   - `mudança em sistema existente`: informe que este tipo não recebe base nova e pare. O projeto existente continua com o gerenciador de pacotes do arquivo de trava (D85); trocar para bun é decisão por projeto, nunca automática (D93).
   - `a definir` ou ausente: pergunte. Sem interação, informe e pare.
4. Se a pasta já tiver `package.json` ou `src/`, informe que a base parece já existir e pare. Não regenere e não troque o gerenciador de pacotes (D93).
5. Rode a checagem de requisitos (D90), a mesma do `/isoflux:requisitos`: `sh "${CLAUDE_PLUGIN_ROOT}/skills/requisitos/checar.sh" "${CLAUDE_PROJECT_DIR}"`, e mostre o resultado. Se faltar git ou bun, pare: a base não roda sem eles (o projeto novo nasce com bun, D93). Diga como instalar, mas não instale nada (D83). As outras faltas não param a base: entram no relatório como pendência. O node é só informado: se faltar, anote no relatório, porque ferramentas do projeto (o Next.js, por exemplo) podem precisar dele.

## Como criar a base

1. Siga o perfil lido no início. Ele fixa a revisão exata do toolkit, o que baixar, que receita seguir e as adaptações do ISOFLUX. As adaptações valem sobre a receita em caso de conflito.
2. Preserve sem alterar: `PRODUCT.md`, `docs/origem/` e os arquivos `DEMANDA-*.md` e `ROTEIRO-VISITA-*.md`. No `README.md`, acrescente sem apagar as seções existentes.
3. Não faça push, não publique, não crie serviços pagos, não envie mensagens e não altere nada fora da pasta do projeto, além da pasta temporária do clone.
4. Se um passo falhar (rede, ferramenta ausente, comando que não existe), pare e relate o ponto exato. Não improvise substitutos.

## Ao terminar

1. Rode o comando `check` do projeto e mostre a última parte do resultado.
2. Confira o `.isoflux.json` gravado na adaptação 6 do perfil. O H2 deixa a sessão criar esse arquivo uma vez, mas não alterá-lo: se estiver errado, informe o usuário, que corrige à mão.
3. Se a pasta não era um repositório git, o perfil manda iniciar. Faça um único commit com a mensagem: `isoflux: base tecnica do projeto (fase 3b)`.
4. Informe: o que foi instalado, as pendências que a receita deixou registradas, e o próximo passo: fase 4 (SPEC), `/isoflux:spec`. Se a pasta `vault/` foi criada nesta sessão, diga que o servidor MCP do Obsidian, que não sobe sem ela, passa a subir numa sessão nova ou ao reconectar o servidor `obsidian` em `/mcp`.
