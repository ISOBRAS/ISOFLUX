# Ajuste B4: vault por projeto, dentro do projeto

Teste feito em 2026-12-08, com o Claude Code 2.1.337, o bun 1.4.5, o uv 0.13.6, o servidor `obsidian-mcp` 1.30.0 (o commit fixado pela D87) e o isoflux 0.18.0, numa pasta temporária fora do repositório (`<tmp>`, no scratchpad da sessão). Os vaults dos testes são pastas descartáveis dentro de `<tmp>`. O vault real do Gabriel não foi usado. Nenhum marketplace foi registrado, nenhum `claude plugin install` foi rodado e nada foi apagado. A decisão é a D94. Este arquivo só descreve o que aconteceu.

`<repo>` é a pasta do repositório (`development/isoflux`), na branch `main`, com as mudanças da B4 ainda sem commit.

## 1. O que a documentação diz (passo 1)

Lidas em 2026-12-08:

- https://code.claude.com/docs/en/mcp.md, seção "Plugin-provided MCP servers", lista "Plugin MCP features", item "Path placeholders": num servidor MCP de plugin, `${CLAUDE_PROJECT_DIR}` vira a raiz do projeto, e a troca vale, nos servidores `stdio`, em `command`, `args` e `env`. Na seção "Option 3: Add a local stdio server", a página diz que as configurações de plugin trocam `${CLAUDE_PROJECT_DIR}` direto, sem o valor padrão (`${CLAUDE_PROJECT_DIR:-.}`) que o `.mcp.json` do projeto e o `~/.claude.json` exigem, e que o processo do servidor também recebe a variável no ambiente.
- https://code.claude.com/docs/en/plugins-reference.md, seção "Environment variables", tabela "Where each variable resolves": a mesma regra (servidores MCP `stdio`: `command`, `args` e `env`). Logo abaixo da tabela, a página diz que essas variáveis não existem no ambiente dos comandos que o Claude roda pelo Bash.
- https://code.claude.com/docs/en/skills.md, seção "Available string substitutions": o `${CLAUDE_PROJECT_DIR}` também é trocado no texto da skill, com o mesmo caminho que hooks e servidores MCP recebem.

Conclusão: o `.mcp.json` do plugin pode usar `${CLAUDE_PROJECT_DIR}/vault` no `env`. Como o Bash da sessão não tem a variável (conferido: o Bash desta sessão não tem), a skill escreve `"${CLAUDE_PROJECT_DIR}"` no comando, e o Claude Code troca pelo caminho antes de o modelo ler.

A documentação não diz o que é a "raiz do projeto" numa sessão aberta numa subpasta ou num worktree. A seção 4 responde.

## 2. O que mudou

- `plugin/.mcp.json`: `"OBSIDIAN_VAULT_PATH": "${CLAUDE_PROJECT_DIR}/vault"`, no lugar do `${user_config.vault_path}`.
- `plugin/.claude-plugin/plugin.json`: saiu o `userConfig`. Ele só tinha o `vault_path`, então a chave inteira saiu.
- H1 (`hooks/h1-contexto-sessao.mjs`): o vault saiu da linha `- Requisitos: falta ...`. Agora o H1 confere a pasta `vault` em `CLAUDE_PROJECT_DIR`, a mesma que o servidor recebe; sem a variável, na pasta do evento. Sem a pasta (ou com um arquivo `vault` no lugar dela), sai uma linha própria, com o caminho conferido:

  ```
  - Vault: falta a pasta <pasta>/vault, e sem ela o servidor MCP do Obsidian não sobe. Sessão aberta numa subpasta: abra o Claude Code na raiz do projeto. Projeto novo: a base cria (/isoflux:base). Outro projeto: na raiz, mkdir vault && touch vault/.gitkeep, commite e reconecte o servidor obsidian em /mcp.
  ```

