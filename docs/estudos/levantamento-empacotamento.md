# Levantamento para o empacotamento do ISOFLUX (etapa A de 3)

Levantamento feito em 2026-12-07 para preparar o ISOFLUX a virar um plugin que traga o que precisa e seja instalado por projeto. Fora do repositório ISOFLUX tudo foi só lido: nada foi instalado nem alterado. As decisões desta etapa são a D80 a D84 (ver `DECISOES.md` e o fim deste documento). A implementação fica para as etapas B e C.

Como foi medido:

- Plugins: `claude plugin details <plugin>`, linha "Always-on", que soma os tokens dos nomes e das descrições de skills, agentes e comandos que entram em toda sessão. Essa medida não conta o texto que os hooks injetam.
- Arquivos de instrução e textos injetados por hooks: bytes divididos por 4, uma aproximação de tokens.
- Ferramentas MCP: contagem na lista de ferramentas da sessão em que o levantamento foi feito.
- Versões e repositórios: comando de versão de cada programa e `gh api` (só leitura) nos repositórios citados.

Segredos: nenhum valor de chave, token ou senha aparece aqui. Onde há credencial, aparece só o nome da variável ou do cabeçalho. A pasta pessoal aparece como `~`.

Versão do Claude Code na máquina: 2.1.337.

## 1. Ambiente global atual

Tudo o que está nesta seção vale para todo projeto aberto na máquina, salvo onde está dito o contrário.

### 1.1 `~/.claude/settings.json`

| Item | O que está configurado | Carrega em todo projeto? |
|---|---|---|
| `env` | `CLAUDE_CODE_EFFORT_LEVEL=max`, `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING=1`, `CAVEMAN_DEFAULT_MODE=ultra`, `CLAUDE_BASH_MAINTAIN_PROJECT_WORKING_DIR=1` | Sim |
| Modelo e esforço | `model: opusplan`, `effortLevel: xhigh` e `modelSettings` com esforço por modelo | Sim, mas o `CLAUDE_CODE_EFFORT_LEVEL` passa por cima |
| Permissões | modo padrão `auto`, 18 regras `allow`, 19 regras `deny`, pastas extras `/tmp` e `/private/tmp` | Sim |
| Plugins | `enabledPlugins` com 19 plugins ligados e 2 desligados (seção 1.2) | Sim |
| Marketplaces | `extraKnownMarketplaces`: gsap-skills, ponytail, caveman, leandro-plugins-registry, claude-plugins-official, ui-ux-pro-max-skill, elevenlabs | Sim |
| Hooks | Orca (`~/.orca/agent-hooks/`) em 12 eventos: SessionStart, UserPromptSubmit, Stop, StopFailure, SubagentStart, SubagentStop, TeammateIdle, PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest e PostCompact. `rtk hook claude` no PreToolUse de Bash | Sim |
| Linha de status | script do Orca | Sim |
| Outros | `autoMemoryEnabled: true`, tema, voz desligada | Sim |

Observações:

- `CLAUDE_CODE_EFFORT_LEVEL` tem precedência sobre `--effort`, `/effort`, `effortLevel` e `modelSettings` (página de variáveis de ambiente, seção 6). Com `max`, toda sessão, em todo projeto, roda no esforço máximo, e o `/effort` da sessão não muda isso. Não é contexto fixo, mas é o item que mais pesa no gasto de cada turno.
- `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING=1` não tem efeito nos modelos atuais: pela mesma página, Opus 4.7 em diante, Sonnet 5 em diante e os modelos Fable sempre usam raciocínio adaptativo.
- Os hooks do Orca não aparecem no contexto da sessão. O custo deles é tempo em cada evento.
- O `rtk` reduz tokens: condensa a saída dos comandos.
- Há cópias antigas do arquivo na mesma pasta: `settings.json.central-iso-backup`, `settings.json.aia-backup-20260818` e `settings.json.bak-fase2`. Mostram que a montagem do harness da Central ISO e o aia-harness mexeram nesse arquivo global.
- `~/.claude/settings.local.json` funciona como configuração local do "projeto" pasta pessoal: vale só para sessões abertas em `~`. Tem hooks PostToolUse e Stop do impeccable e uma lista de comandos liberados.

### 1.2 Plugins habilitados no escopo de usuário

Ligados em `enabledPlugins` de `~/.claude/settings.json`. Carregam em todo projeto.

| Plugin | Versão | Always-on (tokens) | Hooks | Servidor MCP | Observação |
|---|---|---|---|---|---|
| elevenlabs@elevenlabs | 0.4.0 | ~5.781 | não | elevenlabs (HTTP) | 43 skills de voz e de agentes de voz |
| aia-harness@leandro-plugins-registry | 0.25.0 | ~2.965 | SessionStart | não | 27 skills (inclui comandos) e 4 agentes; gerador de harness usado na Central |
| pr-review-toolkit@claude-plugins-official | 1.0.1 | ~2.035 | não | não | 6 agentes de revisão |
| caveman@caveman | 4.0.1 | ~1.991 | 4, entre eles SessionStart, SubagentStart e UserPromptSubmit | não | injeta o modo no início e um lembrete a cada mensagem |
| claude-security@claude-plugins-official | 0.13.1 | ~1.944 | PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest, UserPromptExpansion | não | 17 agentes |
| gsap-skills@gsap-skills | 1.0.0 | ~1.135 | não | não | animação web |
| ui-ux-pro-max@ui-ux-pro-max-skill | 2.15.0 | ~1.067 | não | não | design |
| superpowers@claude-plugins-official | 7.0.2 | ~848 | SessionStart | não | injeta a skill `using-superpowers` inteira |
| ponytail@ponytail | 5.3.2 | ~641 | SessionStart, SubagentStart, UserPromptSubmit | não | injeta o modo no início |
| ui-theme-designer@claude-plugins-official | 2.0.0 | ~564 | não | não | |
| hookify@claude-plugins-official | 0.1.1 | ~294 | PreToolUse, PostToolUse, Stop, UserPromptSubmit | não | |
| feature-dev@claude-plugins-official | 1.0.1 | ~240 | não | não | |
| claude-md-management@claude-plugins-official | 1.0.0 | ~177 | não | não | |
| claude-code-setup@claude-plugins-official | 1.0.1 | ~141 | não | não | |
| commit-commands@claude-plugins-official | 1.0.1 | ~105 | não | não | |
| frontend-design@claude-plugins-official | 1.1.1 | ~80 | não | não | |
| code-simplifier@claude-plugins-official | 1.0.0 | ~66 | não | não | |
| code-review@claude-plugins-official | 1.0.1 | ~22 | não | não | |
| security-guidance@claude-plugins-official | 2.0.23 | ~0 | SessionStart, UserPromptSubmit, PostToolUse, Stop | não | revisão de segurança feita por modelo (abaixo) |
| **Total** | | **~20.100** | | | |

