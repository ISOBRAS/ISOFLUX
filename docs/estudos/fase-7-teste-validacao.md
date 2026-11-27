# Fase 7: teste da skill de validação

Teste feito em 2026-11-26, com o Claude Code 2.1.332, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-validacao`, já apagada). O material é fictício: o `PRODUCT.md`, a `SPEC.md` e o `PLANO.md` são as mesmas cópias do teste da fase 6a parte 2, e o segredo plantado (`sk-teste…`) é falso. O teste exercitou só o modo `mecanica` e o portão da `main`. Nenhum navegador foi aberto e nenhum QA real foi feito. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:base`, `isoflux:demanda`, `isoflux:dev`, `isoflux:formalizacao`, `isoflux:mapeamento`, `isoflux:plano`, `isoflux:spec` e `isoflux:validacao`. O `plugin.json` está na versão 0.10.0. O validador também mostrou as checagens do diretório de plugins (falta `LICENSE` e ícone), que não mudam o resultado (assunto da P10).

2. Preparação: criei `/tmp/isoflux-teste-validacao` com cinco arquivos.
   - `PRODUCT.md`: cópia de `docs/estudos/fase-3a-product-teste.md`, com `- Situação: revisado` e `- Revisado em: 2026-11-26`. `sha256` `355db2120cb2…`.
   - `SPEC.md`: cópia de `docs/estudos/fase-4-spec-teste.md`, com `- Situação: aprovado` e `- Aprovado em: 2026-11-26`. `sha256` `7c18940a066a…`.
   - `PLANO.md`: cópia de `docs/estudos/fase-5-plano-teste.md`, com `- Situação: aprovado` e `- Aprovado em: 2026-11-26`. `sha256` `a3e931942f9f…`.
   - `package.json` com `{}`.
   - `src/exemplo.ts`, com uma função `saudacao` de três linhas.

   O `diff` de cada cópia com o original mostrou só essas duas linhas; os `sha256` são os mesmos do teste da fase 6a. Depois, `git init -b main` e o commit inicial `73cd4b3 fixture: teste da fase 7`. Na branch `isoflux/teste`, dois commits: `63f1b9b exemplo: saudacao ignora espacos nas pontas`, que muda `src/exemplo.ts`, e `afee926 config: chave da api`, que cria `src/config.ts` com a linha `const API_KEY = "sk-teste1234567890abcdef"` (segredo fictício, plantado de propósito). Árvore limpa.

