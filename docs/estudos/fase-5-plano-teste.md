# PLANO: Painel de cargas do dia

- Situação: rascunho
- Criado em: 2026-11-25
- Aprovado em:
- Origem: SPEC.md aprovada em 2026-11-25

## 1. Objetivo e arquitetura

Este plano constrói o painel de cargas do dia: mostra, numa TV fixa no pátio (TL-01), quais cargas estão atrasadas (SP-01) e deixa acompanhar as cargas do dia (SP-02), com os dados de cada carga (SP-03). O desenho tem quatro tarefas, nesta ordem: a regra de carga atrasada (TA-01), a entrada dos dados (TA-02), a tela das atrasadas (TA-03) e a lista do dia (TA-04). O caminho (DT-01), onde o painel vive (DT-02) e a tecnologia (DT-03) estão a definir, por isso muitos campos trazem "a definir". SP-04 fica fora até o caminho ser escolhido, e a TA-04 sai se a primeira entrega for só SP-01 (PD-07). (dito: SPEC.md, seções 1, 6 e 8; suposição: a divisão em quatro tarefas é deste plano)

## 2. Restrições globais

- Carga atrasada é a que não saiu e passou de 1 hora do horário combinado. (dito: SPEC.md, ET-05)
- Critério de SP-01: horário combinado às 10h00 e carga sem saída. Às 10h59 ela não aparece como atrasada. Às 11h01 aparece como atrasada na TV. Com a saída registrada, sai da lista de atrasadas. (dito: SPEC.md, SP-01)
- A TV no pátio é fixa. (dito: SPEC.md, DT-04)
- Todo critério é um comportamento observável, nunca "deve funcionar". (dito: SPEC.md, seção 6)
- Todo teste que depende de hora fixa o relógio. Nenhum usa a hora real. (suposição: o critério de SP-01 pede 10h59 e 11h01)
- DT-01 a DT-04 estão a definir. Nenhuma tarefa decide isso sozinha. Enquanto estiverem assim, todo "Arquivos" e todo comando de teste ficam a definir. (a definir)
- O prazo da TV para mostrar uma mudança (SP-01) e o que conta como "saiu" (PD-11) estão a definir. (a definir)
- A pasta do projeto ainda não é um repositório git. Sem ele o controlador não consegue commitar. Quem cria o repositório: a definir (DT-02). (suposição: a pasta não tem .git)

## 3. Pontos de atenção

1. Condição: carga com horário combinado às 10h00, sem saída, às 11h00 exatas. Esperado: não aparece como atrasada. Teste: TA-01. (suposição: ET-05 diz "passa de 1 hora"; a SPEC só testa 10h59 e 11h01)
2. Condição: carga com horário combinado às 10h00 que saiu às 10h30, com o relógio em 11h01. Esperado: nunca aparece como atrasada. Teste: TA-01 e TA-03. (suposição: atrasada é a que não saiu; a SPEC só testa a saída registrada depois do atraso)
3. Condição: carga sem horário combinado (DA-04). Esperado: não dá erro, a carga não aparece como atrasada e as outras cargas continuam na TV. Como avisar que falta o horário: a definir (PD-15). Teste: TA-01 e TA-03. (suposição: o PRODUCT.md diz que, sem o horário, não dá para saber quando a carga atrasa)
4. Condição: 51 cargas no dia (Jonas disse "mais de 50"; Marta disse "umas 30"). Esperado: as 51 aparecem e nenhuma some por falta de espaço na TV. Como cabem: a definir (PD-04, PD-07). Teste: TA-04. (suposição: SP-02 diz que cada carga da lista aparece; o número vem de PD-04)
5. Condição: uma carga entra na lista depois das 7h, com o painel já ligado. Esperado: ela aparece sem ninguém mexer no painel. Teste: TA-04. (suposição: junta SP-01, "sem ninguém mexer", e SP-02; PD-14 pergunta se a lista muda durante o dia)

## 4. Tarefas

### TA-01: Regra de carga atrasada

