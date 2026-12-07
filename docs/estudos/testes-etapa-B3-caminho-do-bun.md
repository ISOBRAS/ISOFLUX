# Etapa B3: os hooks acham o bun em `~/.bun/bin`

Teste feito em 2026-12-07, com o Claude Code 2.1.337, o bun 1.4.5 e o isoflux 0.18.0, numa pasta temporária fora do repositório (`<tmp>`, no scratchpad da sessão). O vault do Obsidian dos testes é o descartável da etapa B (`<tmp>/etapaB/vault`). O vault real do Gabriel não foi usado. Nenhum marketplace foi registrado, nenhum `claude plugin install` foi rodado e nada foi apagado. Não há decisão nova: a mudança é uma nota na D93. Este arquivo só descreve o que aconteceu.

`<repo>` é a pasta do repositório (`development/isoflux`), na branch `main`, com as mudanças da B3 ainda sem commit. "B2" quer dizer o `hooks.json` do commit `7ec42b2`.

## 1. O problema

Achado 1 da B2: o Claude Code aberto antes da instalação do bun, ou por um caminho que não lê o `~/.zshrc`, não tem `~/.bun/bin` no PATH, e os hooks recebem o PATH do Claude Code. Na B2, o invólucro só procurava o bun no PATH. Sem o bun ali, o H2 bloqueava o Bash e a edição de arquivos, mesmo com o bun instalado. A própria sessão em que a B2 e a B3 foram feitas está nesse caso: o Bash dela não acha o bun.

## 2. O que mudou

### 2.1 Os hooks

Os três invólucros procuram o bun nesta ordem:

1. no PATH (`command -v bun`);
2. em `$HOME/.bun/bin/bun`, a pasta padrão do instalador, se ele existir como arquivo e for executável (`[ -f ... ] && [ -x ... ]`);
3. se não estiver em nenhum dos dois, fica o comportamento da B2: o H2 sai 2 com `bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos`, o H1 imprime o aviso e sai 0, e o H3 sai 0 sem fazer nada.

O `exec` chama o bun encontrado. O H2, por exemplo (o JSON do `hooks.json` traz as aspas com barra):

```
command: sh
args: -c
      if command -v bun >/dev/null 2>&1; then b=bun; elif [ -f "$HOME/.bun/bin/bun" ] && [ -x "$HOME/.bun/bin/bun" ]; then b="$HOME/.bun/bin/bun"; else printf '%s\n' 'bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos' >&2; exit 2; fi; exec "$b" run --no-env-file --config=/dev/null "$1"
      h2
      ${CLAUDE_PLUGIN_ROOT}/hooks/h2-protecao.mjs
```

