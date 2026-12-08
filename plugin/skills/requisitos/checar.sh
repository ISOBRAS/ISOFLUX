#!/bin/sh
# Checagem de requisitos do ISOFLUX (D90): confere cada item e indica como instalar o que faltar.
# Nunca instala nem muda configuração (D83). Os comandos sugeridos são para macOS.
# Em sh, e não em bun, porque o bun é um dos itens conferidos (D93).
# Uso: sh checar.sh [pasta-do-projeto]. Sem ela, usa a pasta atual. Sai 1 se faltar algum item obrigatório; 0 se não.

faltas=0
linha() { printf '%-9s %-14s %s\n' "$1" "$2" "$3"; }
falta() { faltas=$((faltas + 1)); linha "FALTA" "$1" "$2"; }
tem() { command -v "$1" >/dev/null 2>&1; }
primeira() { head -n 1 | tr -d '\r'; }

echo "ISOFLUX: requisitos de sistema (nada é instalado)"
echo

if tem git; then linha OK git "$(git --version 2>/dev/null | primeira)"
else falta git "instale com: xcode-select --install  (https://git-scm.com/downloads)"; fi

if tem uv; then linha OK uv "$(uv --version 2>/dev/null | primeira)"
else falta uv "instale com: brew install uv  (https://docs.astral.sh/uv/getting-started/installation/)"; fi

if tem bun; then linha OK bun "$(bun --version 2>/dev/null | primeira)"
# A pasta padrão do instalador. Os hooks também acham o bun lá; os comandos com bun no Bash desta sessão, não.
elif [ -f "$HOME/.bun/bin/bun" ] && [ -x "$HOME/.bun/bin/bun" ]; then falta bun "bun instalado em ~/.bun/bin mas fora do PATH desta sessão; abra o Claude Code num terminal novo"
else falta bun "instale com: curl -fsSL https://bun.com/install | bash e abra um terminal novo  (https://bun.com/docs/installation)"; fi

# Faixa do Graphify: 3.11.5 ou mais e abaixo da 3.15.
if tem python3; then
  v=$(python3 -c 'import sys; print("%d.%d.%d" % sys.version_info[:3])' 2>/dev/null | primeira)
  ma=${v%%.*}; resto=${v#*.}; mi=${resto%%.*}; pa=${resto#*.}
  dentro=nao
  case $ma.$mi.$pa in
    *[!0-9.]*|.*|*..*|*.) ;;
    *) if [ "$ma" -eq 3 ] && [ "$mi" -lt 15 ] && { [ "$mi" -gt 11 ] || { [ "$mi" -eq 11 ] && [ "$pa" -ge 5 ]; }; }; then dentro=sim; fi ;;
  esac
  if [ "$dentro" = sim ]; then linha OK python3 "$v"
  else falta python3 "versão ${v:-desconhecida}; o Graphify pede de 3.11.5 até antes da 3.15: uv python install 3.13  (https://docs.astral.sh/uv/guides/install-python/)"; fi
else falta python3 "instale com: uv python install 3.13  (https://docs.astral.sh/uv/guides/install-python/)"; fi

if tem graphify; then linha OK graphify "$(GRAPHIFY_NO_AUTO_REFRESH=1 graphify --version 2>/dev/null | primeira)"
else falta graphify "instale com: uv tool install graphifyy  (https://github.com/Graphify-Labs/graphify). Não use npx graphify: no npm é outro pacote"; fi

# O vault é a pasta vault/ do projeto (D94), a mesma que o servidor MCP recebe. Sem ela, só informa como criar.
vault="${1:-$PWD}/vault"
if [ -d "$vault" ]; then linha OK vault "$vault"
else linha INFO vault "a pasta $vault não existe, e sem ela o servidor MCP do Obsidian não sobe. Sessão aberta numa subpasta: abra o Claude Code na raiz do projeto. Projeto novo: a base cria (/isoflux:base). Outro projeto: na raiz, mkdir vault && touch vault/.gitkeep, commite e reconecte o servidor obsidian em /mcp"; fi

if tem gh; then linha OK gh "$(gh --version 2>/dev/null | primeira)"
else linha OPCIONAL gh "não encontrado. Serve para abrir PR na fase 7 e para o acesso HTTPS ao marketplace privado: brew install gh  (https://cli.github.com)"; fi

if tem agent-browser; then linha OK agent-browser "$(agent-browser --version 2>/dev/null | primeira)"
else linha OPCIONAL agent-browser "não encontrado. QA de navegador das fases 7 e 8 (sem ele, um MCP de navegador): brew install agent-browser && agent-browser install  (https://agent-browser.dev/installation)"; fi

# Node: informativo (D93). O ISOFLUX não precisa dele; as ferramentas de um projeto em Node podem precisar.
if tem node; then linha INFO node "$(node -v 2>/dev/null | primeira)"
else linha INFO node "não encontrado. O ISOFLUX não precisa dele; um projeto em Node pode precisar: brew install node  (https://nodejs.org)"; fi

if [ "$(uname -s)" = Darwin ]; then
  if [ -d /Applications/Obsidian.app ] || [ -d "$HOME/Applications/Obsidian.app" ]; then linha OK Obsidian "app encontrado"
  else linha INFO Obsidian "app não encontrado em Aplicativos. Para ver o vault: brew install --cask obsidian  (https://obsidian.md/download)"; fi
else linha INFO Obsidian "não detectável fora do macOS. O ISOFLUX usa o vault só pelo servidor MCP"; fi

echo
if [ "$faltas" -eq 0 ]; then
  echo "Resultado: nenhum item obrigatório falta."
  exit 0
fi
echo "Resultado: $faltas item(ns) obrigatório(s) faltando. Instale e rode de novo; o ISOFLUX não instala nada."
exit 1