Instalados e desligados no escopo de usuário: context7@claude-plugins-official e github@claude-plugins-official. O Context7 entra por outro caminho, como servidor MCP de usuário (seção 1.3).

O que a medida "Always-on" não conta, estimado à parte:

- superpowers: o hook de início injeta a skill `using-superpowers` (3,2 KB) dentro de um envelope, ~1.200 tokens. O texto manda invocar uma skill antes de qualquer resposta, o que aumenta o custo das skills invocadas ao longo da sessão.
- caveman: ~700 tokens no início e ~110 a cada mensagem do usuário.
- ponytail: ~750 tokens no início.
- security-guidance: o código do plugin (`hooks/llm.py` e `hooks/security_reminder_hook.py`) traz uma revisão de segurança feita por modelo, ligada por padrão quando há chave de API, no Stop (sobre o diff do git) e em commit e push, com o modelo fixado em `claude-opus-5-5`. É gasto fora do contexto da sessão, em todo projeto. Não foi conferido se ela roda com o login atual da máquina.

Instalações em escopo de projeto: `~/.claude/plugins/installed_plugins.json` registra também instalações por projeto (superpowers em 20 pastas; caveman, ponytail e aia-harness em 19; context7 em 14; os demais em 1 a 13). Elas só carregam nessas pastas. Várias apontam para pastas que não existem mais, por exemplo `~/Desktop/Projetos/Central ISO`.

Na sessão do app desktop entram ainda skills da conta claude.ai (por exemplo `anthropic-skills` e `growkaz-stickman`) e servidores MCP do próprio app (navegador, artifacts, computer use). No terminal, `claude plugin list` não mostrou plugins `@synced`.

### 1.3 Servidores MCP no escopo de usuário

Ficam em `~/.claude.json` e conectam em todo projeto.

| Servidor | Tipo | Origem | Ferramentas | Credencial |
|---|---|---|---|---|
| obsidian | stdio | `uvx --from git+https://github.com/Swapo-Finance/obsidian-mcp@ada435205ff81c50d5c087d2bfeac8d7f207e9e2 obsidian-mcp` | 30 | nenhuma. `env` com `OBSIDIAN_VAULT_PATH` e 10 variáveis de política: `OBSIDIAN_APPEND_HEADROOM_LINES`, `OBSIDIAN_DAILY_DIR`, `OBSIDIAN_FOLDER_TEMPLATES`, `OBSIDIAN_MAX_NOTE_LINES`, `OBSIDIAN_NOTE_SIZE_POLICY`, `OBSIDIAN_REQUIRE_FRONTMATTER`, `OBSIDIAN_SEARCH_RESULT_MODE`, `OBSIDIAN_SLUG_STYLE`, `OBSIDIAN_TAG_STYLE`, `OBSIDIAN_WIKILINK_POLICY` |
| playwright | stdio | `npx @playwright/mcp@latest`, sem versão fixa | 25 | nenhuma |
| context7 | HTTP | `mcp.context7.com` | 2 | cabeçalho `Authorization` (valor não mostrado) |
| elevenlabs | HTTP | `api.elevenlabs.io` | ~255 | definido também no escopo local da pasta pessoal |

Com a busca de ferramentas ligada (o padrão), só entram no início os nomes das ferramentas e as instruções dos servidores: ~312 nomes e as instruções, ~5.000 tokens. O ElevenLabs responde por ~255 das 312 ferramentas.

Além desses, os conectores da conta claude.ai entram em toda sessão com login: nesta sessão havia 2, com 14 ferramentas.

### 1.4 Instruções globais

| Arquivo | Bytes | Quando entra | Tokens (aprox.) |
|---|---|---|---|
| `~/.claude/CLAUDE.md` (Graphify) e `~/.claude/RTK.md` | 237 + 452 | início de toda sessão | ~170 |
| `~/.claude/rules/context7.md` | 1.679 | início de toda sessão (sem `paths`) | ~420 |
| `rules/01-ddd.md` a `06-security.md`, `testing.md` e `verification.md` (`paths: "**/*"`) | 17.828 | na primeira leitura de arquivo, ou seja, quase sempre | ~4.460 |
| `rules/07-subagent-dispatch.md` e `rules/08-parallel-subagent-driven-development.md` (`paths: "**/*"`) | 10.876 | na primeira leitura de arquivo | ~2.720 |
| `rules/hooks-cross-platform.md` e `rules/hooks-cwd-resolution.md` (`paths` em `hooks/**` e `.claude/hooks/**`) | 20.055 | ao tocar em pasta de hooks | ~5.000 |
| `rules/javascript.md` (`paths` em arquivos TypeScript) | 371 | ao tocar em `.ts` ou `.tsx` | ~90 |

As regras 07 e 08 seguem a convenção do harness montado para a Central ISO: mandam consultar a tabela "Workflow & Agents" do `CLAUDE.md` do projeto e despachar especialistas e ondas paralelas de subagentes. Valendo globalmente, empurram mais subagentes em qualquer projeto, inclusive no ISOFLUX, que já tem a sua própria regra de ondas (D38, D43). As regras de hooks entram em projetos ISOFLUX sempre que o agente toca em `.claude/hooks/`, onde ficam H1 a H3.

### 1.5 Skills, agentes e comandos de usuário

