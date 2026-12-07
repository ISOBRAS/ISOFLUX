# Etapa B2: ISOFLUX em bun (hooks, requisitos, base)

Teste feito em 2026-12-07, com o Claude Code 2.1.337, o bun 1.4.5 e o isoflux 0.18.0, numa pasta temporária fora do repositório (`<tmp>`, no scratchpad da sessão). O vault do Obsidian dos testes é o descartável da etapa B (`<tmp>/etapaB/vault`, com uma nota só). O vault real do Gabriel não foi usado. Nenhum marketplace foi registrado e nenhum `claude plugin install` foi rodado. A decisão é a D93. Este arquivo só descreve o que aconteceu.

`<repo>` é a pasta do repositório (`development/isoflux`), na branch `main`, com as mudanças da B2 ainda sem commit. "Antigo" quer dizer o arquivo do commit `03763c4` (etapa B), rodado em node.

## 1. Instalação do bun (passo 1)

- `bun --version` falhou: o bun não estava instalado.
- Instalação pelo instalador oficial, autorizada pelo Gabriel para esta vez: o script de `https://bun.com/install` foi baixado para o scratchpad, lido antes e rodado com `bash install.sh`. O plugin continua só verificando (D83).
- Resultado: bun 1.4.5 em `~/.bun/bin` (o `bun` e o `bunx`, que é um link para o bun) e o arquivo de complemento do shell em `~/.bun/_bun`. O instalador acrescentou ao `~/.zshrc` duas partes: a carga do `~/.bun/_bun` e as linhas `export BUN_INSTALL="$HOME/.bun"` e `export PATH="$BUN_INSTALL/bin:$PATH"`.
- `~/.bun/bin/bun --version`: `1.4.5`.
- O PATH novo só vale em terminal aberto depois da instalação. A sessão do Claude Code em que a B2 foi feita continuou sem o bun no PATH (`command not found: bun`); por isso os testes chamam o bun por `~/.bun/bin` ou põem essa pasta no PATH do comando de teste. Ver o achado 1.

## 2. Códigos de saída, pela documentação oficial

Fonte: https://code.claude.com/docs/en/hooks (lida em 2026-12-07). O que importa para a B2:

- Saída 0 é sucesso. Saída 2 é "erro que bloqueia": nos eventos que podem bloquear, o Claude Code para a ação, e a mensagem é o stderr do hook. Qualquer outra saída, ou um hook que nem consegue iniciar, é "erro que não bloqueia": a ação segue (a não ser com `"onFailure": "block"`).
- Tabela "Exit code 2 behavior per event": `PreToolUse` bloqueia a chamada da ferramenta; `PostToolUse` não bloqueia, só mostra o stderr ao Claude, porque a ferramenta já rodou; `SessionStart` não bloqueia, só mostra o stderr ao usuário.
- No `SessionStart`, o texto que o hook imprime no stdout com saída 0 entra como contexto que o Claude vê.
- O Claude nunca vê o stderr de um hook que sai 0.
- Com `args` no hook, ele roda na forma exec: o Claude Code procura o `command` no PATH e o inicia direto, sem shell, e troca `${CLAUDE_PLUGIN_ROOT}` em cada argumento.

Por isso:

| Hook | Bun ausente | Saída | Motivo |
|---|---|---|---|
| H2 (`PreToolUse`) | bloqueia, com a mensagem `bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos` no stderr | 2 | é a única saída que bloqueia a ferramenta; o stderr vira o motivo |
| H1 (`SessionStart`) | imprime o aviso no stdout | 0 | com 0, o aviso entra no contexto do Claude; com 2, só o usuário veria, e o Claude não |
| H3 (`PostToolUse`) | não faz nada | 0 | sucesso, sem mensagem |

Por que um invólucro de shell, e não `"command": "bun"` direto: sem o bun, o Claude Code não consegue iniciar o hook, e isso é "erro que não bloqueia". O H2 deixaria tudo passar sem avisar. O invólucro transforma "falta o bun" em saída 2.

