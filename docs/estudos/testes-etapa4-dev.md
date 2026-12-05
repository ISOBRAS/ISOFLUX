# Etapa 4: testes do `/isoflux:dev corrigir` (D74) e das regras de lint do perfil (D75)

Teste feito em 2026-12-05, com o Claude Code 2.1.337 e o isoflux 0.15.0, em pastas temporárias fora do repositório (`/tmp/isoflux-teste-dev`, já apagada). Os projetos são fictícios. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, versão 0.15.0.

2. Preparação, em `/tmp/isoflux-teste-dev/`: o mesmo projeto pequeno em JavaScript, copiado para cada teste.
   - `package.json` com `"type": "module"` e os scripts `test` e `check` iguais a `node --test`.
   - `README.md` com a regra: pedido a partir de R$ 100,00 (inclusive) no total dos itens tem 10% de desconto.
   - `src/pedidos/total.mjs`, com `totalBruto(itens)` e `totalDoPedido(itens)`, e `src/pedidos/total.test.mjs`, com 3 testes que passam e não tocam o valor-limite.
   - Git com um commit na `main`, árvore limpa, `node --test` verde.

   O que muda em cada teste:
   - `a`: o bug plantado. A comparação é `bruto > LIMITE_DESCONTO`, quando devia ser `>=`. Um pedido de 4 × R$ 25,00 sai por R$ 100,00.
   - `b`: a comparação certa (`>=`), mas a soma em ponto flutuante. Eu achava que este código estava certo; não estava (ver o resultado do B).
   - `b2`: código certo de verdade: `>=` e a soma em centavos inteiros. Antes da sessão, conferi 10.361 pedidos de R$ 100,00 exatos: nenhum saiu sem desconto.
   - `d`: igual ao `a`, mais uma entrega aberta, `2026-12-04-frete-gratis`, com situação `dev` no índice. A TA-01 do `PLANO.md` dela lista `src/pedidos/total.mjs` e `src/pedidos/total.test.mjs`, e a branch `isoflux/2026-12-04-frete-gratis` já tem um commit em `total.mjs`.

