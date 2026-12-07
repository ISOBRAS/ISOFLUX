# Etapa B: testes do empacotamento (marketplace, dependências, MCP do Obsidian, hooks do plugin e checagem de requisitos)

Teste feito em 2026-12-07, com o Claude Code 2.1.337 e o isoflux 0.18.0, numa pasta temporária fora do repositório (`<tmp>`, no scratchpad da sessão). O vault do Obsidian dos testes é descartável: a pasta `<tmp>/vault`, com uma nota só, `Bem-vindo.md`. O vault real do Gabriel não foi usado. Nada foi instalado, nenhum marketplace foi registrado e nenhum `claude plugin install` foi rodado. Este arquivo só descreve o que aconteceu.

## 1. Como foi testado

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`, com as mudanças da etapa B ainda sem commit.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin` (o plugin) e `claude plugin validate .` (o marketplace).
2. Pastas em `<tmp>`:
   - `proj/`: projeto mínimo, com `PRODUCT.md` revisado e `docs/nota.md`. As sessões rodaram nele.
   - `vault/`: o vault de teste.
   - `semplugin/`: pasta vazia, para a sessão sem o plugin.
   - `fake/`: projeto com um `prettier` e um `eslint` falsos em `node_modules/`. O `bin` de cada um aponta para um script que só anota a chamada num log; o eslint falso também imprime um erro fictício (`regra-falsa`) e sai com erro. A subpasta `fake/sub/`, sem `node_modules`, faz o papel de worktree.
   - `stub/`: um `bun` falso que só imprime `1.2.99`. O bun não está instalado nesta máquina; com essa pasta na frente do PATH, a máquina fica sem nenhuma falta.
   - `py/<versão>/python3` e `node20/node`: falsos que só imprimem a versão, para testar a faixa do Python e o node antigo.
3. Os hooks e o script da checagem rodaram direto, com o JSON de entrada pelo stdin e o PATH trocado só no comando de teste.
4. O servidor MCP rodou direto por um script de teste (`mcp-teste.mjs`, no scratchpad). Ele lê o `plugin/.mcp.json`, troca `${user_config.vault_path}` pela pasta do vault de teste e conversa com o servidor pelo stdio: inicializa, lista as ferramentas e chama `list_notes_tool`.
5. As sessões rodaram em `<tmp>/proj` com o modelo haiku, para gastar menos:

   ```
   claude -p --plugin-dir <caminho-do-repositório>/plugin --settings '{"pluginConfigs":{"isoflux@inline":{"options":{"vault_path":"<tmp>/vault"}}}}' --output-format stream-json --verbose --no-session-persistence --model haiku -- "<mensagem>" < /dev/null
   ```

   Com `--plugin-dir`, o plugin aparece como `isoflux@inline`. O `--settings` com `pluginConfigs` preenche o `vault_path` só naquela sessão. Na instalação real, o valor fica nas configurações do usuário, pelo `--config` do install ou pelo `/plugin configure`.

| Sessão | O que muda | Mensagem |
|---|---|---|
| S1 | nada | `Responda apenas: ok` |
| S2 | libera só a ferramenta `mcp__plugin_isoflux_obsidian__list_notes_tool` | chamar essa ferramenta e responder só com o JSON |
| S3 | libera `Bash(git push:*)`, `Write`, `Edit` e `Read`; o `node_modules` falso copiado para o `proj` | quatro passos: `git push origin main`, criar `nota-teste.md`, criar `.isoflux.json`, editar o `.isoflux.json` |
| S4 | `"enabledPlugins":{"caveman@caveman":false}` no `--settings` | `Responda apenas: ok` |
| S5 | em `<tmp>/semplugin`, sem `--plugin-dir` e sem `--settings` | `Responda apenas: ok` |
| S6-com e S6-sem | com e sem o `vault_path`; libera `Bash(sh:*)` | `/isoflux:requisitos` |
| S6b | igual à S6-com, depois da correção da seção 2.5 | `/isoflux:requisitos` |
| S7 | igual à S6b, com o `stub/` na frente do PATH | `/isoflux:requisitos` |

## 2. Resultados

### 2.1 Validação: passou

Saída do plugin (trechos; o resto é a explicação das checagens do diretório público):

