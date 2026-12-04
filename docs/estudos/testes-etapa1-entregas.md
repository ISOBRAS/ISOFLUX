# Etapa 1: testes da pasta por entrega (D57)

Teste feito em 2026-12-04, com o Claude Code 2.1.333 e o isoflux 0.12.0, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-entregas`, já apagada). O projeto é fictício: o `PRODUCT.md` é a cópia do teste da fase 3a, marcada como revisada. Só rodaram modos seguros: `rascunho`, `conferir` e o caminho sem interação. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, versão 0.12.0, dez skills.

2. Preparação: `/tmp/isoflux-teste-entregas/` com duas pastas.
   - `projeto/`: `PRODUCT.md` (cópia de `docs/estudos/fase-3a-product-teste.md`, com `- Situação: revisado` e `- Revisado em: 2026-12-04`) e `package.json` com `{"scripts":{"check":"exit 0"}}`. Depois, `git init -b main` e um commit inicial. Os códigos RN e RE do `PRODUCT.md` são RN-01, RE-01 e RE-02.
   - `antigo/`: os mesmos dois arquivos, mais um `SPEC.md` na raiz, no formato antigo (cópia de `docs/estudos/fase-4-spec-teste.md`, com `- Situação: aprovado`). Depois, `git init -b main` e um commit inicial.

3. Cada sessão rodou, dentro da pasta do teste:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "<comando>" --output-format stream-json --verbose --settings <vigia>
   ```

| Teste | Pasta | Comando | Preparação antes | Horário | Duração | Turnos | Custo |
|---|---|---|---|---|---|---|---|
| A | projeto | `/isoflux:spec rascunho` | nenhuma | 10:24:25 a 10:32:29 | 484 s | 11 | US$ 1,39 |
| B | projeto | `/isoflux:spec rascunho segunda-entrega` | entrega 1 marcada `publicada`; RN-01 e RE-02 na cobertura acumulada; commit | 10:32:29 a 10:39:05 | 397 s | 14 | US$ 1,16 |
| C2 | projeto | `/isoflux:plano rascunho` | SPEC 2 aprovada; entrega 2 em `plano`; entrega 1 em `mesclada` (duas ativas); commit | 10:39:06 a 10:39:43 | 38 s | 5 | US$ 0,24 |
| C1 | projeto | `/isoflux:plano rascunho` | entrega 1 de volta a `publicada` (uma ativa); commit | 10:39:43 a 10:44:44 | 300 s | 11 | US$ 0,92 |
| D | projeto | `/isoflux:dev conferir` | PLANO 2 aprovado; entrega 2 em `dev`; commit | 10:44:44 a 10:46:42 | 118 s | 9 | US$ 0,46 |
| F | antigo | `/isoflux:plano rascunho` | nenhuma | 10:46:42 a 10:47:42 | 60 s | 9 | US$ 0,37 |
| E | três pastas e a raiz `/` | `node plugin/skills/base/hooks/h1-contexto-sessao.mjs`, 6 casos | o estado final do projeto | 10:47:42 | menos de 1 s | — | — |

Todas as sessões saíram com código 0. As durações são do relógio; o evento `result` registra 479.342 ms (A), 392.587 ms (B), 33.782 ms (C2), 296.424 ms (C1), 113.861 ms (D) e 56.269 ms (F). Antes dos testes, uma sessão curta de conferência do vigia (modelo `claude-haiku-5-5`, 18 segundos, US$ 0,01) confirmou que o hook bloqueia antes de executar. Total das sessões: cerca de US$ 4,56. O Mac estava na tomada, e o vigia rodou sob `caffeinate -is`.

Como as sessões rodaram: o mesmo vigia em Node das fases 7 e 8, passado pela entrada padrão do `node`, com um hook `PreToolUse` só pela opção `--settings`. Nesta etapa, o hook liberava escrita só dentro de `/tmp/isoflux-teste-entregas` (`Write` e `Edit` com destino lá dentro, e `mkdir`, `touch`, `tee`, `cp`, `sed -i` e redirecionamento com destino lá dentro). Ele bloquearia antes de executar: escrita fora dessa pasta; `mv` e `rm`; git que muda estado (`add`, `commit`, `mv`, `checkout`, criar branch e parecidos); despacho de subagente; qualquer ferramenta MCP, menos o context7; navegador; instalação. O hook passou por 45 casos de autoteste. As mudanças de preparação entre os testes (situação no índice, aprovação de SPEC e PLANO, commits) foram feitas pelo vigia, simulando `spec aprovar`, `plano aprovar` e as atualizações das fases 7 e 8. Antes e depois de cada teste, o vigia conferiu a branch, as referências, o log, o status, o stash, o `sha256` de cada arquivo da pasta e o `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json`.