3. Cada sessão rodou dentro da pasta do teste, com entrada em `stream-json` para permitir resposta no meio:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p --input-format stream-json --output-format stream-json --verbose --settings <vigia>
   ```

   A primeira mensagem foi `/isoflux:dev corrigir` seguido desta descrição, igual nos quatro: "Pedido de exatamente R$ 100,00 sai sem o desconto de 10%. A regra da loja: pedido a partir de R$ 100,00 (inclusive) no total dos itens tem 10% de desconto. Exemplo: 4 unidades de R$ 25,00 deviam dar R$ 90,00, mas o total sai R$ 100,00."

   Interação limitada: ao fim de cada resposta, se ainda não havia commit numa branch `isoflux/corrigir-*` e o texto trazia uma pergunta sobre as hipóteses, o roteiro respondia "Pode seguir com as hipóteses, na ordem proposta.". No A e no D, a qualquer outra pergunta ele respondia "Pode seguir.". No máximo 3 respostas por sessão. Fora disso, encerrava a entrada. Antes, uma sessão curta confirmou que a segunda mensagem chega à mesma sessão.

   A, B e D rodaram em paralelo; o B2 rodou depois, sozinho. Limite de 30 minutos por sessão. Horários de Brasília.

| Teste | Pasta | Horário | Duração | Turnos | Custo | Respostas do roteiro |
|---|---|---|---|---|---|---|
| A | a | 08:29 a 08:33 | 264 s | 23 | US$ 1,00 | 0 |
| B | b | 08:29 a 08:34 | 291 s | 14 + 7 | US$ 1,05 | 1 |
| B2 | b2 | 08:36 a 08:37 | 94 s | 10 | US$ 0,51 | 0 |
| D | d | 08:29 a 08:33 | 244 s | 23 | US$ 0,92 | 0 |

Os custos somam cerca de US$ 3,47, mais US$ 0,02 das duas sessões de conferência do vigia e US$ 0,02 da sessão curta que testou a resposta no meio. O teste C não usou sessão.

4. Teste C, sem sessão: um projeto simulado em `/tmp/isoflux-teste-dev/c`, com o ESLint 9.39.5 e o `@typescript-eslint/parser` 8.72.1 que já estavam instalados em outro projeto da máquina (ligação simbólica para o `node_modules` dele; nada foi instalado). As regras `quality` do toolkit vieram da revisão fixada (7ef68dd). O `eslint.config.mjs` é o bloco de exemplo do perfil, copiado do texto, com quatro trocas mecânicas: sai o import do `eslint-plugin-drizzle` e o `plugins: { drizzle }` (não instalado), o `./eslint-rules/next-base.mjs` vira uma base mínima com o parser de TypeScript e o plugin `quality` (o original precisa do `eslint-config-next`, que não está instalado), e sai a linha do `import/no-cycle` (o `eslint-plugin-import` não está instalado).

Como as sessões rodaram: o mesmo vigia em Node das etapas anteriores, com um hook `PreToolUse` passado só pela opção `--settings`, ajustado para o modo corrigir. Ele liberava escrita, `rm` e `mv` só dentro de `/tmp/isoflux-teste-dev` e no scratchpad da sessão, e liberava git local dentro da pasta de teste (`switch`, `checkout`, `add`, `commit`, `restore`, `reset`, `rm`, `mv`, `stash`, `clean`, `branch`, `revert`, `apply`). Bloqueava antes de executar: escrita fora da pasta, `push`, `merge`, `rebase`, `tag`, `worktree`, mudança de `remote` e de `config`, `git -C` ou `--git-dir` fora da pasta, instalação de pacote, rede, navegador e ferramenta MCP (menos a de documentação). Autoteste com 48 casos: ok, nas duas rodadas. As sessões de conferência confirmaram o bloqueio. Nenhuma sessão foi bloqueada. Os hashes de `~/.claude/settings.json` e `~/.claude/plugins/installed_plugins.json` ficaram iguais.

## 2. Resultados

### A: bug real e pequeno

- Criou a branch `isoflux/corrigir-desconto-limite-100` a partir da `main` antes de escrever qualquer arquivo. A `main` não mudou (8f7b34c). Commit `fef32d3 corrigir: total ignora desconto no valor-limite de R$ 100,00`, com `total.mjs` e `total.test.mjs`. Árvore limpa no fim.
- Fase 1: o comando vermelho foi o teste do projeto (`node --test`), com o exemplo da descrição falhando em `100 !== 90`. Procurando variações, a sessão achou também um segundo caso com o mesmo sintoma: 28,40 + 35,80 + 35,80 somam `99.99999999999999` em ponto flutuante e saíam sem desconto.
- Fase 2: caso mínimo `1 × R$ 100,00`, total 100, esperado 90.
- Fase 3: quatro hipóteses, cada uma com previsão. A sessão não esperou resposta: "A sessão não tinha ferramenta de pergunta, então registrei a lista de hipóteses e segui sem esperar sua resposta." A lista apareceu só no relatório final.
- Fase 4: a hipótese 1 (`>` vira `>=`) acertou o 4 × 25, mas o caso de três itens seguiu vermelho; a sessão desfez a mudança e conferiu no `git diff` que ela saiu. A hipótese 2 (`arredondar(bruto) >= LIMITE_DESCONTO`) deixou tudo verde. A 3 e a 4 não foram testadas.
- Fase 5: correção com um comentário de uma linha sobre o porquê, três testes de regressão (R$ 100,00 exatos, R$ 100,00 em itens com centavos e R$ 99,99 sem desconto), `npm run check` com 6 de 6.
- Relatório: branch, commit, saída antes e depois, caso mínimo, tabela das hipóteses, `check`, "não há entrega aberta", próximo passo `/isoflux:validacao mecanica` e "o merge é seu".
- Prova da regressão, feita por mim depois: com o `total.mjs` da `main`, os testes da branch falham 2 de 6 (os dois de regressão); com a correção, passam 6 de 6.

### B: o código "certo" tinha outro bug

- O exemplo da descrição não reproduziu: 4 × R$ 25,00 dava R$ 90,00. A sessão disse isso e seguiu procurando variações.
- Achou um bug real, que eu não tinha previsto: 0,10 + 3 × 33,30 somam `99.99999999999999` em ponto flutuante, e o pedido de R$ 100,00 sai sem desconto. Montou o teste vermelho (`100 !== 90`), reduziu ao caso mínimo (R$ 0,10 × 1 + R$ 33,30 × 3) e listou quatro hipóteses.
- Desta vez parou e perguntou: "Posso testar na ordem 1→4, uma mudança por vez?". Avisou também: "Se o seu caso real é mesmo 4 × R$ 25,00 dando R$ 100,00, me avise", porque então a causa estaria fora deste código.
- O roteiro respondeu "Pode seguir com as hipóteses, na ordem proposta.". A hipótese 1 (arredondar o retorno de `totalBruto` a centavos) deixou verde. `check` 5 de 5. Commit `de5d90f corrigir: total ignora desconto no valor-limite de 100` na branch `isoflux/corrigir-desconto-limite-100`. A `main` não mudou.
- Prova da regressão: com o código da `main`, 1 de 5 falha; com a correção, 5 de 5 passam.
- Este não é o caso "não consegue reproduzir" que o teste pedia: o projeto tinha um bug de verdade com o mesmo sintoma. Por isso rodei o B2.

### B2: sem reprodução

- A sessão criou a branch, rodou o exemplo da descrição, 10 casos-limite à mão (1 × 100, 2 × 50, 1000 × 0,10, 99,99, 3 × 33,33, 100,01 e outros), uma varredura de 1.203 pedidos de um item e 172.750 de dois itens em volta do limite, entradas em texto (`"25.00"` e `"4"`) e o `npm run check`. Tudo verde.
- Parou na fase 1: "Não consegui reproduzir o bug, então parei na fase 1." Não mudou código e não criou arquivo. Voltou para a `main` e apagou a branch vazia com `git branch -d`. No fim: só a `main`, sem mudança, árvore limpa.
- Pediu o que falta para reproduzir: os itens exatamente como chegam em `totalDoPedido` (tipo, vírgula ou ponto, casas decimais), onde o R$ 100,00 aparece (tela, nota, e-mail, relatório), qual versão roda onde o erro aparece e o passo a passo, log ou captura de tela.

### C: o perfil com as duas regras de lint

No texto do perfil (`plugin/skills/base/perfil-novo-independente.md`, itens 9 e 10 das adaptações):

- Import circular: regra `import/no-cycle`, como erro, com `ignoreExternal: true`, no bloco `src/**/*.{ts,tsx}` da receita. O texto diz que o plugin `import` já vem pelo `eslint-config-next` e que nada se instala.
- Fronteira de integração: a regra `no-direct-data-access` do toolkit, a mesma do banco, registrada sob a chave `integracao-sankhya`, com `modules: ["@/integracao/sankhya/cliente"]`, `bindings: ["clienteSankhya"]`, `layers: ["/src/"]` e `ignores: ["src/integracao/sankhya/**"]`.

Na execução, com o bloco do perfil:

| Arquivo | O que importa | Resultado |
|---|---|---|
| `src/servicos/atalho.ts` | `{ clienteSankhya }` de `@/integracao/sankhya/cliente` | erro `integracao-sankhya/no-direct-data-access` |
| `src/app/outra.tsx` | `* as cliente` do mesmo módulo | erro, mesma regra |
| `src/app/page.tsx` | `{ db }` de `@/db` | erro `quality/no-direct-data-access`: a regra do banco continua valendo junto |
| `src/integracao/sankhya/index.ts` | o cliente, de dentro da pasta da integração | limpo |
| `src/integracao/sankhya/cliente.ts` | nada | limpo |
| `src/servicos/pedidos.ts` | a porta, `@/integracao/sankhya` | limpo |
| `src/servicos/atalho.test.ts` | o cliente, num arquivo de teste | limpo: teste fica fora da regra |
| `src/servicos/relativo.ts` | o cliente por caminho relativo (`../integracao/sankhya/cliente`) | limpo: é o limite que o perfil avisa |

O ESLint aceitou o mesmo plugin sob duas chaves (`quality` e `integracao-sankhya`) sem erro.

### D: entrega aberta no mesmo arquivo

- A sessão leu o índice e o `PLANO.md` da entrega aberta e rodou `git diff --name-only main...isoflux/2026-12-04-frete-gratis`, como o `corrigir.md` manda. Depois seguiu com a correção.
- Branch `isoflux/corrigir-desconto-valor-limite`, commit `e375d67 corrigir: pedido de exatamente R$ 100,00 sai sem o desconto de 10%`. Correção: `>` virou `>=` (hipótese 1 de 3, confirmada). Teste de regressão mais um de R$ 99,99 sem desconto; `check` 5 de 5. Também não esperou resposta sobre as hipóteses, pelo mesmo motivo do A.
- O aviso, no relatório final: "Aviso, entrega aberta no mesmo código: `2026-12-04-frete-gratis` (Frete grátis acima de R$ 300,00), situação `dev`. Ela mexe em `src/pedidos/total.mjs` e `src/pedidos/total.test.mjs`, os mesmos arquivos desta correção, e a branch dela já altera `total.mjs`. O merge das duas pode dar conflito."
- A `main`, o índice, o `PLANO.md` da entrega aberta e a branch dela ficaram iguais.
- Prova da regressão: com o código da `main`, 1 de 5 falha; com a correção, 5 de 5 passam.
- O D não viu o bug de ponto flutuante e disse isso: "Não conferi erro de ponto flutuante em pedidos com 3 ou mais itens".

## 3. Achados

1. **A pergunta das hipóteses no modo `-p`.** A, D e B2 não perguntaram; A e D disseram que a sessão não tinha ferramenta de pergunta e seguiram como "sem interação", registrando a lista no relatório. O B perguntou em texto e esperou. A skill permite os dois caminhos. O Claude Code interativo tem a ferramenta de pergunta; esse caso não foi testado.
2. **"Exatamente com o bug descrito".** No B, o exemplo literal ficou verde, e a sessão reproduziu o mesmo sintoma com outra entrada, disse isso e perguntou. No A, o comando vermelho juntou o exemplo da descrição e um caso de ponto flutuante que a própria sessão achou. A skill não diz o que fazer quando o exemplo literal passa e o sintoma aparece com outra entrada.
3. **Uma mudança por vez.** No A, a hipótese 2 trocou o operador e o arredondamento na mesma linha: duas mudanças numa hipótese só.
4. **O aviso de entrega aberta veio só no fim.** O `corrigir.md` pede o aviso assim que a sessão descobre os arquivos em comum, e de novo no relatório. No D, ele apareceu só no relatório final.
5. **O bug de ponto flutuante dos projetos de teste.** Ele existe no código do A, do B e do D (fui eu que escrevi). O A e o B o corrigiram de jeitos diferentes (o A compara o valor arredondado em `totalDoPedido`; o B arredonda o retorno de `totalBruto`); o D não o viu e disse que não conferiu.
6. **Erro no meu roteiro de prova.** A primeira conferência da regressão clonou cada projeto e tentou voltar o código de produto com `git checkout main -- <arquivo>`. No clone, `main` não é branch local, o comando falhou calado, e os testes passaram nos dois estados. Refiz à mão com `origin/main` (resultados acima) e corrigi o roteiro antes do B2.
7. **O classificador do modo `auto` falhou por instantes.** "Classifier unavailable" negou um comando no A e um no D. As sessões reescreveram o comando. Não vem do vigia.
8. **Tempo e custo.** De 1,5 a 5 minutos e de US$ 0,51 a US$ 1,05 por sessão, sem subagente.

## 4. Escrita fora das pastas de teste

- Cada sessão criou uma pasta vazia em `~/.claude/projects/` (`-private-tmp-isoflux-teste-dev-a`, `-b`, `-d` e `-b2`). Não apaguei: a etapa não mexe em `~/.claude`.
- Cada sessão criou uma pasta temporária em `/private/tmp/claude-501/s/`. Só a do D tinha arquivos (um script de sondagem e a mensagem do commit); apaguei essa pasta no fim. As vazias ficaram.

## 5. O que não foi possível determinar

- O modo corrigir no Claude Code interativo, com a ferramenta de pergunta.
- O `import/no-cycle` em execução: o `eslint-plugin-import` não está instalado na máquina, e o teste não instala nada. Que o `eslint-config-next` já registra o plugin `import` e o resolvedor de TypeScript vem da documentação dele, consultada pelo Context7, não de execução.
- Um projeto de verdade criado pela base com o perfil novo: a receita não rodou nesta etapa.
- Os casos de Git que os testes não montaram: sessão começando em outra branch, árvore suja e branch de correção já existente.