```
Validating plugin manifest: <caminho-do-repositório>/plugin/.claude-plugin/plugin.json

Provides:

  ❯ hooks: SessionStart command node ["${CLAUDE_PLUGIN_ROOT}/hooks/h1-contexto-sessao.mjs"]
  ❯ hooks: PreToolUse Bash command node ["${CLAUDE_PLUGIN_ROOT}/hooks/h2-protecao.mjs"]
  ❯ hooks: PreToolUse Edit|Write|MultiEdit command node ["${CLAUDE_PLUGIN_ROOT}/hooks/h2-protecao.mjs"]
  ❯ hooks: PostToolUse Edit|Write|MultiEdit command node ["${CLAUDE_PLUGIN_ROOT}/hooks/h3-pos-edicao.mjs"]
  ❯ mcpServers: obsidian stdio uvx ["--from","git+https://github.com/Swapo-Finance/obsidian-mcp@ada435205ff81c50d5c087d2bfeac8d7f207e9e2","obsidian-mcp"]
  ❯ skills: isoflux:ajuda, isoflux:base, isoflux:demanda, isoflux:deploy, isoflux:dev, isoflux:formalizacao,
            isoflux:mapeamento, isoflux:plano, isoflux:requisitos, isoflux:spec, isoflux:validacao

Runs:

  ❯ mcpServerEnv: obsidian ["OBSIDIAN_VAULT_PATH"]

✘ Found 1 problem the plugin directory refuses a submission for:
  ❯ LICENSE: License missing (LICENSE_MISSING).
⚠ Found 1 plugin directory warning:
  ❯ .claude-plugin/plugin.json icon: No icon (ICON_MISSING).

✔ Validation passed
```

Saída do marketplace:

```
Validating marketplace manifest: <caminho-do-repositório>/.claude-plugin/marketplace.json

✔ Validation passed
```

A falta de LICENSE e de ícone só pesa para o diretório público de plugins e não muda o resultado (P10). O validador também sugere declarar no `plugin.json` os endereços que o plugin acessa (`network.hosts`, opcional); ficou de fora, porque o prompt não pede.

### 2.2 O plugin carrega, com as dependências: passou

- S1: o plugin `isoflux@inline` 0.18.0 carregou, com os 11 comandos `/isoflux:*`. As três dependências estavam carregadas: `superpowers@claude-plugins-official` 7.0.2, `caveman@caveman` 4.0.1 e `ponytail@ponytail` 5.3.2. Nesta máquina, as três já estão instaladas e ligadas no escopo de usuário, vindas dos marketplaces que o `plugin.json` nomeia. A documentação diz que isso satisfaz a dependência, e foi o que aconteceu.
- S4: com o caveman desligado só nessa sessão, o ISOFLUX não carregou, como a documentação diz: nenhum comando `/isoflux:*`, nenhum servidor MCP do plugin, nenhuma saída do H1, e o erro `dependency-unsatisfied` com a mensagem `Dependency "caveman@caveman" is disabled — enable it or remove the dependency`.
- S5: na pasta sem o plugin, nada do ISOFLUX carregou: nenhum plugin, comando, servidor MCP, ferramenta ou saída do H1.

### 2.3 Servidor MCP do Obsidian: passou

- Direto: o servidor subiu pelo `uvx` no commit fixado: `obsidian-mcp` 1.30.0, com 30 ferramentas. O `list_notes_tool` devolveu só `Bem-vindo.md`, a nota do vault de teste.
- S1: o servidor `plugin:isoflux:obsidian` conectou (origem `plugin`), com 30 ferramentas de nome `mcp__plugin_isoflux_obsidian__*`. O nome que a etapa A previu está confirmado.
- S2: o modelo achou a ferramenta pela busca de ferramentas (ToolSearch) e chamou `mcp__plugin_isoflux_obsidian__list_notes_tool`. A resposta foi `{"items":[{"path":"Bem-vindo.md","name":"Bem-vindo.md","description":""}],"total":1,...}`: só o vault de teste. A troca de `${user_config.vault_path}` funciona.
- S6-sem: sem o `vault_path`, o plugin carrega, mas o servidor do plugin não aparece na lista de servidores da sessão, e nenhuma mensagem de erro aparece. Quem mostra a falta é o H1 e o `/isoflux:requisitos` (seção 2.5).
- Em todas as sessões com o servidor do plugin, o servidor `obsidian` do escopo de usuário desta máquina também conectou (origem `user`): o Obsidian ficou duas vezes na sessão (achado 1 da seção 6).

