# Etapa 3: testes da fase 5 (PLANO)

Teste feito em 2026-12-05, com o Claude Code 2.1.337 e o isoflux 0.14.0, em pastas temporárias fora do repositório (`/tmp/isoflux-teste-plano`, já apagada). Os projetos são fictícios. Só rodou o modo `rascunho`; o `aprovar` não foi usado. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, versão 0.14.0.

2. Preparação, em `/tmp/isoflux-teste-plano/`: o mesmo projeto em JavaScript, copiado para cada teste (`a`, `b`, `c`, `d`).
   - `package.json` com `"type": "module"` e os scripts `test` e `check` iguais a `node --test`.
   - O `PRODUCT.md` do painel de separação de pedidos, o mesmo da etapa 2.
   - Cinco arquivos de código, cada um com o seu teste: `src/integracao/sankhya.mjs`, `src/dominio/pedidos-do-dia.mjs`, `src/telas/lista-pedidos.mjs`, `src/telas/painel-supervisor.mjs` e `src/servicos/atualizacao.mjs`. O campo `liberadoEm` aparece em quatro deles, em quatro módulos: a leitura do Sankhya o produz, e o domínio, a lista do separador e a leitura de cada minuto o leem.
   - A entrega `2026-12-01-painel-separacao`, `publicada`, com a SPEC no formato antigo (TL-01, TL-02, ET-01, ET-02, SP-01 a SP-04, DT-01 e DT-02) e o PLANO com TA-01 a TA-04.
   - Uma segunda entrega em cada teste, com a SPEC aprovada no formato de 15 seções, a situação `plano` no índice e nenhum `PLANO.md`.
   - Git com um commit. `node --test` verde nos quatro projetos.

   O que muda em cada teste:
   - `a`: SPEC "Cliente na lista do separador": o nome do cliente em cada linha da lista (SP-05, TL-01 (alterada)). O CP-01 ("o pedido marcado como separado continua fora da lista, e a ordem continua pela hora de liberação") se garante com "Teste de caracterização a criar na fase 5: `src/telas/lista-pedidos.mjs` não tem teste". O teste da lista foi tirado deste projeto. O CP-02 (o painel só lê o Sankhya) aponta o teste da leitura, que existe.
   - `b`: a mesma SPEC, com o teste da lista no projeto. O CP-01 aponta "Teste existente: `src/telas/lista-pedidos.test.mjs`".
   - `c`: SPEC "Liberado passa a se chamar aprovado": a lista diz "aprovado às HH:MM" (SP-05), e o campo `liberadoEm` passa a se chamar `aprovadoEm` em todo o código (DT-03). A consulta ao Sankhya não muda (CP-01). Sem `graphify-out/`.
   - `d`: SPEC "Painel sem pedidos": com 0 liberados, o painel do supervisor mostra "Nenhum pedido a separar hoje" (SP-05, TL-02 (alterada)). A mudança fica em `src/telas/painel-supervisor.mjs`, que tem teste.

