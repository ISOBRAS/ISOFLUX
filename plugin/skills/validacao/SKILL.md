---
name: validacao
description: Fase 7 do ISOFLUX. Valida a entrega da branch: segredos, diff, QA de navegador, testes deixados, nota de decisão e merge
disable-model-invocation: true
---

Você conduz a Fase 7 do ISOFLUX: validar a entrega que a fase 6 deixou pronta numa branch. A validação é por ENTREGA (ou por fatia vertical, quando o plano fatiou) — nunca por tarefa ou onda (D51).

Antes de qualquer resposta, leia `${CLAUDE_PLUGIN_ROOT}/skills/validacao/modelo-nota-decisao.md`.

Texto recebido junto com o comando: $ARGUMENTS

Fale em português simples. "Sem interação" quer dizer que não é possível perguntar ao usuário.

## Entrega ativa

Cada entrega tem a sua pasta, `docs/entregas/<pasta>/`, e o índice das entregas é `docs/entregas/README.md` (D57). Antes de tudo:

1. Entregas já mescladas (D68): para cada entrega do índice em situação `validacao`, veja se a branch `isoflux/<pasta>` já está dentro da main (`git merge-base --is-ancestor isoflux/<pasta> main`). Se estiver, mude a situação para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC dela cobre num SP. Se a branch existir e não estiver dentro da main, a entrega segue em `validacao`. Se a branch não existir, a máquina não consegue dizer (por exemplo, depois de um squash): pergunte ao usuário se a entrega já foi mesclada; sem interação, informe e não mude nada. Nos modos que não escrevem (`conferir`, `mecanica`), só informe o que mudaria.
2. Formato antigo: se existir `SPEC.md` ou `PLANO.md` na raiz do projeto, avise e ofereça mover para uma pasta de entrega com `git mv`: a pasta é `docs/entregas/<data de criação da SPEC>-<nome-curto>/`, e a linha no índice leva a situação que os documentos indicam (na dúvida, pergunte); sem índice, crie-o pelo modelo `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-indice-entregas.md`. Só mova com um "sim" explícito; depois de mover, mostre o que mudou, lembre que a mudança precisa de commit e pare. Sem interação, informe e pare.
3. Se o texto recebido nomeia uma pasta que existe em `docs/entregas/`, use-a.
4. Senão, leia o índice e considere as entregas com situação diferente de `publicada` e `cancelada`: exatamente uma, use-a; nenhuma (ou sem índice), informe que a fase 4 (`/isoflux:spec`) vem antes e pare; mais de uma, pergunte qual (sem interação, liste a pasta e a situação de cada uma e pare).

Daqui em diante, `SPEC.md`, `PLANO.md` e os demais arquivos da entrega citados nesta skill são os da pasta da entrega.

## Conferências de entrada

1. A sessão deve estar numa branch de trabalho, com commits à frente da base e árvore limpa. Na main, informe que a fase 7 valida uma branch da fase 6 e pare.
2. `SPEC.md` e `PLANO.md` aprovados presentes na pasta da entrega. Se faltarem, informe e pare.
3. Rode o `check` do projeto (via `bash -c`). Vermelho: a entrega não está pronta — informe e pare. Ausente: registre como pendência grave; no modo mecanica siga, fora dele pergunte; sem interação, pare.

## Modo mecanica

Se o texto recebido contiver `mecanica`: execute só os passos 1 e 2 abaixo e o roteiro do passo 3, SEM abrir navegador, sem despachar revisor por subagente (faça a revisão do diff você mesmo, resumida) e sem escrever nenhum arquivo. Mostre o resultado e pare.

## O fluxo

### 1. Busca de segredos (barata, antes de tudo)

A busca cobre a diferença final da branch (`git diff <base>..HEAD`) E cada commit dela (histórico completo da branch, por exemplo via `git log -p <base>..HEAD`). Procure padrões de segredo: chaves (`sk-`, `AKIA`, `ghp_`, `xox`), `api_key`, `apikey`, `secret`, `token`, `password`, `senha` com valor literal atribuído, blocos PEM (`BEGIN ... PRIVATE KEY`) e URLs com usuário:senha. Ignore arquivos de exemplo (`.env.example`) e testes que usam valores claramente falsos só quando o valor é obviamente de mentira. Achou algo: BLOQUEIA — liste arquivo e linha, não mostre o valor inteiro, e pare aqui. Segredo em código não segue para validação.

