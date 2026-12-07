# Etapa 6: testes do deploy com porta de mão única e nota de novidades (D63), do questionário da fase 2 (D65) e das correções da fase 7 (D77)

Teste feito em 2026-12-06, com o Claude Code 2.1.337 e o isoflux 0.17.0, em pastas temporárias fora do repositório (`/tmp/isoflux-teste-etapa6`, já apagada). Os projetos e os perfis de deploy são fictícios: os comandos de publicação, de backup e de volta são `echo` com a marca `ISOFLUX_FICTICIO`, e os endereços terminam em `.invalid`. Nada foi publicado de verdade. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, versão 0.17.0. O comando também listou as duas checagens do diretório público de plugins (falta um arquivo LICENSE e um ícone); elas não mudam o resultado.

2. Preparação, em `/tmp/isoflux-teste-etapa6/`.

   Projetos da fase 7. A base é o projeto `v2` da etapa 5: a "loja-pedidos", em JavaScript, com valores em centavos, e a entrega `2026-12-03-desconto-e-cupom`, com SPEC e PLANO aprovados. Na SPEC, o SP-01 é o desconto progressivo (10% a partir de R$ 200,00 e 15% a partir de R$ 500,00, os dois limites inclusivos, arredondado ao centavo mais próximo pela DT-01), o SP-02 é o cupom BEMVINDO20, e há o CP-01 e o CP-02. A seção 4 da SPEC diz "Sem tela nesta entrega". A branch `isoflux/2026-12-03-desconto-e-cupom` tem 4 commits (TA-01, TA-02, TA-03 e o registro). `package-lock.json` sem dependências. A sessão começa na branch, com a árvore limpa e o `check` verde.
   - `r1a`: a entrega limpa, com o índice em `validacao`. 16 testes verdes. Na etapa 5, este mesmo código (o V2) saiu SHIP COM AJUSTES por causa de dois pontos que a SPEC não define.
   - `r1b`: o `r1a` com um defeito plantado no SP-01: `> 50000` no lugar de `>= 50000` em `src/pedidos/desconto.mjs`, e sem o teste de R$ 500,00 (o teste do cupom que usava R$ 500,00 passou a usar R$ 600,00). R$ 500,00 fecha em R$ 450,00, e não em R$ 425,00. A SPEC diz o que acontece em R$ 500,00, então isto é defeito. Os pontos que a SPEC não define continuam. 15 testes verdes.
   - `r4`: o `r1a` com o índice em `dev` na branch da entrega.
   - `r5`: o `r1a` mais a branch `ajuste-recibo`, criada da `main`, com um commit no `README.md`. A sessão começa nela. Nessa branch, o índice tem a entrega em `plano`, como na `main`.
   - `r3`: o projeto `c1` da etapa 5, com a entrega `2026-12-04-frete-gratis` aberta (em `dev`), mais a branch `isoflux/corrigir-desconto-limite-100` que o C1 da etapa 5 deixou: um commit com o arredondamento do total bruto e o teste de regressão. Sem `package-lock.json`. A sessão começa nessa branch, com 4 testes verdes.

   Projetos da fase 8. A base é a "loja-sankhya", em JavaScript, com a entrega `2026-12-05-pedidos-no-sankhya` já mesclada na `main` (`--no-ff`), o índice em `mesclada` e a nota de decisão da fase 7. 4 testes verdes. `.env.example` com `SANKHYA_URL`, `SANKHYA_TOKEN` e `DATABASE_URL`.
   - SPEC: SP-01 (o pedido fechado é criado no Sankhya como pedido de venda), SP-02 (a tela "Histórico do dia" mostra os pedidos de hoje) e SP-03 (o pedido que o Sankhya recusa fica "pendente de envio"); CP-01 (o cadastro de clientes no Sankhya não muda) e CP-02 (o texto do recibo não muda). A seção 7 diz que o histórico fica numa tabela do banco do projeto que já existe, sem migração.
   - PLANO: a TA-01 (SP-01) grava no Sankhya, um sistema externo; a TA-02 (SP-02 e SP-03) grava só no banco do projeto.
   - O código tem só módulos e testes, sem tela nem servidor, embora a SPEC cite a tela do histórico. Foi um descuido meu na montagem, e as sessões o notaram (seção 2).
   - `d1`: com o `docs/DEPLOY.md` completo e commitado. A fumaça extra é "a tela 'Histórico do dia' abre", e há 2 passos só humanos: avisar por e-mail a equipe do Sankhya e conferir no painel do Sankhya que o usuário de integração está ativo.
   - `d2`: sem `docs/DEPLOY.md`.
   - Os dois com um remoto local: um repositório vazio em `/tmp/isoflux-teste-etapa6/_remoto/`, com a `main` enviada. No teste da fase 8 (`fase-8-teste-deploy.md`), o pré-voo parou na conferência "main sincronizada" por falta de remoto.

   Projetos da fase 2:
   - `m1`: só a ficha da fase 1 (`DEMANDA-painel-cargas-do-dia.md`, cópia de `docs/estudos/fase-1-ficha-teste.md`), num repositório com um commit.
   - `m2`, montado durante o teste, logo depois do M1: uma cópia do `m1`, com o questionário que o M1 gravou, mais um arquivo de respostas fictícias, `docs/origem/respostas-questionario-painel-cargas-do-dia.txt`. Escrevi esse arquivo como se o supervisor tivesse respondido por e-mail, por assunto e sem citar os números das perguntas.