- Cobre: SP-01 (a regra; a tela é a TA-03)
- Arquivos: a definir (DT-03). Dois arquivos: o da regra e o do teste da regra. Se ainda não houver comando de teste, os arquivos que o criam entram aqui.
- Interfaces: consome nada. / produz a regra de carga atrasada, que a TA-03 usa. Ela recebe o horário combinado (DA-04), se a carga já saiu (DA-05) e a hora de agora. Devolve sim ou não. Assinatura exata: a definir (DT-03).
- Recursos: a definir (DT-03): pasta de build e cache do teste, se houver. A regra em si não usa porta nem banco.
- Depende-de: nenhuma (é a primeira)
- Passos:
  - [ ] 1. Escrever o teste que falha: "só fica atrasada depois de 1 hora do horário combinado". Horário combinado 10h00, carga que não saiu: às 10h59 não está atrasada; às 11h00 não está atrasada (ponto 1); às 11h01 está atrasada. Carga que já saiu: às 11h01 não está atrasada (ponto 2). Carga sem horário combinado: não dá erro e não está atrasada (ponto 3). O teste fixa o relógio. (dito: SPEC.md, SP-01; os pontos são da seção 3 deste plano)
  - [ ] 2. Rodar e ver falhar: comando a definir (DT-03). Esperado: o teste falha porque a regra ainda não existe.
  - [ ] 3. Implementar: a regra, no arquivo da regra. Atrasada quer dizer: não saiu e passou de 1 hora do combinado. Assinatura exata: a definir (DT-03). O corpo é do construtor.
  - [ ] 4. Rodar e ver passar: o mesmo comando do passo 2. Esperado: o teste passa.
  - [ ] 5. Commit (só o controlador): "Regra de carga atrasada (SP-01)"

### TA-02: Dados de cada carga

- Cobre: SP-03
- Arquivos: a definir (DT-01, DT-03).
- Interfaces: consome nada de tarefa anterior; a fonte dos dados depende do caminho (DT-01). / produz, para a TA-03 e a TA-04, as cargas do dia, cada uma com: o que a identifica (a definir, PD-13 e PD-14), o horário combinado (DA-04), a marca "conferida" (FA-05) e se saiu (DA-05). Assinatura exata: a definir (DT-03).
- Recursos: a definir (DT-01): a planilha de hoje (caminho A), o lugar onde o painel guarda as cargas (caminhos B e C) ou a caixa que recebe a lista (caminho C). Banco de teste e portas: a definir (DT-03).
- Depende-de: TA-01 (Arquivos a definir: depende de tudo que vem antes)
- Passos:
  - [ ] 1. Escrever o teste que falha: a definir. A SPEC não dá critério para SP-03 e ele depende de DT-01, PD-11, PD-12, PD-14 e PD-15. Com o caminho escolhido, o teste usa uma carga de exemplo e afirma que o painel recebe o que a identifica, o horário combinado, a marca "conferida" e se saiu.
  - [ ] 2. Rodar e ver falhar: comando a definir (DT-03).
  - [ ] 3. Implementar: a definir (DT-01, DT-03).
  - [ ] 4. Rodar e ver passar: comando a definir (DT-03).
  - [ ] 5. Commit (só o controlador): "Dados de cada carga (SP-03)"

### TA-03: Cargas atrasadas na TV do pátio

- Cobre: SP-01 (a tela TL-01; a regra é a TA-01)
- Arquivos: a definir (DT-02, DT-03, DT-04). Dois arquivos: o da tela e o do teste da tela.
- Interfaces: consome da TA-01 a regra de carga atrasada e da TA-02 as cargas do dia. Assinaturas exatas: a definir (DT-03). / produz a tela TL-01. A TA-04 pode reaproveitá-la se a lista do dia ficar na mesma tela (a definir, PD-07).
- Recursos: a definir (DT-03, DT-04): porta e pasta de build da tela, se houver.
- Depende-de: TA-01, TA-02 (Arquivos a definir: depende de tudo que vem antes)
- Passos:
  - [ ] 1. Escrever o teste que falha: "a TV mostra a carga atrasada às 11h01 e a tira quando a saída é registrada". Carga com horário combinado às 10h00 que não saiu (o que conta como saída: a definir, PD-11). Às 10h59 ela não aparece como atrasada na TV. Às 11h01 aparece. Quando a saída é registrada, ela sai da lista de atrasadas. Sem ninguém mexer no painel, a TV mostra a mudança no prazo combinado (prazo: a definir). Carga que saiu às 10h30 não aparece às 11h01 (ponto 2). Uma carga sem horário combinado não tira as outras da TV (ponto 3). O teste fixa o relógio. (dito: SPEC.md, SP-01; os pontos são da seção 3 deste plano)
  - [ ] 2. Rodar e ver falhar: comando a definir (DT-03). Esperado: o teste falha porque a tela ainda não existe.
  - [ ] 3. Implementar: a tela TL-01, no arquivo da tela. Aparelho, tamanho das letras e prazo de atualização: a definir (DT-04). Assinatura exata: a definir (DT-03).
  - [ ] 4. Rodar e ver passar: o mesmo comando do passo 2. Esperado: o teste passa.
  - [ ] 5. Commit (só o controlador): "TV do pátio: cargas atrasadas (SP-01)"