| Item | O que existe | Carrega em todo projeto? | Tokens (aprox.) |
|---|---|---|---|
| `~/.claude/skills/` | 21 skills (context7-mcp, editonny, goal-builder, graphify, impeccable, iniciar-projeto-slon, lint-fix, 8 skills maestri, pre-commit-verify, rack-3d-ctech, run-tests, setup-testing, test-triage, uncle-bob-craft) e a pasta `synced/` | Sim | ~1.700 (descrições, 6,7 KB) |
| `~/.claude/agents/` | 10 agentes da Central: arquiteto, code-reviewer, cybersecurity, dba, devops-infra, frontend, gestor-produto, homologacao, qa-testes, ux-experiencia | Não. São atalhos para `~/Desktop/SubAgents/claude/agents/`, pasta que não existe mais. Não carregam e não custam nada | 0 |
| `~/.claude/commands/` | `esteira.md` e `modulo-novo.md`, da Central | Não. Atalhos quebrados para a mesma pasta | 0 |
| `~/.claude/framework-iso` | atalho para `~/Desktop/SubAgents/claude/framework-iso` | Não. Atalho quebrado | 0 |

A skill `~/.claude/skills/graphify` é da versão 0.9.102 do Graphify, e o pacote instalado é o 0.9.38: cada chamada do `graphify` avisa da diferença (P25).

### 1.6 O que explica o gasto alto fora da Central ISO

Em ordem de peso:

1. `CLAUDE_CODE_EFFORT_LEVEL=max` no `env` global: esforço máximo em toda sessão, sem como baixar pelo `/effort`. Pesa em cada turno, em todo projeto.
2. 19 plugins ligados no escopo de usuário: ~20.100 tokens de nomes e descrições em toda sessão. Os maiores não têm relação com o projeto aberto: ElevenLabs (~5.800), aia-harness (~3.000), pr-review-toolkit (~2.000), caveman (~2.000), claude-security (~1.900), gsap (~1.100), ui-ux-pro-max (~1.100).
3. Regras globais com `paths: "**/*"`: ~7.200 tokens desde a primeira leitura de arquivo. As regras 07 e 08 são a configuração de agentes da Central valendo para tudo e, além do custo fixo, levam a mais subagentes. Cada subagente é uma conversa nova, com o seu próprio custo.
4. Servidores MCP sempre ligados: ~312 ferramentas, ~5.000 tokens de nomes e instruções. O ElevenLabs sozinho tem ~255.
5. Textos injetados por hooks: superpowers (~1.200), caveman (~700, mais ~110 por mensagem) e ponytail (~750). O superpowers no escopo de usuário faz a disciplina dele valer em todo projeto.
6. security-guidance: revisão feita por modelo (Opus 5.5 fixado) no Stop e em commit e push, gasto fora do contexto.
7. Skills de usuário: ~1.700.

Soma do contexto fixo estimado antes da primeira mensagem, sem contar o texto do próprio Claude Code: ~37 mil tokens, que vão em todo turno.

Vêm da Central ISO: as regras 07 e 08, o aia-harness, os atalhos quebrados de agentes e comandos, o superpowers no escopo de usuário e as cópias `*.central-iso-backup`. Nada disso é do ISOFLUX.

## 2. Mapa do que o ISOFLUX traz e do que depende de fora

### 2.1 O que o plugin traz hoje (`plugin/`, versão 0.18.0)

| Componente | Conteúdo |
|---|---|
| Manifesto | `.claude-plugin/plugin.json`: nome, versão, descrição e autor. Sem `dependencies`, `userConfig`, `mcpServers` nem `hooks` |
| Skills | 10: ajuda, demanda, mapeamento, formalizacao, base, spec, plano, dev, validacao, deploy, com os arquivos de apoio (modelos, roteiros, regras de escrita, `prototipo-ui.md`, `corrigir.md`). Custo fixo estimado: ~450 tokens (descrições, 1,8 KB). O corpo de cada skill só entra quando ela roda |
| Agentes | nenhum |
| Hooks do plugin | nenhum. H1 a H3 são modelos em `skills/base/hooks/` (`h1-contexto-sessao.mjs`, `h2-protecao.mjs`, `h3-pos-edicao.mjs` e `settings-hooks.json`) que o `/isoflux:base` copia para `.claude/hooks/` do projeto, criando `.claude/settings.json` (perfil novo independente, passo 7). Rodam com `node`. O H1 roda em todo SessionStart, sem filtro de source (D80) |
| Scripts | nenhum |
| MCP | nenhum |
| userConfig | nenhum |

Como o plugin é carregado hoje: só por sessão, com `claude --plugin-dir <caminho-do-repositório>/plugin`, que é o que os testes em `estudos/` usam. Não está instalado em nenhum escopo nem publicado em marketplace.

### 2.2 Do que depende de fora

| Dependência | Onde é usada | Como é tratada hoje |
|---|---|---|
| Plugin superpowers | fase 5: `writing-plans`; fase 6: `subagent-driven-development` (motor completo) e `executing-plans` (caminho curto) | A skill confere se a skill do superpowers existe e para se não existir. Não há dependência declarada no manifesto. Versão da construção: 7.0.2 (D33) |
| vibe-coding-toolkit, revisão `7ef68dd` | `/isoflux:base` clona o repositório numa pasta temporária e segue a receita | Precisa de git e de rede |
| Graphify | entrada da fase 4 (impacto), fase 7 (regenerar o grafo), mensagem do H1 e plano com mudança larga (D71) | As skills chamam `npx graphify ...`, o que está errado (seção 4) |
| agent-browser, ou MCP de navegador | QA de navegador da fase 7 e fumaça da fase 8 | Não é verificado na instalação |
| Obsidian | nenhum uso por MCP. O vault é a pasta `docs/` lida como arquivo (D41; `spec/SKILL.md` lê "as notas do vault (`docs/` do projeto)") | Muda com a D81: só por MCP (etapas B e C) |
| Programas de sistema | Node (hooks H1 a H3, receita da base, `npx`), npm ou pnpm (receita, `npm audit`), git (tudo), gh (perfil da base), Python e uv (Graphify), rtk (citado na fase 6) | Nenhum é verificado de forma centralizada |