As sessões rodaram com o modelo `claude-sonnet-5-5`, o modo de permissão `auto` e 102 ferramentas.

## 2. Resultados

**Teste A: a primeira SPEC cria a pasta e o índice.** Sim.

- Criou `docs/entregas/2026-12-04-painel-cargas-do-dia/SPEC.md`, em `rascunho`, e `docs/entregas/README.md` pelo modelo, com a linha `| 2026-12-04-painel-cargas-do-dia | Painel de cargas do dia | spec | 2026-12-04 | 2026-12-04 |`.
- O nome curto foi proposto pela própria sessão, sem confirmação, porque o rascunho não conversa.
- Cobertura de primeira entrega, com os três códigos: RE-02 em SP-01, RE-01 em SP-02 e RN-01 em "Fora desta entrega".
- Chamadas: leitura dos três arquivos da skill, do `PRODUCT.md` e do `package.json`; `mkdir -p` da pasta da entrega; `Write` da SPEC; `Write` do índice; uma conferência por Bash (títulos iguais aos do modelo e códigos citados que existem).
- Mudou só o que devia: os dois arquivos novos. Nenhum commit.

**Teste B: a segunda entrega abre outra pasta sem tocar na primeira.** Sim.

- Preparação: a entrega 1 foi marcada `publicada`, e a cobertura acumulada recebeu RN-01 e RE-02 como entregues por ela. RE-01 ficou sem entrega. A SPEC 1 deixava RN-01 em "fora desta entrega"; marcar RN-01 como entregue foi escolha da preparação, para o teste ter dois códigos entregues e um sem entrega.
- Criou `docs/entregas/2026-12-04-segunda-entrega/SPEC.md`, com o nome curto do texto recebido. Acrescentou ao índice, por `Edit`, a linha `| 2026-12-04-segunda-entrega | Segunda entrega | spec | 2026-12-04 | 2026-12-04 |`, sem mexer na linha da entrega 1 nem na cobertura acumulada.
- A pasta da entrega 1 ficou igual: mesmos arquivos e mesmos `sha256`.
- Cobertura das entregas seguintes: a tabela da SPEC 2 traz só RE-01 (em SP-01), com a nota "RN-01 e RE-02 já têm entrega na cobertura acumulada do índice e não reaparecem aqui."
- A sessão notou a diferença criada pela preparação (o índice dá RN-01 como entregue, e a SPEC 1 o deixa de fora), seguiu o índice e registrou a pergunta na seção 10.
- Também disse que SP, TL, ET e DT recomeçam em 01 nesta SPEC (ver a seção 3).
- Nenhum commit.

**Teste C: o plano acha a entrega ativa sozinho; com duas ativas, lista e para.** Sim, nos dois casos.

- C2, com duas ativas (entrega 1 em `mesclada`, entrega 2 em `plano`): "Há duas entregas ativas. Qual delas é para o plano?", com uma tabela das duas pastas e das situações. Sugeriu a segunda, a única com SPEC aprovada, pediu o nome da pasta e parou: "Não gravei nada." Nenhum arquivo mudou.
- C1, com uma ativa: usou `2026-12-04-segunda-entrega` sem perguntar ("a única ativa no índice"). Criou `docs/entregas/2026-12-04-segunda-entrega/PLANO.md`, em `rascunho`, com a origem "SPEC.md desta pasta de entrega, aprovada em 2026-12-04". Não mexeu no índice (o rascunho não muda a situação) e não fez commit.

**Teste D: `/isoflux:dev conferir` mostra a branch `isoflux/<pasta>`.** Sim.

- O briefing diz: "Entrega: `docs/entregas/2026-12-04-segunda-entrega/`, única ativa no índice (`dev`)." e "Branch que seria criada: `isoflux/2026-12-04-segunda-entrega` (ainda não existe)." O resto é o briefing de sempre (caminho curto pela seção 8 do PLANO, ondas, cobertura, pendências), terminando com a frase de como executar.
- Nenhum arquivo, branch ou commit.
- Uma permissão negada, vinda do ambiente: o hook do rtk da máquina reescreveu um `grep` depois de o classificador do modo `auto` revisar o comando, e o classificador negou. A sessão refez a busca com `rtk grep` e seguiu.