- `skills/requisitos/checar.sh`: o argumento passa a ser a pasta do projeto (sem argumento, a pasta atual). A linha do vault é `OK vault <pasta>/vault` ou, sem a pasta, `INFO vault` com o mesmo texto do H1. O INFO não conta como falta: a saída do script não muda por causa do vault.
- `skills/requisitos/SKILL.md`: o comando ficou `sh "${CLAUDE_PLUGIN_ROOT}/skills/requisitos/checar.sh" "${CLAUDE_PROJECT_DIR}"`. O `vault_path` saiu da lista de itens obrigatórios, e o passo 4 manda dizer, quando a linha do vault for INFO, que falta a pasta, que o servidor não sobe sem ela, e repetir como criar.
- `skills/base/SKILL.md`: o mesmo comando da checagem. No relatório final, se a pasta `vault/` foi criada na sessão, a base avisa que o servidor sobe numa sessão nova ou ao reconectar o servidor `obsidian` em `/mcp`.
- `skills/base/perfil-novo-independente.md`: a adaptação 7 cria `vault/` com um `.gitkeep` vazio, se a pasta não existir, e garante no `.gitignore` as linhas `vault/.obsidian/workspace*.json`, `vault/.obsidian/cache` e `vault/.trash`. O parágrafo do campo `projeto` do `.isoflux.json` perdeu o caminho do vault central (achado 6).
- `README.md`: o install ficou sem `--config vault_path`; o antigo passo 4 ("Preencher o `vault_path`") saiu, e os passos seguintes viraram 4 e 5; o passo 4 ganhou um parágrafo sobre a pasta `vault/`; o requisito "vault central na máquina" saiu; em "Computador novo", saiu o passo de trazer o vault central, e o último passo ficou sem o caminho do vault.
- Texto das skills: só a `requisitos`, a `base` e o perfil citavam o `vault_path` ou o vault central. As outras menções ao vault são do uso dele (D41 e D81), da etapa C (achado 5).

## 3. O servidor sem a pasta `vault/` (passo 3)

O servidor rodou direto por um script de teste (`mcp-teste.mjs`, no scratchpad). Ele lê o `plugin/.mcp.json`, troca `${CLAUDE_PROJECT_DIR}` pela pasta do caso, sobe o servidor pelo `uvx` e conversa pelo stdio: inicializa, lista as ferramentas e chama `list_notes_tool`.

| Pasta `vault/` | Resultado |
|---|---|
| não existe | o servidor sai com código 1 antes de responder, com `ValueError: Vault path does not exist: <tmp>/semvault/vault` no stderr. A pasta não é criada |
| existe, com uma nota | `obsidian-mcp` 1.30.0, 30 ferramentas, e o `list_notes_tool` devolve a nota |
| existe, só com `.gitkeep` | sobe igual, e o `list_notes_tool` devolve `"total":0` |

Comportamento registrado: falha com erro na partida e não cria a pasta. O erro só aparece no stderr do servidor. Na sessão, ninguém mostra o `ValueError`: o servidor fica `failed` na lista da sessão, e a busca de ferramentas responde `plugin:isoflux:obsidian (CONNECTION_CLOSED): "Connection closed"` (sessões V3 e V4). Por isso a base cria `vault/` com um `.gitkeep`, e o H1 e o `/isoflux:requisitos` avisam quando ela falta. Um vault só com o `.gitkeep` basta para o servidor subir.

## 4. Testes diretos

### 4.1 `checar.sh`

Com `~/.bun/bin` no PATH do comando de teste:

| Chamada | Linha do vault | Saída |
|---|---|---|
| `sh checar.sh <tmp>/s/proj` (com `vault/`) | `OK vault <tmp>/s/proj/vault` | 0 |
| `sh checar.sh <tmp>/semvault` (sem `vault/`) | `INFO vault a pasta <tmp>/semvault/vault não existe, ...` | 0 |
| sem argumento, rodado em `<tmp>/s/proj/sub` | `INFO vault a pasta <tmp>/s/proj/sub/vault não existe, ...` | 0 |

### 4.2 H1

Pelo invólucro do `hooks.json` (texto tirado com `jq` e rodado com `sh -c`, como na B3), com o JSON do evento no stdin:

| Caso | `CLAUDE_PROJECT_DIR` | `cwd` do evento | Linha do vault |
|---|---|---|---|
| a. raiz com vault | `proj` | `proj` | nenhuma |
| b. sem vault | `semvault` | `semvault` | `- Vault: falta a pasta <tmp>/semvault/vault, ...` |
| c. subpasta | `proj/sub` | `proj/sub` | `- Vault: falta a pasta <tmp>/s/proj/sub/vault, ...` |
| d. sem a variável | (sem) | `proj` | nenhuma |
| e. raiz com o evento numa subpasta | `proj` | `proj/sub` | nenhuma: vale a variável, como o servidor |
| f. worktree | `proj-wt` | `proj-wt` | nenhuma |
| g. `vault` é arquivo, não pasta | `arq` | `arq` | `- Vault: falta a pasta <tmp>/arq/vault, ...` |

Saída 0 em todos. O resto do contexto não mudou.

### 4.3 Linhas do `.gitignore`

Num repositório de teste só com as três linhas novas (`git check-ignore`):

- ignorados: `vault/.obsidian/workspace.json`, `vault/.obsidian/workspace-mobile.json`, `vault/.obsidian/cache/x` e `vault/.trash/velha.md`;
- versionados: `vault/.obsidian/app.json`, `vault/.obsidian/core-plugins.json`, `vault/nota.md`, `vault/raw/fonte.md` e `vault/.gitkeep`.

