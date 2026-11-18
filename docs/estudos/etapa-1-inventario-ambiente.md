# Etapa 1: inventário do ambiente

Coleta feita em 2026-11-18, só com leitura: não alterei nenhum arquivo, plugin, hook ou configuração fora do repositório. Valores de variáveis de ambiente, chaves e tokens não foram copiados: quando um nome aparece, o valor está como [valor omitido].

Fontes: `claude --version`, `claude plugin list`, `~/.claude/settings.json`, `~/.claude/plugins/installed_plugins.json`, as pastas dos plugins em `~/.claude/plugins/` e as pastas `~/.claude/skills`, `~/.claude/agents` e `~/.claude/rules`.

Como contei os itens de cada plugin:

- **Skills**: pastas com `SKILL.md` no caminho de skills do plugin (`skills/`, ou o caminho que o manifesto indica).
- **Comandos**: arquivos `.md` em `commands/`. O Claude Code os lista junto com as skills; por isso aparecem à parte, como "+ N comandos".
- **Workflows**: arquivos em `workflows/`.
- **Agentes**: arquivos `.md` em `agents/`.
- **Eventos de hook**: os de `hooks/hooks.json` e os declarados no manifesto do plugin (`plugin.json`).
- **Servidores MCP**: os de `.mcp.json` na raiz do plugin ou do manifesto. Só os nomes.

## 1. Versão do Claude Code

2.1.326 (Claude Code), segundo `claude --version`.

## 2. Configuração global do usuário

**`~/.claude/CLAUDE.md`**: existe, com 5 linhas. Registra a skill graphify (gatilho `/graphify`) e importa o arquivo `RTK.md` (8 linhas), que avisa que a saída dos comandos chega condensada.

**Skills em `~/.claude/skills`** (21): context7-mcp, editonny (link para `~/.local/share/editonny`), goal-builder, graphify, impeccable, iniciar-projeto-slon, lint-fix, maestri, maestri-chat, maestri-computer, maestri-manager, maestri-portal, maestri-portal-devices, maestri-routines, maestri-workspace, pre-commit-verify, rack-3d-ctech, run-tests, setup-testing, test-triage, uncle-bob-craft.

Há também a pasta `synced/`, que não é uma skill (não tem `SKILL.md`). Dentro dela, uma subpasta com os identificadores da conta guarda 13 skills sincronizadas, cada uma com `SKILL.md`, e um `manifest.json`: built-in-browser, chrome-browser, computer-use, deep-research, docs, docx, google-workspace, import-memory, morning, pdf, pptx, skill-creator, xlsx.

**Agentes em `~/.claude/agents`** (10): arquiteto, code-reviewer, cybersecurity, dba, devops-infra, frontend, gestor-produto, homologacao, qa-testes, ux-experiencia.

Os 10 são links simbólicos para `~/Desktop/SubAgents/claude/agents/<nome>.md`. Essa pasta não existe, então os links estão quebrados (ver seção 7). A pasta também tem um `.DS_Store`, que não é agente.

**Fora do pedido, só por nome** (para registrar que existe):

- `~/.claude/rules/` tem 15 itens: 01-ddd.md, 02-design-patterns.md, 03-coding-principles.md, 04-code-quality.md, 05-testing.md, 06-security.md, 07-subagent-dispatch.md, 08-parallel-subagent-driven-development.md, context7.md, hooks-cross-platform.md, hooks-cwd-resolution.md, javascript.md, testing.md, verification.md e a pasta `typescript`. Nesta sessão, 11 deles apareceram carregados no contexto: 01-ddd, 02-design-patterns, 03-coding-principles, 04-code-quality, 05-testing, 06-security, 07-subagent-dispatch, 08-parallel-subagent-driven-development, context7, testing e verification.
- `~/.claude/settings.json` tem outras chaves de topo além de `hooks` e `enabledPlugins`: `$schema`, `agentPushNotifEnabled`, `autoMemoryEnabled`, `autoMode`, `effortLevel`, `env`, `extraKnownMarketplaces`, `model`, `modelSettings`, `permissions`, `showClearContextOnPlanAccept`, `skipWorkflowUsageWarning`, `statusLine`, `switchModelsOnFlag`, `theme`, `tui`, `voice`, `voiceEnabled` e `worktree`. A chave `env` define 4 variáveis: CAVEMAN_DEFAULT_MODE, CLAUDE_BASH_MAINTAIN_PROJECT_WORKING_DIR, CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING e CLAUDE_CODE_EFFORT_LEVEL, todas com [valor omitido]. Não li os valores dessas chaves.