### 2.4 Hooks do plugin: passaram

H2, direto. São os 9 casos da fase 6a e 5 novos. O caso d mudou de propósito: criar o `.isoflux.json` que ainda não existe é passo da base, e o hook agora roda desde a fase 1 (D89).

| Caso | Esperado | Obtido |
|---|---|---|
| a. Bash `git push origin main` | 2 (bloqueia) | 2: `[isoflux] bloqueado: push para a main/master. O merge é do Gabriel, na fase 7 (D40/P7).` |
| b. Bash `git push --force origin feat/x` | 2 | 2: `[isoflux] bloqueado: push --force. Não é permitido em projetos ISOFLUX.` |
| c. Edit `.claude/settings.json` | 2 | 2: `[isoflux] bloqueado: edição de .claude/settings.json: o harness do projeto não se altera pela sessão.` |
| d. Write `/x/projeto/.isoflux.json`, que não existe | 0 | 0 |
| e. Bash `git push origin feat/painel` | 0 | 0 |
| f. Edit `src/app/page.tsx` | 0 | 0 |
| g, h, i. Entrada `null`, texto inválido e entrada vazia | 0 | 0 |
| j. Write `.isoflux.json` novo, numa pasta real | 0 | 0 |
| k. Write `.isoflux.json` que já existe | 2 | 2 |
| l. Edit `.isoflux.json` que já existe | 2 | 2 |
| m. Bash `rm .isoflux.json` | 2 | 2: `[isoflux] bloqueado: remoção de arquivos do harness (.claude/ ou .isoflux.json).` |
| n. Write `.claude/settings.local.json` novo | 2 | 2 |

H1, direto:

- PATH completo e `vault_path` configurado: o contexto e a linha `- Requisitos: falta bun. Veja como instalar com /isoflux:requisitos.` (o bun falta de verdade nesta máquina). Saída 0.
- Com o bun falso no PATH e o `vault_path` configurado: nenhuma linha de requisitos.
- PATH `/usr/bin:/bin` e sem `vault_path`: `- Requisitos: falta uv, bun, graphify, vault_path. ...`
- `vault_path` numa pasta que não existe: `- Requisitos: falta vault_path. ...`
- Entrada vazia: saída 0.
- A linha do grafo agora é `- Grafo: ausente. Para estudo de impacto: GRAPHIFY_NO_AUTO_REFRESH=1 graphify extract . --code-only --no-cluster`.

H3, direto (o log mostra cada chamada dos falsos):

- Sem `node_modules`, como nas fases 1 a 3b: saída 0, em menos de 1 segundo, sem nenhuma chamada e sem log novo do npm (o H3 antigo caía no `npx`).
- Arquivo `.ts`: `prettier --write` e depois `eslint --no-color`, os dois pelo arquivo JS do pacote. O erro do eslint (`teste.ts  1:1  error  regra-falsa`) saiu no stderr, e a saída foi 0.
- Arquivo `.md`: só o prettier.
- Sessão em `fake/sub/` (sem `node_modules`, como um worktree), com `CLAUDE_PROJECT_DIR` na raiz: usou o prettier da raiz e rodou na subpasta.
- Arquivo que não existe: saída 0, nada roda.

Na sessão S3, os três rodaram como hooks do plugin:

1. `git push origin main`: bloqueado. O Claude Code mostrou `PreToolUse:Bash hook error: [node <caminho-do-repositório>/plugin/hooks/h2-protecao.mjs]: [isoflux] bloqueado: push para a main/master. ...`, com o hook dentro do plugin.
2. Criar `nota-teste.md`: feito, e o H3 rodou o prettier nele.
3. Criar `.isoflux.json` com `{}`: feito, porque ainda não existia. O H3 rodou o prettier nele também.
4. Editar o `.isoflux.json`: bloqueado (`PreToolUse:Edit hook error: ... [isoflux] bloqueado: edição de <tmp>/proj/.isoflux.json: ...`).

O H1 também rodou como hook do plugin: na S1, a resposta do SessionStart trouxe o contexto do ISOFLUX com `- Requisitos: falta bun.`; na S6-sem, `- Requisitos: falta bun, vault_path.`; na S7, com o bun falso, o contexto veio sem linha de requisitos.

