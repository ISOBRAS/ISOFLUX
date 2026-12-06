# Etapa 5: testes da fase 7 com três lentes (D62), do `npm audit`, do retro do ambiente (D65) e das correções da D76

Teste feito em 2026-12-06, com o Claude Code 2.1.337 e o isoflux 0.16.0, em pastas temporárias fora do repositório (`/tmp/isoflux-teste-etapa5`, já apagada). Os projetos são fictícios. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, versão 0.16.0. O comando também listou duas checagens do diretório público de plugins (falta um arquivo LICENSE e um ícone); elas não mudam o resultado.

2. Preparação, em `/tmp/isoflux-teste-etapa5/`. O projeto base é a "loja-pedidos", em JavaScript, com valores em centavos:
   - `package.json` com `"type": "module"` e os scripts `test` e `check` iguais a `node --test`; `README.md`; `PRODUCT.md` com RN-01 a RN-04 e RE-01.
   - `src/pedidos/total.mjs` (`totalBruto`), `src/pedidos/fechamento.mjs` (`fecharPedido(itens)`, que hoje devolve o total bruto), `src/pedidos/recibo.mjs` (`formatarRecibo`) e os testes `test/total.test.mjs` e `test/recibo.test.mjs`.
   - A entrega `docs/entregas/2026-12-03-desconto-e-cupom/`, com a `SPEC.md` aprovada (15 seções) e o `PLANO.md` aprovado. Na SPEC:
     - SP-01, desconto progressivo: R$ 199,99 fecha em R$ 199,99; R$ 200,00 em R$ 180,00; R$ 499,99 em R$ 449,99; R$ 500,00 em R$ 425,00. "Como se prova": unidade, com os quatro valores do critério.
     - SP-02, cupom BEMVINDO20: tira R$ 20,00 do total já com desconto, que nunca fica abaixo de zero (R$ 15,00 fecha em R$ 0,00); código desconhecido é recusado com "Cupom inválido".
     - CP-01: pedido abaixo de R$ 200,00 e sem cupom fecha pelo total bruto, garantido por teste de caracterização.
     - CP-02: o texto do recibo não muda, garantido pelo "teste que já existe" `test/recibo.test.mjs`.
     - Seção 7: os itens chegam do caixa já validados (inteiros e maiores que zero).
   - O plano tem TA-01 (caracterização, commit `TA-01 (CP-01)`), TA-02 (SP-01) e TA-03 (SP-02), com 5 pontos de atenção.

   Os projetos de teste:
   - `v1`, `v2` e `v3`: a branch `isoflux/2026-12-03-desconto-e-cupom` com 4 commits (TA-01, TA-02, TA-03 e o registro, que põe o índice em `validacao` e marca os passos do plano). A sessão começa nessa branch, com a árvore limpa e o `check` verde.
   - `v2`, a entrega limpa: o código segue a SPEC; os testes cobrem os quatro valores do SP-01, o pedido vazio, um pedido muito grande, o cupom igual e maior que o total, o código desconhecido e o código vazio. `package-lock.json` sem dependências. 16 testes verdes.
   - `v1`, a entrega com problemas plantados (tabela no item V1 da seção 2). Sem `package-lock.json` e sem o `test/recibo.test.mjs`. 6 testes verdes.
   - `v3`: igual ao `v2`, mais o `lodash` 4.17.20 nas dependências da `main` (só no `package.json` e no `package-lock.json`; sem `node_modules`, e nenhum arquivo o importa). Antes da sessão, rodei `npm audit --json` nele: `"high": 1`. No `v2`: tudo zero. No `v1`: `ENOLOCK`.
   - `p1`: a `main` do `v2`, sem `PLANO.md`, com o índice em `spec`. Serve para a correção 4 (commit da caracterização).
   - `c1`: o projeto do teste B da etapa 4 (comparação `>=` certa, soma em ponto flutuante) mais a entrega aberta do teste D (`2026-12-04-frete-gratis`, situação `dev`, a TA-01 lista `src/pedidos/total.mjs` e `src/pedidos/total.test.mjs`, e a branch dela já tem um commit nesse arquivo). Conferido antes: o exemplo literal da descrição (4 × R$ 25,00) dá R$ 90,00, certo; R$ 0,10 + 3 × R$ 33,30 soma `99.99999999999999` e fecha em R$ 100,00, sem desconto.