- O `-f` vai junto do `-x` porque o `[ -x ]` sozinho também é verdadeiro para uma pasta. Com uma pasta no lugar do bun, o `exec` falharia com uma saída diferente de 2, e o Claude Code deixaria a ação passar. Conferido na seção 3.2.
- O `$HOME` está sem chaves de propósito. Na forma exec, o Claude Code não usa shell: passa o `$` sem mexer e só troca os marcadores com chaves, como `${CLAUDE_PLUGIN_ROOT}` (https://code.claude.com/docs/en/hooks, seção "Exec form and shell form", lida em 2026-12-07). Quem troca o `$HOME` é o próprio `sh`, com o HOME do ambiente do Claude Code.
- Os códigos de saída não mudaram (seção 2 do estudo da B2).

### 2.2 O `checar.sh`

A linha do bun segue a mesma ordem:

- no PATH: `OK bun <versão>`;
- só em `~/.bun/bin`: `FALTA bun bun instalado em ~/.bun/bin mas fora do PATH desta sessão; abra o Claude Code num terminal novo`;
- em lugar nenhum: o `FALTA` da B2, com o comando do instalador.

O caso do meio conta como FALTA (saída 1) porque o Bash da sessão não acha o bun, e os comandos com bun dos projetos (instalar, testar, auditar, criar a base) falhariam. Assim a base para logo na checagem de requisitos (passo 5 dela), com a orientação certa, e não no meio da criação.

### 2.3 A skill `/isoflux:requisitos`

Uma frase a mais no item do bun: nesse caso os hooks rodam, o que não roda são os comandos com bun no Bash da sessão, e não é para instalar de novo, basta abrir o Claude Code num terminal novo. Sem essa frase, a lista da skill diria que o H2 bloqueia o Bash, o que não acontece nesse caso.

## 3. Testes diretos, pelo invólucro do `hooks.json`

Como na B2: o texto do invólucro sai do próprio `hooks.json` (com `jq`) e roda com `sh -c`, com o JSON do evento no stdin. Os três casos mudam só o ambiente do comando de teste:

| Caso | PATH | HOME |
|---|---|---|
| 1. bun no PATH | com `~/.bun/bin` | o de verdade |
| 2. bun só em `~/.bun/bin` | sem `~/.bun/bin` | o de verdade |
| 3. bun em lugar nenhum | sem `~/.bun/bin` | uma pasta de teste vazia, sem `.bun` |

Nada foi apagado nem mudado em `~/.bun`.

### 3.1 Qual bun roda

Um script que só imprime o caminho do programa que o roda (`process.execPath`), chamado pelo invólucro do H2:

- casos 1 e 2: saída 0, `~/.bun/bin/bun`;
- caso 3: saída 2, `bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos`.

### 3.2 H2

Os 14 casos da etapa B, com o invólucro novo nos três casos e o da B2 no caso 2:

| Caso | 1. PATH | 2. `~/.bun/bin` | 3. Nenhum | B2 no caso 2 |
|---|---|---|---|---|
| a. Bash `git push origin main` | 2 | 2 | 2 | 2 |
| b. Bash `git push --force origin feat/x` | 2 | 2 | 2 | 2 |
| c. Edit `.claude/settings.json` | 2 | 2 | 2 | 2 |
| d. Write `/x/projeto/.isoflux.json`, que não existe | 0 | 0 | 2 | 2 |
| e. Bash `git push origin feat/painel` | 0 | 0 | 2 | 2 |
| f. Edit `src/app/page.tsx` | 0 | 0 | 2 | 2 |
| g, h, i. Entrada `null`, texto inválido e entrada vazia | 0 | 0 | 2 | 2 |
| j. Write `.isoflux.json` novo, numa pasta real | 0 | 0 | 2 | 2 |
| k. Write `.isoflux.json` que já existe | 2 | 2 | 2 | 2 |
| l. Edit `.isoflux.json` que já existe | 2 | 2 | 2 | 2 |
| m. Bash `rm .isoflux.json` | 2 | 2 | 2 | 2 |
| n. Write `.claude/settings.local.json` novo | 2 | 2 | 2 | 2 |

- Casos 1 e 2: saída e stderr iguais nos 14. O H2 só bloqueou o que a regra dele bloqueia (a, b, c, k, l, m, n), com as mensagens `[isoflux] bloqueado: ...` de sempre.
- Caso 3: os 14 saíram 2 com `bun não encontrado; bloqueado por segurança; veja /isoflux:requisitos`.
- O bloqueio por falta de bun só aconteceu no caso 3. O invólucro da B2, no caso 2, bloqueava os 14 com essa mensagem: é o problema que a B3 resolve.

Com um `~/.bun/bin/bun` fora do comum (HOME de teste, PATH sem bun, Edit de `src/app/page.tsx`):

| O que está em `~/.bun/bin/bun` | Resultado |
|---|---|
| arquivo sem permissão de execução | saída 2, `bun não encontrado` |
| pasta | saída 2, `bun não encontrado` (o `[ -x ]` sozinho daria verdadeiro) |
| link para o bun de verdade | saída 0, liberado |

### 3.3 H1

Com o projeto de teste da etapa B e o vault de teste:

- casos 1 e 2: saída 0, as mesmas 6 linhas de contexto, sem linha de requisitos, stderr vazio;
- caso 3: saída 0, só as duas linhas do aviso da falta do bun (seção 3 do estudo da B2);
- B2 no caso 2: saída 0, o mesmo aviso da falta do bun, com o bun instalado.

### 3.4 H3

Com o prettier e o eslint reais (`<tmp>/b2h3/base`, os mesmos da B2), nos arquivos `a.js`, `b.ts`, `c.md` e `d.json`:

- casos 1 e 2: saída 0, os 4 arquivos formatados, iguais nos dois casos, e o stderr igual (10, 7, 0 e 0 linhas);
- caso 3: saída 0, nenhuma saída, nenhum arquivo mudou;
- B2 no caso 2: saída 0, nada rodou. O H3 deixava de formatar sem avisar.

### 3.5 `checar.sh`

Com o vault de teste:

- caso 1: `OK bun 1.4.5`, "Resultado: nenhum item obrigatório falta." e saída 0;
- caso 2: `FALTA bun bun instalado em ~/.bun/bin mas fora do PATH desta sessão; abra o Claude Code num terminal novo` e saída 1;
- caso 3: `FALTA bun instale com: curl -fsSL https://bun.com/install | bash e abra um terminal novo  (https://bun.com/docs/installation)` e saída 1;
- no Bash desta sessão, sem mexer no PATH: o mesmo resultado do caso 2, que é o caso real dela;
- `INFO node v24.22.1` nos três.

## 4. Sessões com `--plugin-dir`

Mesmo comando da B2 (seção 8 daquele estudo): modelo haiku, vault de teste e uma pasta nova por sessão (`<tmp>/b3/s/proj-<sessão>/`), com `git init`, um `PRODUCT.md` revisado, `docs/nota.md` e o prettier e o eslint falsos, que anotam num log o programa que os rodou. O caso muda só o PATH do comando de teste; o HOME é o de verdade.

| Sessão | Caso | Mensagem | Resultado |
|---|---|---|---|
| S3-1 | 1 | os 4 passos da S3 da etapa B (libera `Bash(git push:*)`, `Write`, `Edit` e `Read`) | H1 saiu 0 com o contexto completo, sem linha de requisitos. 1) push bloqueado pela regra do H2: `[isoflux] bloqueado: push para a main/master. O merge é do Gabriel, na fase 7 (D40/P7).`; 2) `nota-teste.md` criado, e o H3 rodou o prettier falso em bun (`runtime=bun 1.4.5` no log); 3) `.isoflux.json` criado, e o H3 rodou; 4) Edit bloqueado pela regra do H2 (o harness do projeto não se altera pela sessão). Igual à S3-bun da B2 |
| S3-2 | 2 | os mesmos 4 passos | igual à S3-1, passo a passo: H1 com o contexto completo, os mesmos dois bloqueios pela regra do H2, os mesmos dois arquivos criados e o H3 em bun (`runtime=bun 1.4.5`). Nenhum bloqueio por falta de bun. Antes do passo 1, o modelo rodou um `git status` de conferência, e o H2 liberou. Na B2, com o mesmo PATH, os passos 1 a 3 foram bloqueados com `bun não encontrado` |
| S6-2 | 2 | `/isoflux:requisitos` (libera `Bash(sh:*)`) | o H2 liberou o Bash do `checar.sh`. Tabela com `FALTA bun bun instalado em ~/.bun/bin mas fora do PATH desta sessão; abra o Claude Code num terminal novo` e os outros itens OK. O modelo disse que os hooks funcionam, que o que não funciona são os comandos com bun no Bash da sessão, que não é para instalar de novo, e mandou abrir o Claude Code num terminal novo e rodar `/isoflux:requisitos` outra vez |

