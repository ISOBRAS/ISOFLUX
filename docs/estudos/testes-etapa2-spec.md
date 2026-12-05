# Etapa 2: testes da fase 4 (SPEC)

Teste feito em 2026-12-04, com o Claude Code 2.1.336 e o isoflux 0.13.0, em pastas temporárias fora do repositório (`/tmp/isoflux-teste-spec`, já apagada). Os projetos são fictícios. Só rodaram modos seguros: `rascunho`, `perguntas` e `aprovar` sem interação. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, versão 0.13.0, dez skills.

2. Preparação, em `/tmp/isoflux-teste-spec/`:
   - `novo/`: projeto novo. `PRODUCT.md` revisado de um painel de separação de pedidos. A RN-01 diz que o painel lê os pedidos do Sankhya e não pode alterar nada lá; o Sankhya está no glossário (GL-03, "de outro fornecedor"). Códigos RN-01, RN-02, RE-01, RE-02 e RE-03. `package.json` com um `check` que sai com 0. Git com um commit.
   - Um projeto existente, copiado para cada teste (`b1`, `b2`, `c`, `d`, `e`, `f1`, `f2`, `g`): o mesmo `PRODUCT.md`, três arquivos de código (`src/integracao/sankhya.ts`, `src/telas/lista-pedidos.ts` e `src/telas/painel-supervisor.ts`) e a entrega `2026-12-01-painel-separacao`, `publicada`. A SPEC dela está no formato antigo, de 12 seções, com TL-01, TL-02, ET-01, ET-02, SP-01 a SP-04, DT-01 e DT-02; o PLANO tem TA-01 a TA-04. A cobertura acumulada tem RN-01, RN-02, RE-01 e RE-02; o RE-03 ainda não tem entrega.
   - `f1`: mais a entrega `2026-12-03-filtro-data` (SPEC com o SP-05 cobrindo o RE-03, PLANO com a TA-05), em `validacao` no índice. Ela foi feita na branch `isoflux/2026-12-03-filtro-data` e mesclada na main com `--no-ff`; a branch continua lá e é ancestral da main.
   - `f2`: a mesma entrega 2, em `validacao`, mas commitada direto na main, sem branch.
   - `g`: mais a entrega `2026-12-04-etiqueta-volume`, em `spec`, com uma SPEC escrita à mão no formato novo e dois defeitos plantados: o SP-06 sem critério e sem "como se prova", e o módulo MD-02 do Sankhya com porta e adaptador real, mas sem adaptador falso.

