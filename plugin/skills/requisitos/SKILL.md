---
name: requisitos
description: Confere os requisitos de sistema do ISOFLUX nesta máquina, sem instalar nada, e mostra como instalar o que faltar
disable-model-invocation: true
---

Você confere os requisitos de sistema do ISOFLUX (D90). Só verifica e indica como instalar: nunca instala, atualiza ou muda configuração (D83).

Fale em português simples, com frases curtas.

1. Rode pelo Bash, exatamente assim (o argumento é a pasta do projeto, onde fica o vault, D94):

   `sh "${CLAUDE_PLUGIN_ROOT}/skills/requisitos/checar.sh" "${CLAUDE_PROJECT_DIR}"`

   Se o Bash for bloqueado com "bun não encontrado", o script não roda: sem o bun, o H2 bloqueia o Bash e a edição de arquivos (D93). Diga isso ao usuário e mostre como instalar, num terminal fora do Claude Code: `curl -fsSL https://bun.com/install | bash`. Depois, ele fecha e abre o Claude Code de novo, num terminal novo, e roda `/isoflux:requisitos` outra vez. Não tente rodar o script por outro caminho e pare aqui.

2. Mostre a saída do script como veio, sem resumir a tabela.
3. Para cada FALTA, diga em uma frase o que fica sem funcionar, pela lista abaixo, e repita o comando sugerido. Quem instala é o usuário.
4. OPCIONAL e INFO não impedem o uso: só explique para que servem, se o usuário perguntar. O node é INFO: o ISOFLUX não precisa dele (D93), mas as ferramentas de um projeto em Node podem precisar. O vault também não impede o uso: quando a linha dele for INFO, diga que falta a pasta `vault/` do projeto, que sem ela o servidor MCP do Obsidian não sobe (D94), e repita como criar, pela linha.
5. Sem nenhuma FALTA, diga isso numa linha.

Para que serve cada item obrigatório (use esta lista; não leia arquivos do plugin nem do projeto para isso):

- git: branches, commits e o clone do toolkit na base.
- uv: instala o Graphify e roda o servidor MCP do Obsidian.
- bun: roda os hooks H1 a H3 e os scripts do ISOFLUX (D93), e os comandos dos projetos com `bun.lock`, o padrão dos projetos novos (instalar, testar, auditar). Sem ele, o H2 bloqueia o Bash e a edição de arquivos. Se a linha do bun disser que ele está em `~/.bun/bin` mas fora do PATH desta sessão, os hooks rodam, porque acham o bun lá; o que não roda são os comandos com bun no Bash desta sessão. Não é para instalar de novo: basta abrir o Claude Code num terminal novo.
- python3: o Graphify, de 3.11.5 até antes da 3.15.
- graphify: o grafo de impacto das fases 4 e 7.

Não instale, não atualize e não edite nada, nem no projeto nem fora dele.