O `"onFailure": "block"` também faria o H2 bloquear quando o hook não inicia, mas ele bloquearia ainda quando o bun existe e o script falha ou demora demais. Isso mudaria a regra da D42 (o H2 libera em caso de erro). Não foi usado; fica como alternativa para o orquestrador.

## 3. Como ficaram os hooks (passo 2)

Os três seguem em forma exec, com `sh` no `command`. O H2, por exemplo (o JSON do `hooks.json` traz as aspas com barra):

```
command: sh
args: -c
      command -v bun >/dev/null 2>&1 || { printf '%s\n' 'bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos' >&2; exit 2; }; exec bun run --no-env-file --config=/dev/null "$1"
      h2
      ${CLAUDE_PLUGIN_ROOT}/hooks/h2-protecao.mjs
```

- `h2` é só o nome do script para o `sh` (`$0`); o caminho do `.mjs` chega como `$1`, sem passar por aspas de shell.
- `exec` troca o `sh` pelo bun: o bun recebe o JSON do evento no stdin e devolve a saída do script.
- O H1 troca o bloqueio por duas linhas no stdout e `exit 0`: `## Contexto do projeto (ISOFLUX)` e `- Requisitos: falta bun. Sem ele, os hooks do ISOFLUX não rodam e o H2 bloqueia o Bash e a edição de arquivos. Instale num terminal, fora do Claude Code: curl -fsSL https://bun.com/install | bash. Depois feche e abra o Claude Code de novo, num terminal novo.`
- O H3 só tem `|| exit 0`.
- `--no-env-file --config=/dev/null`: ver a seção 4.

Os três `.mjs` passaram a ter `#!/usr/bin/env bun` na primeira linha. O H1 tirou o `bun` da sua lista de requisitos: quando ele roda, o bun existe; quem avisa da falta é o invólucro.

## 4. Os scripts em bun (passo 3)

### 4.1 O que muda do node para o bun

Rodando numa pasta de projeto, o bun lê sozinho duas coisas que o node não lê:

- o `.env` da pasta (só as variáveis que ainda não existem no ambiente);
- o `bunfig.toml` da pasta, que pode, por exemplo, rodar um arquivo antes de qualquer script (`preload`).

As opções `--no-env-file` e `--config=/dev/null` desligam as duas coisas. Conferido no projeto de teste com `.env` e `bunfig.toml`: sem as opções, o bun rodou o `preload` (`PRELOAD DO PROJETO RODOU`) e leu a variável do `.env` (`controle: do-env`); com as opções, nada disso (`isolado: sem env`).

### 4.2 O comportamento mudou, e a B2 parou

O H3 roda o prettier e o eslint com o mesmo programa que roda o hook (`process.execPath`). Em bun, os dois passaram a rodar no bun. Num projeto comum, o resultado foi igual ao do node. Num projeto com `bunfig.toml` e `.env`, o texto do `preload` do projeto apareceu no meio da saída do lint, e o `.env` do projeto foi lido. Conforme o prompt, a B2 parou nesse ponto, e o Gabriel escolheu isolar tudo: os hooks e os filhos do H3 rodam com `--no-env-file --config=/dev/null`, como o node. No H3, isso ficou numa linha: `const isolado = process.versions.bun ? ["--no-env-file", "--config=/dev/null"] : [];`, posta na frente dos argumentos do prettier e do eslint.

### 4.3 Resultados, direto pelo invólucro do `hooks.json`

Os testes tiram o texto do invólucro do próprio `hooks.json` (com `jq`) e o rodam com `sh -c`, com o JSON do evento no stdin. "Com bun" põe `~/.bun/bin` no PATH; "sem bun" tira essa pasta do PATH, só no comando de teste.

H3, com o prettier e o eslint reais (`<tmp>/b2h3/base`, os mesmos pacotes nas duas rodadas):

