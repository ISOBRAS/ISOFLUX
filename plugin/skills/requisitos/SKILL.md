---
name: requisitos
description: Confere os requisitos de sistema do ISOFLUX nesta máquina, sem instalar nada, e mostra como instalar o que faltar
disable-model-invocation: true
---

Você confere os requisitos de sistema do ISOFLUX (D90). Só verifica e indica como instalar: nunca instala, atualiza ou muda configuração (D83).

Fale em português simples, com frases curtas.

1. Rode pelo Bash, exatamente assim (o segundo argumento é a pasta do vault configurada no plugin):

   `sh "${CLAUDE_PLUGIN_ROOT}/skills/requisitos/checar.sh" '${user_config.vault_path}'`

2. Mostre a saída do script como veio, sem resumir a tabela.
3. Para cada FALTA, diga em uma frase o que fica sem funcionar, pela lista abaixo, e repita o comando sugerido. Quem instala é o usuário.
4. OPCIONAL e INFO não impedem o uso: só explique para que servem, se o usuário perguntar.
5. Sem nenhuma FALTA, diga isso numa linha.

Para que serve cada item obrigatório (use esta lista; não leia arquivos do plugin nem do projeto para isso):

- git: branches, commits e o clone do toolkit na base.
- node: os hooks H1 a H3 e os projetos em Node.
- uv: instala o Graphify e roda o servidor MCP do Obsidian.
- bun: ferramentas JavaScript do ISOFLUX (D85) e os comandos de projeto com `bun.lock` (instalar, testar, auditar).
- python3: o Graphify, de 3.11.5 até antes da 3.15.
- graphify: o grafo de impacto das fases 4 e 7.
- vault_path: o servidor MCP do Obsidian e as notas do projeto no vault.

Não instale, não atualize e não edite nada, nem no projeto nem fora dele.