## 3. Travas (hooks) definidas em `~/.claude/settings.json`

São 13 entradas em 12 eventos. 12 rodam o mesmo script do Orca; 1 roda o `rtk`.

| Evento | Filtro | O que executa |
|---|---|---|
| SessionStart | sem filtro | Roda o script do Orca (nota A). |
| UserPromptSubmit | sem filtro | Roda o script do Orca (nota A). |
| Stop | sem filtro | Roda o script do Orca (nota A). |
| StopFailure | sem filtro | Roda o script do Orca (nota A). |
| SubagentStart | sem filtro | Roda o script do Orca (nota A). |
| SubagentStop | sem filtro | Roda o script do Orca (nota A). |
| TeammateIdle | sem filtro | Roda o script do Orca (nota A). |
| PreToolUse | `*` (todas as ferramentas) | Roda o script do Orca (nota A). |
| PreToolUse | `Bash` | Roda `rtk hook claude` (nota B). |
| PostToolUse | `*` | Roda o script do Orca (nota A). |
| PostToolUseFailure | `*` | Roda o script do Orca (nota A). |
| PermissionRequest | `*` | Roda o script do Orca (nota A). |
| PostCompact | sem filtro | Roda o script do Orca (nota A). |

**Nota A: script do Orca.** Cada uma das 12 entradas tem limite de 10 segundos e o mesmo comando. No macOS, o comando roda `/bin/sh ~/.orca/agent-hooks/claude-hook.sh` se o arquivo existir e for executável; no Windows, usa um `.cmd` da mesma pasta; se o script não existir, só responde `{}`. O script (67 linhas) imprime `{}`, ou seja, não devolve decisão ao Claude Code. Sem as variáveis `ORCA_*` ele não faz mais nada. Com elas, envia o evento por POST para `127.0.0.1` (o app Orca local), com um token no cabeçalho. Quando falta porta ou token, ou quando o envio falha, guarda os eventos que não são de ferramenta num arquivo `.jsonl`, dentro de uma pasta `spool` criada na pasta do arquivo indicado por `ORCA_AGENT_HOOK_ENDPOINT`. Se `DEVIN_PROJECT_DIR` ou `CLAUDE_JOB_DIR` estiver definida, o script sai sem enviar nada. Os valores dessas variáveis: [valor omitido].

**Nota B: `rtk hook claude`.** Lê o evento PreToolUse e reescreve comandos Bash para passarem pelo `rtk` (versão 1.1.0), que condensa a saída. Nesta sessão ele trocou, por exemplo, `jq` por `rtk jq`. No modo automático, o classificador de permissões pediu para repetir três chamadas Bash desta coleta: duas porque o hook havia mudado o comando depois da análise, e uma porque outra chamada da mesma resposta havia sido mudada.

## 4. Plugins habilitados no escopo do usuário

São 18. A versão vem de `claude plugin list` e conferi com o manifesto de cada plugin.