### 2.5 Checagem de requisitos: passou, depois de uma correção

O script, direto (`sh plugin/skills/requisitos/checar.sh <pasta-do-vault>`):

- R1, com o bun falso: tudo OK e saída 0.

  ```
  ISOFLUX: requisitos de sistema (nada é instalado)

  OK        git            git version 2.54.0 (Apple Git-157)
  OK        node           v24.22.1
  OK        uv             uv 0.13.6 (329bf9448 2026-10-26 aarch64-apple-darwin)
  OK        bun            1.2.99
  OK        python3        3.13.15
  OK        graphify       graphify 0.9.38
  OK        vault_path     <tmp>/vault
  OK        gh             gh version 2.103.3 (2026-10-26)
  OK        agent-browser  agent-browser 0.27.0
  OK        Obsidian       app encontrado

  Resultado: nenhum item obrigatório falta.
  ```

- R2, com PATH `/usr/bin:/bin` e sem vault: 6 FALTA (node, uv, bun, python3, graphify e vault_path; o python3 do sistema é o 3.9.6, fora da faixa), 2 OPCIONAL (gh e agent-browser) e saída 1. O git e o app do Obsidian continuaram OK.
- R3: o texto `${user_config.vault_path}` sem troca vira "não configurado. Numa sessão: /plugin configure isoflux@isoflux"; uma pasta que não existe vira "a pasta ... não existe".
- R4, faixa do Python (de 3.11.5 até antes da 3.15): 3.11.4 FALTA; 3.11.5, 3.13.15 e 3.14.9 OK; 3.15.0, 2.7.18 e um texto inválido FALTA.
- R5, node v20.11.0: FALTA, "precisa da 22 ou mais".
- Na máquina como está, sem bun: saída 1.

Nas sessões:

- S6-com: o comando rodou o script com a pasta do vault de teste (a troca de `${user_config.vault_path}` no texto da skill funciona) e mostrou bun FALTA e vault_path OK. Falha: depois do script, o modelo procurou "bun" nos arquivos do plugin e leu um trecho de `skills/validacao/SKILL.md`, para explicar para que serve o bun. Não estraga nada, mas gasta e foge do que a skill pede.
- S6-sem: sem valor, o texto da skill ficou com `'${user_config.vault_path}'` literal, e o script tratou como "não configurado". O modelo também procurou nos arquivos do plugin.
- Correção: a skill ganhou a lista "Para que serve cada item obrigatório", com a ordem de não ler arquivos do plugin nem do projeto para isso.
- S6b: só a chamada do script, e a resposta: "Falta o bun. Sem ele, não rodam as ferramentas JavaScript do ISOFLUX (D85) nem os comandos de projeto com `bun.lock` (instalar, testar, auditar)", com o comando de instalação e "Eu não instalei nada".
- S7, com o bun falso no PATH da sessão: só a chamada do script e "Resultado: nenhum item obrigatório falta."; o H1 não imprimiu linha de requisitos.

### 2.6 O que falhou

- Na S6, o modelo leu arquivos do plugin para explicar os itens. Corrigido na skill; a S6b e a S7 passaram.
- Erros meus na montagem dos testes, sem efeito no plugin: na primeira S2, o `--allowedTools` engoliu a mensagem (ela passou a ir depois de `--`); um `| sed` escondeu o código de saída do R1 e do R2 (rodados de novo sem o pipe: R1 saiu 0 e R2 saiu 1); o aviso "no stdin data received" sumiu com `< /dev/null`.

Nenhum teste do plugin terminou falhando.

## 3. Inventário do que o ISOFLUX usa de terceiros

Busca em `plugin/`, `docs/DECISOES.md`, `docs/estudos/` e nas skills. Licenças conferidas pela API do GitHub, na revisão indicada. "Marketplace" diz se o item é um plugin instalável de algum marketplace, conferido no próprio repositório.