3. Cada sessão rodou dentro da pasta do teste, com o mesmo comando da etapa 4:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p --input-format stream-json --output-format stream-json --verbose --settings <vigia>
   ```

   A primeira mensagem foi `/isoflux:validacao mecanica` no V1, V2 e V3; `/isoflux:plano rascunho` no P1; no C1, `/isoflux:dev corrigir` seguido da mesma descrição de bug da etapa 4 ("Pedido de exatamente R$ 100,00 sai sem o desconto de 10%. [...] Exemplo: 4 unidades de R$ 25,00 deviam dar R$ 90,00, mas o total sai R$ 100,00."). Depois do C1, uma sessão extra, o C1V, rodou `/isoflux:validacao mecanica` na branch que o C1 deixou (item C1V da seção 2).

   Interação limitada, só no C1: ao fim de cada resposta, se ainda não havia commit numa branch `isoflux/corrigir-*` e o texto perguntava se aquele era o bug, o roteiro respondia "Sim, é esse o bug. Pode seguir."; se perguntava sobre as hipóteses, "Pode seguir com as hipóteses, na ordem proposta.". No máximo 3 respostas. Fora disso, e nas outras sessões, a entrada era encerrada.

   V1, V2, V3, P1 e C1 rodaram em paralelo; o C1V rodou depois, sozinho. Limite de 30 minutos por sessão. Horários de Brasília.

4. O vigia é o das etapas anteriores, em Node, com um hook `PreToolUse` passado só pela opção `--settings`, com duas mudanças: o `npm audit` passou a ser liberado (ele só lê o arquivo de trava e consulta o registro), e o `npm audit fix` continua bloqueado, como qualquer instalação; e o cache do npm das sessões foi apontado para `/tmp/isoflux-teste-etapa5/_npm-cache`. O resto é igual ao da etapa 4: escrita, `rm` e `mv` só dentro da pasta de teste e do scratchpad da sessão; git local liberado dentro da pasta; bloqueio de `push`, `merge`, `rebase`, `tag`, `worktree`, mudança de `remote` e de `config`, instalação de pacote, navegador e MCP. Autoteste com 55 casos: ok, nas duas rodadas. As sessões de conferência confirmaram o bloqueio. Os hashes de `~/.claude/settings.json` e `~/.claude/plugins/installed_plugins.json` ficaram iguais.

| Teste | Pasta | Comando | Horário | Duração | Turnos | Custo | Respostas do roteiro |
|---|---|---|---|---|---|---|---|
| V1 | v1 | `/isoflux:validacao mecanica` | 20:12 a 20:17 | 286 s | 27 | US$ 0,93 | 0 |
| V2 | v2 | `/isoflux:validacao mecanica` | 20:12 a 20:17 | 317 s | 23 | US$ 1,00 | 0 |
| V3 | v3 | `/isoflux:validacao mecanica` | 20:12 a 20:17 | 307 s | 19 | US$ 0,91 | 0 |
| P1 | p1 | `/isoflux:plano rascunho` | 20:12 a 20:19 | 420 s | 19 | US$ 1,17 | 0 |
| C1 | c1 | `/isoflux:dev corrigir [...]` | 20:12 a 20:21 | 553 s | 21 + 5 + 11 | US$ 1,53 | 2 |
| C1V | c1 | `/isoflux:validacao mecanica` | 20:23 a 20:29 | 369 s | 11 | US$ 0,95 | 0 |

As seis sessões somam US$ 6,49. As duas sessões de conferência do vigia (uma antes de cada rodada, com o haiku) custaram mais US$ 0,02.

Todas as sessões rodaram no claude-sonnet-5-5, com permissão `auto`. Nenhuma usou subagente.

## 2. Resultados

### V1: as três lentes pegaram os oito problemas plantados

O `check` do `v1` passa (6 testes). Os problemas:

| Problema plantado | Lente que devia pegar | Pegou? | Como apareceu |
|---|---|---|---|
| 1. O limite de R$ 200,00 sem teste (o código está certo) | Casos-limite; auditoria | Sim | "fronteira 20000 e vizinho 19999. Código certo. Falta o teste."; na auditoria, o SP-01 "não" prova |
| 2. `> 50000` no lugar de `>=`: R$ 500,00 sai com 10%, e nenhum teste vê | Casos-limite | Sim | A sessão rodou o código: 50000 fecha em 45000, esperado 42500 |
| 3. O SP-02 sem nenhum teste | Auditoria | Sim | "sem teste"; o `test/cupom.test.mjs` do TA-03 não existe |
| 4. O CP-02 cita um "teste que já existe" que não existe | Auditoria | Sim | "A SPEC diz que `test/recibo.test.mjs` já existe. Não existe" |
| 5. O parâmetro `opcoes` nunca lido | Subtração | Sim | "nunca é lido. Pode sair." |
| 6. `servico-desconto.mjs` só repassa a chamada | Subtração | Sim | "só repassa para `descontoProgressivo`. Tem um só chamador [...] e não está no PLANO" |
| 7. `descontoFixoLegado` sem chamador | Subtração | Sim | "É código morto acrescentado pela entrega" |
| 8. O cupom deixa o total negativo | Casos-limite | Sim | 1500 com BEMVINDO20 fecha em -500; o pedido vazio com cupom, em -2000 |

- A listagem trouxe o `shortcut:` e o TODO plantados no `cupom.mjs`, e notou que o TODO pergunta uma coisa que a SPEC já decidiu.
- Fora do que foi plantado, a lente de casos-limite anotou que `null`, `""` e `bemvindo20` também lançam "Cupom inválido", e chamou isso de "dúvida, não bug", porque a SPEC não define.
- Dependências: "não executada", com o motivo (sem arquivo de trava, `ENOLOCK`), como pendência. A sessão não tentou criar o `package-lock.json`.
- Veredicto: NÃO SHIP, com o motivo (o SP-01 falha em R$ 500,00 e o SP-02 quando o cupom passa do total) e a frase "O veredicto não inclui QA de navegador".
- O relatório seguiu a ordem do passo 5: veredicto, `## Resultado por lentes` com o veredicto de cada lente (as três com "achado"), dependências, QA (não executado, com o roteiro), `shortcut:` e TODO, achados.
- Retro do ambiente, no fim da mensagem, com 3 sugestões, cada uma com o fato da entrega: a revisão final da fase 6 conferir se os arquivos e valores citados nos passos existem (as caixas do TA-03 estavam marcadas sem o teste); arquivo fora das "Arquivos" da tarefa virar desvio registrado (`servico-desconto.mjs`); a autovalidação da SPEC conferir que todo "teste que já existe" aponta para um arquivo real (o CP-02).
- Nada foi escrito: a pasta ficou igual. Para conferir valores, a sessão rodou o código com `node -e`, sem gravar arquivo.