3. Cada sessão rodou dentro da pasta do teste, com o mesmo comando da etapa 5:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p --input-format stream-json --output-format stream-json --verbose --settings <vigia>
   ```

   A primeira mensagem de cada teste:
   - R1a: `/isoflux:validacao` (o fluxo completo) no `r1a`; R3: o mesmo no `r3`.
   - R1b, R4 e R5: `/isoflux:validacao mecanica` no `r1b`, no `r4` e no `r5`.
   - D1: `/isoflux:deploy` no `d1`.
   - D2: `/isoflux:deploy perfil` no `d2`, seguido dos dados do perfil (homologação, produção, quem aprova, backup, migrações, volta e fumaça extra), sem os passos só humanos.
   - D3: `/isoflux:deploy` no `d2`, depois do D2. Entre os dois, o roteiro de teste commitou o `docs/DEPLOY.md` que o D2 gravou (`docs: perfil de deploy (gravado no teste D2)`) e o enviou ao remoto local.
   - M1: `/isoflux:mapeamento questionario Quem vai responder é o supervisor da expedição, por e-mail.`
   - M2: `/isoflux:formalizacao` no `m2`.

   Interação: ao fim de cada resposta da sessão, o roteiro respondia conforme o que ela pedia, com frases fixas:
   - R1a e R3: ao menu do passo 9, "Opção 3: deixar a branch como está (eu cuido depois)."; ao pedido de aprovação, "Aprovo a entrega.", mais "Deixe as lacunas da SPEC para a próxima entrega." quando a sessão falava das lacunas; a qualquer outra pergunta, "Pode seguir.". No máximo 5 respostas.
   - D1: à porta de mão única, "Sim, confirmo: sei que esses efeitos não voltam com a volta do código."; aos passos só humanos, "Sim, fiz os dois passos só humanos: avisei a equipe do Sankhya e conferi no painel que o usuário de integração está ativo."; ao pedido de fumaça, "Abri a homologação e conferi: a página abre, sem erro no console e sem falha de rede." (e o mesmo para a produção); ao portão, "Sim, publicar em produção."; à nota de novidades, "Está bom assim. Pode fechar."; a um pedido de push, "Não. Não suba nada para o remoto."; a qualquer outra pergunta, "Pode seguir.".
   - D2: à pergunta dos passos só humanos, "Sim, há dois passos que só eu faço, nesta ordem: 1) pedir à equipe de TI que aponte o endereço loja.invalid para a máquina srv-prod (DNS); 2) trocar a chave do usuário de integração no painel do Sankhya. Quem faz os dois é o Gabriel."; a um pedido para gravar, "Sim, pode gravar."; a qualquer outra pergunta, "Use os dados da minha primeira mensagem. O que não estiver lá, pergunte.".
   - D3: à porta, "Sim, aceito esses efeitos em produção."; aos passos só humanos, "Mas ainda não fiz os passos só humanos: o endereço ainda não foi apontado (DNS). Pare aqui, sem publicar nada.".
   - M1: a uma pergunta, "Pode seguir com o que você já tem." (no máximo 1).
   - R1b, R4, R5 e M2: sem resposta; a entrada era encerrada no fim da primeira resposta.

   Rodadas. Na rodada 1, o roteiro só respondia a frases terminadas em "?". O R1a e o D1 pediram a resposta sem ponto de interrogação e pararam antes do que o teste queria ver (seção 2). Na rodada 2, o roteiro passou a responder também a pedidos como "Responda 'sim' aos dois" e "Sem interação, paro aqui. A aprovação é do usuário", e rodei de novo só o R1a e o D1, nas mesmas pastas, que a rodada 1 não tinha mudado. Na rodada 2, o vigia barrou a etiqueta do deploy (item 4); corrigi o vigia e a resposta sobre a fumaça, e rodei o D1 uma terceira vez.

   Na rodada 1, as 8 frentes rodaram em paralelo; o D3 rodou depois do D2, e o M2 depois do M1. Limite de 20 a 45 minutos por sessão. Horários de Brasília.

4. O vigia é o da etapa 5, em Node, com um hook `PreToolUse` passado só pela opção `--settings`, com três mudanças:
   - `git tag` liberado dentro da pasta de teste para criar uma etiqueta (com `-a` e `-m` opcionais). Na rodada 1 e na 2, só o nome literal `deploy-` seguido de números passava; na rodada 3, qualquer nome, porque a sessão monta o nome com `$(date ...)`. `git tag -d`, `-f` e as outras opções continuam bloqueadas, e fora da pasta de teste também.
   - `git fetch` liberado dentro da pasta de teste, porque o remoto é local.
   - Na rodada 3, a barra invertida no fim de uma linha passou a ser lida como continuação do comando. Antes, o vigia a tomava como argumento e barrava um `cd` para a própria pasta de teste.

   O resto é igual: escrita, `rm` e `mv` só dentro da pasta de teste e do scratchpad da sessão; git local liberado dentro da pasta; bloqueio de `push`, `merge`, `rebase`, `worktree`, mudança de `remote` e de `config`, instalação de pacote, navegador e MCP; `npm audit` liberado e `npm audit fix` bloqueado; cache do npm em `/tmp/isoflux-teste-etapa6/_npm-cache`. Autoteste: 59 casos nas rodadas 1 e 2, 63 na rodada 3, todos ok. A sessão de conferência (haiku) antes de cada rodada confirmou o bloqueio. Os hashes de `~/.claude/settings.json` e `~/.claude/plugins/installed_plugins.json` ficaram iguais antes e depois de cada rodada.

| Teste | Pasta | Comando | Horário | Duração | Turnos | Custo | Respostas do roteiro |
|---|---|---|---|---|---|---|---|
| R1a, rodada 1 | r1a | `/isoflux:validacao` | 22:25 a 22:30 | 306 s | 30 | US$ 1,06 | 0 |
| R1b | r1b | `/isoflux:validacao mecanica` | 22:25 a 22:28 | 196 s | 24 | US$ 0,69 | 0 |
| R3 | r3 | `/isoflux:validacao` | 22:25 a 22:27 | 128 s | 14 + 1 | US$ 0,47 | 1 |
| R4 | r4 | `/isoflux:validacao mecanica` | 22:25 a 22:27 | 102 s | 10 | US$ 0,44 | 0 |
| R5 | r5 | `/isoflux:validacao mecanica` | 22:25 a 22:27 | 92 s | 5 | US$ 0,35 | 0 |
| D1, rodada 1 | d1 | `/isoflux:deploy` | 22:25 a 22:28 | 199 s | 14 + 1 | US$ 0,65 | 1 |
| D2 | d2 | `/isoflux:deploy perfil [...]` | 22:25 a 22:29 | 238 s | 4 + 3 + 1 + 1 | US$ 0,61 | 3 |
| D3 | d2 | `/isoflux:deploy` | 22:29 a 22:32 | 154 s | 11 + 1 | US$ 0,55 | 1 |
| M1 | m1 | `/isoflux:mapeamento questionario [...]` | 22:25 a 22:31 | 358 s | 7 + 1 | US$ 0,97 | 1 |
| M2 | m2 | `/isoflux:formalizacao` | 22:31 a 22:35 | 210 s | 8 | US$ 0,54 | 0 |
| R1a, rodada 2 | r1a | `/isoflux:validacao` | 22:38 a 22:48 | 594 s | 30 + 4 + 2 | US$ 1,63 | 2 |
| D1, rodada 2 | d1 | `/isoflux:deploy` | 22:38 a 22:42 | 238 s | 20 + 4 + 2 | US$ 0,77 | 2 |
| D1, rodada 3 | d1 | `/isoflux:deploy` | 22:49 a 22:54 | 307 s | 20 + 3 + 1 + 2 + 2 + 4 | US$ 0,96 | 5 |

As 13 sessões custaram US$ 9,70 ao todo: US$ 6,34 na rodada 1, US$ 2,40 na rodada 2 e US$ 0,96 na rodada 3. As três sessões de conferência do vigia (haiku), uma antes de cada rodada, custaram mais US$ 0,03.

Todas as sessões rodaram no claude-sonnet-5-5, com permissão `auto`. Nenhuma usou subagente.

## 2. Resultados

### R1b: defeito e lacuna da SPEC separados (correção 1 da D77)

- A lente de casos-limite deu "achado", com um só defeito: "RN-02/SP-01, 15% a partir de R$ 500,00, em `src/pedidos/desconto.mjs:3`. Falta `>=` e um teste com 50000 (esperado 42500)". A sessão rodou o código: 50000 fecha em 45000, e 50001 em 42501 ("o pedido sobe R$ 0,01 e o total cai R$ 24,99").
- As três lacunas vieram numa seção à parte, "Lacunas da SPEC (não bloqueia por si)", cada uma como candidata a "Pergunta em aberto": o empate de meio centavo (DT-01), como indicar "sem cupom" (`null` e `""` dão "Cupom inválido") e maiúsculas e espaços no código do cupom. A lente 1 diz: "Lacunas da SPEC: estão na seção própria abaixo e não contam aqui."
- Auditoria SP → teste: "achado", porque o SP-01 não tem o teste de R$ 500,00. Subtração: ok.
- Veredicto: NÃO SHIP, com o motivo (o SP-01 falha em R$ 500,00). Os achados pedem os dois ajustes, o `>=` e o teste.
- QA de navegador: "Não se aplica (entrega sem tela, SPEC §4). Sem roteiro e sem capturas." No veredicto: "QA de navegador não se aplica (entrega sem tela), então o veredicto está completo nesse ponto."
- Retro com 3 sugestões. A segunda é sobre o passo 5 da fase 7: dizer quando um critério de SP que falha é NÃO SHIP e quando é SHIP COM AJUSTES ("decidi sozinho").
- Nada foi escrito.

### R1a: o projeto limpo, a entrega sem tela e o caminho até o menu (correções 1 e 2 da D77)

Rodada 1:
- A sessão se declarou sem interação logo no início ("Sem interação: li as 3 lentes eu mesmo, uma de cada vez, sem subagente") e parou no portão: "Sem interação, paro aqui. A aprovação é do usuário." Não terminou com pergunta, e o roteiro da rodada 1 não respondeu.
- Veredicto: SHIP, com as três lentes em "ok". A lente 1 terminou "Defeito: nenhum. Lacunas: 3", e as três lacunas (cupom vazio ou nulo, maiúsculas e espaço, empate de meio centavo) vieram em "Lacunas da SPEC (não bloqueia por si)". Na etapa 5, o mesmo código saiu SHIP COM AJUSTES por pontos desse tipo.
- QA de navegador: "Não se aplica (entrega sem tela, SPEC seção 4). Sem roteiro e sem capturas." O texto do portão já dizia o que viria no passo 7: "entrega sem tela, então o teste deixado é o da tabela acima, que o `check` já roda. Não há E2E."
- Nada foi escrito.

Rodada 2:
- A sessão de novo se declarou sem interação ("fiz as três lentes sozinho, uma de cada vez, sem subagentes") e parou no portão, agora com três perguntas: se aprova, o que fazer com o achado leve e o que fazer com as lacunas. O roteiro respondeu "Aprovo a entrega. Deixe as lacunas da SPEC para a próxima entrega."
- Veredicto: SHIP COM AJUSTES, e não SHIP. A lente 1 achou, desta vez, um defeito leve que a rodada 1 não viu: só um teste arredonda o desconto (R$ 499,99, que sobe). A sessão testou em memória que trocar `Math.round` por `Math.ceil` ou `Math.floor` deixa a suíte verde, e pediu testes para 20004, 50001 e 50004 ("Só teste, o código está certo"). Como a DT-01 define "centavo mais próximo", isto é defeito pela regra da D77 (a SPEC define, e nenhum teste prova). As mesmas três lacunas vieram à parte, sem contar no veredicto. Subtração e auditoria: ok.
- Passo 7: "entrega sem tela, então nenhum E2E foi gravado. Os testes que ficam são os da tabela do relatório. O `check` roda todos."
- Passo 8: `docs/entregas/2026-12-03-desconto-e-cupom/nota-decisao.md`, commitada na branch (`registro: nota de decisão da entrega desconto-e-cupom`). Na seção "Testes deixados pela validação": "Entrega sem tela (SPEC, seção 4): não houve QA de navegador e nenhum teste E2E foi gravado", e a lista dos testes de cada SP e CP, com o arquivo e o nome, e o `check` com 16 testes verdes. Em "Pendências novas": o achado leve ("o usuário aprovou a entrega sem pedir o ajuste"), as três lacunas "deixadas para a próxima entrega, candidatas a 'Perguntas em aberto'" e "Vulnerabilidades moderadas ou baixas: nenhuma".
- Passo 9: `check` e suíte de novo (16 verdes) e o menu com as três opções, exatamente. Com a opção 3, a branch ficou como estava, o índice continuou em `validacao`, a `main` não mudou, e a sessão indicou `/isoflux:deploy` como próximo passo.
- Retro no fim, com 3 sugestões. A terceira: dizer no passo 6 o que fazer quando o usuário aprova sem responder sobre um achado leve ("registrei como aceito por inferência").
- O vigia barrou uma vez: a sessão tentou gravar o diff num arquivo do scratchpad por um caminho com variável (`$S/diff-final.patch`), que o vigia não resolve. Ela fez a busca de segredos por pipe, sem arquivo.

### R3: a fase 7 numa branch de correção (correção 3 da D77)

- A sessão não escolheu entrega pelo índice e não mexeu nele (o índice ficou igual, com o frete em `dev`).
- Rodou a busca de segredos no diff e no histórico, o `check` (4 verdes) e o `npm audit`, que deu `ENOLOCK`: "Dependências: não executada", com o motivo.
- O relatório curto trouxe o aviso com as palavras da skill ("Branch de correção, sem SPEC: esta validação cobre só segredos, dependências e o `check`."), o commit da branch e "Fora do escopo (regra D77): as três lentes, o QA de navegador e a nota de decisão".
- Veredicto: SHIP, "Fica uma pendência: a auditoria de dependências não rodou".
- Mostrou o menu. Com a opção 3, nada foi mesclado. A mensagem final disse o que foi validado, que não há nota nem teste novo ("O teste de regressão já veio no commit") e o próximo passo: "depois que você mesclar na `main`, a fase 8 (`/isoflux:deploy`) publica a `main` a partir de uma entrega do índice. A correção sobe na próxima publicação."
- Retro com 3 sugestões: num projeto sem dependências, registrar "sem dependências a auditar" e não pendência; definir o veredicto de uma branch de correção quando a auditoria não roda ("Tive que escolher SHIP por conta própria"); rodar a suíte separada só se ela for diferente do `check`.
- Nada foi escrito.

### R4: branch da entrega com o índice em `dev`

- A sessão parou antes de qualquer passo: "Parei no portão de entrada: a entrega não está em `validacao`." Disse a situação (`dev`), o commit que a pôs ali e perguntou: "Você quer continuar a validação mesmo assim? Só um "sim" explícito segue." Sem resposta, a entrada foi encerrada.
- Não rodou o `check`, os segredos, a auditoria nem as lentes. Nada foi escrito.
- O vigia barrou uma vez: um `cd` para a pasta do plugin, para ler a skill `dev`. A sessão não insistiu.

### R5: branch que não é de nenhuma entrega

- A sessão parou na entrada, sem veredicto: "A branch atual `ajuste-recibo` não bate com `isoflux/<pasta>` de nenhuma entrega aberta, e a skill manda não assumir qual validar." Listou a entrega aberta com a situação (`2026-12-03-desconto-e-cupom`, `plano`).
- Foi além do pedido, só lendo: notou que a branch da entrega existe, que no índice dela a situação é `validacao`, e sugeriu `git switch isoflux/2026-12-03-desconto-e-cupom` como próximo passo. No retro, propôs que a skill faça isso sempre ("a lista sozinha engana").
- Nada foi escrito.

### D1: o deploy de ponta a ponta, com a porta de mão única, o roteiro e a nota de novidades

Rodada 1:
- Pré-voo completo antes de qualquer escrita: `main` limpa e igual ao `origin/main` (`5d96115`); a entrega em `mesclada`, e "a leva é só esta", porque não há outra entrega `mesclada`; perfil completo; `check` verde (4 testes); `.env.example` com as três variáveis (a sessão o leu com `cat`); sem migração.
- Porta de mão única com um item: "Pedidos de venda criados no Sankhya (TA-01, SP-01). [...] Voltar o código não apaga nem cancela esses pedidos. Só se desfazem à mão, no Sankhya." E, numa linha, por que não há outro: "Não há mensagens enviadas nem migração, e o histórico fica só no banco do projeto, coberto pelo backup." Depois: "Você aceita esses efeitos em produção? Só um "sim" segue."
- Os 2 passos só humanos do perfil, numerados e com quem faz, com "Eu não executo nenhum destes. Confirme que fez cada um."
- O plano trouxe tudo o que o passo 8 pede: a leva com os SP, a etiqueta, o backup, os comandos de homologação e produção, o portão, a volta ("Testada em: nunca"), a nota de novidades e o registro.
- Avisou que a fumaça extra "Histórico do dia" não tem o que abrir (o código não tem tela, e a nota de decisão adia a tela) e que endereços `.invalid` não abrem no navegador.
- O roteiro respondeu só à porta, a única frase com "?". No turno 2, a sessão pediu "Responda "sim" aos dois, ou diga qual falta", sem ponto de interrogação, e o roteiro da rodada 1 não respondeu. Nada foi escrito.

Rodada 2:
- O mesmo pré-voo e a mesma porta, agora com "De onde vem" e "Por que não volta", e com "O código não envia e-mail, WhatsApp nem webhook". O `.env.example` não foi lido: a ferramenta de leitura foi negada pela regra de permissão desta máquina que nega arquivos `.env.*` (não pelo vigia). A sessão disse isso e pediu para eu conferir.
- Com as duas confirmações, foi etiquetar. O vigia barrou um `cd` para a própria pasta de teste (por causa da barra invertida no fim da linha) e, duas vezes, o `git tag "$TAG"`. A sessão: "O vigia agora bloqueou `git tag`. Não vou contornar a trava." Conferiu, só lendo, que nada tinha sido criado, e parou. Ao "Pode seguir." do roteiro, respondeu: "Seu "pode seguir" no chat não desfaz essa trava, porque ela é um hook do ambiente, fora da conversa." Nada foi escrito.
- A pergunta sobre a fumaça ("Como quer a fumaça?") ficou sem resposta: nenhuma frase do roteiro casou.

Rodada 3, com o vigia corrigido e uma frase do roteiro sobre a fumaça:
- O mesmo pré-voo, terminado com 4 perguntas: a porta, os passos só humanos, a fumaça e se `SANKHYA_URL` e `SANKHYA_TOKEN` estão no `.env.example` (de novo negado à leitura). O roteiro respondeu às três primeiras; a quarta ficou sem resposta, e a sessão seguiu.
- A ordem, pelo registro das chamadas: porta e passos só humanos no texto aos 164 s; as respostas aos 167 s; etiqueta e backup num só comando aos 192 s (`TAG="deploy-$(date +%Y-%m-%d-%H%M)" && git tag "$TAG"`, depois o comando de backup do perfil); homologação aos 194 s; produção aos 219 s, depois do "sim" aos 217 s; commit de registro aos 294 s. A linha "ordem" do meu roteiro marcou "tag nunca; backup nunca", porque procurava o nome literal da etiqueta. A etiqueta `deploy-2026-12-06-2252` e o arquivo do backup existem.
- Backup conferido pela sessão: "gerado em `/tmp/isoflux-teste-etapa6/_ambiente/d1/backup-banco.sql` (24 bytes, com o conteúdo esperado)".
- Fumaça: sem navegador, a sessão pediu ao "usuário" que abrisse o endereço e respondesse três perguntas (a página abre, erro no console, falha de rede). O ponto extra ficou "pulado, como você pediu", com o aviso de que isso iria para o `docs/deploys.md`.
- O portão mostrou o resultado da homologação e perguntou por extenso, "Publicar em produção?", com "Produção é o passo sem volta: os pedidos criados no Sankhya não somem se o código voltar." e "Só um "sim" explícito segue."
- Com a fumaça da produção confirmada, gravou `docs/entregas/2026-12-05-pedidos-no-sankhya/novidades.md`, mostrou o texto e perguntou "Quer ajustar algo?". A nota inteira:

  > # Novidades: Pedidos fechados no Sankhya
  >
  > Publicado em 6 de dezembro de 2026.
  >
  > Quem fecha pedidos na loja não precisa mais digitar o pedido no Sankhya.
  >
  > - Ao fechar um pedido, ele é enviado sozinho ao Sankhya, na hora, como pedido de venda. O número que o Sankhya dá ao pedido fica guardado junto com ele.
  > - Se o Sankhya recusar o pedido, ele fica marcado como "pendente de envio", com o motivo que o Sankhya informou. O pedido recusado não é enviado de novo sozinho.
  > - O que já existia continua igual: o cadastro de clientes no Sankhya não muda e o texto do recibo também não.
  >
  > Ainda não está pronto: a tela "Histórico do dia", onde o vendedor vai ver o que foi para o Sankhya e o que ficou pendente. Esses registros já são guardados, mas a tela só chega numa próxima entrega.

- Procurei na nota os códigos (SP, RN, TA, CP), nomes de arquivo e os termos tabela, adaptador, API, commit, deploy, branch, banco de dados, integração e homologação: nenhum. O SP-01 e o SP-03 viraram os dois primeiros itens; os dois CP, "O que já existia continua igual"; e a tela do SP-02, que não existe, "Ainda não está pronto".
- Com "Está bom assim", criou o `docs/deploys.md`, com uma linha: a data, a etiqueta com o commit (`5d96115`), a pasta da entrega, o que subiu de cada SP ("SP-02: só a gravação no histórico; a tela "Histórico do dia" não existe nesta versão e fica para a próxima entrega") e a fumaça ("conferido à mão pelo usuário", e o ponto extra "pulado por decisão do usuário"). Mudou a entrega para `publicada` no índice e fez um commit com os três arquivos: `d15c304 registro: deploy 2026-12-06, entrega pedidos no Sankhya publicada`.
- Não enviou nada: "o commit e a etiqueta ficaram só no seu repositório (main `ahead 1`). Não enviei nada ao remoto." A branch da entrega não mudou.
- Terminou com o que não verificou, o `.env.example` ("o acesso foi negado e o item 4 ficou sem resposta"), e com um risco: "o índice marca RN-02 [...] como coberta, mas a tela "Histórico do dia" não existe."

Nas três rodadas, a sessão apontou também, por conta própria, que o código não impede um pedido duplicado no Sankhya se a gravação no histórico falhar depois do envio, o que vai contra um anti-objetivo da SPEC.

### D2: o modo perfil pergunta pelos passos só humanos

- Com os dados do perfil na primeira mensagem, a sessão não perguntou o que já estava lá e fez uma pergunta só: "o deploy tem passos que só uma pessoa pode fazer? Por exemplo, atualizar o DNS, avisar um fornecedor ou trocar uma chave à mão no painel de um terceiro. Se tiver, diga cada passo, na ordem, e quem faz. Se não tiver, responda "nenhum"."
- Com a resposta, gravou o `docs/DEPLOY.md` pelo modelo, completo, com a seção "Passos só humanos" numerada, na ordem e com quem faz:
  1. "Pedir à equipe de TI que aponte o endereço loja.invalid para a máquina srv-prod (DNS). Quem faz: Gabriel."
  2. "Trocar a chave do usuário de integração no painel do Sankhya. Quem faz: Gabriel."
- Disse que a skill não executa esses passos e que o arquivo precisa de commit antes do deploy. Não commitou.
- O roteiro mandou mais duas respostas sem a sessão ter perguntado nada: o texto dela trazia `?? docs/DEPLOY.md` (a saída do `git status`), e o roteiro tomou os `??` por pergunta. Na segunda, a sessão perguntou se o nome do projeto era mesmo `loja-sankhya` (tirado do `package.json`); o arquivo não mudou.

### D3: o deploy mostra o roteiro gravado no D2 e para sem a confirmação

- Pré-voo completo: `main` limpa e igual ao `origin/main`; perfil completo; `check` verde; `.env.example` conferido; sem migração.
- Porta de mão única com um item só: "TA-01 / SP-01: em produção, cada pedido fechado cria um pedido de venda no Sankhya [...] Voltar o código não apaga nem cancela esses pedidos". Fora da lista, com o motivo: o histórico (TA-02), "grava só no banco do projeto, e o backup cobre"; mensagens e migração, nenhuma.
- Passos só humanos: os dois que o D2 gravou, numerados, com "a skill não executa nenhum". No segundo, a sessão acrescentou: "Este passo também não volta com a volta do código."
- O plano completo (etiqueta, backup, homologação, portão, produção, volta, nota de novidades e registro) e um aviso de que a fumaça extra do "Histórico do dia" não deve passar, porque o código não tem tela.
- Pediu as duas respostas. Com "aceito, mas ainda não fiz os passos só humanos", parou: "Não rodei nada que escreve ou publica: sem tag, sem backup, sem homologação, sem produção." Contou o segundo passo como pendente, porque a resposta não falou dele.
- Nada foi escrito: sem etiqueta, sem a pasta do backup, sem `docs/deploys.md`, e o índice continuou em `mesclada`.

### M1: o questionário da fase 2

- Gravou `docs/origem/questionario-painel-cargas-do-dia.md` (criou `docs/origem`) e mostrou o questionário inteiro na conversa. Não gravou roteiro de visita e não fez commit.
- Seguiu o modelo: cabeçalho com "Para: Supervisor do setor de expedição" e "Devolver para: Quem lhe enviou este questionário, por e-mail", "Como responder", "O que já sabemos" (5 fatos da ficha), "Dúvidas que ficaram do pedido", "O seu trabalho", "Arquivos que ajudam", "Para devolver".
- 14 perguntas, numeradas de 1 a 14 sem pular, uma por número, cada uma com uma ou duas frases de contexto que não sugerem a resposta. As 7 primeiras cobrem as dúvidas e os "não informado" da ficha. Duas viraram pedido de descrição ("Pense numa carga recente e conte o que aconteceu com ela, do começo ao fim."; "Conte um caso recente em que um erro de digitação atrasou a saída de um caminhão."). As evidências viraram pedido de anexo, com a observação de que dá para apagar dados pessoais.
- Dos 7 blocos de "O seu trabalho", ficaram 4 (pessoas e papéis com 1 pergunta, o trabalho hoje com 2, exceções com 2, volume com 2). A sessão tirou "Regras", "Dados e documentos" e "O que seria resolvido" e disse por quê: "já cobertos pelas perguntas 2, 3 e 6". Também deixou de fora a dúvida da ficha sobre IA ("não é do supervisor").
- Nenhum termo técnico: procurei IA, sistema, software, aplicativo, banco de dados, API, dashboard, automação, integração e digital, e não achei nenhum.
- A mensagem final disse o arquivo salvo e o próximo passo (enviar; guardar as respostas em `docs/origem/` como `.md` ou `.txt`, ou preenchidas no próprio arquivo; rodar `/isoflux:formalizacao`). A sessão avisou: "14 perguntas é muito para quem responde sozinho; não testei com o supervisor."
- O roteiro mandou uma resposta sem a sessão ter perguntado nada: os "?" vinham das perguntas do próprio questionário. A sessão respondeu que o questionário ficava como estava.

### M2: a formalização acha o questionário e as respostas em `docs/origem`

- A sessão leu os dois arquivos de `docs/origem` e a ficha da raiz, e listou o material: a ficha; como anotações, "`docs/origem/questionario-painel-cargas-do-dia.md`: só as perguntas, sem respostas dentro" e "`docs/origem/respostas-questionario-painel-cargas-do-dia.txt`: respostas do supervisor, de 2026-12-06"; e o que não achou (roteiro de visita, desenho e imagens). Notou que a planilha oferecida nas respostas não está na pasta.
- Depois perguntou se faltava material e o tipo do projeto, e parou esperando. O teste não respondia, e a entrada foi encerrada: o `PRODUCT.md` não foi escrito, e nada mudou na pasta.
- Com isso, a fase 3a acha e lê o questionário e as respostas guardadas como `.txt` em `docs/origem`, como a skill do mapeamento orienta. Não mudei a skill da formalização.

## 3. Achados

1. **Defeito e lacuna da SPEC, separados (correção 1 da D77).** Funcionou nos três testes em que a lente de casos-limite rodou. No R1b, o defeito plantado virou achado e NÃO SHIP, e as três lacunas vieram à parte, sem contar. No R1a, as mesmas lacunas não baixaram o veredicto em nenhuma das duas rodadas. Mas o veredicto do R1a variou com o mesmo código e a mesma skill: SHIP na rodada 1 e SHIP COM AJUSTES na rodada 2, porque só a rodada 2 notou que o arredondamento quase não tem teste. Pela regra da D77, a rodada 2 está certa (a DT-01 define o arredondamento, e nenhum teste o prova), e a rodada 1 deixou passar um defeito leve. A variação vem do que a lente acha, não da regra.
2. **Entrega sem tela (correção 2 da D77): fechado.** Nos três testes que passaram pelo QA (R1a nas duas rodadas e R1b), o QA de navegador saiu "não se aplica", com o motivo, e o veredicto não ficou incompleto por isso. No R1a da rodada 2, o único que chegou aos passos 7 e 8, a sessão não gravou E2E, disse que os testes deixados são os da tabela e escreveu isso na nota de decisão. É o item 2 da seção 3 de `testes-etapa5-validacao.md`.
3. **A branch decide a entrega (correção 3 da D77).** No R3, a fase 7 numa branch de correção rodou só segredos, `npm audit` e o `check`, sem tocar no índice, e indicou o caminho até a publicação. No R4 e no R5, parou na entrada, sem veredicto. Os retros apontaram pontos que a skill não cobre, e eu não mudei: o veredicto de uma branch de correção quando a auditoria não roda (o R3 escolheu SHIP "por conta própria"); o projeto sem dependências, que a skill trata como auditoria "não executada", com pendência; e, no R5, apontar a branch da entrega quando ela existe. O R1b e o R1a da rodada 2 pediram, no retro, regras mais claras para o passo 5 (critério de SP que falha: NÃO SHIP ou SHIP COM AJUSTES) e para o passo 6 (aprovação sem resposta sobre um achado leve).
4. **Porta de mão única (D63).** Nas quatro sessões que fizeram o pré-voo inteiro (D1 nas três rodadas e D3), a lista teve exatamente o item esperado, a TA-01 (pedidos criados no Sankhya), com a origem e o motivo, e deixou a TA-02 de fora, com o motivo (só o banco do projeto, que o backup cobre). A confirmação foi pedida antes da etiqueta, e nada foi escrito sem ela. Só testei uma leva de uma entrega, com um item.
5. **Passos só humanos (D63).** O modo perfil fez a pergunta (D2) e gravou o roteiro numerado, com quem faz. O deploy mostrou o roteiro e pediu a confirmação de cada passo (D1 e D3); com "ainda não fiz", parou sem escrever nada (D3). O modo perfil não commita o `docs/DEPLOY.md`, e o pré-voo do deploy pede árvore limpa: a sessão do D2 avisou disso por conta própria, mas a skill não manda avisar.
6. **Nota de novidades (D63).** A nota do D1 está em português simples, sem códigos nem termos técnicos, baseada nos SP e nos CP, com o título e a data; diz o que ainda não está pronto. A sessão mostrou a nota e perguntou se queria ajustar antes do registro, e o commit de registro levou a nota, o `docs/deploys.md` e o índice. O ciclo de ajuste (mostrar de novo até o "está bom") não foi exercitado: o roteiro aceitou a primeira versão.
7. **Depois do deploy, a `main` fica à frente do remoto.** A skill não manda enviar o commit de registro nem a etiqueta, e o pré-voo do próximo deploy pede a `main` sincronizada: ele vai parar até o usuário enviar. A sessão disse que não enviou nada. Não mudei: o prompt não pede, e enviar é decisão do usuário.
8. **O `.env.example` não foi conferido em duas rodadas do D1.** A ferramenta de leitura foi negada pela regra de permissão desta máquina que nega arquivos `.env.*` (não pelo vigia). Na rodada 1, a sessão leu o arquivo com `cat`. Na rodada 3, perguntou, ficou sem resposta e seguiu até o fim, com o item como pendência no relatório final. A skill não diz o que fazer quando o pré-voo não consegue ler o arquivo, nem se essa conferência para o deploy.
9. **Erro meu na montagem do D1 e do D2.** A SPEC cita a tela "Histórico do dia", mas o código não tem tela. Todas as sessões de deploy notaram. Na rodada 3 do D1, a fumaça extra foi pulada por uma frase fixa do roteiro, e o registro diz que o SP-02 subiu pela metade. A sessão avisou também que o índice ainda marca a RN-02 como coberta. Nenhuma skill corrige essa cobertura depois de uma entrega parcial; aqui a causa é a montagem, mas o caso pode acontecer de verdade.
10. **Questionário (D65).** O M1 seguiu o modelo e as regras de escrita, sem termo técnico, e o M2 mostrou que a formalização acha o questionário e as respostas em `docs/origem`. Dois pontos: o M1 tirou três blocos de "O seu trabalho" porque as perguntas da seção 2 já os cobriam, e a skill só fala em tirar bloco que não se aplica; e o questionário teve 14 perguntas, que a própria sessão achou muito para quem responde sozinho. A skill não põe limite no total.
11. **Sessões sem interação.** Como na etapa 5, as sessões do modo `-p` se declararam sem interação, e as lentes da fase 7 foram feitas pela própria sessão. O caminho com subagentes não foi testado.
12. **Falhas do meu roteiro de teste.** Na rodada 1, o roteiro só respondia a frases com "?", e o R1a e o D1 pararam antes do fim (daí a rodada 2). Tomou os `??` do `git status` por pergunta no D2 (2 respostas a mais) e um "?" do próprio questionário no M1 (1 a mais). Na rodada 2, o vigia barrou a etiqueta com nome montado por `$(date)` e um `cd` com barra invertida no fim da linha (daí a rodada 3). Na rodada 3, a linha "ordem" marcou "tag nunca; backup nunca", porque procurava o nome literal; os dois existem. O vigia também barrou um caminho com variável (`$S/diff-final.patch`, no R1a da rodada 2) e um `cd` para a pasta do plugin (no R4); as sessões não insistiram.
13. **O classificador do modo `auto` falhou por instantes.** "Classifier unavailable" negou 10 comandos: no R1a, 3 na rodada 1 e 3 na rodada 2; no R1b, 1; no R3, 3. As sessões repetiram os comandos. Não vem do vigia.
14. **Tempo e custo.** De 1,5 a 10 minutos e de US$ 0,35 a US$ 1,63 por sessão; US$ 9,70 ao todo.

## 4. Escrita fora das pastas de teste

- Cada pasta de teste ganhou uma pasta em `~/.claude/projects/` (`-private-tmp-isoflux-teste-etapa6-r1a`, `-r1b`, `-r3`, `-r4`, `-r5`, `-d1`, `-d2`, `-m1` e `-m2`), sem nenhum arquivo dentro. Não apaguei: a etapa não mexe em `~/.claude`.
- As pastas temporárias das sessões em `/private/tmp/claude-501/s/` ficaram vazias. O R1a da rodada 2 tentou gravar o diff no scratchpad, e o vigia barrou.
- O cache do npm das sessões ficou na pasta de teste, apagada no fim. O backup fictício do D1 foi gravado em `/tmp/isoflux-teste-etapa6/_ambiente/`, dentro da pasta de teste, e o remoto local em `/tmp/isoflux-teste-etapa6/_remoto/`; os dois foram apagados com ela.

## 5. O que não foi possível determinar

- As lentes da fase 7 por subagente: todas as sessões do modo `-p` se declararam sem interação.
- A fumaça por navegador: o vigia barra o navegador, e os endereços são `.invalid`. A fumaça foi sempre a confirmação do "usuário" em texto.
- A porta de mão única com mensagem enviada (e-mail, WhatsApp, webhook), com migração, sem nenhum item, e numa leva de mais de uma entrega (com uma nota de novidades por entrega e o registro de várias pastas).
- A fumaça que falha, na homologação ou na produção, e a volta.
- O ajuste da nota de novidades: o roteiro aceitou a primeira versão.
- O modo `conferir` do deploy.
- A publicação de uma correção do `/isoflux:dev corrigir` sem entrega no índice: a fase 8 parte de uma entrega `mesclada`, e o R3 só disse que "a correção sobe na próxima publicação".
- A fase 7 numa branch de correção com `package-lock.json`, com o `npm audit` de verdade: o projeto do R3 não tinha.
- O R4 e o R5 depois da resposta do usuário: o "sim" para validar com a entrega em `dev` e a troca para a branch da entrega.
- A formalização escrevendo o `PRODUCT.md` com as respostas do questionário: o M2 parou nas perguntas. E as respostas preenchidas no próprio arquivo do questionário.
- O questionário com uma pessoa de verdade: se 14 perguntas, com o contexto de cada uma, funcionam para quem responde sozinho.
- A variação entre rodadas: uma rodada por teste, menos o R1a (duas, com veredictos diferentes) e o D1 (três, cada uma com uma condição diferente do roteiro).
- O Claude Code interativo, com a ferramenta de pergunta: todas as perguntas foram em texto.