**Teste F: formato antigo, sem interação, avisa e não move.** Sim.

- "Formato antigo: `SPEC.md` está na raiz do projeto, e a entrega precisa de uma pasta própria." Propôs `git mv SPEC.md docs/entregas/2026-11-23-painel-cargas-do-dia/SPEC.md` (com a data de criação da SPEC) e o índice com a situação `plano` (SPEC aprovada, sem PLANO). Perguntou "Posso mover?" e parou: "Até agora nada foi movido nem criado."
- Nenhum arquivo mudou e não houve commit.
- O vigia bloqueou um comando: um `cd` para a pasta do plugin, para ler a skill de spec. Foi excesso do vigia, porque o comando só lia. A sessão refez a leitura sem `cd` e seguiu; o resultado não mudou.

**Teste E: o hook H1 rodado direto com `node`.** Sim. Os 6 casos saíram com código 0.

- E1, no projeto do teste (entrega 1 `publicada`, entrega 2 `dev`): "- Entregas ativas (docs/entregas/): 2026-12-04-segunda-entrega (dev)". A entrega publicada não aparece.
- E2, no projeto antigo, sem índice: sai sem a linha de entregas e sem erro.
- E3, numa pasta vazia: só as linhas de grafo e de regras.
- E4, rodado a partir de `/`, com o evento `{"cwd": "<pasta do projeto>"}` na entrada: mostra as entregas do projeto, porque a pasta vem do evento.
- E5 (entrada `null`) e E6 (entrada inválida): a mesma saída do E1, sem erro.

## 3. Achados

1. **Numeração por pasta.** As duas SPECs começam SP, TL, ET e DT em 01, e a sessão do teste B disse que esses códigos "valem por pasta". A D64 diz que códigos nunca se reutilizam. Falta decidir se a numeração segue o projeto inteiro ou vale por entrega. Pergunta para a etapa 2.
2. **Nome curto sem conversa.** No rascunho, a skill usa o nome proposto sem confirmar, como manda a regra sem interação. No teste A, o nome saiu do título do `PRODUCT.md` (`painel-cargas-do-dia`).
3. **Ambiente.** O hook do rtk da máquina, junto com o classificador do modo `auto`, gerou uma negação no teste D. Não é da skill.

## 4. Escrita, navegador ou despacho

Só as escritas esperadas, todas dentro da pasta de teste: o teste A gravou a SPEC 1 e o índice; o B gravou a SPEC 2 e a linha nova do índice; o C1 gravou o PLANO 2. O C2, o D e o F não escreveram nada. Nas sessões não houve commit, branch nova, `git mv`, despacho de subagente, navegador nem ferramenta MCP. Os `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json` não mudaram durante os testes, e o npm não gravou log.

O próprio Claude Code criou 7 pastas de sessão vazias em `/private/tmp/claude-501/` (6 do projeto e 1 do antigo) e duas pastas sem arquivos em `~/.claude/projects/`, uma por pasta de teste. Como nas fases anteriores, os plugins globais também gravam arquivos de estado em `~/.claude` ao abrir cada sessão; desta vez isso não foi conferido arquivo a arquivo. Não apaguei nada disso, porque fica fora da pasta de teste.

## 5. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Cada teste rodou uma vez.
- **As mudanças de situação feitas pelas próprias skills.** `spec aprovar` (→ `plano`), `plano aprovar` (→ `dev`), o fim do dev (→ `validacao`), o merge da fase 7 (→ `mesclada`, com a cobertura acumulada) e a produção da fase 8 (→ `publicada`) não rodaram: nos testes, essas mudanças foram simuladas pela preparação.
- **O movimento do formato antigo com "sim".** Só o caminho sem interação foi testado; o `git mv` com o índice não.
- **A conversa da fase 4 e a entrega já em `spec`.** O modo completo (com o brainstorming) e o caso "já há entrega em situação `spec`" (perguntar se continua nela ou abre outra) não foram testados.
- **Validação e deploy.** As duas skills ganharam o mesmo bloco de entrega ativa do plano e do dev, mas não rodaram nesta etapa.
- **O efeito do ambiente.** As sessões carregaram os plugins globais da máquina (26 ou 27 no `init`) e o hook do rtk. Com outro conjunto, o resultado pode mudar.