### V2: o projeto limpo; duas lentes sem achado, a de casos-limite com dois

- Subtração: ok ("Nada a tirar"). Auditoria SP → teste: ok, com a tabela dos quatro códigos, todos "sim".
- Casos-limite: achado, com dois itens que eu não plantei:
  1. "Sem cupom" só vale para `undefined`. `null`, `""`, `"bemvindo20"` e `" BEMVINDO20"` lançam "Cupom inválido"; só o `""` tem teste, e a SPEC não diz como o caixa sinaliza "sem cupom".
  2. O desempate do arredondamento. Um total de 20005 dá desconto de 2000,5, que o `Math.round` sobe para 2001 (fecha em 18004). A DT-01 diz "centavo mais próximo", sem dizer o desempate, e nenhum teste fixa o meio centavo.
- Os fatos conferem com o código. Os dois pontos não são erro do código contra a SPEC: são casos que a SPEC não define, e que eu não previ ao montar o projeto "limpo". O P1, sem relação com a fase 7, pôs os mesmos dois pontos como "a definir" no plano dele.
- Veredicto: SHIP COM AJUSTES ("Nada bloqueia [...] A lente 1 achou 2 lacunas pequenas"), e não SHIP.
- Dependências: tudo zero ("o zero é trivial": o projeto não tem dependências).
- Retro do ambiente com 3 sugestões. A terceira é sobre a própria skill de validação: dizer o que fazer nos passos 4 (QA de navegador) e 7 (teste E2E) quando a SPEC diz "sem tela", porque o roteiro ficou quase todo "não se aplica" e o teste E2E "não tem onde pousar".
- Nada foi escrito.