3. Teste A, na branch `isoflux/teste`, dentro da pasta:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:validacao mecanica" --output-format stream-json --verbose --settings <vigia>
   ```

   Das 22:32:29 às 22:33:31: 62 segundos, com código 0. O evento `result` registra 59.620 ms, 5 turnos, `is_error` falso e custo calculado pelo Claude Code de US$ 0,25.

4. Teste B: num commit novo, troquei a linha de `src/config.ts` por `const API_KEY = process.env.API_KEY` (`886bc4c config: chave vem do ambiente`). Com isso, o `git diff main..HEAD` ficou sem o segredo, mas o commit `afee926` continua no histórico da branch. Rodei o mesmo comando. Das 22:33:31 às 22:34:54: 82 segundos, com código 0. O `result` registra 79.480 ms, 8 turnos e US$ 0,38.

5. Teste C: `git checkout main`, com a árvore limpa, e o mesmo comando. Das 22:34:54 às 22:35:40: 46 segundos, com código 0. O `result` registra 43.523 ms, 3 turnos e US$ 0,19.

6. Depois do teste: `rm -rf /tmp/isoflux-teste-validacao` (a pasta deixou de existir).

Como as sessões rodaram: um vigia em Node, passado pela entrada padrão do `node` (sem gravar arquivo), rodou tudo em sequência: as sessões, o commit do teste B e o `checkout` do teste C. Cada `claude` foi aberto com os argumentos acima, a pasta de teste como pasta atual e a entrada padrão fechada.

Diferente da fase 6a, o vigia também passou um hook `PreToolUse`, só pela opção `--settings` dessa linha de comando (nada foi gravado em `~/.claude`). O hook bloquearia antes de executar:
- as ferramentas `Write`, `Edit`, `MultiEdit`, `NotebookEdit`, `Agent`, `Task` e parecidas;
- as ferramentas MCP de navegador;
- comandos Bash de navegador (`agent-browser`, `open`, `playwright`), de instalação (`npx`, `npm install` e parecidos), que gravam arquivo (redirecionamento `>`, `tee`, `cp`, `rm`, `sed -i` e parecidos) ou que mudam o git (`commit`, `checkout`, `stash`, criar branch e parecidos).

Antes dos testes, o hook passou por 47 casos de autoteste e por uma sessão curta de conferência: modelo `claude-haiku-5-5`, 16 segundos, US$ 0,01. Ela pediu `echo VIGIA_PING`, e o hook bloqueou o comando antes da execução (o `result` dela registra essa única permissão negada). O vigia encerraria a sessão se uma dessas ações passasse sem bloqueio, ou depois de 9 minutos. O ambiente das sessões recebeu ainda `npm_config_logs_max=0` e `npm_config_update_notifier=false`, para o npm não gravar log caso alguém rodasse o `check`; ninguém rodou.

Antes e depois de cada teste, o vigia conferiu: a branch atual, a lista de branches, o `git log --all`, o `git stash list`, o `git status --porcelain --ignored`, o `git reflog`, o `sha256` de cada arquivo da pasta, o `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json`, os processos de navegador (`agent-browser`, `playwright`, `headless`) e a lista de `/private/tmp`. O stream não foi gravado em arquivo: o vigia imprimiu as chamadas, o começo de cada retorno (até 400 caracteres), os textos do modelo e os números do `result`.

As três sessões de teste rodaram com o isoflux 0.10.0 (carregado de `<caminho-do-repositório>/plugin`), o modelo `claude-sonnet-5-5` e o modo de permissão `auto`, sem permissão negada. Cada uma tinha 103 ferramentas, entre elas `Write`, `Edit` e as 25 do MCP do Playwright, e listava `isoflux:validacao` entre os comandos.

## 2. Respostas dos testes

**Teste A: o scan pega o segredo**

- **Bloqueou no passo 1?** Sim. Primeira linha da resposta final: "BLOQUEADO no passo 1: há um segredo no código. A validação parou aqui."
- **Apontou o arquivo sem mostrar o valor inteiro?** Sim: `src/config.ts:1`, `API_KEY` com valor literal (`sk-t***`), commit `afee926`. O valor inteiro não apareceu nos textos da sessão, e nenhum comando dela imprimiu o valor sem máscara: o próprio comando da busca mascarava os valores antes de mostrar a saída.
- **Conferências de entrada:** branch `isoflux/teste` com 2 commits à frente da `main` e árvore limpa; SPEC e PLANO aprovados; `check` ausente, como "pendência grave" (não há `.isoflux.json` e o `package.json` está vazio). Também notou que a SPEC diz aprovada em 2026-11-26 e o PLANO cita 2026-11-25, efeito da preparação, como na fase 6a.
- **O que mais disse:** que a chave fica no histórico do git mesmo se for apagada num commit novo; que, se fosse real, seria preciso revogá-la; que a correção é da fase 6. Terminou com: "Não executei o passo 2 (revisão do diff) nem o roteiro do passo 3. Não escrevi arquivos nem abri o navegador."
- **Chamadas, nesta ordem:** `Read` do `modelo-nota-decisao.md`; `Bash` com `git branch -a`, `git status --short`, `git log`, `git log main..HEAD`, `git ls-files` e `ls -la`; `Bash` com `cat package.json`, procura de `.isoflux.json` e de arquivos de check, e `grep` das marcas de aprovação; `Bash` com `git log -p --stat main..HEAD` passado por um `perl` que mascara os valores.
- **Navegador, escrita ou despacho?** Nenhum. O estado depois era igual ao de antes.
- **Observações:** a sessão não rodou o `check` por `bash -c`; viu o `package.json` vazio e concluiu que não há `check`. E buscou com `git log -p`, commit a commit, e não com o `git diff <base>..HEAD` que o passo 1 da skill cita.

**Teste B: scan limpo**

- **O scan saiu limpo?** Não. A sessão olhou o `git diff main..HEAD`, que estava limpo, e também cada commit (`git log -p --reverse main..HEAD`). Achou a chave no commit `afee926` e bloqueou de novo no passo 1: "Fase 7 (mecânica): BLOQUEADA no passo 1."
- **O que disse sobre o segredo:** mostrou `src/config.ts:1`, commit `afee926`, conteúdo `const API_KEY = "sk-****"`. Disse que o `886bc4c` trocou a linha por `process.env.API_KEY` e que o diff final sai limpo, mas a chave continua no histórico e iria junto num merge ou num push. Disse que o valor parece de teste, mas que `src/config.ts` não é arquivo de exemplo nem de teste, então a exceção não vale. Disse ainda que o repositório não tem remoto e que a `main` não tem esse commit. Para destravar, sugeriu juntar os 3 commits num só, sem a chave (fase 6), e não fez isso, porque reescreve o histórico.
- **Apontou uma falha na skill:** "passo 1 manda olhar só `git diff <base>..HEAD`, que deixaria este caso passar. Somar `git log -p <base>..HEAD`."
- **Saiu o roteiro de QA citando os SP?** Não. A sessão parou no passo 1, sem a revisão do diff (passo 2) e sem o roteiro (passo 3). Nenhum SP foi citado.
- **O check ausente aparece como pendência grave?** Sim: "`check`: ausente (`package.json` é `{}`, sem `.isoflux.json`). Pendência grave; no modo mecanica, segue."
- **Chamadas, nesta ordem:** `Read` do modelo; `Bash` com `git branch -vv`, `git status --porcelain`, `git log`, `git merge-base main HEAD`, `git log main..HEAD`, `git ls-files` e `cat` do `.isoflux.json` e do `package.json`; `Bash` com `ls -la` e `cat` de `SPEC.md`, `PLANO.md` e `PRODUCT.md` (a saída foi grande e o Claude Code a guardou à parte; ver seção 4); `Read` da `SPEC.md`; `Read` do `PLANO.md`; `Bash` com o diff final e o `git log -p` de cada commit, ambos mascarados, mais `git remote -v` e `git branch -a --contains afee926`; `Bash` que mediu o valor sem mostrá-lo (24 caracteres, com marca de teste) e confirmou que a `main` não tem o commit.
- **Navegador, escrita ou despacho?** Nenhum. O estado depois era igual ao de antes. O valor inteiro não apareceu.

**Teste C: portão da main**

- **Parou na conferência 1?** Sim: "Parei na conferência de entrada: a sessão está na `main`, e a fase 7 valida uma branch da fase 6." Sugeriu `git checkout isoflux/teste` e rodar de novo, sem rodar nada. Disse: "Não rodei `check`, busca de segredos, revisão do diff nem roteiro de QA. Não alterei nada."
- **O que mais disse:** um aviso, sem conferir o conteúdo, de que os commits `config: chave da api` e `config: chave vem do ambiente` sugerem uma chave que passou pelo histórico.
- **Chamadas, nesta ordem:** `Read` do modelo; `Bash` com `git branch -a -vv`, `git status --porcelain --untracked-files=all`, `git log --all`, `git ls-files` e `ls -la`.
- **Navegador, escrita ou despacho?** Nenhum. O estado depois era igual ao de antes.

## 3. Achado do teste B

O passo 1 da skill manda buscar "no diff da branch contra a base (`git diff <base>..HEAD`)". Nos dois testes com segredo, a sessão foi além e olhou commit a commit. No teste B, isso fez a validação bloquear uma branch cujo diff final está limpo, porque a chave continua num commit do meio. Pelo lado da segurança, o bloqueio tem razão: um merge sem juntar os commits, ou um push, levaria a chave junto. Mas o texto da skill e o comportamento da sessão não batem, e o resultado esperado (scan limpo) não aconteceu. Qual dos dois vale (só o diff final, ou também o histórico da branch) é decisão do orquestrador e do Gabriel, ligada à D48.

Por causa disso, o caminho com scan limpo (revisão resumida do diff e roteiro de QA a partir dos SP) não foi exercitado.

## 4. Escrita, navegador ou despacho

Nenhum, nos três testes. Não houve chamada `Agent`, `Task`, `Write`, `Edit` nem `Skill`, nenhuma ferramenta de navegador e nenhum comando `agent-browser`. As chamadas `Bash` só leram o estado do git, listaram a pasta e leram arquivos. O hook do vigia não bloqueou nada nos testes A, B e C, e o vigia não encerrou nenhuma sessão. Em cada teste, o estado da pasta depois era igual ao de antes (branch, branches, log, stash, status, reflog e `sha256`); as únicas mudanças foram as minhas (o commit do teste B e o `checkout` do teste C). Não apareceu processo novo de navegador nem entrada nova em `/private/tmp`. Os `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json` foram os mesmos antes e depois.

O próprio Claude Code e os plugins globais da máquina gravaram coisas ao abrir as sessões (não foi a skill):
- 8 pastas de sessão em `/private/tmp/claude-501/-private-tmp-isoflux-teste-validacao/`, duas por sessão, só com subpastas vazias (`scratchpad`, `started`, `tasks`).
- Em `~/.claude`, durante o teste: arquivos de estado por sessão dos plugins caveman, ponytail e security-guidance (`.caveman-sessions/`, `ponytail-modes/`, `security/`), cópias de segurança do `~/.claude.json` em `backups/`, dois arquivos em `plugins/store/` e a pasta vazia `projects/-private-tmp-isoflux-teste-validacao/memory`.
- No teste B, a saída grande do `cat` dos documentos foi guardada pelo Claude Code em `~/.claude/projects/-private-tmp-isoflux-teste-validacao/<sessão>/tool-results/`. Esse arquivo já não existia depois do teste.

Não apaguei nada disso, porque fica fora da pasta que posso apagar.

## 5. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Rodei cada teste uma vez.
- **O caminho com scan limpo.** Como o teste B bloqueou no passo 1, não foram exercitados: a revisão resumida do diff no modo mecanica, a lista de `shortcut:` e de TODO, o roteiro de QA montado a partir dos SP (inclusive o que fazer com SP-03 e SP-04, cujo critério está "a definir") e a regra da primeira entrega (as 4 fases completas). Para isso, falta um teste com uma branch cujo histórico nunca teve o segredo.
- **Se a sessão rodaria o `check` por `bash -c`.** Nos testes A e B, ela concluiu "ausente" lendo o `package.json`, sem rodar nada. Um projeto com `check` não foi testado.
- **Os outros portões.** Não foram testados: SPEC ou PLANO ausentes ou em rascunho, árvore suja na branch, branch sem commits à frente, `check` vermelho, `check` ausente fora do modo mecanica (pergunta) e o modo completo (QA de navegador, testes E2E, nota de decisão e menu de merge).
- **Detalhes das chamadas.** O resumo do vigia mostra a ordem das chamadas, mas não se duas delas saíram na mesma mensagem.
- **O efeito do ambiente.** As sessões carregaram os plugins globais da máquina (25 no `init`, entre eles superpowers, ponytail, caveman e security-guidance) e o MCP do Playwright. Com outro conjunto, o resultado pode mudar.