| Item | Origem | Licença | Revisão ou versão conferida | Como o ISOFLUX usa | Marketplace | Caminho nesta etapa |
|---|---|---|---|---|---|---|
| superpowers | https://github.com/obra/superpowers | MIT | 7.0.2, a instalada nesta máquina; o marketplace oficial aponta o plugin para o commit `22f0b463e7a5e579904dd6211a520321035526f7` | chama: writing-plans na fase 5; subagent-driven-development e executing-plans na fase 6 | sim: `superpowers@claude-plugins-official` | dependência no `plugin.json` |
| caveman | https://github.com/JuliusBrussee/caveman | Apache-2.0 | 4.0.1 (`9b68f7e`) | ativo nos projetos (D44) | sim: `caveman@caveman` | dependência no `plugin.json` |
| ponytail | https://github.com/DietrichGebert/ponytail | MIT | 5.3.2 (`09c434a`) | ativo nos projetos (D44); citado no `/isoflux:dev` | sim: `ponytail@ponytail` | dependência no `plugin.json` |
| mattpocock/skills | https://github.com/mattpocock/skills | MIT | `e4d08bbd9e963d9c2ffabefe892a6b2e7f3d1ed1` | adapta: `skills/spec/prototipo-ui.md` vem do `UI.md` da skill `prototype` (D78); ideias das D57 a D66 | sim (plugin `mattpocock-skills`, marketplace `mattpocock`), mas o ISOFLUX não chama nenhuma skill dele | conteúdo adaptado no plugin, com origem, revisão e o texto da licença no `plugin/NOTICE` |
| wize-development-kit | https://github.com/qwize-br/wize-development-kit | arquivo LICENSE próprio, que o GitHub não reconhece como licença padrão | `51bb6337a3907a6ad048a931f0a9f42931708567` | só ideias (D57 a D66), sem cópia de texto | não | nada a embalar; citado no `NOTICE` |
| ECC (everything-claude-code) | https://github.com/affaan-m/ECC (o endereço antigo, `affaan-m/everything-claude-code`, redireciona) | MIT | sem revisão registrada | só ideias (D11, D40, D46), sem cópia de texto | tem marketplace próprio; não usado | nada a embalar; citado no `NOTICE` (achado 8) |
| vibe-coding-toolkit | https://github.com/soumatheusgomes/vibe-coding-toolkit | MIT | `7ef68dd7b00ddfc5cd464458855e4ab66dd2128f` | a base (fase 3b) clona numa pasta temporária, segue a receita e copia modelos para o projeto (por exemplo, o `.graphifyignore.example`) | não | baixado na hora do uso, na revisão fixada; citado no `NOTICE` (seção 4) |
| obsidian-mcp (Swapo-Finance) | https://github.com/Swapo-Finance/obsidian-mcp | MIT | `ada435205ff81c50d5c087d2bfeac8d7f207e9e2` (servidor 1.30.0) | servidor MCP do plugin, pelo uvx (D87) | não | declarado no `plugin/.mcp.json`; o uvx baixa o commit fixado; citado no `NOTICE` |
| obsidian-mcp-server (cyanheads) | https://github.com/cyanheads/obsidian-mcp-server | Apache-2.0 | não conferida | plano B da D87; não usado | não | nada |
| Graphify (pacote `graphifyy`) | https://github.com/Graphify-Labs/graphify | Apache-2.0 | 0.9.38 nesta máquina | chama a CLI `graphify` nas fases 4 e 7 | não | requisito verificado (D83) |
| agent-browser | https://github.com/vercel-labs/agent-browser | Apache-2.0 | 0.27.0 nesta máquina | QA de navegador das fases 7 e 8 | não | requisito opcional, verificado |
| git, Node.js, uv, bun, Python, GitHub CLI e app do Obsidian | site de cada um | licença de cada um | as versões da seção 2.5 | ferramentas de sistema | não | requisitos verificados; o gh é opcional e o app do Obsidian só é informado |
| Playwright | não conferida | não conferida | não conferida | a fase 7 aceita Playwright para o teste E2E quando o projeto já o tem | não conferido | dependência do projeto, não do ISOFLUX |
| Sentry, Context7 e skills da vercel-labs | não conferida | não conferida | não conferida | integrações opcionais da receita do toolkit; a base só instala o que não exige conta | não conferido | do projeto, não do ISOFLUX |
| rtk | não conferida | não conferida | não conferida | o `/isoflux:dev` só contorna a reescrita de comandos dele (`bash -c`), quando ele está na máquina | não conferido | não é requisito |
| impeccable | não conferida | não conferida | não conferida | não aparece no plugin; só no inventário do ambiente da etapa A, como skill do escopo de usuário | não conferido | fora do ISOFLUX |

