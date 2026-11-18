# Etapa 1: teste de isolamento de plugins por projeto

Teste feito em 2026-11-18 com o Claude Code 2.1.326. Fora do repositório, só li, com uma exceção: criei e depois apaguei as pastas temporárias `/tmp/isoflux-teste` e `/tmp/isoflux-teste-fora`. Valores de chaves, tokens e variáveis de ambiente não foram copiados.

## 1. O que foi feito

1. **Passo 1.** Li só os nomes das 5 chaves de `enabledPlugins` em `~/.claude/settings.json`, criei `.claude/settings.json` na raiz do repositório com os 5 plugins em `false` e confirmei que o `.gitignore` não ignora a pasta `.claude`.
2. **Passo 2.** Na raiz do repositório, rodei `claude plugin list` e anotei o status dos 5 plugins e de 2 plugins de controle (security-guidance e hookify).
3. **Passo 3.** Repeti o `claude plugin list` dentro de `plugin/`.
4. **Passo 4.** Repeti o `claude plugin list` em `/tmp/isoflux-teste-fora`.
5. **Passo 5.** Vi no `claude --help` a opção `--include-hook-events` e rodei a pergunta do prompt com `claude -p` na raiz do repositório e em `/tmp/isoflux-teste-fora`.
6. **Passo 6.** Criei `/tmp/isoflux-teste/falha.sh` e rodei os dois comandos pedidos pela ferramenta Bash.

Detalhes do passo 1: o `.gitignore` do repositório tem só `.DS_Store` e `node_modules/`. `git check-ignore -v .claude/settings.json` saiu com código 1 (arquivo não ignorado) e o `git status` mostrou `?? .claude/settings.json`. As chaves que li são as 5 do arquivo da seção 2; não li nem copiei nenhuma outra parte de `~/.claude/settings.json`.

Detalhes do passo 5: o `claude --help` tem a opção `--include-hook-events` ("Include all hook lifecycle events in the output stream", só com `--output-format=stream-json`). Nas duas sessões usei o mesmo comando, com 4 opções além do pedido: `--output-format stream-json`, `--verbose`, `--include-hook-events` e `--no-session-persistence` (esta, para a sessão não ser gravada em `~/.claude`). Nas duas, o modelo foi `claude-sonnet-5-5`, o modo de permissão foi `auto`, a sessão teve 1 turno e terminou sem erro.

## 2. Conteúdo do `.claude/settings.json` criado

```json
{
  "enabledPlugins": {
    "superpowers@claude-plugins-official": false,
    "aia-harness@leandro-plugins-registry": false,
    "feature-dev@claude-plugins-official": false,
    "caveman@caveman": false,
    "ponytail@ponytail": false
  }
}
```

## 3. Status dos plugins nos passos 2, 3 e 4

| Plugin | Status na raiz do repositório (passo 2) | Status em `plugin/` (passo 3) | Status fora do repositório (passo 4) |
|---|---|---|---|
| superpowers | `Status: ✘ disabled` | `Status: ✔ enabled` | `Status: ✔ enabled` |
| aia-harness | `Status: ✘ disabled` | `Status: ✔ enabled` | `Status: ✔ enabled` |
| feature-dev | `Status: ✘ disabled` | `Status: ✔ enabled` | `Status: ✔ enabled` |
| caveman | `Status: ✘ disabled` | `Status: ✔ enabled` | `Status: ✔ enabled` |
| ponytail | `Status: ✘ disabled` | `Status: ✔ enabled` | `Status: ✔ enabled` |
| security-guidance (controle) | `Status: ✔ enabled` | `Status: ✔ enabled` | `Status: ✔ enabled` |
| hookify (controle) | `Status: ✔ enabled` | `Status: ✔ enabled` | `Status: ✔ enabled` |

Como ler a tabela:

- Cada linha vem da entrada com `Scope: user` do plugin. Versões: superpowers 7.0.2, aia-harness 0.25.0, feature-dev 1.0.1, caveman 4.0.1, ponytail 5.3.2, security-guidance 2.0.20, hookify 0.1.1.
- O `claude plugin list` traz também entradas com `Scope: project`, de outras pastas: superpowers 20, aia-harness 19, caveman 19, ponytail 19, feature-dev 6, security-guidance 6 e hookify 13. Na raiz, as 83 entradas de projeto dos 5 plugins também mostraram `✘ disabled`, e as dos 2 controles mostraram `✔ enabled`. Em `plugin/` e fora, todas mostraram `✔ enabled`.
- A lista completa tem 218 entradas nas três pastas. Entre a raiz e fora, só diferem as 88 entradas dos 5 plugins (5 de usuário e 83 de projeto), e só no status. A lista de `plugin/` é igual à de fora.

## 4. Respostas do passo 5, lado a lado

| Pergunta | Na raiz do repositório | Fora do repositório |
|---|---|---|
| (a) instruções do modo comprimido do caveman | NÃO | SIM |
| (b) instruções do modo preguiçoso do ponytail | NÃO | SIM |
| (c) instruções da skill using-superpowers | NÃO | SIM |
| (d) skill do aia-harness na lista | NÃO | SIM |

Texto literal: na raiz, `(a) NÃO`, `(b) NÃO`, `(c) NÃO` e `(d) NÃO`, uma por linha. Fora, `SIM` quatro vezes, uma por linha, sem as letras.

As respostas são do próprio modelo. Os eventos da sessão (`--include-hook-events`) dão a evidência direta:

| Evento da sessão | Na raiz | Fora |
|---|---|---|
| Plugins no evento `init` | 23 | 29 |
| Plugins só na sessão de fora | nenhum | aia-harness, caveman, cc-plugin-easel, feature-dev, ponytail, superpowers |
| Skills no `init` | 106 | 159 |
| Agentes no `init` | 30 | 40 |
| Slash commands no `init` | 159 | 231 |
| Respostas de hook (`hook_response`) | 8 | 14 |
| SessionStart, UserPromptSubmit, Stop | 2, 3, 3 | 6, 5, 3 |
| Respostas de hook com o texto "CAVEMAN MODE" | 0 | 2 (1 SessionStart, 1 UserPromptSubmit) |
| Respostas de hook com o texto "PONYTAIL MODE" | 0 | 1 (SessionStart) |
| Respostas de hook com o texto "using-superpowers" | 0 | 1 (SessionStart) |

Itens do `init` por plugin (skills, agentes e slash commands com o prefixo do plugin; os slash commands incluem as skills):

| Plugin | Na raiz | Fora |
|---|---|---|
| superpowers | 0, 0, 0 | 15, 0, 15 |
| aia-harness | 0, 0, 0 | 10, 4, 27 |
| feature-dev | 0, 0, 0 | 0, 3, 1 |
| caveman | 0, 0, 0 | 22, 3, 23 |
| ponytail | 0, 0, 0 | 6, 0, 6 |
| hookify (controle) | 1, 1, 5 | 1, 1, 5 |
| security-guidance (controle) | 0, 0, 0 | 0, 0, 0 |

O security-guidance não tem skills, agentes nem comandos (ver o inventário da etapa 1), por isso o zero vale para as duas pastas.

## 5. Resultado do passo 6

O script `/tmp/isoflux-teste/falha.sh` imprime "linha 1" até "linha 100" na saída padrão, imprime "ERRO-FINAL: algo falhou" na saída de erro e termina com `exit 3`.

- **Passo 6.2, `bash /tmp/isoflux-teste/falha.sh`.** A ferramenta informou `Exit code 3`. Chegaram 101 linhas: "linha 1" até "linha 100", sem falta, e "ERRO-FINAL: algo falhou" por último. A linha ERRO-FINAL chegou. O código de saída informado foi 3.
- **Passo 6.3, com redirecionamento para `saida.txt`.** Chegou `CODIGO=3`. O `wc -l` mostrou 101 linhas. O `tail -n 3` mostrou "linha 99", "linha 100" e "ERRO-FINAL: algo falhou".
- **Passo 6.4, reescrita e confirmação.** Nas duas chamadas, a ferramenta não informou nenhuma reescrita de comando, e o modo automático não pediu confirmação nem pediu para repetir a chamada. Como conferência extra, o `rtk hook check` (simulação, sem rodar o comando) respondeu "No rewrite for" para os dois comandos.
- **Passo 6.5, comparação.** Entre o 6.2 e o 6.3 não houve perda de linhas (101 nas duas), nem da mensagem de erro, nem do código de saída (3 nas duas).