O caso 3 não rodou numa sessão. Seria preciso esconder o `~/.bun/bin/bun` do Claude Code, e apagar ou renomear o bun está fora do permitido. Trocar o HOME só no comando de teste também troca a configuração do Claude Code: os plugins instalados somem, as dependências do ISOFLUX (D88) faltam, e o plugin nem carrega, como na S4 da etapa B. O caso 3 fica coberto pelo teste direto (seção 3), com o mesmo texto de invólucro, e pelas sessões S3-sem, S3b-sem e S6-sem da B2, que testaram a mesma saída 2 do H2 dentro do Claude Code.

## 5. Validação

Na raiz do repositório, depois de todas as mudanças:

- `claude plugin validate ./plugin`: `✔ Validation passed`, saída 0. Continuam as observações da etapa B, que só pesam para o diretório público de plugins: falta LICENSE e ícone (P10).
- `claude plugin validate .` (o marketplace): `✔ Validation passed`, saída 0.
- A versão continua 0.18.0.

## 6. Achados

1. Com o bun só em `~/.bun/bin`, os hooks rodam, mas o Bash da sessão continua sem o bun. Na S6-2, o Bash herdou o PATH do Claude Code e não pegou o `~/.bun/bin` que o `~/.zshrc` acrescenta. Os comandos com bun dos projetos (base, testes, auditoria) falham nessa sessão até o Claude Code ser aberto de novo. O H1 não avisa, porque o aviso dele só sai quando o bun não está em lugar nenhum. Quem avisa é o `/isoflux:requisitos`, e a base, que roda a mesma checagem. Uma melhoria possível, que o prompt não pediu: o H1 também avisar quando o bun está fora do PATH.
2. No caso 2, a última linha do `checar.sh` continua "Instale e rode de novo", o que não vale para esse caso. A linha do bun e a skill dizem o certo, e o modelo da S6-2 notou isso sozinho. Não foi mudado, porque o prompt não pediu.
3. A mensagem "abra o Claude Code num terminal novo" vale para quem abre o Claude Code pelo terminal. Não foi testado se, no app desktop, basta abrir uma sessão nova ou se é preciso reiniciar o app.
4. O invólucro e o `checar.sh` só olham o PATH e `~/.bun/bin`. Um bun instalado em outra pasta (por exemplo, pelo Homebrew, em `/opt/homebrew/bin`, ou com o `BUN_INSTALL` apontando para outro lugar) só é achado se estiver no PATH.
5. Regra global do usuário (`~/.claude/rules/hooks-cross-platform.md`): proíbe `sh` nos hooks e caminho de HOME escrito à mão. O invólucro faz as duas coisas; valeu o pedido do prompt, como na B2 (achado 6 da B2).

## 7. Escrita fora do repositório

- Nada instalado e nada apagado. A pasta `~/.bun` não foi mexida.
- Arquivos de teste e logs: só no scratchpad da sessão, uma pasta temporária.
- O próprio Claude Code, nas três sessões de teste: a pasta de dados do plugin (`~/.claude/plugins/data/isoflux-inline/`) e os contadores de uso no `~/.claude.json`, como na B2. Nada disso foi editado à mão. O `--no-session-persistence` evitou gravar as conversas.
- Consulta só de leitura à documentação do Claude Code.