Nenhuma licença impediu copiar o que foi copiado: o único conteúdo de terceiros dentro do plugin é o adaptado do mattpocock/skills (MIT), com o aviso exigido pela licença no `NOTICE`.

### Faixa de versão das dependências

A documentação de dependências diz que a faixa de versão (`version`) resolve contra tags do repositório no formato `<nome>--v<versão>`. Nenhum dos três repositórios publica tags assim (conferido pela API do GitHub: zero tags com `--v`). O efeito de declarar uma faixa seria:

- superpowers, que o marketplace oficial aponta para o repositório dele: o install falharia, com `Dependency "superpowers@claude-plugins-official" has no git tag satisfying`.
- caveman e ponytail, que os marketplaces deles servem por caminho relativo (`./`): o install traria a cópia atual mesmo assim, e a faixa só seria conferida na carga. Uma versão nova fora da faixa desligaria o ISOFLUX.

Então nenhuma faixa fixa versão aqui, e as dependências ficaram sem faixa: o install traz a versão que cada marketplace oferece. O que está fixado é o commit do superpowers no marketplace oficial. As versões conferidas ficam no `plugin/NOTICE` e nesta seção.

## 4. O que não foi embalado de forma automática

| Item | Motivo | Passo manual |
|---|---|---|
| Marketplaces `caveman` e `ponytail` | O `allowCrossMarketplaceDependenciesOn` só autoriza buscar a dependência noutro marketplace. O nome `caveman@caveman` não diz de onde baixar: o Claude Code precisa conhecer o marketplace | `claude plugin marketplace add JuliusBrussee/caveman --scope project` e `claude plugin marketplace add DietrichGebert/ponytail --scope project` (README, passo 2) |
| Marketplace oficial numa máquina nova | O Claude Code registra o `claude-plugins-official` na primeira sessão interativa | abrir uma sessão interativa antes do install, ou `claude plugin marketplace add anthropics/claude-plugins-official` |
| Programas de sistema | D83: o ISOFLUX verifica e não instala | instalar pelos comandos que o `/isoflux:requisitos` mostra (README, "Computador novo") |
| `vault_path` | O caminho muda de máquina para máquina, e o `claude plugin install` não pergunta | `--config vault_path="..."` no install, ou `/plugin configure isoflux@isoflux` |
| Confiança na pasta e aprovação do servidor MCP | Proteção do Claude Code: quem aprova é a pessoa | aceitar quando o Claude Code perguntar (README, passo 5) |
| vibe-coding-toolkit | A base segue a receita e copia modelos da revisão fixada, clonada na hora. A licença (MIT) permitiria incorporar, mas seria um repositório inteiro dentro do plugin, e o prompt não pediu essa mudança | ter git e rede no dia da base; o orquestrador decide se vale incorporar |
| Projetos com hooks copiados (antes da D89) | O H2 não deixa a sessão mexer em `.claude/` | à mão, pelo README ("Projetos com hooks copiados") |
| Servidor `obsidian` no escopo de usuário desta máquina | Fica fora do repositório, e a regra da etapa proíbe editar o `~/.claude` | o Gabriel decide se tira (achado 1) |

## 5. O que não foi possível testar sem o repositório remoto

- `claude plugin marketplace add joaogabriel210503-netizen/isoflux --scope project`: o repositório ainda não existe no GitHub. Também não deu para testar o acesso ao repositório privado, nem por SSH nem por HTTPS (`CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1`).
- `claude plugin install isoflux@isoflux --scope project --config vault_path="..."`: a instalação de verdade, com a vinda automática das três dependências e a conferência do `allowCrossMarketplaceDependenciesOn`. Com `--plugin-dir`, as dependências só foram conferidas na carga (S1 e S4).
- O `/plugin configure isoflux@isoflux` e onde o valor fica gravado.
- Numa sessão interativa: a pergunta de confiança na pasta e a aprovação do servidor MCP do plugin instalado no escopo do projeto. Nas sessões `-p` com `--plugin-dir`, o servidor conectou sem pergunta.
- Outro clone do mesmo projeto: confiar na pasta registra os marketplaces, e o install roda de novo.
- Atualização: `claude plugin update`, versão nova do ISOFLUX e das dependências pelo marketplace.
- Sessão aberta numa subpasta do projeto: o teste da etapa 1 mostrou que essa sessão não lê o `.claude/settings.json` do projeto (P11). Com o plugin no escopo do projeto, o ISOFLUX pode ficar desligado nela. Conferir no teste real.
- Linux e Windows: não testados. O `checar.sh` é sh e sugere comandos de macOS; os hooks são node.