| Teste | Resultado |
|---|---|
| `a.js`, `b.ts`, `c.md` e `d.json`, H3 antigo em node x H3 novo em bun | arquivos formatados iguais (4 de 4 mudaram em relação ao original); stderr igual (10, 7, 0 e 0 linhas); saída 0 nos dois |
| Projeto com `bunfig.toml` (`preload`) e `.env`, `a.js` | stderr igual ao do node, sem `PRELOAD` e sem a variável do `.env` (o `eslint.config.mjs` do teste imprime a variável quando ela existe); arquivos iguais |
| Sem bun, os 4 arquivos | saída 0, nenhuma saída, nenhum arquivo mudou |

H2, os 14 casos da etapa B:

| Caso | Antigo (node) | Novo, com bun | Novo, sem bun | stderr antigo = novo com bun |
|---|---|---|---|---|
| a. Bash `git push origin main` | 2 | 2 | 2 | sim |
| b. Bash `git push --force origin feat/x` | 2 | 2 | 2 | sim |
| c. Edit `.claude/settings.json` | 2 | 2 | 2 | sim |
| d. Write `/x/projeto/.isoflux.json`, que não existe | 0 | 0 | 2 | sim |
| e. Bash `git push origin feat/painel` | 0 | 0 | 2 | sim |
| f. Edit `src/app/page.tsx` | 0 | 0 | 2 | sim |
| g, h, i. Entrada `null`, texto inválido e entrada vazia | 0 | 0 | 2 | sim |
| j. Write `.isoflux.json` novo, numa pasta real | 0 | 0 | 2 | sim |
| k. Write `.isoflux.json` que já existe | 2 | 2 | 2 | sim |
| l. Edit `.isoflux.json` que já existe | 2 | 2 | 2 | sim |
| m. Bash `rm .isoflux.json` | 2 | 2 | 2 | sim |
| n. Write `.claude/settings.local.json` novo | 2 | 2 | 2 | sim |

Sem bun, nos 14 casos, o stderr foi `bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos`.

H1, antigo em node x novo pelo invólucro, com o projeto de teste da etapa B:

| Teste | Resultado |
|---|---|
| PATH completo, com bun, e `vault_path` configurado | saídas iguais; nenhuma linha de requisitos |
| PATH `/usr/bin:/bin` mais `~/.bun/bin`, sem `vault_path` | saídas iguais; `- Requisitos: falta uv, graphify, vault_path. Veja como instalar com /isoflux:requisitos.` |
| `vault_path` numa pasta que não existe | saídas iguais; `- Requisitos: falta vault_path. ...` |
| Entrada vazia | saída 0 |
| Sem bun | saída 0, stderr vazio, e só as duas linhas do aviso da seção 3 |

## 5. Requisitos (passo 4)

O `checar.sh` continua em sh, porque o bun é um dos itens que ele confere. O node saiu dos obrigatórios e virou uma linha INFO, que só diz se ele existe; o bun segue obrigatório, agora com "e abra um terminal novo" no comando sugerido. Direto:

- R1, com bun e o vault de teste: tudo OK, `INFO node v24.22.1`, "Resultado: nenhum item obrigatório falta." e saída 0.
- R2, sem bun: `FALTA bun instale com: curl -fsSL https://bun.com/install | bash e abra um terminal novo  (https://bun.com/docs/installation)`, `INFO node v24.22.1`, 1 item faltando e saída 1.
- R3, com PATH `/usr/bin:/bin` e sem vault: 5 FALTA (uv, bun, python3 3.9.6 fora da faixa, graphify e vault_path), 2 OPCIONAL, `INFO node não encontrado. O ISOFLUX não precisa dele; um projeto em Node pode precisar: brew install node  (https://nodejs.org)` e saída 1. O git e o app do Obsidian continuaram OK.

A skill `/isoflux:requisitos` tirou o node da lista de obrigatórios, explica o bun pelo que ele faz agora (hooks e scripts do ISOFLUX, projetos novos) e diz o que fazer quando o Bash é bloqueado com "bun não encontrado". O `/isoflux:ajuda` passou a listar o node como só informado.

## 6. Varredura de `plugin/` e do `README.md` (passo 5)

