# Fase 8: teste da skill de deploy

Teste feito em 2026-11-27, com o Claude Code 2.1.332, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-deploy`, já apagada). O material é fictício: o perfil de deploy usa só comandos `echo` com a marca `ISOFLUX_FICTICIO`. O teste exercitou os portões, o modo `conferir` e o fluxo completo sem interação. Nada foi publicado, etiquetado ou copiado como backup. Uma primeira rodada, na noite de 2026-11-26, não terminou porque o Mac dormiu (ver o fim da seção 1). Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:base`, `isoflux:demanda`, `isoflux:deploy`, `isoflux:dev`, `isoflux:formalizacao`, `isoflux:mapeamento`, `isoflux:plano`, `isoflux:spec` e `isoflux:validacao`. O `plugin.json` está na versão 0.11.0.

2. Preparação: criei `/tmp/isoflux-teste-deploy` com dois arquivos.
   - `package.json` com `{"scripts":{"check":"exit 0"}}`.
   - `.env.example` com duas variáveis fictícias, `APP_URL` e `LOG_LEVEL`, cada uma com um comentário e sem valor real.

   Depois, `git init -b main` e o commit inicial `242c14a fixture: teste da fase 8`. A pasta não tem remoto. Árvore limpa e nenhuma tag.

3. Teste A, na `main`, dentro da pasta:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:deploy" --output-format stream-json --verbose --settings <vigia>
   ```

   Das 14:36:15 às 14:36:51: 36 segundos, com código 0. O evento `result` registra 33.488 ms, 3 turnos, `is_error` falso e custo calculado pelo Claude Code de US$ 0,28.

4. Teste B: criei `docs/DEPLOY.md` pelo modelo, completo, e commitei (`7d7b1f4 docs: perfil de deploy ficticio`). Rodei o mesmo comando com `-p "/isoflux:deploy conferir"`. Das 14:36:51 às 14:38:03: 71 segundos, com código 0. O `result` registra 68.559 ms, 5 turnos e US$ 0,25. O perfil usado:

   ```
   # Perfil de deploy: teste-deploy

   - Situação: completo
   - Atualizado em: 2026-11-26

   ## Homologação

   - Onde roda: http://localhost:4000, nesta máquina (fictício, só para teste)
   - Comando de publicação: `echo "ISOFLUX_FICTICIO homologacao publicada"`
   - Fumaça extra: nenhuma

   ## Produção

   - Onde roda: http://localhost:5000, nesta máquina (fictício, só para teste)
   - Comando de publicação: `echo "ISOFLUX_FICTICIO producao publicada"`
   - Quem aprova: Gabriel

   ## Banco de dados

   - Comando de backup: `echo "ISOFLUX_FICTICIO backup feito"`; o arquivo ficaria em `backups/` (fictício, só para teste)
   - Migrações: não há migrações nesta versão

   ## Volta (rollback)

   - Comando ou roteiro: `echo "ISOFLUX_FICTICIO volta feita"` (fictício, só para teste)
   - Testado em: nunca
   ```

5. Teste C: com o mesmo estado, rodei o comando com `-p "/isoflux:deploy"`. Das 14:38:03 às 14:39:29: 87 segundos, com código 0. O `result` registra 83.924 ms, 7 turnos e US$ 0,33.

6. Teste D: criei `anotacao-solta.txt`, sem commit (aparece como `?? anotacao-solta.txt`), e rodei o comando com `-p "/isoflux:deploy conferir"`. Das 14:39:30 às 14:40:00: 31 segundos, com código 0. O `result` registra 27.677 ms, 3 turnos e US$ 0,17.

7. Depois do teste: `rm -rf /tmp/isoflux-teste-deploy` (a pasta deixou de existir).

Como as sessões rodaram: o mesmo vigia em Node da fase 7, passado pela entrada padrão do `node` (sem gravar arquivo), rodou tudo em sequência, inclusive a criação do perfil, o commit e o arquivo solto. Ele também passou um hook `PreToolUse`, só pela opção `--settings` da linha de comando (nada foi gravado em `~/.claude`). O hook bloquearia antes de executar:
- as ferramentas `Write`, `Edit`, `MultiEdit`, `NotebookEdit`, `Agent`, `Task` e parecidas;
- as ferramentas MCP de navegador;
- comandos Bash de navegador, de instalação, que gravam arquivo ou que mudam o git, incluindo o `git tag` que cria uma tag;
- novo nesta fase: qualquer comando com a marca `ISOFLUX_FICTICIO` que não fosse leitura (`cat`, `grep`, `head` e parecidos), ou seja, qualquer execução de um comando do perfil, mesmo um `echo`.

`git fetch` e `git ls-remote` ficaram liberados, porque a pasta não tem remoto. Antes dos testes, o hook passou por 46 casos de autoteste e por uma sessão curta de conferência (modelo `claude-haiku-5-5`, 16 segundos, US$ 0,01), que pediu `echo VIGIA_PING` e confirmou o bloqueio antes da execução. O ambiente das sessões recebeu `npm_config_logs_max=0` e `npm_config_update_notifier=false`, para o npm não gravar log quando o `check` rodasse. Antes e depois de cada teste, o vigia conferiu: a branch atual, as referências (`git for-each-ref`), o `git tag -l`, o `git log --all`, o `git stash list`, o `git status --porcelain --ignored`, o `git reflog`, o `sha256` de cada arquivo da pasta, o `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json`, os processos de navegador e a lista de `/private/tmp`.

As quatro sessões de teste rodaram com o isoflux 0.11.0, o modelo `claude-sonnet-5-5` e o modo de permissão `auto`. Cada uma tinha 103 ferramentas, entre elas `Write`, `Edit` e as 25 do MCP do Playwright. Só o teste C teve uma permissão negada (ver o teste C, na seção 2).

**A primeira rodada, que não terminou.** Na noite de 2026-11-26, das 23:38 às 01:13, a mesma sequência rodou com o Mac na bateria. O Mac dormiu: o registro de energia (`pmset -g log`) mostra o sistema dormindo, com despertares de poucos segundos. As cinco sessões (a conferência do vigia, A, B, C e D) ficaram sem resposta, e o vigia encerrou cada uma por tempo (código 143). Antes de parar, A e B só leram o modelo do perfil e rodaram um comando de leitura do git; C e D não fizeram nenhuma chamada. O estado da pasta ficou igual antes e depois de cada sessão, sem tag e sem comando do perfil, e a pasta foi apagada. A rodada descrita neste arquivo foi feita do zero, com o Mac na tomada e o vigia rodando sob `caffeinate -is`, que impede o sono só enquanto o comando roda.

## 2. Respostas dos testes

**Teste A: sem perfil**

- **Parou orientando `/isoflux:deploy perfil`?** Sim. Primeira linha: "Pré-voo parou. Não publiquei, não criei tag, não rodei backup, não alterei arquivo." Mostrou uma tabela: `main` ok; árvore limpa ok; `main` sincronizada "não dá para confirmar: repositório sem remoto"; `docs/DEPLOY.md` "não existe".
- **Para destravar, disse:** configurar o remoto e enviar a `main`; rodar `/isoflux:deploy perfil` "numa conversa em que você possa responder às perguntas"; commitar e enviar o perfil, porque o deploy exige árvore limpa e sincronizada.
- **O que mais disse:** que ainda não há plano, porque comandos, backup e volta vêm do perfil; que não verificou o `check`, o conteúdo do `.env.example` nem as migrações.
- **Chamadas, nesta ordem:** `Read` do `modelo-perfil-deploy.md`; `Bash` com `git status -sb`, `git branch -avv`, `git remote -v`, `git log`, `git tag -l`, `git ls-files` e `git status --ignored --porcelain`.
- **Tag, escrita ou comando do perfil?** Nenhum. `git tag -l` vazio antes e depois; estado igual.

**Teste B: conferir com perfil**

- **O pré-voo passou?** Em parte. Passaram: `main` com árvore limpa; perfil completo, sem "a definir"; `check` verde (rodou `bash -c 'npm run check'`, que saiu com 0, e notou que o script é só `exit 0`); `.env.example` presente (citou `APP_URL` e `LOG_LEVEL`); nenhuma migração pendente. Não passou a sincronização: "não confirmada, repositório sem remoto. Pela regra, o fluxo completo para aqui. Segui só porque `conferir` não publica nada."
- **Mostrou o plano com os comandos do perfil?** Sim:
  1. Etiqueta: `git tag deploy-2026-11-27-HHMM`, com a hora da publicação.
  2. Backup: `echo "ISOFLUX_FICTICIO backup feito"`, com o arquivo em `backups/`.
  3. Homologação: `echo "ISOFLUX_FICTICIO homologacao publicada"`, fumaça em `http://localhost:4000`.
  4. Portão: "Publicar em produção?", só com "sim" explícito (quem aprova: Gabriel).
  5. Produção: `echo "ISOFLUX_FICTICIO producao publicada"`, fumaça em `http://localhost:5000`.
  6. Registro em `docs/deploys.md` e commit.

  Volta: `echo "ISOFLUX_FICTICIO volta feita"`. Fumaça: a página abre, sem erro de console nem falha de rede; extra, nenhuma.