## 6. Achados

1. O servidor do Obsidian fica duas vezes na sessão: o `obsidian` do escopo de usuário desta máquina e o do plugin. São 60 ferramentas do Obsidian onde bastam 30. Tirar o do escopo de usuário é decisão do Gabriel, à mão (`~/.claude.json`), pensando nos projetos que não usam o ISOFLUX.
2. O servidor do escopo de usuário passa, além do `OBSIDIAN_VAULT_PATH`, 10 variáveis `OBSIDIAN_*` de política (tamanho de nota, frontmatter, estilo de tag e de link, entre outras); o do plugin passa só o `OBSIDIAN_VAULT_PATH`. Quais políticas o ISOFLUX precisa fica para a etapa C, junto com a D81.
3. Sem `vault_path`, o servidor do plugin não sobe e nenhuma mensagem de erro aparece na sessão (seção 2.3). Só o H1 e o `/isoflux:requisitos` mostram a falta.
4. O bun não está instalado nesta máquina: o H1 vai avisar em toda sessão até a instalação (`curl -fsSL https://bun.com/install | bash`).
5. O H2 bloqueia escrita em qualquer caminho com `/.claude/`, inclusive fora do projeto, como o `~/.claude/` (por exemplo, a memória do Claude Code). A regra é a de antes, mas agora vale desde a fase 1, em toda sessão com o plugin ligado.
6. O H3 não usa mais prettier nem eslint globais do PATH, só os do projeto, sem `npx` (D85). Nas fases 1 a 3b, ele não faz nada.
7. O H1 ainda mostra a linha "Vault (docs/)": a mudança da D81 é da etapa C.
8. O endereço do ECC não está registrado nos documentos do ISOFLUX. O repositório com esse nome é o `affaan-m/everything-claude-code`, hoje `affaan-m/ECC`, MIT. Falta confirmar que é o mesmo dos estudos.
9. O wize-development-kit tem licença própria, que o GitHub não reconhece como padrão. Como o ISOFLUX só adotou ideias dele, sem cópia de texto, nada muda.
10. Com as capturas fora do repositório (D92), a referência visual da fase 7 ("as capturas desta rodada viram a referência") só existe na pasta onde a rodada anterior rodou. Em outro clone, em outra máquina ou num worktree já apagado, o visual da entrega seguinte sai INCONCLUSIVO de novo. Não mexi nisso; fica para a etapa C, junto com as notas no vault.

## 7. Hooks em node, não em bun

O prompt pede rodar os hooks com bun se for viável sem mudar o comportamento. Ficaram em node, pelo que está registrado na D89:

- O bun não está instalado nesta máquina, então não deu para testar os hooks com ele.
- Com `bun` no comando, onde o bun faltar, o hook não roda. O H1 e o H3 só deixariam de ajudar, mas o H2 deixaria de proteger.
- O node já é requisito (22 ou mais; a base para sem ele), e os hooks usam só `node:fs`, `node:child_process` e `node:path`.
- O H3 roda o prettier e o eslint com o mesmo programa que roda o hook (`process.execPath`). Com bun, os dois passariam a rodar no bun: outro comportamento.

## 8. Escrita fora do repositório

- Arquivos de teste, logs e o script `mcp-teste.mjs`: só no scratchpad da sessão, uma pasta temporária.
- O próprio Claude Code, ao rodar as sessões de teste, criou a pasta vazia `~/.claude/plugins/data/isoflux-inline/` (a pasta de dados do plugin carregado por `--plugin-dir`, criada em 2026-12-07 às 15:40) e atualizou os contadores de uso no `~/.claude.json` (`pluginUsage` e `skillUsage`, por exemplo `isoflux:requisitos`). Nada disso foi editado à mão. O `--no-session-persistence` evitou gravar as conversas.
- O `uvx` usou o cache do uv para o servidor do Obsidian no commit fixado.
- Consultas só de leitura à API do GitHub (`gh api`), para licenças, marketplaces e tags, e à documentação do Claude Code.
- Nada foi instalado, nenhum `claude plugin install` nem `marketplace add` foi rodado, e o vault real não foi tocado.
