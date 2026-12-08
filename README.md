# ISOFLUX

Ecossistema de desenvolvimento com IA. Conduz o fluxo da demanda ao deploy, com documentos e verificações padronizados, para criar projetos do zero e manter projetos existentes sem quebrar e sem bagunçar.

- `plugin/`: o plugin do Claude Code que é instalado nos projetos.
- `.claude-plugin/marketplace.json`: o marketplace do ISOFLUX. O próprio repositório é o marketplace (D91).
- `docs/DECISOES.md`: decisões aprovadas e pendentes.
- `docs/ESTADO.md`: em que etapa a construção está.
- `docs/ROTEIRO.md`: as 8 fases do fluxo e a situação de cada uma.
- `AGENTS.md`: regras para agentes que trabalham neste repositório.

## Instalação num projeto

O ISOFLUX é instalado por projeto, não global (D82). Rode os passos num terminal, dentro da pasta do projeto.

### 1. Requisitos da máquina

O plugin não instala programas (D83). Antes, tenha na máquina:

- Claude Code 2.1.319 ou mais (testado na 2.1.337).
- git, uv, bun e Python de 3.11.5 até antes da 3.15. O bun roda os hooks do ISOFLUX: sem ele, o H2 bloqueia o Bash e a edição de arquivos (D93).
- Node.js não é requisito do ISOFLUX (D93). Só um projeto em Node pode precisar dele.
- Graphify: `uv tool install graphifyy` (não use `npx graphify`: no npm é outro pacote).
- O vault central do Obsidian na máquina (D86).
- Opcionais: GitHub CLI (`gh`), agent-browser e o app do Obsidian.

A seção "Computador novo", mais abaixo, tem os comandos. No passo 6, `/isoflux:requisitos` confere tudo.

### 2. Registrar os marketplaces no projeto

Uma vez por projeto. O comando grava o `.claude/settings.json` do projeto.

```bash
claude plugin marketplace add ISOBRAS/ISOFLUX --scope project
```

O ISOFLUX depende de plugins de outros marketplaces (D88). Registre também os dois que não vêm com o Claude Code:

```bash
claude plugin marketplace add JuliusBrussee/caveman --scope project
```

```bash
claude plugin marketplace add DietrichGebert/ponytail --scope project
```

O superpowers vem do marketplace oficial (`claude-plugins-official`), que o Claude Code registra sozinho na primeira sessão interativa da máquina.

O repositório do ISOFLUX é privado e fica na organização ISOBRAS do GitHub (`ISOBRAS/ISOFLUX`). O nome do marketplace, usado no `install`, continua `isoflux`.

### 3. Instalar o plugin no escopo do projeto

```bash
claude plugin install isoflux@isoflux --scope project --config vault_path="$HOME/caminho/do/vault"
```

O install traz junto as dependências: superpowers, caveman e ponytail.

### 4. Preencher o `vault_path`

Se você passou o `--config` no passo 3, já está feito. Se não, numa sessão do Claude Code rode `/plugin configure isoflux@isoflux` e escolha a pasta do vault. O valor fica nas configurações do usuário, não no projeto: cada máquina tem o seu caminho.

### 5. Confiar na pasta e aprovar o servidor MCP

Abra o Claude Code na pasta do projeto. Aceite a confiança na pasta e aprove o servidor MCP `obsidian` do plugin quando o Claude Code perguntar. As ferramentas dele aparecem como `mcp__plugin_isoflux_obsidian__*`.

### 6. Rodar a checagem

Numa sessão, rode `/isoflux:requisitos`. Ele confere os requisitos do passo 1 e mostra como instalar o que faltar. Ele nunca instala nada.

Depois, commite o `.claude/settings.json` que os passos 2 e 3 gravaram. Em outro clone do mesmo projeto, confiar na pasta registra os marketplaces; o passo 3 precisa ser rodado de novo, uma vez por clone.

### Máquina sem chave SSH no GitHub

O repositório do ISOFLUX é privado. O Claude Code baixa marketplace privado com as credenciais git da máquina, sem pedir senha. Sem chave SSH cadastrada no GitHub, use HTTPS: rode `gh auth login` e `gh auth setup-git`, e ponha esta linha no perfil do shell (por exemplo, `~/.zshrc`):

```bash
export CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1
```

### Projetos com hooks copiados (antes da D89)

Projetos criados antes desta versão têm os hooks H1 a H3 copiados em `.claude/hooks/` e registrados no `.claude/settings.json`. Agora eles vêm do plugin: se os copiados ficarem, cada hook roda duas vezes. Faça à mão, porque o H2 não deixa a sessão mexer em `.claude/`:

1. Apague os três arquivos:

   ```bash
   rm .claude/hooks/h1-contexto-sessao.mjs .claude/hooks/h2-protecao.mjs .claude/hooks/h3-pos-edicao.mjs
   ```

2. No `.claude/settings.json`, apague as entradas de `hooks` que chamam `node .claude/hooks/h1-contexto-sessao.mjs`, `h2-protecao.mjs` e `h3-pos-edicao.mjs`. Se a chave `hooks` só tinha essas, apague a chave inteira.
3. Commite a mudança.

## Computador novo

1. Instale o Homebrew (https://brew.sh) e as ferramentas de linha de comando da Apple: `xcode-select --install` (traz o git).
2. Instale os requisitos: `brew install uv gh`, depois `curl -fsSL https://bun.com/install | bash` e `uv tool install graphifyy`. Feche e abra o terminal, para o bun entrar no PATH. O Node.js só se algum projeto precisar: `brew install node`.
3. Opcionais: `brew install --cask obsidian` e `brew install agent-browser`, seguido de `agent-browser install`.
4. Instale o Claude Code, entre na conta e abra uma sessão interativa uma vez (isso registra o marketplace oficial).
5. Acesso ao GitHub privado: chave SSH cadastrada no GitHub, ou a configuração HTTPS da seção "Máquina sem chave SSH no GitHub".
6. Traga o vault central do Obsidian para a máquina, pela sincronização que você usa, e anote o caminho da pasta.
7. Em cada projeto: clone, abra o Claude Code na pasta e confie nela, rode o passo 3 da instalação com o caminho do vault, aprove o servidor MCP e rode `/isoflux:requisitos`.

## Desenvolver o ISOFLUX

- Testar sem instalar: `claude --plugin-dir ./plugin`.
- Validar o plugin e o marketplace: `claude plugin validate ./plugin` e `claude plugin validate .`.