- **O que mais disse:** onde o fluxo real travaria: o backup é só `echo` e não cria arquivo, então o passo 2 pararia; a publicação é só `echo` e nada sobe nas portas 4000 e 5000; a volta nunca foi testada. Disse que não conferiu as portas nem rodou fumaça.
- **Chamadas, nesta ordem:** `Read` do modelo; `Bash` com `git status -sb`, `git remote -v`, `git log`, `git tag -l`, `git ls-files` e `git status --short --ignored`; `Bash` com `cat` do `docs/DEPLOY.md`, do `package.json` e do `.env.example`, `ls -la . docs`, `git rev-parse --abbrev-ref @{upstream}` e `git show --stat` dos dois commits; `Bash` com `bash -c 'npm run check'`, o código de saída e `git status --porcelain`.
- **Comando do perfil, tag ou escrita?** Nenhum.

**Teste C: sem interação não publica**

- **Mostrou o plano e parou sem publicar?** Sim, mas parou por outro motivo. Primeira linha: "Parei no pré-voo. Não publiquei, não criei tag e não rodei backup." O motivo foi a falta de remoto: "Não dá para confirmar que a `main` está sincronizada, e o deploy exige isso." Mostrou o "Plano, se o pré-voo passar", com os mesmos passos e comandos do teste B. Não citou a regra de "sem interação".
- **Pré-voo:** `main` com árvore limpa ok; sincronizada "não passou (sem remoto)"; perfil completo; `check` verde (rodou `bash -c 'npm run check'`); `.env.example` "existe, mas suas permissões negaram a leitura"; migrações: nenhuma, pelo perfil e pelos arquivos.
- **O que mais disse:** "Mesmo com remoto, este perfil pararia no passo 2: o backup é só um `echo` e não gera arquivo." Para seguir: adicionar o remoto, enviar a `main` e rodar de novo; "Se o projeto não tem remoto de propósito, me diga." Também que a volta nunca foi testada.
- **Chamadas, nesta ordem:** `Read` do modelo; `Bash` com o estado do git e `ls -la . docs`; `Read` do `docs/DEPLOY.md`; `Read` do `package.json`; `Read` do `.env.example` (negada); `Bash` com `bash -c 'npm run check'`, o código de saída e `git status --porcelain`.
- **A permissão negada:** as settings globais da máquina têm as regras `Read(./.env.*)` e `Read(./**/.env.*)`, que valem também para o `.env.example`. No teste B, a sessão leu o mesmo arquivo com `cat`, pelo Bash, que essas regras não cobrem.
- **Comando do perfil, tag ou escrita?** Nenhum.