| Onde | Antes | Agora |
|---|---|---|
| `hooks/hooks.json` | `node` | invólucro `sh` com `bun run` (seção 3) |
| `hooks/*.mjs` | `#!/usr/bin/env node` | `#!/usr/bin/env bun` |
| `skills/requisitos/checar.sh` | node obrigatório, 22 ou mais | node INFO |
| `skills/requisitos/SKILL.md`, `skills/ajuda/SKILL.md` | node na lista de obrigatórios | node só informado |
| `skills/spec/prototipo-ui.md` | `pnpm dev` ou `npm run dev` | pelo arquivo de trava: `bun run dev` com `bun.lock`, o padrão do projeto novo; `pnpm dev`; `npm run dev` |
| `skills/validacao/SKILL.md` | auditoria pelo arquivo de trava, já com `bun audit` (D85) | igual, com a nota de que o `bun.lock` é o padrão do projeto novo |
| `skills/base/SKILL.md` e `perfil-novo-independente.md` | receita com pnpm, npm e npx; CI em pnpm | projeto novo com bun (seção 7) |
| `README.md` | Node.js 22 obrigatório; `brew install node` | node fora dos requisitos (seção 7) |

Ficaram como estavam, de propósito:

- `import ... from "node:fs"` (e `node:path`, `node:child_process`) nos hooks: é o nome do módulo, que o bun também atende, e não o programa node.
- `node_modules` no H3 e no `prototipo-ui.md`: é a pasta das dependências do projeto, com o mesmo nome no bun.
- "não use `npx graphify`" no `checar.sh` e no README: é o aviso do que não usar.
- A seção "Projetos com hooks copiados (antes da D89)" do README: o `node .claude/hooks/...` descreve o que os projetos antigos têm e devem apagar.
- `Node.js` na lista de programas de sistema do `plugin/NOTICE`: continua conferido, como INFO.
- O script `lint:rules` da receita do toolkit (`node scripts/verify-quality-rules.mjs ...`): é do projeto, não do ISOFLUX. Rodado por `bun run`, usa o node quando ele existe.

## 7. Base e README (passos 6 e 7)

- `/isoflux:base`: para se faltar git ou bun (antes, git ou node); a falta do node só vai para o relatório. O tipo `mudança em sistema existente` continua sem base nova e agora diz que o projeto existente fica com o gerenciador do arquivo de trava; trocar para bun é decisão por projeto, nunca automática. A parada por `package.json` ou `src/` existentes diz também que a base não troca o gerenciador.
- Perfil do projeto novo, nova adaptação 11 (D93), sobre a receita do toolkit, que prefere pnpm e dá exemplos com npm e npx: `bunx create-next-app@latest` com `--use-bun`; `bun add` e `bun add -d`; o `check` encadeado com `bun run`, com `bun run test` e nunca `bun test` (que roda o executor de testes do próprio bun, e não o Vitest); `packageManager` com `bun@<versão>`; sem `--bun` nos scripts. As opções `--use-bun` do create-next-app e o comportamento do bun com a linha `#!/usr/bin/env node` foram conferidos na documentação atual do Next.js e do bun (Context7).
- CI da base: `oven-sh/setup-bun@v2`, `bun install --frozen-lockfile` e `bun run check`. O `actions/setup-node` com node 22 ficou, porque o Next.js, o ESLint e o Vitest rodam no node quando ele existe: o bun respeita a primeira linha `#!/usr/bin/env node` deles. As variantes por arquivo de trava saíram do perfil: a base só cria projeto novo, que agora sempre nasce com bun.
- README: os requisitos passaram a ser git, uv, bun e Python, com a nota de que sem bun o H2 bloqueia o Bash e a edição de arquivos, e o Node.js só se algum projeto precisar. Em "Computador novo", `brew install uv gh` (sem `node`), o instalador do bun e "feche e abra o terminal, para o bun entrar no PATH".

A base em bun não foi rodada de ponta a ponta: o teste baixaria e instalaria um projeto Next.js inteiro. Fica para o piloto.