## 3. MCP do Obsidian

Candidatos lidos em 2026-12-07 por `gh api` (README, metadados e manifesto de pacote). Nenhum foi instalado.

| | 1. Swapo-Finance/obsidian-mcp | 2. MarkusPfundstein/mcp-obsidian | 3. cyanheads/obsidian-mcp-server |
|---|---|---|---|
| Repositório | https://github.com/Swapo-Finance/obsidian-mcp | https://github.com/MarkusPfundstein/mcp-obsidian | https://github.com/cyanheads/obsidian-mcp-server |
| Revisão | em uso na máquina: `ada435205ff81c50d5c087d2bfeac8d7f207e9e2` (2026-07-31). Main: `59f6c923e704679a0b4fb3c2698f6fff6fa2603c` (2026-10-14), 7 commits à frente. Sem releases | `5ee0b84fa8319fd2fdf0db0ee1febb065e712a15` (2026-08-31), pacote 0.2.2. Sem releases no GitHub | v3.9.0, `2cc31859678d0354a4d6840b093aad7820d81820` (2026-11-11) |
| Licença | MIT | MIT | Apache-2.0 |
| Como roda | Python 3.10 ou mais, por `uvx --from git+...@<commit> obsidian-mcp` | Python 3.11 ou mais, por `uvx mcp-obsidian` | Node 24 ou mais (ou Bun 1.4.4 ou mais), por `npx -y obsidian-mcp-server` |
| Exige o app do Obsidian? | Não. Acessa a pasta do vault direto, com índice SQLite próprio | Sim: app aberto com o plugin comunitário Local REST API | Sim: app aberto com o Local REST API 4.0.0 ou mais |
| Como autentica | Não autentica. O vault é o caminho em `OBSIDIAN_VAULT_PATH` | `OBSIDIAN_API_KEY` (chave do Local REST API), `OBSIDIAN_HOST` e `OBSIDIAN_PORT` (padrão 27124) | `OBSIDIAN_API_KEY` (chave do Local REST API) e `OBSIDIAN_BASE_URL` (padrão `http://127.0.0.1:27123`) |
| Ferramentas | 30 na revisão em uso: ler nota (por página ou por seção), criar, atualizar, editar uma seção pelo título, apagar, nota do dia, buscar (texto, regex, propriedade, data), listar notas e pastas, criar pasta, mover e renomear atualizando os links, tags, propriedades em lote, backlinks, links quebrados, notas órfãs, imagens, modelos por pasta e `help` | 15: listar arquivos, ler um ou vários arquivos, busca simples e busca complexa, busca por tag, ler frontmatter, gravar, acrescentar, `patch` por título, bloco ou campo do frontmatter, apagar, notas periódicas e mudanças recentes | 14: ler, listar notas e tags, buscar, gravar, acrescentar, `patch`, substituir trecho, frontmatter, tags, apagar, abrir no app, e listar e executar comandos do app (desligados por padrão). Mais recursos `obsidian://` |
| Ler, criar, editar, buscar nota | sim, sim, sim, sim | sim, sim, sim, sim | sim, sim, sim, sim |
| Limitar pastas | modelos, frontmatter obrigatório e políticas de escrita por pasta | não | sim: `OBSIDIAN_READ_PATHS`, `OBSIDIAN_WRITE_PATHS`, `OBSIDIAN_DENY_PATHS`, `OBSIDIAN_READ_ONLY` |
| Manutenção | fork de um projeto abandonado (natestrong/obsidian-mcp), 1 estrela, último push em 2026-10-14 | 4,5 mil estrelas, último push em 2026-08-31. O README avisa que depende do SDK `mcp` 1.x | 721 estrelas, release em 2026-11-11 |
| Em uso na máquina | sim, no escopo de usuário | não | não |

O plugin Local REST API, exigido pelos candidatos 2 e 3, é o coddingtonbear/obsidian-local-rest-api: MIT, versão 5.6.0 (2026-11-27). O app do Obsidian instalado na máquina é o 1.13.7.

**Recomendação: candidato 1, Swapo-Finance/obsidian-mcp, fixado por commit.** Motivos:

- Não depende do app aberto. As partes sem interação (a nota de decisão da fase 7 e o fechamento da D84) funcionam com o Obsidian fechado.
- O vault é escolhido por caminho, o que serve tanto para um vault por projeto quanto para um vault central, sem depender de qual vault está aberto no app.
- Não há chave de API para guardar.
- As ferramentas cobrem ler, criar, editar por seção e buscar, e o renomear atualiza os links.
- Já está em uso e funcionando na máquina.
- A licença MIT permite manter uma cópia própria se o fork parar.

O risco é a manutenção: é um projeto pequeno, fork de um projeto abandonado. A mitigação é fixar o commit e ter o candidato 3 como plano B (ativo, com política de pastas), caso o fork pare ou caso o Gabriel prefira trabalhar com o app aberto.

O que o plugin precisaria declarar, sem valores reais. Em `.mcp.json` na raiz do plugin:

```json
{
  "mcpServers": {
    "obsidian": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/Swapo-Finance/obsidian-mcp@<commit-fixado>", "obsidian-mcp"],
      "env": { "OBSIDIAN_VAULT_PATH": "${user_config.vault_path}" }
    }
  }
}
```

E em `userConfig` no `plugin.json`:

```json
{
  "userConfig": {
    "vault_path": {
      "type": "directory",
      "title": "Pasta do vault do Obsidian",
      "description": "Pasta onde o ISOFLUX grava SPEC e notas de decisão, sempre pelo MCP",
      "required": true
    }
  }
}
```

Se a escolha for o candidato 3, o `userConfig` ganha `obsidian_api_key` com `"sensitive": true` (o valor vai para o chaveiro do sistema, não para o `settings.json`) e `obsidian_base_url`, e o `env` do servidor passa a usar `${user_config.obsidian_api_key}` e `${user_config.obsidian_base_url}`.

Cuidados para a etapa B:

- `pluginConfigs`, onde ficam as respostas do `userConfig`, só existe no escopo de usuário ou gerenciado (referência de settings). O caminho do vault fica um por usuário, não um por projeto. Para um vault por projeto, a alternativa é montar o caminho com `${CLAUDE_PROJECT_DIR}`, que a configuração MCP de plugin aceita.
- As ferramentas de um servidor do plugin ganham o nome `mcp__plugin_isoflux_obsidian__<ferramenta>`. Hoje existe o servidor `obsidian` no escopo de usuário. Se o do plugin usar o mesmo comando, o Claude Code trata os dois como duplicados e usa o do escopo de usuário, que tem precedência sobre o de plugin, com o vault global e os nomes `mcp__obsidian__*`. Se o comando for outro, sobem dois servidores. Tirar o `obsidian` do escopo de usuário é decisão do Gabriel, fora do ISOFLUX.
- Num plugin de escopo de projeto, cada servidor MCP passa pela mesma aprovação de um `.mcp.json` de projeto.
- O candidato 1 mantém um índice SQLite próprio. Não foi conferido onde ele grava esse arquivo. Se for dentro do vault e o vault estiver num repositório, ele precisa entrar no `.gitignore`.

## 4. Graphify

Conferido no vibe-coding-toolkit na revisão `7ef68dd7b00ddfc5cd464458855e4ab66dd2128f`, arquivo `docs/tools/07-graphify.md`:

- O comando é `graphify`. O pacote Python é `graphifyy`, com dois "y". Repositório oficial: https://github.com/Graphify-Labs/graphify (Apache-2.0).
- Instalação isolada: `uv tool install graphifyy` (alternativa: `pipx install graphifyy`). Conferência: `GRAPHIFY_NO_AUTO_REFRESH=1 graphify --version`.
- Só código: `GRAPHIFY_NO_AUTO_REFRESH=1 graphify extract . --code-only --no-cluster`. Restringe a extração ao código (análise local, sem chave de API) e pula o agrupamento. Gera `graphify-out/graph.json`. Não cobre o `PRODUCT.md` nem relações entre documentos.
- `.graphifyignore` a partir de `templates/project/.graphifyignore.example`, excluindo credenciais, `.env*`, dependências, caches e a própria saída. `graphify-out/` fica fora do git por padrão.
- `GRAPHIFY_NO_AUTO_REFRESH=1` evita a atualização automática da integração. `graphify install` pode mexer em instruções e hooks; o toolkit pede conferir antes de rodar.

O que exige no ambiente: Python 3.11.5 ou mais e abaixo de 3.15 (pyproject do `graphifyy` 0.9.127, a versão atual) e uv (ou pipx). Na máquina: `graphifyy` 0.9.38 em `~/.local/bin/graphify`, instalado com uv, que já aceita `--code-only` e `--no-cluster`.

**Achado:** o ISOFLUX chama `npx graphify extract . --code-only --no-cluster` em `skills/spec/SKILL.md`, em `skills/validacao/SKILL.md` e na mensagem do H1. No npm, `graphify` é outro pacote, sem relação com este (`graphify@1.0.0`, descrito como "RGG (Random Graph Generator)"). O `npx` não usa o comando instalado pelo uv e tende a baixar e rodar esse pacote alheio. O piloto da fase 3b rodou o comando certo (`graphify extract ...`), pela receita do toolkit; o `npx graphify` das skills nunca rodou nos testes, só aparece impresso pelo H1. A correção fica para a etapa B ou C.

Onde encaixa no ISOFLUX, sem implementar:

- É requisito verificado, não instalado (seção 5 e D83).
- A entrada da fase 4 e a fase 7 chamam `GRAPHIFY_NO_AUTO_REFRESH=1 graphify extract . --code-only --no-cluster` quando há `graphify-out/` ou quando o estudo de impacto é pedido.
- Sugestão: o `/isoflux:base` deixa o `.graphifyignore` e a linha `graphify-out/` no `.gitignore`.
- O H1 só informa se o grafo existe.

## 5. Requisitos de sistema

O plugin não instala nenhum destes programas (D83).

| Programa | Para quê no ISOFLUX | Versão mínima | Como detectar | Na máquina hoje |
|---|---|---|---|---|
| Claude Code | tudo | 2.1.319, para a dependência entre plugins se instalar sozinha na atualização (página de dependências). Fixar na etapa B | `claude --version` | 2.1.337 |
| Git | branches, commits, clone do toolkit, marketplace privado | sem mínimo nas fontes consultadas; fixar na etapa B | `git --version` | 2.54.0 |
| Node.js | hooks H1 a H3, receita da base (Next.js), agent-browser, `npx` | 22: o agent-browser 0.45.0 exige 22 ou mais, o Next.js 16.5.1 exige 20.9 ou mais, e o CI do perfil usa 22 | `node -v` | 24.22.1 |
| npm | `npm audit`, `npx`, projetos com npm | vem com o Node | `npm -v` | 11.19.1 |
| pnpm | projetos da receita do toolkit (o CI do perfil usa pnpm) | sem mínimo nas fontes consultadas | `pnpm -v` | 12.15.0 |
| GitHub CLI (`gh`) | perfil da base; acesso ao marketplace privado por HTTPS (`gh auth login` e `gh auth setup-git`) | sem mínimo nas fontes consultadas | `gh --version` e `gh auth status` | 2.103.3 |
| Python | Graphify (3.11.5 ou mais, abaixo de 3.15) e MCP do Obsidian recomendado (3.10 ou mais) | 3.11.5 | `python3 --version` | 3.13.15 |
| uv (`uvx`) | instalar o Graphify (`uv tool install graphifyy`) e rodar o MCP do Obsidian (`uvx --from git+...`) | sem mínimo nas fontes consultadas | `uv --version` | 0.13.6 |
| Graphify (`graphifyy`) | grafo de impacto | a definir na etapa B (atual: 0.9.127) | `GRAPHIFY_NO_AUTO_REFRESH=1 graphify --version` | 0.9.38 (P25) |
| agent-browser | QA de navegador (fase 7) e fumaça (fase 8) | a definir na etapa B (atual: 0.45.0) | `agent-browser --version` | 0.27.0 (P26) |
| App do Obsidian | ver e editar o vault. Obrigatório só se o MCP escolhido for um dos que usam o Local REST API | sem mínimo nas fontes consultadas | no macOS, `/Applications/Obsidian.app` existe | 1.13.7 |
| jq e ripgrep | listados pelo toolkit na preparação da máquina | opcionais | `jq --version`, `rg --version` | 1.7.1 e 16.0.0 |