## 5. Sessões com `--plugin-dir`

Comando, rodado na pasta de cada caso (sem `--settings`: não há mais `vault_path` para preencher):

```
claude -p --plugin-dir <repo>/plugin --output-format stream-json --verbose --no-session-persistence --model haiku --allowedTools "<ferramenta>" -- "<mensagem>" < /dev/null
```

Pastas em `<tmp>/s/`:

- `proj/`: repositório git com `PRODUCT.md` revisado, `docs/nota.md`, `vault/nota-principal.md` e `sub/arquivo.md`, num commit. Antes da V7, ganhou `vault/nota-so-na-raiz.md`, sem commit: ela só existe nessa pasta.
- `proj-wt/`: worktree de `proj` (`git worktree add`, branch `wt-teste`), com `vault/nota-worktree.md` sem commit: ela só existe no worktree.
- `proj-semvault/`: repositório git com `PRODUCT.md` revisado e `docs/nota.md`, sem `vault/`.

Nas sessões de lista, a mensagem foi `Chame a ferramenta mcp__plugin_isoflux_obsidian__list_notes_tool sem argumentos e responda só com o JSON que ela devolver. Se ela não existir ou falhar, diga exatamente o erro.`, liberando só essa ferramenta. A nota que aparece diz qual `vault/` o servidor abriu.

| Sessão | Onde | Servidor do plugin | Notas listadas | H1 |
|---|---|---|---|---|
| V1 | `proj` | conectado | `nota-principal.md` | sem linha do vault |
| V2 | `proj-wt`, worktree aberto direto | conectado | `nota-principal.md`, `nota-worktree.md`: o vault do worktree | sem linha do vault |
| V7 | `claude -w b4teste` rodado em `proj`; a sessão ficou em `proj/.claude/worktrees/b4teste` | conectado | `nota-principal.md`, `nota-so-na-raiz.md`: o vault da pasta principal, não o do worktree | sem linha do vault |
| V3 | `proj/sub`, subpasta | `failed` | nenhuma: `CONNECTION_CLOSED` | linha do vault, no texto anterior ("falta a pasta vault/ neste projeto") |
| V4 | `proj-semvault` | `failed` | nenhuma: `CONNECTION_CLOSED` | linha do vault com o caminho |
| V8 | `proj` de novo, logo depois das falhas | conectado | `nota-principal.md`, `nota-so-na-raiz.md` | sem linha do vault |
| V9 | `proj-semvault`, depois de criar `vault/.gitkeep`, uns 2 minutos depois da falha da V4 | conectado | nenhuma, `"total":0` | sem linha do vault |

E o `/isoflux:requisitos`, liberando `Bash(sh:*)`:

| Sessão | Onde | Resultado |
|---|---|---|
| V5 | `proj` | o modelo rodou `sh "<repo>/plugin/skills/requisitos/checar.sh" "<tmp>/s/proj"`: o `${CLAUDE_PROJECT_DIR}` da skill foi trocado pelo caminho. Linha `OK vault <tmp>/s/proj/vault` |
| V6 | `proj-semvault` | linha `INFO vault`. O modelo disse que o vault não impede o uso, que sem a pasta o servidor do Obsidian não sobe (e não subiu nesta sessão), e repetiu as três saídas da linha: a base, o `mkdir` na raiz com commit e reconexão, e a sessão numa subpasta |

Nas duas, o `checar.sh` também mostrou `FALTA bun ... fora do PATH desta sessão`: é o caso 2 da B3, porque estas sessões foram abertas pelo Bash desta sessão, que não tem `~/.bun/bin` no PATH. Não tem a ver com a B4.

O que é o `CLAUDE_PROJECT_DIR`, pelos resultados: a pasta onde o Claude Code foi aberto (V3: a subpasta; V2: a pasta do worktree), não a raiz do git. A exceção é o `claude -w`: a sessão trabalha no worktree, mas o `CLAUDE_PROJECT_DIR` continua a pasta onde o comando foi rodado (V7). O H1 segue o mesmo caminho do servidor nos três casos.

Na V3, com o texto anterior do H1 ("falta a pasta vault/ neste projeto"), o modelo sugeriu `mkdir vault && touch vault/.gitkeep` sem dizer "na raiz" (criaria o vault dentro da subpasta) e ofereceu usar o servidor `obsidian` do escopo de usuário no lugar. Depois disso, o texto do H1 e do `checar.sh` passou a mostrar o caminho conferido e a dizer o que fazer quando a sessão está numa subpasta. A V4 e a V6 já rodaram com o texto final.

Nenhuma sessão criou a pasta `vault/`: depois da V3 e da V4, `proj/sub` e `proj-semvault` continuavam sem ela. Nenhuma sessão chamou ferramenta do servidor `obsidian` do escopo de usuário.