## 6. Critérios

- **(A) passou.** Passo 2: os 5 plugins mostraram `Status: ✘ disabled` na raiz do repositório (as 88 entradas deles), e os 2 controles mostraram `Status: ✔ enabled`. Passo 4: os 5 plugins e os 2 controles mostraram `Status: ✔ enabled` fora do repositório. Fora do critério, o passo 3 mostrou os 5 plugins com `Status: ✔ enabled` dentro de `plugin/`, igual ao de fora (seção 3).
- **(B) passou.** Na raiz do repositório, as 4 respostas foram NÃO; o `init` não listou nenhum dos 5 plugins (nem skills, agentes ou slash commands com o prefixo deles); e nenhuma das 8 respostas de hook trouxe os textos "CAVEMAN MODE", "PONYTAIL MODE" ou "using-superpowers". Fora do repositório, as 4 respostas foram SIM, o `init` listou os 5 plugins e as respostas de hook trouxeram os 3 textos (seção 4).
- **(C) passou.** No passo 6, a saída chegou sem corte nas duas chamadas: 101 linhas, a linha ERRO-FINAL e o código 3 (seção 5). Ressalva: os dois comandos começam com `bash`, e o `rtk hook check` indicou que o hook não os reescreve; por isso a saída não passou pelo filtro do `rtk` (seção 7).

## 7. O que não foi possível determinar

- **Se o `rtk` esconde erro quando reescreve o comando.** Os comandos do passo 6 não foram reescritos, então o teste não passou pela saída condensada do `rtk`. Não rodei nenhum comando com falha que o `rtk` reescreva.
- **O que acontece numa sessão iniciada em `plugin/`.** Nessa pasta só rodei `claude plugin list` (passo 3), que mostrou os 5 plugins habilitados, igual a fora do repositório. Não rodei `claude -p` lá; então não sei se os hooks dos 5 plugins disparam numa sessão iniciada em `plugin/`. Também não verifiquei a regra que o Claude Code usa para achar o `.claude/settings.json`; o resultado do passo 3 é compatível com a busca só na pasta onde o comando roda.
- **Sessão interativa e app desktop.** Usei `claude plugin list` e `claude -p`. Não testei uma sessão interativa nem a aba Code do app.
- **Repetição.** Cada sessão `claude -p` rodou uma vez. Não repeti para ver se as respostas mudam.
- **O plugin `cc-plugin-easel`.** Ele aparece no `init` da sessão de fora e não aparece no da raiz. Não determinei o motivo. Ele não é um dos 5 plugins do teste.
- **Quais hooks deram cada resposta.** Liguei três respostas de hook a plugins pelo início do texto (caveman, ponytail e using-superpowers). Fora do repositório há ainda 1 SessionStart e 1 UserPromptSubmit a mais que na raiz, sem texto que os identifique. Não os atribuí a nenhum plugin.
- **Mudanças em `~/.claude` durante o teste.** Não escrevi nada em `~/.claude`. Comparei a data de modificação com um arquivo marcador criado no início do teste. `settings.json`, `CLAUDE.md`, `RTK.md`, `installed_plugins.json` e `known_marketplaces.json` não mudaram, e nada mudou no primeiro nível de `skills`, `agents` e `rules`. Mudaram, em `~/.claude/plugins/`: três arquivos de `store/` (`ponytail_ponytail-…`, `cc-plugin-diff_builtin-…` e `cc-plugin-agents-md_builtin-…`) e o `manifest.json` da pasta `synced/`. Não li o conteúdo deles e não determinei qual processo os escreveu; a pasta `store/` foi modificada às 17:16, o horário das sessões `claude -p`. O arquivo `~/.claude.json` não foi comparado.