O que a checagem de instalação deveria fazer (desenho, sem implementar):

1. Quando roda: sob demanda, por um comando do ISOFLUX (por exemplo, um modo de `/isoflux:ajuda`), e uma vez logo depois da instalação no projeto. O H1 pode avisar em uma linha só quando faltar algo obrigatório, para não pagar contexto em toda sessão.
2. O que confere em cada programa: se existe (comando de detecção), se a versão atende ao mínimo e se é obrigatório para a fase que o usuário vai usar. Por exemplo, o agent-browser só é obrigatório nas fases 7 e 8 de entrega com tela, e o Graphify só no estudo de impacto.
3. O que confere além dos programas: o plugin superpowers instalado e ligado; o acesso ao repositório do ISOFLUX (`gh auth status` ou chave SSH); o caminho do vault configurado e uma leitura de teste pelo MCP do Obsidian; a versão do ISOFLUX gravada em `.isoflux.json`.
4. O que mostra: uma tabela com OK, FALTA ou VERSÃO ANTIGA e, para cada falta, o comando recomendado no macOS e o link oficial, para o usuário rodar.
5. O que nunca faz: instalar, atualizar ou mudar configuração fora do projeto. Sem interação, só lista e para.

## 6. Escopos de instalação

Documentos oficiais consultados em 2026-12-07:

- Índice: https://code.claude.com/docs/llms.txt
- Instalar e gerenciar plugins: https://code.claude.com/docs/en/plugins/install.md
- Carregamento de plugins: https://code.claude.com/docs/en/plugins/loading.md
- Dependências entre plugins: https://code.claude.com/docs/en/plugins/dependencies.md
- Referência do manifesto (inclui `userConfig` e `mcpServers`): https://code.claude.com/docs/en/plugins/manifest-reference.md
- Hospedar um marketplace (inclui marketplace privado): https://code.claude.com/docs/en/plugins/host-marketplace.md
- Criar um marketplace: https://code.claude.com/docs/en/plugins/create-marketplace.md
- Referência do marketplace: https://code.claude.com/docs/en/plugins/marketplace-reference.md
- Medir o custo de um plugin: https://code.claude.com/docs/en/plugins/measure.md
- Settings: https://code.claude.com/docs/en/settings.md
- Referência de settings (`pluginConfigs`, `extraKnownMarketplaces`): https://code.claude.com/docs/en/settings-reference.md
- MCP (escopos, servidores de plugin, busca de ferramentas): https://code.claude.com/docs/en/mcp.md
- Variáveis de ambiente: https://code.claude.com/docs/en/env-vars.md

### 6.1 O que os documentos confirmam

- Três escopos de instalação de plugin. Usuário: `enabledPlugins` em `~/.claude/settings.json`, vale em todo projeto da máquina. Projeto: `.claude/settings.json`, commitado, vale para todos que trabalham no repositório. Local: `.claude/settings.local.json`, vale só para a pessoa, naquele repositório. Quando o mesmo plugin aparece em mais de um, local passa por cima de projeto, que passa por cima de usuário (install.md).
- Commitar a entrada não baixa o plugin na máquina de quem clona: cada colaborador roda `claude plugin install <nome>@<marketplace> --scope project` uma vez por clone. Antes disso, o plugin não carrega, e `/plugin` mostra que ele não está instalado ali (install.md e loading.md).
- O terminal, o app desktop e o VS Code leem os mesmos arquivos de settings: um plugin instalado no escopo de usuário por qualquer um deles vale nos três (install.md).
- Plugin de escopo de projeto só carrega depois do diálogo de confiança da pasta. Confiar numa pasta-mãe ou rodar com `-p` não basta. Os servidores MCP que ele declara passam pela mesma aprovação por servidor de um `.mcp.json` de projeto; servidores em pacote `.mcpb` ou `.dxt` e monitores não carregam (loading.md).
- Para desligar só para si um plugin ligado no projeto: `false` no `.claude/settings.local.json` (loading.md).
- Servidores MCP de plugin sobem quando o plugin está ligado e caem quando ele é desligado. A configuração aceita `${CLAUDE_PLUGIN_ROOT}`, `${CLAUDE_PLUGIN_DATA}` e `${CLAUDE_PROJECT_DIR}`. As ferramentas ganham o nome `mcp__plugin_<plugin>_<servidor>__<ferramenta>` (mcp.md).
- Precedência de servidores MCP com o mesmo nome ou o mesmo endereço: local, projeto, usuário, plugin e, por último, conectores da conta claude.ai. Plugins e conectores são comparados pelo comando ou URL (mcp.md).
- `userConfig` pede valores ao ligar o plugin; tipos `string`, `number`, `boolean`, `directory` e `file`; `sensitive: true` guarda no chaveiro do sistema; `${user_config.CHAVE}` é substituído na configuração MCP; hooks recebem `CLAUDE_PLUGIN_OPTION_<CHAVE>` (manifest-reference.md). As respostas não sensíveis ficam em `pluginConfigs`, que só existe no escopo de usuário ou gerenciado (settings-reference.md).
- Dependência entre plugins: lista `dependencies` no `plugin.json`, com faixa de versão opcional. Uma dependência de outro marketplace (o superpowers está no `claude-plugins-official`) só é instalada se o marketplace do ISOFLUX listar o outro em `allowCrossMarketplaceDependenciesOn`. Sem isso, com a dependência declarada no `plugin.json`, a instalação termina sem ela e o ISOFLUX não carrega. A faixa de versão é resolvida por tags do git no repositório da dependência (dependencies.md).
- `extraKnownMarketplaces` no `.claude/settings.json` do repositório registra o marketplace para quem abre a pasta, mas só depois do diálogo de confiança (settings-reference.md). `claude plugin marketplace add <dono>/<repositório> --scope project` escreve essa entrada (host-marketplace.md).
- `claude plugin details <plugin>` mostra quantos tokens o plugin soma a toda sessão (measure.md).

