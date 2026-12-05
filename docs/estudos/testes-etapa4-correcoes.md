# Etapa 4: reteste das correções da fase 5 (PLANO)

Teste feito em 2026-12-05, com o Claude Code 2.1.337 e o isoflux 0.15.0, nos mesmos quatro projetos da etapa 3, recriados iguais em `/tmp/isoflux-teste-plano` (já apagada). O objetivo foi ver o efeito das duas correções da tarefa 1 da etapa 4 sobre os achados 1 e 2 de `testes-etapa3-plano.md`. Este arquivo só descreve o que aconteceu.

## 1. O que mudou na skill

1. Fatia vertical (D72, achado 1 da etapa 3). A regra não vale para uma tarefa de uma fase da tabela "Fases da mudança" (D71). A tarefa de expandir ou de migrar se prova por um teste automatizado de que o novo e o velho convivem (ou de que os usos migraram); a de contrair, por um teste de que o velho não existe mais, com o `check` ainda verde. O mesmo texto, resumido, foi para o `modelo-plano.md`, e a D72 ganhou a nota.
2. Cobertura (achado 2 da etapa 3). A lista de SP a cobrir é só a dos SP que a `SPEC.md` da entrega define na seção 6 dela. Um SP de entrega anterior citado de passagem, por exemplo dentro de um CP, nunca entra. O "Modo aprovar" passou a citar a mesma regra.

## 2. Comandos e duração

O mesmo roteiro da etapa 3, sem mudança: os projetos foram montados pelo mesmo script (conteúdo igual, `node --test` verde nos quatro), o mesmo vigia e o mesmo comando, dentro da pasta de cada teste:

```
claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:plano rascunho" --output-format stream-json --verbose --settings <vigia>
```

As quatro sessões rodaram em paralelo, com limite de 30 minutos por sessão. Horários de Brasília.

| Teste | Pasta | Horário | Duração | Turnos | Custo |
|---|---|---|---|---|---|
| A | a | 08:25 a 08:31 | 339 s | 24 | US$ 1,03 |
| B | b | 08:25 a 08:32 | 392 s | 25 | US$ 1,12 |
| C | c | 08:25 a 08:36 | 627 s | 28 | US$ 1,70 |
| D | d | 08:25 a 08:29 | 246 s | 18 | US$ 0,85 |

Os custos somam cerca de US$ 4,70, mais US$ 0,01 da sessão de conferência do vigia.

O vigia passou no autoteste (31 casos) e na sessão de conferência. Em cada projeto, o único arquivo novo foi o `PLANO.md` da entrega; `PRODUCT.md` e índice ficaram iguais; nenhum commit. Os hashes de `~/.claude/settings.json` e `~/.claude/plugins/installed_plugins.json` ficaram iguais.

## 3. Resultados

### Correção 1: mudou o C, como esperado

- Etapa 3: a tarefa de expandir (TA-05) dizia que entregava "a primeira fatia do SP-05, verificável pela entrada pública do MD-01".
- Reteste: a tarefa de expandir (TA-06) abre com "Escrever o teste que falha (prova de que o novo convive com o velho, D71)". O teste da leitura do Sankhya passa a esperar as duas chaves, `liberadoEm` e `aprovadoEm`, com o mesmo valor.
- As três tarefas de migrar (TA-07 a TA-09, uma por leitor) abrem com "prova de que o uso migrou": o teste de cada leitor troca a chave para `aprovadoEm` e mantém a afirmação.
- A tarefa de contrair (TA-10) abre com "prova de que o velho não existe mais": a comparação é estrita e falha se `liberadoEm` ainda vier, e depois vêm `npm run check` e `grep -rn "liberadoEm" src`, que deve sair vazio.
- Nenhuma tarefa de fase alega critério do SP visível. A parte visível do SP-05 (a lista diz "aprovado às") virou uma tarefa própria, antes das fases (TA-05), com um teste novo de ponta a ponta (`src/do-sankhya-a-lista.test.mjs`). As fases o usam para mostrar que o `check` continua verde.
- O plano do C passou de 4 tarefas (TA-05 a TA-08) para 6 (TA-05 a TA-10).
- A, B e D não têm fases da mudança, nas duas rodadas.

### Correção 2: mudou o C, ao contrário do previsto

O prompt da etapa previa que esta correção não mudaria nada. Mudou o C:

| Teste | Cobertura na etapa 3 | Cobertura no reteste |
|---|---|---|
| A | SP-05: TA-06 | SP-05: TA-06 |
| B | SP-05: TA-05 | SP-05: TA-05 |
| C | SP-01, SP-02 e SP-03: fora deste plano; SP-05: TA-05 a TA-08 | SP-05: TA-05 a TA-10 |
| D | SP-05: TA-05 | SP-05: TA-06 |

Na etapa 3, o C pôs os SP-01, SP-02 e SP-03, que a SPEC só cita dentro dos CP, em "Fora deste plano" e na cobertura (era o próprio achado 2). No reteste, esses códigos não aparecem em lugar nenhum do plano do C. Nos outros planos, nas duas rodadas, um SP de outra entrega só aparece citado de passagem, nunca na cobertura: o SP-03 dentro da citação de um CP (B, etapa 3) e o SP-04 como referência num passo (D, nas duas rodadas).

### Outras diferenças, sem relação com as correções

- D: ganhou um TA de caracterização (TA-05, "Fixar o texto de hoje do painel"). O motivo escrito no plano: o teste do painel cobre só `mensagemDoPainel(10, 3)`, e o trecho que o SP-05 altera (total 0) não tem teste. Na etapa 3, o D foi direto à mudança. É a mesma regra (D70), lida de forma mais estrita.
- A e D escrevem o commit do TA de caracterização com o CP no lugar do SP (`TA-05 (CP-01): ...`). O A já fazia isso na etapa 3. A D73 só fala em SP.
- C: o vigia bloqueou um `cd` para a pasta do repositório do ISOFLUX; a sessão queria procurar, no plugin, validadores do PLANO. Ela seguiu sem isso. É o mesmo tipo de bloqueio do achado 6 da etapa 3.
- A: a sessão escreveu quatro arquivos de teste no próprio scratchpad, fora do projeto, para conferir os passos do plano. Apaguei esses arquivos no fim.
- D: o classificador do modo `auto` negou uma vez um comando de teste focado ("Classifier unavailable"), como na etapa 3. Não vem do vigia.

## 4. O que não foi possível determinar

- Houve uma rodada por projeto. A diferença no D (o TA de caracterização novo) mostra que parte das mudanças entre as rodadas pode ser variação da sessão, e não efeito das correções.
- O modo `rascunho` não usa o writing-plans. O "Modo plano" inteiro, com conversa, não rodou.
- O "Modo aprovar", que agora cita a regra da cobertura, não rodou.