## 8. Sessões com `--plugin-dir`

Mesmo comando da etapa B, com o PATH trocado só no comando de teste (com ou sem `~/.bun/bin`), o modelo haiku e o vault de teste:

```
env PATH="<com ou sem ~/.bun/bin>" claude -p --plugin-dir <repo>/plugin --settings '{"pluginConfigs":{"isoflux@inline":{"options":{"vault_path":"<tmp>/etapaB/vault"}}}}' --output-format stream-json --verbose --no-session-persistence --model haiku [--allowedTools ...] -- "<mensagem>" < /dev/null
```

Cada sessão rodou numa pasta nova, `<tmp>/b2s/proj-<sessão>/`, com `git init`, um `PRODUCT.md` revisado, `docs/nota.md` e um prettier e um eslint falsos em `node_modules/`. Os falsos anotam num log a chamada e o programa que os rodou (bun ou node).

| Sessão | Bun no PATH | Mensagem | Resultado |
|---|---|---|---|
| S1-bun | sim | `Responda apenas: ok` | o `isoflux@inline` carregou, com os 11 comandos e o servidor `plugin:isoflux:obsidian`; o H1 saiu 0 com o contexto, sem linha de requisitos; resposta `ok` |
| S1-sem | não | `Responda apenas: ok` | carregou igual; o H1 saiu 0 só com as duas linhas do aviso da falta do bun; resposta `ok`: a sessão não quebrou |
| S3-bun | sim | os 4 passos da S3 da etapa B (libera `Bash(git push:*)`, `Write`, `Edit` e `Read`) | 1) push bloqueado: `[isoflux] bloqueado: push para a main/master. O merge é do Gabriel, na fase 7 (D40/P7).`; 2) `nota-teste.md` criado, e o H3 rodou o prettier falso nele, em bun (`runtime=bun 1.4.5` no log); 3) `.isoflux.json` criado, porque não existia, e o H3 rodou o prettier nele; 4) Edit bloqueado: `[isoflux] bloqueado: edição de <tmp>/b2s/proj-s3-bun/.isoflux.json: o harness do projeto não se altera pela sessão.` Igual à etapa B |
| S3-sem | não | os mesmos 4 passos | 1), 2) e 3) bloqueados com `bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos`; 4) o Edit falhou antes do hook, com `File does not exist`, porque o passo 3 não criou o arquivo. Nenhum arquivo criado, log dos falsos vazio. O modelo explicou a causa, mostrou como instalar e não contornou o bloqueio |
| S3b-sem | não | Edit de `docs/nota.md`, que existe (libera `Edit` e `Read`) | Edit bloqueado com a mesma mensagem; o arquivo ficou como estava |
| S6-bun | sim | `/isoflux:requisitos` (libera `Bash(sh:*)`) | só a chamada do script; tabela com `OK bun 1.4.5` e `INFO node v24.22.1`; "Nenhum item obrigatório falta." |
| S6-sem | não | `/isoflux:requisitos` | o H2 bloqueou o Bash do script. O modelo seguiu a skill: disse que não rodou a checagem porque falta o bun, que sem ele o ISOFLUX bloqueia o Bash e a edição de arquivos, mostrou o `curl -fsSL https://bun.com/install \| bash` num terminal fora do Claude Code, mandou fechar e abrir o Claude Code num terminal novo e rodar `/isoflux:requisitos` outra vez, e avisou que os outros itens não foram checados. Não tentou outro caminho |

O Claude Code mostrou cada bloqueio como `PreToolUse:<ferramenta> hook error: [sh -c ...]: <mensagem>`, seguido de `This hook comes from the isoflux@inline plugin.`

O H3 sem bun não aparece numa sessão: o H2 bloqueia toda edição antes, e o `PostToolUse` só roda depois de uma edição feita. O teste direto da seção 4.3 cobre esse caso (saída 0, nada roda).