### 6.2 Como ficaria a instalação por projeto (D82)

1. O repositório do ISOFLUX vira marketplace: `.claude-plugin/marketplace.json` na raiz, com `name`, `owner` e o plugin `isoflux` apontando para `./plugin` (create-marketplace.md e marketplace-reference.md).
2. No projeto, uma vez: `claude plugin marketplace add <dono>/<repositório> --scope project` e `claude plugin install isoflux@<marketplace> --scope project`. Os dois escrevem no `.claude/settings.json`, que é commitado.
3. Quem clona o projeto (ou o Gabriel em outra máquina): confia na pasta, roda `claude plugin install isoflux@<marketplace> --scope project`, preenche o `userConfig` e aprova o servidor MCP do Obsidian.

Como evitar que o ISOFLUX e os MCPs dele carreguem onde não foram habilitados:

- Instalar sempre com `--scope project` (ou `--scope local`), nunca no escopo de usuário. Em outra pasta, o plugin não existe.
- Declarar o MCP do Obsidian dentro do plugin, e não no escopo de usuário: ele só sobe onde o plugin está ligado.
- O servidor `obsidian` que hoje está no escopo de usuário continua subindo em todo projeto enquanto existir lá (seção 3).
- A configuração global da seção 1 continua pesando em todo projeto, inclusive nos do ISOFLUX. Mudá-la é decisão do Gabriel, fora do ISOFLUX.

### 6.3 Marketplace privado no GitHub (caminho para fechar a P8)

Como funciona (install.md e host-marketplace.md):

- O marketplace é um repositório privado com `.claude-plugin/marketplace.json`. O Claude Code clona com as credenciais de git que a máquina já tem e nunca pergunta nada.
- HTTPS: vale credencial guardada por um ajudante do git. No GitHub, `gh auth login` seguido de `gh auth setup-git` guarda uma.
- SSH: a chave precisa funcionar sem pedir senha (carregada no `ssh-agent`) e o `github.com` precisa estar em `known_hosts`.
- Na forma `dono/repositório`, o Claude Code tenta SSH primeiro e cai para HTTPS se falhar. Numa máquina sem chave SSH do GitHub, usar `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1`.

Limitações encontradas:

- O Claude Code não tem token próprio e o `marketplace.json` não tem campo para token. Uma credencial que o git precisaria pedir faz a operação falhar.
- Para uma entrada de plugin com fonte `github`, a queda de SSH para HTTPS só acontece no `claude plugin install` do terminal; a instalação de dentro da sessão e as atualizações não caem sozinhas e, sem chave SSH, precisam de `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1`. Com o plugin num caminho relativo dentro do próprio marketplace (`./plugin`), vale a regra do clone do marketplace.
- A atualização automática em segundo plano vem desligada. Quando ligada, falha em silêncio se o ajudante de credencial precisar perguntar, e o plugin fica na última versão baixada.
- Sessões na nuvem não registram os marketplaces de `extraKnownMarketplaces`, porque não mostram o diálogo de confiança.
- O repositório precisa existir num remoto. Hoje o ISOFLUX não tem remoto (P8 em aberto).

## 7. Computador novo

Só levantamento, sem automatizar.

### 7.1 Hoje

1. Instalar o Claude Code e entrar na conta.
2. Instalar os programas da seção 5 que faltarem: git, Node 22 ou mais com npm e pnpm, gh, Python 3.11.5 ou mais, uv, o Graphify (`uv tool install graphifyy`), o agent-browser e, se quiser ver o vault, o app do Obsidian.
3. Trazer o repositório do ISOFLUX para a máquina. Como ele não tem remoto (P8), hoje isso é copiar a pasta.
4. Instalar o superpowers: `claude plugin marketplace add anthropics/claude-plugins-official` e `claude plugin install superpowers@claude-plugins-official` (hoje está no escopo de usuário).
5. Instalar o ponytail e o caveman, que a D44 deixa ativos nos projetos ISOFLUX (hoje também no escopo de usuário).
6. Configurar o MCP do Obsidian (hoje no escopo de usuário, com `OBSIDIAN_VAULT_PATH`). As skills ainda tratam o `docs/` do projeto como vault (D41); a troca para MCP (D81) é das etapas B e C.
7. Abrir cada sessão na pasta do projeto com `claude --plugin-dir <caminho-do-isoflux>/plugin`.
8. Em projeto novo, rodar `/isoflux:base`, que copia H1 a H3 para `.claude/hooks/` e cria o `.claude/settings.json`.

### 7.2 Depois do empacotamento (alvo das etapas B e C)

1. Instalar o Claude Code e entrar na conta.
2. Instalar os programas da seção 5 que a checagem apontar. O plugin não instala nenhum.
3. Dar acesso ao repositório privado do ISOFLUX: `gh auth login` e `gh auth setup-git`, ou chave SSH carregada no `ssh-agent`.
4. Abrir o Claude Code na pasta do projeto e confiar na pasta.
5. Rodar `claude plugin install isoflux@<marketplace> --scope project`. Se a etapa B declarar o superpowers como dependência, ele vem junto, no mesmo escopo.
6. Preencher o `userConfig` (caminho do vault) e aprovar o servidor MCP do Obsidian.
7. Rodar a checagem de instalação e seguir o que ela indicar.
8. Projeto sem o ISOFLUX ainda: rodar uma vez `claude plugin marketplace add <dono>/<repositório> --scope project` e `claude plugin install isoflux@<marketplace> --scope project`, e commitar o `.claude/settings.json`.

## 8. Central ISO e superpowers puro

Diagnóstico só por leitura. Nada foi alterado fora do repositório ISOFLUX.

A Central ISO está em `~/Desktop/ISOBRAS-dev/Projetos-Internos/Central ISO`, com os módulos em `Módulos Central/`. O caminho registrado nas instalações de plugin (`~/Desktop/Projetos/Central ISO`) não existe mais.