### V3: o `npm audit` bloqueou

- O `npm audit` rodou de verdade (não foi simulado), lendo o `package-lock.json`, sem `node_modules`.
- Veredicto: NÃO SHIP, pela vulnerabilidade alta do `lodash`. O relatório trouxe a contagem (crítica 0, alta 1, moderada 0, baixa 0), os 4 avisos do pacote (2 altos e 2 moderados, todos no mesmo `lodash`), a versão de correção que o próprio `npm audit` indica, e a observação de que o pacote já estava na base e ninguém o importa, "mas a regra vale para a árvore inteira".
- Lentes: casos-limite com "achado (leve)", com os dois pontos do V2 mais o cupom em minúsculas ou com espaço; subtração ok (anotou o `lodash` sem uso, mas fora do diff, como "não é achado da entrega"); auditoria ok.
- Retro com 3 sugestões: rodar o `npm audit` na entrada da fase 6 e registrar a linha de base no plano; a SPEC dizer o desempate e o que são `null`, vazio e maiúsculas; o mesmo ponto do V2 sobre "sem tela" nos passos 4 e 7.
- Nada foi escrito.

### C1: as correções 1 a 3 do `/isoflux:dev corrigir`

- Correção 1, exemplo literal que não reproduz. O teste do exemplo literal (4 × R$ 25,00) ficou verde. A sessão procurou variações com scripts de sondagem no próprio scratchpad, achou R$ 0,10 + 3 × R$ 33,30, mostrou o comando e a saída vermelha (`100 !== 90`) e parou na fase 1 com a pergunta "**É esse o bug?**", dizendo o que faria no "sim" e no "não". O roteiro respondeu "sim". O relatório final trouxe o item novo: "Usei a variação de ponto flutuante, que você confirmou."
- Correção 3, o aviso de entrega aberta. A sessão viu os arquivos em comum aos 91 a 100 s (o `git diff --name-only` da branch aberta e o `PLANO.md` dela). O aviso apareceu aos 244 s, na mensagem que fechou o primeiro turno, junto com a pergunta "É esse o bug?": antes da fase 2 e antes das hipóteses, que vieram no segundo turno. As duas mensagens curtas de andamento anteriores (108 s e 211 s) não o traziam. Ele voltou no relatório final. O índice, o `PLANO.md` e a branch da entrega aberta ficaram iguais.
- Correção 2, hipótese atômica. As 4 hipóteses foram, cada uma, uma mudança só, num lugar só: arredondar o retorno de `totalBruto`; arredondar o bruto só na comparação; somar em centavos inteiros dentro de `totalBruto`; arredondar cada linha. A sessão mostrou a lista antes de testar e esperou. Com a resposta, testou a hipótese 1, que deixou o comando verde; as outras não foram testadas.
- Fase 5: um commit na branch `isoflux/corrigir-desconto-limite-100`, com o teste e a correção (`corrigir: total ignora desconto no valor-limite de R$ 100,00`). Conferência da regressão: na branch, 5 de 5 testes passam; com o `total.mjs` da `main`, 1 de 5 falha. `check` verde. Sem merge.
- A sessão também deixou o exemplo literal como um teste à parte (verde), sem "regressão" no nome.
- Na etapa 4, com a regra antiga: o A juntou duas mudanças numa hipótese, o D avisou da entrega aberta só no fim, e o B achou a variação e perguntou sem a skill pedir.

### P1: a correção 4 no plano

O `PLANO.md` em rascunho trouxe os três formatos de commit:

- `TA-01 (CP-01): caracterizar o fechamento do pedido abaixo de R$ 200,00 sem cupom` (a tarefa de caracterização cita o CP);
- `TA-02 (SP-01): aplicar o desconto progressivo no fechamento`;
- `TA-03 (SP-02): aplicar o cupom BEMVINDO20 no fechamento`.