Achado em qualquer commit da branch, mesmo que um commit posterior o tenha removido, bloqueia igual: o conteúdo permanece no histórico e sobrevive ao merge. Nesse caso, orientar: tratar o valor como exposto (trocar onde ele vale) e reescrever o histórico da branch antes de qualquer merge. A skill só orienta; a reescrita é decisão do usuário.

### 2. Revisão do diff da entrega

Gere o diff completo da branch num arquivo e despache um revisor (modelo padrão; sem interação ou no modo mecanica, revise você mesmo) olhando o CONJUNTO: coerência entre as tarefas, código morto, TODO esquecido, `shortcut:` deixados (liste todos), desvio da SPEC. Achados viram lista para o passo 4.

### 3. QA de navegador

1. Monte o roteiro a partir dos SP da SPEC com critérios de aceite verificáveis: cada SP vira itens de verificação. Primeira entrega do projeto (sem capturas de referência e sem suite E2E prévia): as 4 fases completas — fumaça (erros de console, falhas de rede, carga), interação (links, formulários com dado válido e inválido, fluxo de login se houver), visual em 3 larguras (375, 768, 1440; sem referência anterior, o visual sai INCONCLUSIVO e as capturas desta rodada viram a referência), acessibilidade (axe ou equivalente; declare que cobre só parte). Entregas seguintes: fumaça + só os fluxos que os SP desta entrega tocam; a suite E2E salva cobre o resto.
2. Regras duras: só leitura por padrão; jornada que muda dados só em ambiente local ou de teste; credencial de teste, nunca real; captura de tela sem senha ou token visível. Use o agent-browser (ou o MCP de navegador disponível) contra o servidor local do projeto; se nada disso existir na máquina, registre "QA de navegador: não executado" com o motivo e siga.
3. Capturas e evidências em `docs/entregas/<pasta>/validacao/<AAAA-MM-DD>/`. Termine com o veredicto: SHIP / SHIP COM AJUSTES / NÃO SHIP / INCONCLUSIVO, com a lista de achados.

### 4. Validação do usuário (o portão)

Apresente: veredicto, achados dos passos 2 e 3, evidências, e os critérios SP um a um. Pergunte se aprova. Sem interação, pare aqui e informe que a validação é do usuário. Reprovou: registre os ajustes pedidos numa lista clara (entrada para um plano curto na fase 6) e pare.

### 5. Validação deixa um teste

Para cada fluxo que o usuário aprovou: grave um teste E2E no repositório (na pasta de testes E2E do projeto; agent-browser ou Playwright, conforme o que o projeto tem), nomeado pelo fluxo e citando os SP no comentário. Rode a suite e confirme verde. Se o CI do projeto ainda não roda E2E, acrescente a etapa no arquivo de CI.

### 6. Nota de decisão e grafo

Grave a nota em `docs/entregas/<pasta>/nota-decisao.md` pelo modelo, preenchendo também os `shortcut:` do passo 2. Se o projeto usa Graphify, regenere o grafo (`npx graphify extract . --code-only --no-cluster`). Commite esses registros na branch.

### 7. Fechamento

Rode o `check` completo e a suite de novo. Verde: apresente exatamente este menu e execute só a opção escolhida:
1. Mesclar na <base> localmente
2. Subir a branch e abrir um Pull Request
3. Deixar a branch como está (eu cuido depois)
Sem interação, pare no menu. Nunca mescle nem suba nada sem a escolha explícita. Na opção 1, antes de mesclar: no índice, mude a situação da entrega para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC desta entrega cobre num SP; commite na branch e então mescle. Nas opções 2 e 3, a situação continua `validacao`. Depois da escolha, informe: o que foi validado, os testes deixados, a nota gravada, e o próximo passo — fase 8 (deploy): `/isoflux:deploy`.

## Limites

Nunca em produção. Não altere código da entrega (ajuste é fase 6). Não mexa em `.claude/` nem `.isoflux.json`. Não instale nada.