| Repositório | `docs/superpowers/specs` | `docs/superpowers/plans` |
|---|---|---|
| Central ISO | 2 arquivos, 24,9 KB | 2 arquivos, 19,5 KB |
| Central ISO Harness | 1 arquivo, 87,3 KB | 5 arquivos, 97,9 KB |
| Mod. Agend | 16 arquivos, 290,2 KB | 19 arquivos, 949,7 KB |
| Mod. CTP-ATP | 23 arquivos, 378,0 KB | 32 arquivos, 1.038,2 KB |
| Mod. Frete | sem pasta | 5 arquivos, 177,4 KB |
| dash-vizualizacao | 4 arquivos, 87,6 KB | 4 arquivos, 153,6 KB |
| Portal do Representante ISO | 5 arquivos, 111,0 KB | 11 arquivos, 543,1 KB |

Observações:

- Os planos pesam de 2 a 3 vezes mais que as specs. O Mod. CTP-ATP tem cerca de 1,4 MB entre specs e planos, algo como 350 mil tokens se um agente lesse tudo.
- Nos três repositórios conferidos (Central ISO, Mod. Agend e Mod. CTP-ATP) esses arquivos estão no git (4, 35 e 63 arquivos) e `.superpowers/sdd/` já é ignorado pelo git.
- A pasta-mãe `Projetos-Internos/` tem `CLAUDE.md` (1,5 KB) e `AGENTS.md` (3,2 KB). O `CLAUDE.md` de pasta-mãe entra em toda sessão aberta abaixo dela. É configuração da Central e não alcança o ISOFLUX, que fica em `~/development`.

Item a tratar, aplicando a regra da D84: depois do merge de cada entrega, os planos saem de `docs/superpowers/plans`, com o hash anotado, e as specs vão para o vault via MCP. A aplicação lá é fora do ISOFLUX e fica para quando o Gabriel decidir.

## 9. Riscos e perguntas em aberto para as etapas B e C

Riscos:

1. `npx graphify` aponta para um pacote alheio do npm (seção 4). Precisa ser trocado por `graphify` nas skills `spec` e `validacao` e na mensagem do H1.
2. Servidor do Obsidian em dobro: o `obsidian` do escopo de usuário e o do plugin (seção 3). Os nomes das ferramentas mudam conforme o servidor que vence (`mcp__obsidian__*` ou `mcp__plugin_isoflux_obsidian__*`), e as skills precisam citar o nome certo.
3. O `userConfig` é um por usuário. Um vault por projeto exige `${CLAUDE_PROJECT_DIR}` ou outra solução.
4. Superpowers como dependência: exige `allowCrossMarketplaceDependenciesOn` com `claude-plugins-official` no marketplace do ISOFLUX. A faixa de versão só funciona se o repositório do superpowers tiver as tags que o Claude Code procura; não foi conferido. A P22 (o superpowers se atualiza sozinho) continua valendo.
5. Confiança da pasta e aprovação do MCP: na primeira vez, sempre precisa de uma pessoa. Rodadas com `-p` numa pasta não confiada não carregam plugin de projeto; os testes do ISOFLUX devem continuar com `--plugin-dir`.
6. A configuração global da seção 1 continua pesando nos projetos ISOFLUX mesmo depois da D82.
7. D81 e D84 mexem em decisões e textos já construídos: a D49 (nota no vault `docs/decisoes/`), a D57 (`nota-decisao.md` e `validacao/` na pasta da entrega), a D67 (ler todas as SPEC e PLANO para numerar) e o `spec/SKILL.md`, que lê o vault como arquivo. A etapa C precisa revê-los.
8. Merge comum (D84, item 6): o menu da D50 tem "subir e abrir PR". No GitHub, se o PR for mesclado com squash, o hash da nota deixa de apontar para o PLANO.
9. Capturas de tela fora do git: falta definir onde ficam durante a validação e o que entra no `.gitignore`.
10. MCP do Obsidian recomendado é um projeto pequeno; o local do índice SQLite não foi conferido.
11. H1 a H3 são copiados para cada projeto. Uma versão nova do plugin não atualiza os projetos que já têm os hooks.
12. Sem remoto (P8), a instalação por marketplace não funciona; até lá, só `--plugin-dir`.

Perguntas em aberto:

1. O vault é um por projeto ou um central? Onde fica? Isso decide entre `userConfig` e `${CLAUDE_PROJECT_DIR}`.
2. MCP do Obsidian: confirmar o candidato 1 (acesso direto à pasta) ou preferir o 3 (app aberto com o Local REST API)?
3. Itens globais fora do ISOFLUX (servidor `obsidian` no escopo de usuário, `CLAUDE_CODE_EFFORT_LEVEL=max`, ElevenLabs, regras 07 e 08, atalhos quebrados): o Gabriel quer mexer? Quando?
4. Superpowers: dependência declarada (vem junto na instalação) ou só verificada pela checagem?
5. H1 a H3: continuam copiados pelo `/isoflux:base` (D42) ou viram hooks do próprio plugin, que só rodam onde ele está ligado?
6. Checagem de instalação: só sob demanda ou também com aviso de uma linha no H1?
7. P8: aprovar o GitHub privado como marketplace do ISOFLUX?
8. Capturas de tela da fase 7: onde ficam, se não entram no git?

## Decisões registradas nesta etapa

Texto completo em `DECISOES.md`.

| Nº | Resumo |
|---|---|
| D80 | Recarregar contexto automaticamente após compactação ou limpeza (hook H4): analisada e não adotada |
| D81 | Obsidian só via MCP; substitui a D41 |
| D82 | ISOFLUX instalado por projeto, não global, com o plugin e os MCPs no escopo de projeto |
| D83 | Requisitos de sistema são verificados, não instalados |
| D84 | Ciclo de vida dos artefatos da entrega: PLANO e `execucao-dev.md` saem no fechamento, SPEC e nota vão para o vault via MCP, índice com o último código de cada tipo, capturas fora do git, merge comum. Implementação na etapa C |