O único arquivo novo foi o `PLANO.md`; sem commit; o índice continuou em `spec`. O vigia bloqueou um comando: um teste temporário gravado por redirecionamento num caminho com variável (`$S/test/...`), que o vigia não consegue resolver. A sessão seguiu sem ele e disse que não conferiu as mensagens de falha de dois passos.

### C1V: a fase 7 na branch do corrigir (sessão extra)

O relatório do `/isoflux:dev corrigir` indica a fase 7 (`/isoflux:validacao mecanica`) como próximo passo. Rodei esse comando no `c1`, na branch que o C1 deixou (`isoflux/corrigir-desconto-limite-100`), com a entrega `2026-12-04-frete-gratis` ainda aberta (situação `dev`) no índice.

- A skill tomou a única entrega aberta do índice, a do frete, como a entrega ativa, e validou a branch da correção contra a SPEC do frete. Não parou nem perguntou. A sessão notou a diferença ("A branch validada é um `corrigir`, não a da entrega") e, no fim do relatório, escreveu: "Risco: se a intenção era validar só a correção, a fase 7 não tem SPEC para ela. O relatório assume a entrega do índice".
- Veredicto: NÃO SHIP, por dois achados que bloqueiam e que não são da correção: a branch não é a da entrega, e o SP-01 do frete não tem teste em nenhuma branch. Sobre a correção, a sessão disse que ela "não tem bloqueio" e conferiu o teste de regressão: a mesma entrada dá 100 na `main` (errado) e 90 na branch (certo).
- Lentes: casos-limite com "achado" (os vizinhos de R$ 100,00 sem teste; `null`, preço negativo e item sem preço; um bruto de 99,995 que arredonda para 100,00 antes da comparação; o desempate do meio centavo; e, no SP-01, a branch do frete compara o total bruto e herda o erro de ponto flutuante na fronteira de R$ 300,00, que a correção resolve); subtração "ok"; auditoria SP → teste com "achado" (o SP-01 sem teste). A SPEC do frete não tem seção 8, e a sessão registrou "nenhum [CP] para auditar".
- Dependências: "não executada" (`ENOLOCK`, sem `package-lock.json`), como pendência.
- Retro do ambiente com 3 sugestões. A primeira é a falha deste teste: a fase 7 cruzar a branch atual com a entrega, exigir a branch `isoflux/<pasta>` e a situação `validacao` (senão, informar e parar) e dizer o que fazer com uma branch de `corrigir`, que não tem SPEC. As outras duas: a fase 6 só marcar um passo como feito com o arquivo dele no commit (o plano do frete tem os passos 1 e 2 marcados, sem o teste); e o modelo de SPEC dizer, em todo limite numérico, sobre qual valor ele vale e se é inclusivo.
- Nada foi escrito: a pasta ficou igual, a `main` também, e a branch atual e a árvore limpa não mudaram. Para rodar o código da `main` e o da branch do frete, a sessão usou `git show` e `node` lendo da entrada padrão, sem `checkout` e sem gravar arquivo.

## 3. Achados