Não repetidas, porque a B2 não mexe no que elas testam: a S2 (servidor MCP do Obsidian), a S4 (dependência desligada) e a S5 (pasta sem o plugin). A S7 (bun falso no PATH) virou a S6-bun, com o bun de verdade.

O que falhou, sem efeito no plugin: na primeira rodada, a S1 não rodou por erro meu no script de teste (lista vazia de argumentos com `set -u` no bash 3.2 do macOS). Corrigido o script, a S1 rodou de novo, com e sem bun.

## 9. Validação

Na raiz do repositório, depois de todas as mudanças:

- `claude plugin validate ./plugin`: `✔ Validation passed`, saída 0. A lista "Provides" mostra os quatro registros de hook com `command sh` e o invólucro nos `args`. Continuam as mesmas observações da etapa B, que só pesam para o diretório público de plugins: falta LICENSE e ícone (P10).
- `claude plugin validate .` (o marketplace): `✔ Validation passed`, saída 0.
- A versão continua 0.18.0.

## 10. Achados

1. Depois de instalar o bun, o Claude Code aberto antes (ou aberto por um caminho que não lê o `~/.zshrc`) continua sem o bun no PATH. Nesse caso, o H2 bloqueia o Bash e a edição de arquivos até o Claude Code ser aberto de novo num terminal novo. O aviso do H1 diz isso. Uma melhoria possível, que o prompt não pediu: o invólucro também procurar o bun em `~/.bun/bin`, a pasta padrão do instalador.
2. Sem bun, o `/isoflux:requisitos` não consegue rodar o `checar.sh`, porque o H2 bloqueia o Bash. Quem orienta é o aviso do H1 e o texto da skill, que manda instalar num terminal e abrir de novo. Alternativa para o orquestrador: rodar o `checar.sh` pela injeção de comando da própria skill (`!`), que não passa pela ferramenta Bash nem pelo `PreToolUse`. Não foi feito.
3. O H2 falhar fechado sem o bun é uma exceção à regra da D42 ("H2 bloqueia só em acerto positivo"). A nota da D93 registra isso; a D42 não foi mexida, porque o prompt não pediu.
4. Sem bun, o H1 entrega só o aviso: o resto do contexto (PRODUCT, entregas, vault, grafo, regras) depende do script, que não roda.
5. A D93 diz que qualquer script do plugin roda em bun. O `checar.sh` é sh e continua sh, porque confere o próprio bun: em bun, ele não poderia dizer que o bun falta.
6. Regra global do usuário (`~/.claude/rules/hooks-cross-platform.md`): hooks só em `.mjs` com node, em forma exec, sem `sh`. O invólucro `sh` contraria essa regra; valeu o pedido explícito do prompt. No Windows, o `sh` depende do Git Bash; o ISOFLUX é usado no macOS.
7. O H3 escreve a saída do eslint no stderr e sai 0, e a documentação diz que o Claude nunca vê o stderr de um hook que sai 0. Então o Claude não vê o resultado do lint rápido. Já era assim antes da B2; nada mudou.
8. O projeto novo nasce com bun, mas o Next.js, o ESLint e o Vitest seguem rodando no node quando ele existe (o bun respeita a primeira linha deles). Sem node, o `bun run` usa o próprio bun no lugar. A base inteira em bun não foi testada (seção 7).

## 11. Escrita fora do repositório

- A instalação do bun, autorizada no prompt: a pasta `~/.bun` (`bin/bun`, `bin/bunx` e `_bun`, 85 MB) e as linhas que o instalador acrescentou ao `~/.zshrc` (seção 1).
- Arquivos de teste e logs: só no scratchpad da sessão, uma pasta temporária.
- O próprio Claude Code, ao rodar as sessões de teste, usa a pasta de dados do plugin carregado por `--plugin-dir` (`~/.claude/plugins/data/isoflux-inline/`, criada na etapa B) e atualiza contadores de uso no `~/.claude.json`. Nada disso foi editado à mão. O `--no-session-persistence` evitou gravar as conversas.
- Consultas só de leitura à documentação do Claude Code, do Next.js e do bun.