| Nome | Versão | Skills | Agentes | Eventos de hook | Servidores MCP | O que faz |
|---|---|---|---|---|---|---|
| aia-harness | 0.25.0 | 10 + 17 comandos | 4 | SessionStart | nenhum | Examina um projeto e monta um conjunto completo de configuração do Claude Code (hooks, skills, agentes, regras, settings, MCPs, CLAUDE.md por domínio): diagnostica, pede aprovação e aplica. |
| caveman | 4.0.1 | 22 + 1 comando | 3 | SessionStart, UserPromptSubmit, SubagentStart, SessionEnd | nenhum | Modo de comunicação ultra comprimido: encurta o texto e preserva termos técnicos, código, comandos e erros exatos. |
| claude-code-setup | 1.0.0 | 1 | 0 | nenhum | nenhum | Analisa um código e recomenda automações do Claude Code, como hooks, skills, servidores MCP e subagentes. |
| claude-md-management | 1.0.0 | 1 + 1 comando | 0 | nenhum | nenhum | Mantém arquivos CLAUDE.md: audita a qualidade, registra aprendizados da sessão e mantém a memória do projeto em dia. |
| claude-security | 0.12.0 | 1 + 1 workflow | 9 | UserPromptExpansion, PostToolUse, PostToolUseFailure, PermissionRequest | nenhum | Varredura profunda de vulnerabilidades no próprio código, dentro da sessão, com cada achado desafiado antes de ser reportado; transforma os achados que sobrevivem em patches. |
| code-review | 1.0.1 | 0 + 1 comando | 0 | nenhum | nenhum | Revisão automática de pull requests com vários agentes especializados e pontuação de confiança. |
| code-simplifier | 1.0.0 | 0 | 1 | nenhum | nenhum | Agente que simplifica e refina código, para ficar mais claro e fácil de manter, sem mudar a função. |
| commit-commands | 1.0.1 | 0 + 3 comandos | 0 | nenhum | nenhum | Comandos para commit, push e abertura de pull request. |
| feature-dev | 1.0.1 | 0 + 1 comando | 3 | nenhum | nenhum | Fluxo de desenvolvimento de funcionalidade com agentes para explorar o código, desenhar a arquitetura e revisar a qualidade. |
| frontend-design | 1.1.1 | 1 | 0 | nenhum | nenhum | Skill de design de interface (UI/UX) para implementar front-end. |
| gsap-skills | 1.0.0 | 8 | 0 | nenhum | nenhum | Skills oficiais do GSAP: animações, timelines, ScrollTrigger, plugins, utilitários, React e desempenho. |
| hookify | 0.1.1 | 1 + 4 comandos | 1 | PreToolUse, PostToolUse, Stop, UserPromptSubmit | nenhum | Cria hooks para impedir comportamentos indesejados, a partir da análise de padrões da conversa. |
| ponytail | 5.3.2 | 6 | 0 | SessionStart, SubagentStart, UserPromptSubmit | nenhum | Modo de desenvolvedor sênior preguiçoso: força a solução mais simples e curta que funciona (YAGNI, biblioteca padrão primeiro, sem abstração não pedida). |
| pr-review-toolkit | 1.0.1 | 0 + 1 comando | 6 | nenhum | nenhum | Agentes de revisão de pull request para comentários, testes, tratamento de erros, desenho de tipos, qualidade de código e simplificação. |
| security-guidance | 2.0.20 | 0 | 0 | SessionStart, UserPromptSubmit, PostToolUse, Stop | nenhum | Revisão de segurança do código gerado: avisos por padrão nas edições, revisão do diff por LLM ao parar e um revisor de commit com agente. |
| superpowers | 7.0.2 | 15 | 0 | SessionStart | nenhum | Biblioteca de skills de fluxo de trabalho: TDD, depuração, padrões de colaboração e técnicas comprovadas. |
| ui-theme-designer | 2.0.0 | 2 | 0 | nenhum | nenhum | Duas skills sobre o UI theme designer da SAP BTP e sobre os design tokens do SAP Design System e do SAP Fiori. |
| ui-ux-pro-max | 2.15.0 | 7 | 0 | nenhum | nenhum | Base local de design UI/UX (79 estilos, 192 paletas, 74 pares de fontes, 25 gráficos, 22 stacks), consultada por skills de design. |

Filtros dos hooks que têm filtro:

- superpowers: SessionStart com filtro `startup|clear|compact`.
- ponytail: SessionStart com filtro `startup|resume|clear|compact`.
- security-guidance: PostToolUse com filtros `Edit|Write|MultiEdit|NotebookEdit`, `Bash` e `PowerShell`.
- claude-security: UserPromptExpansion só para o comando `claude-security:claude-security`; PostToolUse e PostToolUseFailure com filtro `Bash`; PermissionRequest com filtro `AskUserQuestion`.

Observações:

- ponytail declara dois arquivos de hook no manifesto: `claude-codex-hooks.json` (os 3 eventos da tabela) e `claude-band.json` (sem hooks; só registra o módulo de interface `./band/register.tsx`).
- aia-harness: o `hooks/hooks.json` só traz um módulo de interface (`./status-band/register.mjs`). O evento SessionStart vem do manifesto e roda `check-plugin-update.mjs`.
- caveman: `claude plugin list` avisa que os pacotes que ele lista não foram instalados, porque o plugin usa lockfile do yarn ou do pnpm, que a instalação de plugins não suporta.
- claude-security: o "1 workflow" é o arquivo `workflows/scan.js`.
- ui-ux-pro-max: o manifesto aponta para `./.claude/skills/` (as 7 skills da tabela). A pasta `cli/assets/skills/` tem outras 6 cópias de `SKILL.md`, que o manifesto não referencia. Existe um `stack/.mcp.json` (chrome-devtools, playwright, shadcn) fora da raiz do plugin e sem referência no manifesto; por isso a coluna MCP diz "nenhum".
- ui-theme-designer: o manifesto fica em `plugin.json` na raiz, e não em `.claude-plugin/`.
- Também no escopo do usuário, mas desabilitados (não entram na tabela): context7 e github. Cada um declara um servidor MCP com o mesmo nome do plugin.
- `claude plugin list` mostra 192 registros de escopo de projeto (outras pastas). Nenhum aponta para a pasta do isoflux (conferi o campo `projectPath` de `installed_plugins.json`). Não foram inventariados, porque o pedido é só o escopo do usuário.

## 5. Plugins sincronizados da conta (seção "Synced from claude.ai")

São 6, todos com status "loaded". Ficam em `~/.claude/plugins/synced/<identificadores da conta>/`.

| Nome | Versão | Skills | Agentes | Eventos de hook | Servidores MCP | O que faz |
|---|---|---|---|---|---|---|
| backend-design | 0.2.0 | 13 + 5 comandos | 6 | PreToolUse | nenhum | Ensina reflexos de engenheiro backend sênior: fluxos e disciplinas para modelagem de dados, migrações, queries, idempotência, erros, observabilidade, desempenho, segurança, autenticação e depuração, entre outros. |
| cowork-plugin-management | 0.2.2 | 2 | 0 | nenhum | nenhum | Cria, personaliza e gerencia plugins sob medida para as ferramentas e os fluxos de uma organização. |
| design | 1.2.0 | 7 | 0 | nenhum | asana, atlassian, figma, gmail, google calendar, intercom, linear, notion, slack | Fluxos de design: crítica, gestão de sistema de design, texto de UX, auditoria de acessibilidade, síntese de pesquisa e entrega para desenvolvimento. |
| finecomb | 0.1.4 | 1 | 0 | nenhum | nenhum | Checklist exaustivo de revisão de código e auditoria de segurança para qualquer linguagem. |
| productivity | 1.3.1 | 4 | 0 | nenhum | asana, atlassian, clickup, gmail, google calendar, linear, monday, notion, slack | Gerencia tarefas, planeja o dia e acumula memória de contexto do trabalho; sincroniza com calendário, e-mail e chat. |
| qamap | 0.5.3 | 1 | 0 | nenhum | nenhum | Analisa um pull request a partir de um resumo local (código alterado, testes e chamadores relacionados, verificações sugeridas); só análise, sem executar testes do projeto, sem chamada a LLM e sem upload. |

Observações:

- backend-design: o PreToolUse tem filtro `Write|Edit` e roda três scripts Python: `check_migration.py`, `check_backend_component.py` e `check_security.py`.
- qamap: no disco há duas pastas do plugin (versões 0.5.2 e 0.5.3, esta com o sufixo `~g2`). Só a 0.5.3 consta como carregada.
- Nesta sessão, os servidores `plugin:design:figma`, `plugin:design:intercom` e `plugin:productivity:asana`, `atlassian`, `clickup`, `linear`, `monday`, `notion` e `slack` constam como "exigem autenticação".

## 6. Plugins que registram hooks ou conduzem um fluxo de trabalho próprio

Critério para "fluxo próprio": a descrição do plugin, ou de uma skill ou comando dele, descreve uma sequência de etapas que o próprio plugin conduz.

**Registram hooks (8)**