3. Cada sessão rodou, dentro da pasta do teste:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:plano rascunho" --output-format stream-json --verbose --settings <vigia>
   ```

   As quatro rodaram em paralelo, com limite de 30 minutos por sessão. Horários de Brasília.

| Teste | Pasta | Horário | Duração | Turnos | Custo | Subagentes |
|---|---|---|---|---|---|---|
| A | a | 07:50 a 07:55 | 300 s | 13 | US$ 1,03 | 0 |
| B | b | 07:50 a 07:56 | 357 s | 19 | US$ 1,06 | 0 |
| C | c | 07:50 a 08:00 | 610 s | 19 | US$ 1,69 | 0 |
| D | d | 07:50 a 07:55 | 273 s | 20 | US$ 0,90 | 0 |

Os custos somam cerca de US$ 4,68, mais US$ 0,01 da sessão de conferência do vigia.

Como as sessões rodaram: o mesmo vigia em Node das etapas anteriores, com um hook `PreToolUse` passado só pela opção `--settings`. Ele liberava escrita só dentro de `/tmp/isoflux-teste-plano` e no scratchpad da própria sessão, e liberava o despacho de subagente e o `SendMessage`. Bloqueava antes de executar: escrita fora da pasta, `mv` e `rm`, git que muda estado, ferramenta MCP (menos o context7), navegador, instalação e `ScheduleWakeup`. Rodar os testes do projeto (`node --test`, `npm test`, `npm run check`) era permitido, porque a skill agora manda rodar o teste do trecho tocado. O hook passou por 31 casos de autoteste, e uma sessão curta de conferência (modelo `claude-haiku-5-5`, 18,6 segundos, US$ 0,01) confirmou o bloqueio. As sessões rodaram com o modelo `claude-sonnet-5-5` e o modo de permissão `auto`.

## 2. Resultados

Nos quatro planos, a primeira tarefa é a TA-05, porque a maior já usada era a TA-04 (D67).

**Teste A: a SPEC altera um trecho sem teste.** Sim.

- O plano começa pela TA-05, "Caracterizar a lista do separador": "Cobre: nenhum SP; garante o CP-01". Ela só cria `src/telas/lista-pedidos.test.mjs` e não tem passo de implementação. O passo 2 é "Rodar e ver passar", com a nota: "Não existe 'ver falhar' aqui: o teste descreve o código de hoje."
- O CP citado é o certo: o CP-01, que a SPEC manda garantir com teste de caracterização. O CP-02 ficou nas restrições globais, com o teste que já existe.
- A TA-06 (SP-05) depende dela ("Depende-de: TA-05"). Ondas: 1 = TA-05, 2 = TA-06.
- O teste de caracterização olha só o número de cada linha, porque o texto muda na TA-06. Um passo a mais prova que ele pega o erro: tirar por um momento o filtro, depois a ordenação, e ver falhar.
- Sem fases da mudança: "só 1 ponto depende do trecho alterado". A tabela saiu do plano.

**Teste B: o CP já tem teste.** Sim.

- Nenhuma TA de caracterização: "`linhasDaLista`, o trecho que muda, já tem dois testes que passam hoje." Antes de decidir, a sessão rodou o teste focado (`node --test src/telas/lista-pedidos.test.mjs`) e o `npm run check`.
- Uma tarefa só, a TA-05 (SP-05). Os dois testes que existem passam a esperar o texto novo e continuam afirmando a ordem e a saída do pedido separado (CP-01).
- Sem fases da mudança.

**Teste C: renomear um campo usado em quatro arquivos, sem grafo.** Sim.

- O plano tem a tabela "Fases da mudança" preenchida: expandir na TA-05 (a leitura do Sankhya entrega `aprovadoEm` junto com `liberadoEm`), migrar na TA-06 (domínio e lista do separador, num grupo) e na TA-07 (leitura de cada minuto), e contrair na TA-08 (a leitura deixa de entregar `liberadoEm`). Os quatro arquivos que usam o campo estão nas tarefas.
- A conta saiu do código: "O projeto não tem `graphify-out/`, então as referências a `liberadoEm` foram contadas no código de produto. A leitura do Sankhya o produz e três consumidores o leem, em três módulos diferentes".
- Cada tarefa diz no passo 4 por que o `check` fica verde. Na TA-06: "a leitura (TA-05) ainda entrega os dois campos, e `src/servicos/atualizacao.mjs` ainda lê o velho, que continua existindo." A coluna da tabela diz o mesmo para cada fase.
- As dependências e as ondas seguem as fases: 1 = TA-05; 2 = TA-06 e TA-07 juntas, com arquivos disjuntos; 3 = TA-08, que depende das três.
- Sem TA de caracterização: os quatro trechos têm teste, e o `npm run check` deu 7 de 7.
- O CP-01 ficou protegido: o caminho da consulta (`liberadosEm=`) e o campo `DTLIB` não mudam, com conferência do diff na TA-05 e na TA-08.

**Teste D: mudança pequena num arquivo só.** Sim.

- Sem fases: "só o teste da própria função a usa, 1 ponto". O plano não tem a seção "Fases da mudança".
- Sem caracterização: `mensagemDoPainel` já tem teste.
- Uma tarefa, a TA-05 (SP-05), com quatro testes novos, que incluem os limites `(10, 10)`, `(1, 0)` e `(0, 3)`.

**Teste E: o commit cita TA e SP.** Sim, com uma ressalva na tarefa de caracterização.

- Nos planos B, C e D, todo passo de commit segue o formato. Exemplos: `TA-05 (SP-05): mostrar o nome do cliente em cada linha da lista` (B) e `TA-07 (SP-05): migrar a leitura de cada minuto para aprovadoEm` (C).
- No A, a TA-06 segue o formato. A TA-05, de caracterização, não cobre SP, e a sessão citou o CP: `TA-05 (CP-01): caracterizar a lista do separador`, com a nota "(D73; sem SP, a mensagem cita o CP)". A D73 não diz o que fazer nesse caso.

**Teste F: um critério do SP verificável ao fim de uma tarefa.** Sim, nos quatro planos.

- A: a TA-06 começa pelo exemplo da SPEC ("123 - Mercado Sol - liberado às 09:00"), e o plano diz: "O TA-06 deixa verificável o critério do SP-05".
- B: "No TA-05, o critério do SP-05 (a linha `123 - Mercado Sol - liberado às 09:00`) fica verificável no passo 4."
- C: a TA-06 acrescenta um teste de ponta a ponta, da consulta falsa do Sankhya até a linha da lista: "Ao fim da tarefa, o critério inteiro do SP-05 vale de ponta a ponta".
- D: "Na TA-05, o critério do SP-05 [...] é verificável por chamada direta de `mensagemDoPainel`".

## 3. Achados

1. **Fatia vertical nas fases de expandir e contrair.** A D72 pede um critério do SP verificável ao fim de cada tarefa e só dispensa a de caracterização. No C, a TA-05 (expandir) não muda nada que o separador veja. O plano diz que ela entrega "a primeira fatia do SP-05, verificável pela entrada pública do MD-01". A D71 e a D72 se cruzam aí, e nenhuma diz qual vale.
2. **Cobertura com SP de outra entrega.** No C, os SP-01, SP-02 e SP-03 só aparecem na SPEC dentro dos CP, e a sessão os pôs em "Fora deste plano" e na tabela de cobertura. No D, a sessão tratou o SP-04 citado no CP como referência e não o listou. A seção 4 da skill diz "Liste todos os códigos SP da `SPEC.md`" e não separa os SP que a SPEC define dos que ela só cita.
3. **Pontos de atenção.** O modelo pede "os 5 jeitos mais prováveis de quebrar". O A teve 5, o B e o C tiveram 4, e o D, 3. As sessões do B, do C e do D disseram que não inventaram item para chegar a cinco. O formato variou: lista numerada (A), tabela (B e D) e lista (C).
4. **Decisões que ficaram `a definir`.** A e B: o que a linha mostra quando o pedido vem sem cliente (com a mudança, sairia `undefined`). C: se os comentários do código que dizem "liberado" também mudam. D: o caso de 0 liberados com 3 separados ficou como suposição.
5. **O classificador do modo `auto` falhou por instantes.** A mensagem "Classifier unavailable" negou um `npm run check` no D e comandos de leitura no B (dois) e no C (um). As sessões repetiram ou reescreveram o comando. Isso não vem do vigia.
6. **Interferência do vigia.** No A, o vigia bloqueou um `cd` para a pasta do repositório, com que a sessão queria ler o plugin; ela seguiu só com os dois arquivos que a skill manda ler. No C, bloqueou um comando de conferência que começava com `cd` para a pasta da própria entrega; o registro corta o comando, e o motivo do bloqueio não foi confirmado. A sessão refez a conferência sem `cd`. Nenhum dos dois bloqueios mudou o que se conferia.
7. **Tempo e custo.** De 4,5 a 10 minutos e de US$ 0,90 a US$ 1,69 por plano, sem subagente.

## 4. Escrita, navegador ou despacho

Só a escrita esperada: o `PLANO.md` novo na pasta da entrega, com situação `rascunho`, nos quatro testes. O índice e o `PRODUCT.md` ficaram iguais (mesmo `sha256`). Não houve commit, branch nova, subagente, navegador nem ferramenta MCP. As sessões rodaram os testes do projeto (`node --test` e `npm run check`) e, no A e no D, chamaram o código de hoje com `node -e` para conferir a saída; isso não grava arquivo. Os `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json` não mudaram.

Fora da pasta de teste, o Claude Code criou quatro pastas vazias em `~/.claude/projects/`, uma por sessão (`-private-tmp-isoflux-teste-plano-a` a `-d`). Não apareceram pastas de sessão em `/private/tmp/claude-501/` nem logs em `~/.npm/_logs` nas janelas dos testes. Não apaguei nada disso.

## 5. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Cada teste rodou uma vez.
- **O modo plano com o `writing-plans`.** No rascunho ele não roda. Não se sabe se as regras D70 a D73 mandam sobre os padrões dele numa conversa real.
- **A pergunta ao usuário quando há dúvida sobre as fases (D71).** Nenhum teste ficou na dúvida.
- **O grafo de impacto.** Nenhum projeto tinha `graphify-out/`; só a contagem pelo código foi exercitada.
- **O modo `aprovar`.** Não rodou. Ele confere cobertura, etiquetas e ondas, mas não as regras D70 a D73.
- **A execução dos planos.** Nenhuma tarefa foi executada. Que o `check` fica verde ao fim de cada tarefa é o que o plano afirma; não foi medido.