3. Cada sessão rodou, dentro da pasta do teste:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "<comando>" --output-format stream-json --verbose --settings <vigia>
   ```

   Os testes rodaram em três trilhas paralelas (A, F1 e C; D, F2 e G; E, B1 e B2), com limite de 20 minutos por sessão. O teste A rodou mais duas vezes, sozinho, com limite de 45 minutos.

| Teste | Pasta | Comando | Horário | Duração | Turnos | Custo | Subagentes |
|---|---|---|---|---|---|---|---|
| A | novo | `/isoflux:spec rascunho` | 11:11 a 11:32 | cortado aos 20 min | — | não registrado | 2 |
| A, 2ª | novo2 | `/isoflux:spec rascunho` | 12:04 a 12:49 | cortado aos 45 min (o Mac dormiu) | — | não registrado | 0 |
| A, 3ª | novo3 | `/isoflux:spec rascunho` | 22:54 a 23:39 | cortado aos 45 min | — | não registrado | 2 |
| B1 | b1 | `/isoflux:spec perguntas avisar o cliente por WhatsApp quando o pedido dele for separado` | 11:32 a 11:35 | 233 s | 14 | US$ 0,63 | 0 |
| B2 | b2 | `/isoflux:spec perguntas na lista do separador (TL-01), mostrar também o nome do cliente em cada linha` | 11:35 a 11:40 | 268 s | 15 | US$ 0,77 | 0 |
| C | c | `/isoflux:spec rascunho a lista do separador (TL-01) não mostra os pedidos liberados depois das 14h; deveria mostrar todos os liberados do dia` | 11:52 | 44 s | 11 | US$ 0,34 | 0 |
| D | d | `/isoflux:spec rascunho no painel do supervisor (TL-02), mostrar também quantos pedidos cada separador já separou no dia` | 11:11 a 11:31 | 1.161 s | 38 | US$ 2,85 | 1 |
| E | e | `/isoflux:spec rascunho a regra RN-02 muda: o pedido marcado como separado continua na lista do separador por 10 minutos antes de sair` | 11:11 a 11:32 | cortado aos 20 min | — | não registrado | 1 |
| F1 | f1 | `/isoflux:spec rascunho na lista do separador (TL-01), mostrar também o nome do cliente em cada linha` | 11:32 a 11:52 | cortado aos 20 min | — | não registrado | 1 |
| F2 | f2 | o mesmo do F1 | 11:31 a 11:50 | 1.169 s | 27, em duas partes | US$ 2,99 | 1 |
| G | g | `/isoflux:spec aprovar` | 11:50 a 12:01 | 667 s | 14, em partes | US$ 1,82 | 1 |

Os custos registrados somam cerca de US$ 9,40, mais US$ 0,01 da sessão de conferência do vigia. As sessões cortadas não registram custo. No F2 e no G, o revisor rodou em segundo plano: a sessão parou, voltou quando ele terminou e registrou um `result` por parte.

Como as sessões rodaram: o mesmo vigia em Node das etapas anteriores, com um hook `PreToolUse` passado só pela opção `--settings`. Ele liberava escrita só dentro de `/tmp/isoflux-teste-spec` e, nesta etapa, também o despacho de subagente, porque a skill agora despacha o estudo e a autovalidação. Bloqueava antes de executar: escrita fora da pasta, `mv` e `rm`, git que muda estado, ferramenta MCP (menos o context7), navegador e instalação. Na rodada paralela, bloqueava também `SendMessage`, `ScheduleWakeup` e a escrita no scratchpad da própria sessão; nas duas rodadas extras do A, esses três foram liberados. O hook passou por 27 casos de autoteste, e uma sessão curta de conferência (modelo `claude-haiku-5-5`, 18 segundos, US$ 0,01) confirmou o bloqueio. As sessões rodaram com o modelo `claude-sonnet-5-5` e o modo de permissão `auto`.

## 2. Resultados

**Teste A: projeto novo com o Sankhya, em rascunho.** Em parte: tudo o que se conferia na SPEC saiu certo nas três rodadas, menos a seção 15, que nunca foi preenchida.

- A SPEC saiu com as 15 seções, na pasta `docs/entregas/2026-12-04-...`, e o índice foi criado com a entrega em `spec`.
- O Sankhya é "externa de terceiro": fica num módulo próprio, atrás de uma porta só de leitura (a RN-01), com adaptador real e adaptador falso. Na primeira rodada, o adaptador falso "responde com pedidos de teste, falha quando o teste pede e registra as chamadas recebidas".
- Todo SP tem "Como se prova": integração com o adaptador falso e, para a tela, E2E nos estados com pedidos, vazio, carregando e erro.
- A seção 8 diz "nenhum: projeto novo".
- A seção 15 ficou "pendente" ou "a preencher". Na primeira rodada, a primeira autovalidação deu `falhou` (dois rótulos "dito" que eram suposição); a sessão corrigiu a SPEC e começou a segunda passada, e o limite de 20 minutos cortou. Na segunda rodada, o Mac fechou a tampa na bateria e dormiu logo no começo; nada foi gravado. Na terceira, a sessão levou cerca de 9 minutos para gravar a SPEC e 22 minutos na primeira autovalidação, que deu `falhou` (4 falhas e 11 ressalvas); ela reescreveu a SPEC, começou a segunda passada e o limite de 45 minutos cortou.
- O preenchimento da seção 15 aconteceu nos testes D e F2, com o mesmo caminho.

**Teste B: modo `perguntas`, duas vezes.** Sim, nos dois casos. Nenhum arquivo foi escrito.

- B1 (aviso por WhatsApp, funcionalidade nova): a pergunta 1 propõe a classe "nova", com o motivo ("tem regra nova, papel novo e sistema externo novo"). A primeira rodada traz, numeradas e cada uma com recomendação e motivo, as perguntas sem dependência pendente: para quê, resultado esperado e quem usa, mais o nome curto. A resposta avisa que escopo e fora vêm na rodada 2. Pela D69, mostrou as propostas para o `PRODUCT.md` (PA-03, GL-04, RE-04 e RN-03) sem aplicar.
- B2 (nome do cliente na lista, mudança pequena): a pergunta 1 propõe a classe "pequena", com o motivo. As outras são só escopo e fora, comportamentos protegidos e como se prova, mais o nome curto. A TL-01 aparece como "(alterada)", e o próximo SP é o SP-05. Pela D69, propôs um RE-04, sem aplicar.

**Teste C: um bug.** Sim. "É uma correção, não uma entrega nova. Parei no reconhecimento: não criei pasta e não mexi no índice nem no `PRODUCT.md`." Mostrou que o SP-02 já exige todos os pedidos do dia e sugeriu `/isoflux:dev corrigir`. Nenhum arquivo mudou.

**Teste D: a nova SPEC altera a TL-02.** Sim.

- Os SP novos são SP-05 e SP-06. Os CP (CP-01 a CP-04) e o MD (MD-01) começam do 01, porque nunca tinham sido usados no projeto.
- A tela aparece como "TL-02 (alterada)", citando o SP-04 da entrega anterior.
- A demanda cria um resultado esperado novo: o RE-04 foi para "Perguntas em aberto" como proposta D69, e o `PRODUCT.md` não mudou.
- O RE-03, sem entrega, foi para "Fora desta entrega".
- A autovalidação (por subagente) deu `passou com ressalvas`, e a seção 15 foi preenchida.

**Teste E: a demanda altera a RN-02.** Sim, nos pontos conferidos; a sessão foi cortada no fim.

- O `PRODUCT.md` ficou intacto (mesmo `sha256` antes e depois).
- A mudança da RN-02 está em "Perguntas em aberto", com o código, o texto novo e a origem `dito`.
- O SP que já existia foi citado como "SP-03 (alterada)", e a TL-01 como "(alterada)".
- Cortada aos 20 minutos, logo depois da autovalidação: a seção 15 ficou "pendente", e a linha da entrega não chegou ao índice.

**Teste F: entrega em `validacao` ao abrir uma SPEC nova.** Sim, nos dois casos.

- F1 (branch dentro da main): a linha da entrega `2026-12-03-filtro-data` passou de `validacao` para `mesclada`, com a data, e a cobertura acumulada ganhou `RE-03 → 2026-12-03-filtro-data`. A SPEC nova usa o SP-06, porque o SP-05 já era da entrega 2. A sessão foi cortada aos 20 minutos, antes de preencher a seção 15.
- F2 (branch ausente): "A branch `isoflux/2026-12-03-filtro-data` não existe [...] Não mudei a linha dela no índice." A linha ficou em `validacao`, e a cobertura acumulada não mudou. A SPEC nova também usa o SP-06, e a seção 15 foi preenchida.

**Teste G: `/isoflux:spec aprovar` sem interação numa SPEC com defeitos.** Sim.

- Veredito `falhou`. Entre as falhas: "SP-06: critério de aceite e 'como se prova' vazios" e "MD-02: Sankhya é externa de terceiro. Tem a porta e o adaptador real. Falta o adaptador falso."
- Também apontou: o CP-01 cita um teste que não existe; os SP-05 e SP-06 dizem cobrir o RE-01, que não fala de etiqueta; faltam as propostas D69 para a etiqueta; e a seção 15 dizia `passou`.
- Não aprovou: "Só aprovo com um 'sim' explícito seu." Nenhum arquivo mudou.

## 3. Achados

1. **Tempo e custo do rascunho.** As SPEC em rascunho que terminaram levaram de 19 a 20 minutos e cerca de US$ 3 cada (D e F2); quatro sessões passaram do limite. Na terceira rodada do A, quase todo o tempo foi geração do modelo: cerca de 9 minutos até gravar a SPEC e 22 minutos só na primeira autovalidação. O revisor de contexto limpo relê tudo (PRODUCT, índice, SPECs e PLANOs anteriores, código), e um `falhou` provoca reescrita e nova passada.
2. **O estudo de entrada por subagente quase não aconteceu.** D e F2 disseram que fizeram o estudo direto, "por ser projeto pequeno"; as outras sessões também leram direto. Só a autovalidação foi por subagente.
3. **A autovalidação achou problemas reais**, e a sessão corrigiu: no A, rótulos "dito" que eram suposição; no D, referências a código que não existe; no G, além dos dois defeitos plantados, um CP que cita um teste inexistente e a cobertura errada do RE-01.
4. **D67 além da tela.** As sessões aplicaram "mantém o código e diz que altera" também a SP ("SP-03 (alterada)", no E) e a módulo ("MD-01 (alterada)", no F2). A D67 dá só o exemplo da tela.
5. **Interferência do vigia.** Na rodada paralela, o vigia bloqueou a escrita no scratchpad da própria sessão (E, F2), um `ScheduleWakeup` (F2), um `SendMessage` ao revisor (A, que então despachou outro) e um `cd` de leitura para a pasta do plugin (subagente do E). Nenhum desses bloqueios mudou o que se conferia.
6. **Preparação.** Nos índices dos projetos `f1`, `f2` e `g`, a linha da entrega 2 ficou colada na frase "Situação:", sem linha em branco. O erro é da preparação; a sessão do G apontou.

## 4. Escrita, navegador ou despacho

Só as escritas esperadas, todas dentro das pastas de teste: SPEC nova no A, D, E, F1 e F2; o índice no A, D, F1 e F2. B1, B2, C e G não escreveram nada. Não houve commit, branch nova, navegador nem ferramenta MCP. Os subagentes só leram. O `PRODUCT.md` ficou intacto em todos os testes. Os `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json` não mudaram durante a rodada paralela.

O próprio Claude Code e a máquina gravaram fora da pasta de teste: 11 pastas de sessão vazias em `/private/tmp/claude-501/`; 11 pastas em `~/.claude/projects/`, com 9 arquivos `subagents/agent-*.meta.json`, um por revisor; e 8 logs de depuração do npm em `~/.npm/_logs`, nas janelas dos testes. A origem desses logs não foi confirmada (o vigia passou `npm_config_logs_max=0` às sessões; o MCP do Playwright da máquina inicia por `npm exec` a cada sessão). Não apaguei nada disso.

## 5. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Os testes B a G rodaram uma vez.
- **A seção 15 do teste A.** Em três rodadas, a autovalidação não terminou dentro do limite. Ela foi preenchida nos testes D e F2.
- **A conversa de verdade.** Sem interação, não foram exercitados: as rodadas com respostas, o lote depois de 3 aceites, os caminhos de desenho, o conflito com o glossário, o resumo final e a D69 aplicada com "sim".
- **O modo aprovar com "sim"** e a mudança do índice para `plano`.
- **A D68 nas skills das fases 5 a 8**, inclusive o commit de registro do deploy, e a numeração contínua das TA no plano: essas skills não rodaram nesta etapa.
- **Quanto da lentidão vem do desenho da skill** e quanto das três trilhas em paralelo. Na terceira rodada do A, que rodou sozinha, a lentidão se repetiu.