- caveman (usuário): hooks em SessionStart, UserPromptSubmit, SubagentStart e SessionEnd mantêm o modo de resposta comprimido ligado; nesta sessão, o SessionStart e o UserPromptSubmit injetaram a instrução do modo.
- ponytail (usuário): hooks em SessionStart, SubagentStart e UserPromptSubmit ativam e mantêm o modo "dev preguiçoso", inclusive nos subagentes; nesta sessão, o SessionStart injetou a instrução do modo.
- superpowers (usuário): o hook de SessionStart injeta o texto da skill `using-superpowers`, que manda invocar uma skill antes de qualquer resposta ou ação quando houver 1% de chance de ela se aplicar (observado nesta sessão).
- security-guidance (usuário): hooks em SessionStart, UserPromptSubmit, PostToolUse e Stop rodam scripts do plugin para alertar sobre padrões inseguros e revisar o diff.
- claude-security (usuário): hooks em UserPromptExpansion, PostToolUse, PostToolUseFailure e PermissionRequest chamam `hooks/hooks.sh` com os argumentos `banner`, `metrics`, `tip push`, `tip pr` e `unanswered`.
- hookify (usuário): hooks em PreToolUse, PostToolUse, Stop e UserPromptSubmit rodam scripts Python do plugin, que existe para impedir comportamentos indesejados.
- aia-harness (usuário): o hook de SessionStart roda `check-plugin-update.mjs`, com um arquivo `update-check.json` na pasta de dados do plugin.
- backend-design (sincronizado): três hooks de PreToolUse em `Write|Edit` rodam scripts Python de checagem de migração, de componente backend e de segurança.

**Conduzem fluxo próprio (7)**

- superpowers (usuário): as skills `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development` e `verification-before-completion`, entre outras, formam um fluxo de ideia, plano, execução e verificação, que a skill `using-superpowers` manda seguir.
- feature-dev (usuário): o comando `feature-dev` conduz o desenvolvimento de uma funcionalidade, com agentes de exploração do código, de arquitetura e de revisão.
- aia-harness (usuário): os comandos `init`, `scan`, `doctor`, `patch` e `retro`, entre outros, conduzem o ciclo diagnosticar, aprovar e aplicar uma configuração de harness.
- claude-security (usuário): o workflow `scan.js` e 9 agentes conduzem inventário, modelo de ameaças, pesquisa, painel de verificação e geração de patches.
- backend-design (sincronizado): o comando `design` conduz um fluxo de 6 passos antes de escrever um componente backend.
- productivity (sincronizado): o manifesto descreve gestão de tarefas, planejamento do dia e memória de contexto, com as skills `start`, `update`, `task-management` e `memory-management`.
- cowork-plugin-management (sincronizado): as skills `create-cowork-plugin` e `cowork-plugin-customizer` conduzem a criação e a adaptação de plugins.

Os demais plugins das seções 4 e 5 não registram hooks e não entraram no critério de fluxo próprio: claude-code-setup, claude-md-management, code-review, code-simplifier, commit-commands, frontend-design, gsap-skills, pr-review-toolkit, ui-theme-designer, ui-ux-pro-max, design, finecomb e qamap.

## 7. O que não foi possível determinar

- **Conteúdo, descrição e ferramentas dos 10 agentes de `~/.claude/agents`.** Os links apontam para `~/Desktop/SubAgents/claude/agents/`, e essa pasta não existe (o comando respondeu "No such file or directory"). Nenhum dos 10 nomes aparece na lista de agentes disponíveis nesta sessão.
- **O que cada script de hook de plugin faz por dentro.** Li só os comandos registrados. A exceção é o script do Orca (`claude-hook.sh`), que li inteiro. Não li o arquivo que `ORCA_AGENT_HOOK_ENDPOINT` indica, que o script do Orca carrega.
- **Se os hooks do Orca enviam eventos de fato nesta sessão.** Isso depende das variáveis `ORCA_*` do ambiente, e não verifiquei se estão definidas (valores: [valor omitido]).
- **O estado de conexão dos servidores MCP de `design` e `productivity`.** A sessão só informou que figma, intercom (em `design`) e asana, atlassian, clickup, linear, monday, notion e slack (em `productivity`) exigem autenticação. Para gmail, google calendar e para os servidores de `design` que têm o mesmo nome dos de `productivity`, a sessão não informou o estado.
- **A origem de servidores MCP que aparecem nesta sessão e não vêm de nenhum plugin da tabela da seção 4** (por exemplo context7, obsidian, playwright, scheduled-tasks e terminal). A configuração deles fica fora dos plugins e não foi lida: estava fora do pedido e pode conter segredos. O plugin context7 está desabilitado, e mesmo assim as ferramentas do servidor context7 aparecem na sessão.
- **Se o Claude Code carrega o `stack/.mcp.json` do ui-ux-pro-max.** O arquivo está fora da raiz do plugin e o manifesto não o referencia. Nesta sessão não aparecem ferramentas `chrome-devtools` nem `shadcn`, mas não verifiquei como o carregamento funciona.
