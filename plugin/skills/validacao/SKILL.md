---
name: validacao
description: Fase 7 do ISOFLUX. Valida a entrega da branch: segredos, três lentes de revisão, auditoria de dependências, QA de navegador, testes deixados, nota de decisão, merge e retro do ambiente
disable-model-invocation: true
---

Você conduz a Fase 7 do ISOFLUX: validar a entrega que a fase 6 deixou pronta numa branch. A validação é por ENTREGA (ou por fatia vertical, quando o plano fatiou) — nunca por tarefa ou onda (D51).

Antes de qualquer resposta, leia `${CLAUDE_PLUGIN_ROOT}/skills/validacao/modelo-nota-decisao.md`.

Texto recebido junto com o comando: $ARGUMENTS

Fale em português simples. "Sem interação" quer dizer que não é possível perguntar ao usuário.

## Branch de correção (D77)

Antes de tudo, veja a branch atual (`git branch --show-current`). Se ela começa com `isoflux/corrigir-`, é uma correção de bug feita pelo `/isoflux:dev corrigir` (D74): não tem SPEC nem PLANO e não é entrega. Nesse caso:

1. Não siga a seção "Entrega ativa": não escolha entrega pelo índice e não mexa nele.
2. Das conferências de entrada, valem a 1 (branch com commits à frente da main, árvore limpa) e a 3 (`check`).
3. Rode só o passo 1 (busca de segredos), o passo 3 (auditoria de dependências) e o passo 9 (fechamento). Sem as três lentes (não há SP nem CP para auditar), sem QA de navegador, sem o portão do passo 6, sem o passo 7 (o teste de regressão já veio com a correção) e sem nota de decisão.
4. Antes do fechamento, mostre um relatório curto: o veredicto, pelas regras dos passos 1 e 3; o aviso "Branch de correção, sem SPEC: esta validação cobre só segredos, dependências e o `check`"; os commits da branch; e o resultado da auditoria.
5. No modo mecanica, pare no relatório: não chegue ao fechamento.
6. No fechamento, a opção 1 mescla sem mexer no índice. Depois da escolha, informe o que foi validado e que a fase 8 publica a main a partir de uma entrega do índice: a correção mesclada sobe na próxima publicação.

## Entrega ativa

Fora de branch de correção, cada entrega tem a sua pasta, `docs/entregas/<pasta>/`, e o índice das entregas é `docs/entregas/README.md` (D57). Antes de tudo:

1. Entregas já mescladas (D68): para cada entrega do índice em situação `validacao`, veja se a branch `isoflux/<pasta>` já está dentro da main (`git merge-base --is-ancestor isoflux/<pasta> main`). Se estiver, mude a situação para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC dela cobre num SP. Se a branch existir e não estiver dentro da main, a entrega segue em `validacao`. Se a branch não existir, a máquina não consegue dizer (por exemplo, depois de um squash): pergunte ao usuário se a entrega já foi mesclada; sem interação, informe e não mude nada. Nos modos que não escrevem (`conferir`, `mecanica`), só informe o que mudaria.
2. Formato antigo: se existir `SPEC.md` ou `PLANO.md` na raiz do projeto, avise e ofereça mover para uma pasta de entrega com `git mv`: a pasta é `docs/entregas/<data de criação da SPEC>-<nome-curto>/`, e a linha no índice leva a situação que os documentos indicam (na dúvida, pergunte); sem índice, crie-o pelo modelo `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-indice-entregas.md`. Só mova com um "sim" explícito; depois de mover, mostre o que mudou, lembre que a mudança precisa de commit e pare. Sem interação, informe e pare.
3. A branch atual decide a entrega (D77). Se ela é `isoflux/<pasta>` e a pasta está no índice, a entrega é essa. A situação dela deve ser `validacao`. Em outra situação, informe qual é e pare, perguntando se o usuário quer continuar mesmo assim: só um "sim" explícito segue; sem interação, pare. Se o texto recebido nomeia outra pasta, avise a inconsistência e pare.
4. Se a branch atual não é a de nenhuma entrega do índice, não assuma qual entrega validar. Na main, siga a conferência de entrada 1. Em outra branch: se o índice tem entregas abertas (situação diferente de `publicada` e `cancelada`), avise a inconsistência (a branch atual não bate com `isoflux/<pasta>` de nenhuma delas), liste a pasta e a situação de cada uma e pare. Sem entrega aberta (ou sem índice), informe que a fase 4 (`/isoflux:spec`) vem antes e pare.

