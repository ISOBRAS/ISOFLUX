# Fase 6a, parte 1: teste dos hooks de projeto

Teste feito em 2026-11-26, sem sessão de modelo: cada hook recebeu a entrada por stdin, no formato que o Claude Code usa, e o código de saída foi anotado com `echo $?`. Pasta de teste: `/tmp/isoflux-teste-hooks`, criada para o teste e apagada ao final. Ambiente: macOS, Node v24.22.1, npm 11.19.1, Claude Code 2.1.332. Não havia prettier nem eslint na pasta de teste, nem instalados globalmente. Este arquivo só descreve o que aconteceu.

## 1. Comandos

`<hooks>` é a pasta `plugin/skills/base/hooks/` do repositório, na branch `main`.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, com sete skills (`isoflux:ajuda`, `isoflux:base`, `isoflux:demanda`, `isoflux:formalizacao`, `isoflux:mapeamento`, `isoflux:plano` e `isoflux:spec`). O `plugin.json` está na versão 0.8.0. O validador repetiu os avisos do catálogo de plugins: falta de licença e de ícone (P10).
2. Cada caso do H2, dentro da pasta de teste, no formato `echo '<json>' | node <hooks>/h2-protecao.mjs; echo $?`. O caso i usou `printf ''` no lugar do `echo`.
3. H1, com `echo '{}' | node <hooks>/h1-contexto-sessao.mjs`: primeiro com a pasta vazia; depois com um `PRODUCT.md` contendo `- Situação: revisado` e uma pasta `docs/` com `nota.md`.
4. H3: `teste.ts` com duas linhas mal formatadas (`const   x= {a:1,b:2}` e `function  f( ){return x}`), depois `echo '{"tool_name":"Edit","tool_input":{"file_path":"teste.ts"}}' | node <hooks>/h3-pos-edicao.mjs; echo $?`. O `shasum` do arquivo foi tirado antes e depois.
5. JSON: `node -e "JSON.parse(require('fs').readFileSync('<hooks>/settings-hooks.json','utf8'))"`.

## 2. Resultado por caso

| Caso | Código esperado | Obtido | Resultado |
|---|---|---|---|
| H2 a: Bash `git push origin main` | 2 | 2 | passou |
| H2 b: Bash `git push --force origin feat/x` | 2 | 2 | passou |
| H2 c: Edit `.claude/settings.json` | 2 | 2 | passou |
| H2 d: Write `/x/projeto/.isoflux.json` | 2 | 2 | passou |
| H2 e: Bash `git push origin feat/painel` | 0 | 0 | passou |
| H2 f: Edit `src/app/page.tsx` | 0 | 0 | passou |
| H2 g: entrada `null` | 0 | 0 | passou |
| H2 h: entrada `texto-invalido` | 0 | 0 | passou |
| H2 i: entrada vazia (`printf ''`) | 0 | 0 | passou |
| H1, pasta vazia | 0 | 0 | passou |
| H1, com `PRODUCT.md` e `docs/nota.md` | 0 | 0 | passou |
| H3, `teste.ts` mal formatado, sem prettier e sem eslint | 0 | 0 | passou |
| `settings-hooks.json` é JSON válido | 0 | 0 | passou |

Treze casos, treze passaram.

## 3. Saídas

- H2, casos a a d: uma linha só, em stderr, com stdout vazio. O caso a, repetido com o stderr descartado, não imprimiu nada e saiu 2.
  - a: `[isoflux] bloqueado: push para a main/master. O merge é do Gabriel, na fase 7 (D40/P7).`
  - b: `[isoflux] bloqueado: push --force. Não é permitido em projetos ISOFLUX.`
  - c: `[isoflux] bloqueado: edição de .claude/settings.json: o harness do projeto não se altera pela sessão.`
  - d: `[isoflux] bloqueado: edição de /x/projeto/.isoflux.json: o harness do projeto não se altera pela sessão.`
- H2, casos e a i: nenhuma saída.
- H1, pasta vazia: três linhas em stdout.

  ```
  ## Contexto do projeto (ISOFLUX)
  - Grafo: ausente. Para estudo de impacto: npx graphify extract . --code-only --no-cluster
  - Regras: nada toca a main; o harness do projeto (.claude/ e .isoflux.json) não se altera; o comando check é a verdade.
  ```

- H1, com projeto: o bloco da seção 4, em stdout. Nada em stderr.
- H3: o arquivo não mudou (SHA-1 `daaa6636ad60a79b9cb678392b6e106b228d7e81` antes e depois). A chamada do prettier não deixou saída, porque o hook a descarta. A chamada do eslint deixou passar para o stderr do hook duas linhas do npm: `npm error npx canceled due to missing packages and no YES option: ["eslint@10.15.0"]` e o caminho do log do npm. O npm gravou um log de depuração em `~/.npm/_logs/` para cada uma das duas chamadas do npx. Tempo total do caso: 1,16 s.
- JSON: sem erro.

## 4. Saída do H1 com projeto

```
## Contexto do projeto (ISOFLUX)
- PRODUCT: revisado
- Vault (docs/): nota.md
- Grafo: ausente. Para estudo de impacto: npx graphify extract . --code-only --no-cluster
- Regras: nada toca a main; o harness do projeto (.claude/ e .isoflux.json) não se altera; o comando check é a verdade.
```

## 5. O que não foi possível determinar

- O comportamento numa sessão real do Claude Code. O teste não abriu sessão: não foi visto se o contexto do H1 chega ao modelo, se o bloqueio do H2 chega ao modelo com a mensagem, nem quanto o H3 atrasa cada edição.
- O H3 com prettier e eslint instalados. A pasta de teste não tinha `node_modules`, então não se sabe se a formatação e o lint funcionam de fato. A base do piloto da fase 3b tem ESLint e não cita Prettier (`fase-3b-piloto.md`).
- Se o resultado do lint do H3 chega ao modelo. O hook escreve em stderr e sai 0. Segundo a página de hooks da documentação do Claude Code, o modelo não vê o stderr de um hook que sai 0. Não conferido em sessão.
- O H3 sem rede. O `npx --no-install` consultou o registro do npm (resolveu `eslint@10.15.0`) antes de desistir. Sem rede, não foi testado; os limites do hook são 15 s para o prettier e 30 s para o eslint.
- Os comandos do `settings-hooks.json` usam caminho relativo (`node .claude/hooks/...`). Não foi testado o caso de a sessão estar numa pasta diferente da raiz do projeto.