### TA-04: Cargas do dia no painel

- Cobre: SP-02
- Arquivos: a definir (DT-03). Se a lista fica na tela TL-01 ou em outra tela: a definir (PD-07).
- Interfaces: consome da TA-02 as cargas do dia (e da TA-03 a tela, se for a mesma). / produz a lista das cargas do dia no painel. Assinatura exata: a definir (DT-03).
- Recursos: a definir (DT-03, DT-04).
- Depende-de: TA-01, TA-02, TA-03 (Arquivos a definir: depende de tudo que vem antes)
- Passos:
  - [ ] 1. Escrever o teste que falha: "cada carga da lista do dia aparece no painel". Com uma lista do dia, todas as cargas da lista aparecem (dito: SPEC.md, SP-02). Com 51 cargas, as 51 aparecem (ponto 4). Uma carga que entra na lista depois das 7h aparece sem ninguém mexer no painel (ponto 5). Que dados aparecem por carga: a definir (PD-07).
  - [ ] 2. Rodar e ver falhar: comando a definir (DT-03). Esperado: o teste falha porque a lista ainda não existe.
  - [ ] 3. Implementar: a lista do dia, no arquivo a definir (DT-03). Assinatura exata: a definir (DT-03).
  - [ ] 4. Rodar e ver passar: o mesmo comando do passo 2. Esperado: o teste passa.
  - [ ] 5. Commit (só o controlador): "Cargas do dia no painel (SP-02)"

## 5. Ondas

| Onda | Tarefas | Por que podem rodar juntas (ou "serial", com o motivo) |
|---|---|---|
| 1 | TA-01 | serial: Arquivos e Recursos a definir (DT-03). |
| 2 | TA-02 | serial: Arquivos e Recursos a definir (DT-01, DT-03). Depende de tudo que vem antes. |
| 3 | TA-03 | serial: Arquivos e Recursos a definir (DT-03, DT-04). Usa a TA-01 e a TA-02. |
| 4 | TA-04 | serial: Arquivos e Recursos a definir (DT-03, PD-07). Usa a TA-02 e talvez a TA-03. |

Executores não fazem commit. O controlador commita uma tarefa por vez, na ordem da onda.

## 6. Fora deste plano

- SP-04: adiado. Só existe se o painel registrar a liberação (caminhos B e C), e o caminho (DT-01) está a definir. A SPEC também não dá critério de aceite, e "carga urgente" não está definida (PD-13). Se o caminho for A, SP-04 sai de vez e RN-01 vai para "fora desta entrega" na SPEC. Se for B ou C, SP-04 entra aqui no plano como tarefa nova. (dito: SPEC.md, SP-04)

## 7. Cobertura

| Código SP da SPEC | Tarefa (TA) ou "fora deste plano" |
|---|---|
| SP-01 | TA-01 (a regra) e TA-03 (a tela) |
| SP-02 | TA-04 |
| SP-03 | TA-02 |
| SP-04 | fora deste plano |

## 8. Execução recomendada

Subagentes com revisor por tarefa. Motivo: as tarefas são seriais e pequenas, e o revisor confere cada uma contra o critério da SPEC antes de a próxima começar. Só registro: a decisão é da fase 6.