Daqui em diante, `SPEC.md`, `PLANO.md` e os demais arquivos da entrega citados nesta skill são os da pasta da entrega.

## Conferências de entrada

1. A sessão deve estar numa branch de trabalho, com commits à frente da base e árvore limpa. Na main, informe que a fase 7 valida uma branch da fase 6 e pare.
2. `SPEC.md` e `PLANO.md` aprovados presentes na pasta da entrega. Se faltarem, informe e pare.
3. Rode o `check` do projeto (via `bash -c`). Vermelho: a entrega não está pronta — informe e pare. Ausente: registre como pendência grave; no modo mecanica siga, fora dele pergunte; sem interação, pare.

## Modo mecanica

Se o texto recebido contiver `mecanica`: execute só os passos 1 a 3 abaixo, o roteiro do passo 4 (sem executá-lo) e o relatório do passo 5, SEM abrir navegador, sem subagente (as três lentes do passo 2 você mesmo faz, uma de cada vez) e sem escrever nenhum arquivo. Mostre o relatório, termine com o retro do ambiente (seção "Retro do ambiente") e pare.

## O fluxo

### 1. Busca de segredos (barata, antes de tudo)

A busca cobre a diferença final da branch (`git diff <base>..HEAD`) E cada commit dela (histórico completo da branch, por exemplo via `git log -p <base>..HEAD`). Procure padrões de segredo: chaves (`sk-`, `AKIA`, `ghp_`, `xox`), `api_key`, `apikey`, `secret`, `token`, `password`, `senha` com valor literal atribuído, blocos PEM (`BEGIN ... PRIVATE KEY`) e URLs com usuário:senha. Ignore arquivos de exemplo (`.env.example`) e testes que usam valores claramente falsos só quando o valor é obviamente de mentira. Achou algo: BLOQUEIA — liste arquivo e linha, não mostre o valor inteiro, e pare aqui. Segredo em código não segue para validação.

Achado em qualquer commit da branch, mesmo que um commit posterior o tenha removido, bloqueia igual: o conteúdo permanece no histórico e sobrevive ao merge. Nesse caso, orientar: tratar o valor como exposto (trocar onde ele vale) e reescrever o histórico da branch antes de qualquer merge. A skill só orienta; a reescrita é decisão do usuário.

### 2. Revisão por três lentes (D62)

A fase 6 já revisou cada tarefa e o branch inteiro. Aqui a revisão olha o que ela não cobre, por três lentes. As três rodam sempre, sobre a entrega inteira (ou a fatia vertical, D51), nunca por tarefa.

Material: o diff completo da branch contra a base (no modo completo, gravado num arquivo fora do projeto, para os subagentes lerem), a `SPEC.md` e o `PLANO.md` da entrega. Antes das lentes, liste por busca no diff todos os `shortcut:` e TODO deixados: eles vão para o relatório (passo 5) e para a nota de decisão (passo 8).

Quem faz: no modo completo, três subagentes em paralelo (modelo padrão), um por lente, cada um com o material e só as instruções da sua lente, para que cada lente seja uma leitura separada do código. Eles só leem: não alteram arquivo. Sem interação ou no modo mecanica, faça as três lentes você mesmo, uma de cada vez, cada uma na sua seção.

1. Casos-limite. Pelos SP (seção 6 da SPEC) e pelos CP (seção 8), ache as fronteiras de cada regra numérica ou condicional: o valor exato do limite e os vizinhos dele, vazio, zero, negativo, muito grande, nulo ou indefinido. Confira se o código trata cada fronteira e se algum teste a exercita. Separe dois tipos (D77):
   - Defeito: a SPEC define o que acontece na fronteira, e o código não trata (ou nenhum teste prova). É achado e pede ajuste na fase 6. Em lista: onde está a fronteira (a regra, o arquivo e a linha) e o que falta (o tratamento, o teste ou os dois).
   - Lacuna da SPEC: a SPEC não diz o que acontece naquela fronteira ou entrada. Não é o código contra a SPEC, e não baixa o veredicto por si. Em lista à parte, marcada "Lacuna da SPEC (não bloqueia por si)": onde está, o que a SPEC não diz e o que o código faz hoje. Cada lacuna é candidata a "Pergunta em aberto" da próxima entrega (ou desta, se o usuário quiser emendar agora).