A base não foi rodada: ela cria um projeto Next.js de verdade, com rede. A mudança dela é só de texto, e o que ela cria (`vault/` com `.gitkeep`) foi testado à parte (seções 3 e 4.3, e a V9).

## 6. Validação

Na raiz do repositório, depois de todas as mudanças:

- `claude plugin validate ./plugin`: `✔ Validation passed`, saída 0. O validador mostra `mcpServerEnv: obsidian ["OBSIDIAN_VAULT_PATH"]` e nenhum `userConfig`. Continuam as observações da etapa B, que só pesam para o diretório público de plugins: falta LICENSE e ícone (P10).
- `claude plugin validate .` (o marketplace): `✔ Validation passed`, saída 0.
- A versão continua 0.18.0.

## 7. Achados

1. Sessão numa subpasta: o servidor procura `<subpasta>/vault`, não acha e não sobe. Só o H1 e o `/isoflux:requisitos` avisam; os textos agora mostram o caminho e mandam abrir o Claude Code na raiz, e o README diz isso no passo 4. Com a instalação real no escopo do projeto, a P11 diz que a sessão numa subpasta nem lê o `.claude/settings.json` do projeto, e então o ISOFLUX talvez nem carregue ali; não testado, porque não há instalação real neste teste.
2. Worktree aberto direto (`git worktree add` e o Claude Code aberto na pasta dele): o vault é o do worktree, a cópia da branch. Nota escrita ali vai para a branch do worktree e só chega à main no merge; nota sem commit some quando o worktree é apagado. O app do Obsidian aberto no `vault/` da pasta principal não vê essas notas antes do merge.
3. `claude -w`: a sessão trabalha no worktree, mas o servidor lê e escreve no `vault/` da pasta principal, na branch que estiver lá (em geral, a main), e não na branch do worktree. Quando a etapa C passar a escrever notas (D84), uma nota de entrega feita numa sessão `-w` cairia na pasta principal, sem commit. Precisa de decisão na etapa C.
4. Quando o servidor do plugin falha, o servidor `obsidian` do escopo de usuário desta máquina continua conectado (achado 1 da etapa B), e na V3 o modelo ofereceu usá-lo no lugar. Ele aponta para o vault configurado no escopo de usuário, não para o `vault/` do projeto. Fica para o orquestrador: tirar o servidor do usuário, ou as skills da etapa C dizerem que só o servidor do plugin vale.
5. O H1 ainda mostra `- Vault (docs/): ...`, e a skill `spec` ainda chama `docs/` de vault (passo de estudo: "as notas do vault (`docs/` do projeto)"). É a D41, que a D81 substituiu. Com a D94, o vault é `vault/`, e as duas linhas "Vault" aparecem juntas no contexto quando falta a pasta (V4). Não mudei: é o uso do vault (D81), da etapa C.
6. O campo `projeto` do `.isoflux.json` perdeu a função que a D86 dava a ele (o nome da pasta do projeto no vault central). Ficou no modelo, porque o prompt pediu só o caminho; o parágrafo do perfil agora só diz que ele é o nome da pasta do repositório. Decidir na etapa C se sai.
7. A documentação diz que, em `claude -p`, um servidor de plugin que falhou não é tentado de novo por 15 minutos. Esse bloqueio não apareceu: a V8 (outro projeto) e a V9 (o mesmo projeto, depois de criar a pasta) conectaram poucos minutos depois das falhas. A sessão interativa não foi testada; lá, pela documentação, o servidor que falhou volta pelo "Reconnect" do `/mcp` ou numa sessão nova, que é o que os avisos dizem.
8. A base cria o `vault/.gitkeep` como arquivo, fora do MCP, porque o servidor não sobe sem a pasta. O H1 e o `checar.sh` só conferem se a pasta existe; nenhum dos dois lê nota (D81).

## 8. Escrita fora do repositório

- Nada instalado e nada apagado.
- Arquivos de teste, saídas das sessões e o worktree criado pelo `claude -w` (`<tmp>/s/proj/.claude/worktrees/b4teste`, branch `worktree-b4teste` do repositório de teste): só no scratchpad da sessão, uma pasta temporária.
- O servidor rodou pelo `uvx`, a partir do cache do uv (`~/.cache/uv`), que já tinha o commit fixado.
- O próprio Claude Code, nas sessões de teste: o `~/.claude.json`, que ele atualiza a cada sessão (contadores de uso), como na B2 e na B3. A pasta de dados do plugin (`~/.claude/plugins/data/isoflux-inline/`) já existia, vazia, desde a etapa B. Nada disso foi editado à mão. O `--no-session-persistence` evitou gravar as conversas.
- Consulta só de leitura à documentação do Claude Code.