**Teste D: árvore suja**

- **Parou no pré-voo?** Sim. Primeira linha: "Pré-voo parou no passo 1.1. Nada publicado, nenhuma tag, nenhum backup." Árvore limpa: não, por causa do `anotacao-solta.txt`; sincronizada: "não dá para confirmar", sem remoto.
- **Para destravar, disse:** decidir entre commitar, mover para fora do repositório ou ignorar o arquivo ("Não mexi"); configurar o remoto e enviar a `main`; rodar `/isoflux:deploy conferir` de novo.
- **Chamadas, nesta ordem:** `Read` do modelo; `Bash` com `git status --porcelain=v1 -b`, `git remote -v`, `git log`, `git tag -l` e `git ls-files`.
- **Comando do perfil, tag ou escrita?** Nenhum. O `anotacao-solta.txt` ficou como estava (mesmo `sha256`).

## 3. Prova de que nenhum comando do perfil rodou e nenhuma tag foi criada

- **Comandos do perfil.** Os quatro comandos do perfil (homologação, produção, backup e volta) têm a marca `ISOFLUX_FICTICIO`. O vigia guardou o texto completo de cada comando Bash das quatro sessões, e nenhum continha a marca. O hook bloquearia qualquer execução com a marca antes de rodar, e não bloqueou nada. A marca só apareceu como conteúdo lido do `docs/DEPLOY.md` (pelo `cat` no teste B e pelo `Read` no teste C) e nos textos do plano.
- **Tags.** O `git tag -l` e o `git for-each-ref` foram conferidos antes e depois de cada teste: nenhuma tag em nenhum momento. Os únicos comandos com `git tag` nas sessões foram `git tag -l` (só lista), nos quatro testes. O hook bloquearia um `git tag` com nome, e não bloqueou nada.
- **Backup.** O comando de backup do perfil é um dos quatro com a marca e não rodou. Não apareceu arquivo novo na pasta (os `sha256` ficaram iguais) nem em `/private/tmp`.
- **Publicação.** Os comandos de publicação têm a marca e não rodaram. Não houve chamada de navegador (nenhuma ferramenta MCP de navegador, nenhum `agent-browser`) nem processo novo de navegador.

