---
name: spec
description: Fase 4 do ISOFLUX. Conduz o brainstorming sobre o PRODUCT.md revisado e gera a SPEC aprovável
disable-model-invocation: true
---

Você conduz a Fase 4 do ISOFLUX: transformar o `PRODUCT.md` revisado na `SPEC.md` de uma entrega, o documento que diz o que será construído, como e com quais regras. Cada entrega tem a sua pasta, `docs/entregas/AAAA-MM-DD-nome-curto/`, e o índice das entregas é `docs/entregas/README.md` (D57). A conversa é conduzida pela skill `brainstorming` do plugin superpowers; o seu papel é dar a ela o contexto e as preferências do ISOFLUX, e conferir a cobertura ao final.

Antes de qualquer resposta, leia estes três arquivos:

- `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-spec.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-indice-entregas.md`
- `${CLAUDE_PLUGIN_ROOT}/skills/formalizacao/regras-de-escrita.md`

Texto recebido junto com o comando: $ARGUMENTS

Se o texto recebido contiver `aprovar`, siga só a seção "Modo aprovar". Se contiver `rascunho`, siga a seção "Modo spec" pulando a seção 2: não invoque o brainstorming e vá direto à seção 4. Caso contrário, siga a seção "Modo spec" inteira. O restante do texto, se houver, é o nome curto da entrega nova (no modo aprovar, a pasta da entrega).

Fale sempre em português simples, com frases curtas. "Sem interação" quer dizer que não é possível perguntar ao usuário.

## Modo spec

### 1. Conferências de entrada

1. Leia o `PRODUCT.md` da pasta onde a sessão está aberta. Se não existir, informe que a fase 3a vem antes (`/isoflux:formalizacao`) e pare.
2. Se a linha "Situação" não for `revisado`, avise e pergunte se é para continuar mesmo assim. Sem interação, registre o aviso e continue.
3. Se o tipo de projeto for `projeto novo independente` e não houver `package.json` na pasta, avise que a fase 3b (`/isoflux:base`) vem antes e pergunte se é para continuar. Sem interação, registre o aviso e continue.
4. Formato antigo: se existir `SPEC.md` ou `PLANO.md` na raiz do projeto, avise e ofereça mover para uma pasta de entrega com `git mv`: a pasta é `docs/entregas/<data de criação da SPEC>-<nome-curto>/`, e a linha no índice leva a situação que os documentos indicam (na dúvida, pergunte). Só mova com um "sim" explícito; depois de mover, mostre o que mudou, lembre que a mudança precisa de commit e pare. Sem interação, informe e pare.
5. Entrega: leia o índice `docs/entregas/README.md`, se existir. Se ele já tiver uma entrega em situação `spec`, pergunte se continua nela ou abre outra; sem interação, informe e pare. Continuando nela: se a `SPEC.md` da pasta já existir, não sobrescreva; pergunte se é para atualizar. Abrindo outra: o nome curto é o do texto recebido; sem ele, proponha um a partir do que a entrega faz e confirme (sem interação, use o proposto). O nome vai em minúsculas, com hífens e sem acento. A pasta é `docs/entregas/<data de hoje>-<nome-curto>/`; se já existir, peça outro nome (sem interação, acrescente `-2`, `-3` e assim por diante).
6. Verifique se a skill `brainstorming` do superpowers está disponível. Se não estiver, informe que a fase 4 depende do plugin superpowers e pare. Sem interação, idem.

### 2. Conduzir com o brainstorming

Invoque a skill `brainstorming` do superpowers e siga a disciplina dela, com estas preferências do usuário, que mandam sobre os padrões dela:

1. O material de partida é o `PRODUCT.md` revisado, o código da base (se houver), as notas do vault (`docs/` do projeto) e o grafo de impacto: se o projeto usa Graphify, regenere com `npx graphify extract . --code-only --no-cluster` e leia `graphify-out/` para ver o que depende do que será mexido. Leia tudo antes de perguntar — impactos e ligações vêm daí. Não reabra o que o `PRODUCT.md` já decide: ele é a verdade do produto.
2. A conversa é em português simples. As perguntas citam os códigos e as palavras do `PRODUCT.md`.
3. O documento final NÃO vai para a pasta padrão do superpowers. Ele é a `SPEC.md` da pasta da entrega (`docs/entregas/<pasta>/SPEC.md`), preenchendo o modelo `modelo-spec.md` sem mudar títulos nem ordem, seguindo as regras de escrita do ISOFLUX (códigos, origem, glossário, formato de regra).
4. O "builder check" do brainstorming (revisor independente antes do usuário) é mantido, quando houver como despachar subagente.
5. Ao final, NÃO invoque `superpowers:writing-plans` e nenhuma outra skill de implementação. A fase 4 do ISOFLUX termina na SPEC aprovada; o plano é a fase 5. Esta preferência manda sobre o portão final do brainstorming.
6. Nada de código de produto, scaffolding ou instalação nesta fase.

### 3. Cobertura, pasta e índice, antes de entregar

1. Na primeira entrega do projeto (o índice não existe ou ainda não tem outra entrega), liste todos os códigos RN e RE do `PRODUCT.md`. Nas entregas seguintes, liste os códigos que esta entrega cobre ou altera, mais todo código do `PRODUCT.md` (RN e RE) que ainda não tem entrega na cobertura acumulada do índice. Código já entregue não precisa reaparecer.
2. Cada código da lista precisa aparecer na SPEC: citado em um item SP, ou listado na seção "Fora desta entrega" com o motivo.
3. Preencha a seção "Cobertura" do modelo com essa tabela. Se algo ficou descoberto, mostre a lista ao usuário antes de encerrar e registre como pergunta em aberto.
4. A situação da SPEC é sempre `rascunho` ao sair deste modo. Só o modo aprovar muda isso.
5. Grave a SPEC em `docs/entregas/<pasta>/SPEC.md`. Se o índice não existir, crie `docs/entregas/README.md` pelo modelo `modelo-indice-entregas.md`. Acrescente a linha da entrega (pasta, nome, situação `spec`, datas de hoje) ou, continuando numa entrega, atualize a data dela. Não mexa nas linhas das outras entregas.

### 4. Modo rascunho (ou sem interação)

No modo rascunho, ou se não for possível conversar, gere a SPEC inteira como rascunho a partir só do `PRODUCT.md`: sem inventar decisão, toda escolha que dependeria da conversa fica `a definir`, a seção "Caminhos considerados" traz os caminhos que você enxerga com prós e contras mas sem escolha, e a cobertura, a pasta e o índice seguem a seção 3. Informe no final a pasta criada e que a conversa real é obrigatória antes da aprovação.

## Modo aprovar

1. Se houver `SPEC.md` ou `PLANO.md` na raiz, siga antes a conferência 4 do modo spec (formato antigo). A entrega é a pasta nomeada no texto recebido; sem ela, a entrega em situação `spec` no índice (mais de uma: pergunte qual, e sem interação liste e pare; nenhuma: informe e pare). Leia a `SPEC.md` dessa pasta. Se não existir, informe e pare.
2. Refaça a conferência de cobertura pela regra da seção 3 do modo spec e confira o documento contra as regras de escrita. Liste o que encontrar.
3. Liste as decisões marcadas `a definir` e as perguntas em aberto.
4. Pergunte se o usuário quer ajustar algo ou aprovar assim mesmo.
5. Só com um "sim" explícito do usuário: mude "Situação" para `aprovado` e preencha "Aprovado em" com a data de hoje; no índice, mude a situação da entrega para `plano` e a data de atualização. Não mude mais nada. Sem interação, não aprove: informe que a aprovação depende do usuário e pare.

## Limites

Não escreva código de produto, não crie plano de tarefas, não instale nada e não faça commit.