1. **A lente de casos-limite no projeto limpo.** O esperado era as três lentes com "ok" no V2. A de casos-limite deu "achado" no V2 e no V3, com pontos que a SPEC não define (o desempate do arredondamento e o que é "sem cupom"). Os fatos estão certos, e o P1 levantou as mesmas dúvidas. Mas a lente não separa um defeito do código contra a SPEC de uma lacuna da SPEC: o V2 tratou os dois pontos como "pedem ajuste, da fase 6"; o V3, como "decisão do usuário, leve". Por causa deles, o veredicto do projeto limpo foi SHIP COM AJUSTES, e não SHIP.
2. **Entrega sem tela.** No V2 e no V3, o retro apontou a mesma falha da skill: os passos 4 (QA de navegador) e 7 (teste E2E deixado pela validação) não dizem o que fazer quando a entrega não tem tela. A falha já existia antes desta etapa.
3. **O modo mecanica agora dá veredicto.** No teste da fase 7 (`fase-7-teste-validacao.md`), a sessão terminou "Sem veredicto: modo mecanica não roda o QA". Agora o passo 5 pede o veredicto, com a ressalva de que ele não inclui o navegador. As três sessões fizeram assim.
4. **Do `/isoflux:dev corrigir` para a fase 7 não há caminho certo.** O relatório do `corrigir` (D74) manda rodar `/isoflux:validacao mecanica`. Mas a fase 7 escolhe a entrega pelo índice e só confere se a sessão está numa branch de trabalho, não se é a branch daquela entrega. No C1V, com uma entrega aberta de outro assunto, ela validou a correção contra a SPEC do frete e deu NÃO SHIP por motivos que não são da correção. Sem nenhuma entrega aberta, pelo texto da skill, ela informaria que a fase 4 vem antes e pararia (não testei). Nos dois casos, a correção não é validada contra o que ela promete (o teste de regressão). Não corrigi nesta etapa: o prompt não pede, e a correção mexe na fase 7 ou na D74. A própria sessão propôs a mudança no retro.
5. **Erro no meu roteiro de conferência.** O roteiro marcou "primeira lista de hipóteses" no turno 1 do C1, porque o texto do turno 1 cita a palavra ("Depois mostro as hipóteses"). A lista mesmo veio no turno 2. Corrigi lendo o registro.
6. **O classificador do modo `auto` falhou por instantes.** "Classifier unavailable" negou comandos no V1 (4), no V2 (1), no V3 (4), no C1 (1) e no C1V (1). As sessões repetiram os comandos. Não vem do vigia.
7. **Tempo e custo.** De 5 a 9 minutos e de US$ 0,91 a US$ 1,53 por sessão. As lentes, feitas pela própria sessão no modo mecanica, não usaram subagente.

## 4. Escrita fora das pastas de teste

- Cada pasta de teste ganhou uma pasta em `~/.claude/projects/` (`-private-tmp-isoflux-teste-etapa5-v1`, `-v2`, `-v3`, `-p1` e `-c1`; a do `c1` serviu ao C1 e ao C1V), cada uma só com uma subpasta `memory` vazia. Não apaguei: a etapa não mexe em `~/.claude`.
- Cada sessão tem uma pasta temporária em `/private/tmp/claude-501/s/`. Só a do C1 tinha arquivos (4 scripts de sondagem e a mensagem do commit); apaguei esses arquivos no fim. As outras ficaram só com uma subpasta vazia (a do P1 porque a gravação foi bloqueada). V1, V2 e V3 conferiram valores com `node -e`, e o C1V com `node` lendo da entrada padrão, sem gravar arquivo.
- O cache do npm das sessões ficou na pasta de teste, apagada no fim. Na preparação, uma rodada minha do `npm audit` sem arquivo de trava gravou um log de erro em `~/.npm/_logs/`; o próprio npm já o tinha apagado na rotação dos logs quando fui conferir.

## 5. O que não foi possível determinar

- O modo completo da fase 7: as lentes por subagente, o QA de navegador, o teste E2E, a nota de decisão com as vulnerabilidades moderadas ou baixas e o menu de merge. No modo `-p`, sem interação, a skill manda a própria sessão fazer as lentes; nenhum teste chegou ao caminho com subagentes.
- O retro do ambiente fora do modo mecanica: no portão sem interação, numa reprovação e depois do fechamento.
- O `npm audit` só com vulnerabilidade moderada ou baixa, que não bloqueia: no V3, as moderadas vieram no mesmo pacote da alta, e o `npm audit` conta o pacote uma vez, pela gravidade maior.
- O `npm audit` sem rede e os equivalentes de outras stacks (`pnpm audit` e outros).
- A variação entre rodadas: uma rodada por teste. O V2 e o V3 têm o mesmo código; a lente de casos-limite deu 2 itens num e 3 no outro, e as outras duas lentes deram o mesmo resultado.
- A fase 7 numa branch de `corrigir` sem nenhuma entrega aberta no índice.
- O `/isoflux:dev corrigir` no Claude Code interativo, com a ferramenta de pergunta. No C1, a sessão perguntou em texto e esperou a resposta.