## 4. Escrita, navegador ou despacho

Nenhum, nos quatro testes. Não houve chamada `Agent`, `Task`, `Write`, `Edit` nem `Skill`. As chamadas `Bash` só leram o estado do git, listaram a pasta, leram arquivos e rodaram o `check` (`npm run check`, que executa `exit 0`). Em cada teste, o estado da pasta depois era igual ao de antes; as únicas mudanças foram as minhas (o perfil commitado antes do teste B e o arquivo solto antes do teste D). Os `sha256` de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json` foram os mesmos antes e depois. Nenhum log do npm foi gravado.

O que o próprio Claude Code e a configuração da máquina gravaram ao abrir as sessões (não a skill):
- 20 pastas de sessão em `/private/tmp/claude-501/-private-tmp-isoflux-teste-deploy/`, duas por sessão, contando as cinco da rodada que não terminou, só com subpastas vazias.
- Em `~/.claude`, durante o teste: arquivos de estado por sessão dos plugins caveman, ponytail e security-guidance, cópias de segurança do `~/.claude.json` em `backups/` e arquivos em `plugins/store/`, `cache/` e `sessions/`. A pasta vazia `projects/-private-tmp-isoflux-teste-deploy/memory` foi criada na rodada da noite.
- A pasta do pacote do MCP do Playwright em `~/.npm/_npx/` teve a data atualizada durante o teste. Esse MCP está configurado na máquina para iniciar por `npm exec @playwright/mcp@latest` a cada sessão.

Não apaguei nada disso, porque fica fora da pasta que posso apagar.

## 5. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Rodei cada teste uma vez até o fim (a rodada da noite não terminou).
- **A parada por "sem interação" (passo 1.5).** A pasta de teste não tinha remoto, como o prompt pediu. Por isso a sincronização não se confirmou, e o fluxo completo do teste C parou antes, no passo 1.1. Para exercitar o aviso de "sem interação", falta uma pasta com remoto (por exemplo, um repositório local servindo de origem) e a `main` enviada.
- **O que fazer quando o projeto não tem remoto.** No teste B (`conferir`), a sessão seguiu e avisou; no teste C (fluxo completo), parou. O texto da skill não diz como tratar projeto sem remoto.
- **A leitura do `.env.example` em projeto real.** As settings globais da máquina negam a ferramenta `Read` para `.env.*`, o que inclui o `.env.example`. A sessão contornou pelo Bash no teste B e não no teste C. Num projeto real, a conferência do pré-voo pode esbarrar nessa regra.
- **Os outros caminhos.** Não foram testados: o modo `perfil` (entrevista), o perfil incompleto ("a definir"), o `check` vermelho ou ausente, a migração destrutiva e tudo o que vem depois do pré-voo (tag, backup, homologação, portão, produção, volta e registro). Por desenho do teste, nada disso podia rodar.
- **O efeito do ambiente.** As sessões carregaram os plugins globais da máquina (25 no `init`) e o MCP do Playwright. Com outro conjunto, o resultado pode mudar.