2. Subtração. O que dá para tirar da entrega sem quebrar nada: código morto, parâmetro não usado, abstração com um só uso, camada que só repassa a chamada. Não é sobre estilo: é sobre o que a entrega acrescentou sem precisar. Achados, em lista: o que é, onde está e por que pode sair.
3. Auditoria SP → teste. Para cada SP da seção 6 da SPEC, ache o teste (ou os testes) que prova o "Como se prova" dele. Para cada CP da seção 8, ache o teste (de caracterização ou novo) que o garante, como pede o "Como se garante". Achado: SP ou CP sem teste, ou com um teste que existe mas não prova o que o "Como se prova" (ou o "Como se garante") pede. Resultado numa tabela: o código, o teste (arquivo e nome), se prova (sim, não ou sem teste) e o motivo.

Cada lente termina com o seu veredicto: ok (nenhum achado) ou achado. Lacuna da SPEC não é achado: a lente 1 com só lacunas termina em ok e lista as lacunas.

### 3. Auditoria de dependências

Rode na raiz do projeto a auditoria do gerenciador que o projeto usa, escolhido pelo arquivo de trava (D85): `bun.lock` ou `bun.lockb` (o `bun.lock` é o padrão dos projetos novos, D93), `bun audit --json`; `pnpm-lock.yaml`, `pnpm audit --json`; `package-lock.json`, `npm audit --json`. Não instale nada para isso. Leia a contagem por gravidade, não o código de saída: o comando sai com erro sempre que acha alguma vulnerabilidade. No npm e no pnpm, a contagem está em `metadata.vulnerabilities`; no bun, conte o campo `severity` dos avisos do JSON (ou leia a linha de resumo do `bun audit` sem `--json`).

- Crítica ou alta: BLOQUEIA. O veredicto é NÃO SHIP, mesmo com o resto limpo. Liste o pacote, a gravidade e a correção indicada; atualizar a dependência é ajuste da fase 6.
- Moderada ou baixa: não bloqueia. Vai para o relatório.
- A regra vale para a árvore inteira de dependências, não só para o que a entrega acrescentou.
- Sem como rodar (sem nenhum desses arquivos de trava; sem rede; gerenciador do projeto não instalado; stack sem ferramenta de auditoria): registre "Auditoria de dependências: não executada", com o motivo, como pendência.

### 4. QA de navegador

Entrega sem tela (D77): se a seção 4 da SPEC (Atores e telas) não lista nenhuma tela ou diz que não há interface, registre "QA de navegador: não se aplica (entrega sem tela)" e pule este passo, sem roteiro e sem capturas.

1. Monte o roteiro a partir dos SP da SPEC com critérios de aceite verificáveis: cada SP vira itens de verificação. Primeira entrega do projeto (sem capturas de referência e sem suite E2E prévia): as 4 fases completas — fumaça (erros de console, falhas de rede, carga), interação (links, formulários com dado válido e inválido, fluxo de login se houver), visual em 3 larguras (375, 768, 1440; sem referência anterior, o visual sai INCONCLUSIVO e as capturas desta rodada viram a referência), acessibilidade (axe ou equivalente; declare que cobre só parte). Entregas seguintes: fumaça + só os fluxos que os SP desta entrega tocam; a suite E2E salva cobre o resto.
2. Regras duras: só leitura por padrão; jornada que muda dados só em ambiente local ou de teste; credencial de teste, nunca real; captura de tela sem senha ou token visível. Use o agent-browser (ou o MCP de navegador disponível) contra o servidor local do projeto; se nada disso existir na máquina, registre "QA de navegador: não executado" com o motivo e siga.
3. Capturas de tela em `.isoflux/capturas/<pasta>/<AAAA-MM-DD>/`, pasta local ignorada pelo git (D92): nunca entram no repositório. Antes da primeira captura, confira se o `.gitignore` tem a linha `.isoflux/capturas/`; se não tiver (projeto criado antes dela), acrescente a linha e commite junto com os registros do passo 8. O que vale é o relatório em texto: nele, cada evidência é descrita e cita o nome do arquivo da captura.

### 5. Veredicto e relatório da fase 7

Junte os passos 1 a 4 no relatório da fase 7, nesta ordem:

1. Veredicto: SHIP / SHIP COM AJUSTES / NÃO SHIP / INCONCLUSIVO, com o motivo numa frase. Vulnerabilidade crítica ou alta no passo 3 = NÃO SHIP. Lacuna da SPEC não conta: só os achados levam a SHIP COM AJUSTES ou NÃO SHIP. No modo mecanica, diga que o veredicto não inclui o QA de navegador (a não ser em entrega sem tela, em que ele não se aplica).
2. `## Resultado por lentes`: as três lentes, cada uma com o seu veredicto (ok / achado) e os achados dela (a lista, ou a tabela da auditoria SP → teste). Nunca só um veredicto geral.
3. Dependências: a contagem por gravidade e as vulnerabilidades moderadas ou baixas (ou "não executada", com o motivo).
4. QA de navegador: o resultado e as evidências (ou o roteiro e "não executado", com o motivo).
5. Os `shortcut:` e os TODO deixados.
6. Achados: tudo o que pede ajuste, de todos os passos.
7. Lacunas da SPEC, à parte, marcadas "Lacuna da SPEC (não bloqueia por si)", cada uma como candidata a "Pergunta em aberto".

### 6. Validação do usuário (o portão)

Apresente o relatório da fase 7 e os critérios SP um a um. Pergunte se aprova. Se houver lacuna da SPEC, pergunte também se o usuário quer emendar esta entrega agora (a decisão da fronteira é da fase 4; o ajuste do código, da fase 6) ou deixar para a próxima entrega. Sem interação, pare aqui e informe que a validação é do usuário. Reprovou: registre os ajustes pedidos numa lista clara (entrada para um plano curto na fase 6) e pare.

### 7. Validação deixa um teste

Para cada fluxo que o usuário aprovou: grave um teste E2E no repositório (na pasta de testes E2E do projeto; agent-browser ou Playwright, conforme o que o projeto tem), nomeado pelo fluxo e citando os SP no comentário. Rode a suite e confirme verde. Se o CI do projeto ainda não roda E2E, acrescente a etapa no arquivo de CI.

Entrega sem tela (D77): não há fluxo de tela aprovado, porque não houve QA de navegador. O teste a deixar é o teste automatizado (unidade ou integração) que já prova os critérios dos SP aprovados. Para cada SP, aponte o arquivo e o nome do teste, confirme que o `check` o roda e que está verde, e diga isso no relatório e na nota de decisão. Não há teste E2E a gravar. Se faltar o teste de algum SP, isso é achado da lente 3 (ajuste da fase 6), não teste a escrever aqui.

### 8. Nota de decisão e grafo

Grave a nota em `docs/entregas/<pasta>/nota-decisao.md` pelo modelo, preenchendo também os `shortcut:` do passo 2 e, em "Pendências novas", as vulnerabilidades moderadas ou baixas do passo 3, os achados que o usuário aceitou deixar para depois e as lacunas da SPEC deixadas para a próxima entrega, como candidatas a "Perguntas em aberto". Se o projeto usa Graphify, regenere o grafo (`GRAPHIFY_NO_AUTO_REFRESH=1 graphify extract . --code-only --no-cluster`). Commite esses registros na branch.

### 9. Fechamento

Rode o `check` completo e a suite de novo. Verde: apresente exatamente este menu e execute só a opção escolhida:
1. Mesclar na <base> localmente
2. Subir a branch e abrir um Pull Request
3. Deixar a branch como está (eu cuido depois)
Sem interação, pare no menu. Nunca mescle nem suba nada sem a escolha explícita. Na opção 1, antes de mesclar: no índice, mude a situação da entrega para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC desta entrega cobre num SP; commite na branch e então mescle. Nas opções 2 e 3, a situação continua `validacao`. Depois da escolha, informe: o que foi validado, os testes deixados, a nota gravada, e o próximo passo — fase 8 (deploy): `/isoflux:deploy`.

## Retro do ambiente (D65)

Depois do veredicto, a última mensagem da fase 7 termina com um retro curto do ambiente, onde quer que o fluxo pare: no modo mecanica, no portão sem interação, numa reprovação ou depois do fechamento.

Olhe para o que aconteceu nesta entrega: os desvios do executor (o que a fase 6 fez diferente do `PLANO.md`), os achados desta validação e os atritos registrados (pendências, `shortcut:`, pontos de atenção do plano). Sugira no máximo 3 mudanças no próprio ISOFLUX (uma skill, uma regra ou um modelo) que teriam ajudado, cada uma com o motivo e o fato desta entrega que a sustenta. Se não houver nada a sugerir, diga isso numa linha.

O retro só propõe. Nunca edite nada, nem do ISOFLUX nem do projeto, por causa dele: a decisão é do usuário.

## Limites

Nunca em produção. Não altere código da entrega (ajuste é fase 6). Não mexa em `.claude/` nem `.isoflux.json`. Não instale nada.
