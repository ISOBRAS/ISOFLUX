# Painel de cargas do dia

- Situação: rascunho
- Criado em: 2026-11-19
- Revisado em:
- Tipo de projeto: a definir
- Material de origem: docs/origem/DEMANDA-painel-cargas-do-dia.md, docs/origem/ROTEIRO-VISITA-painel-cargas-do-dia.md, docs/origem/anotacoes-visita.md, docs/origem/fluxo.excalidraw

## 1. Problema e objetivo

- Problema: a expedição controla as cargas do dia numa planilha atualizada à mão (DA-02). Os problemas que isso traz estão em DOR-01 e DOR-02. O custo de não resolver é o descrito em DOR-01. (dito: DEMANDA-painel-cargas-do-dia.md, seção 2)
- Objetivo: o que está em RE-01 e RE-02. Se o objetivo inclui acabar com a digitação à mão: a definir (PD-05). (dito: DEMANDA-painel-cargas-do-dia.md, seção 3)

## 2. Evidências

- A frequência de DOR-02 vem só da fala da Marta. Não há registro. (dito: anotacoes-visita.md)
- O volume de cargas por dia tem duas versões (PD-04). (dito: anotacoes-visita.md)
- Não vieram no material: cópia ou foto da planilha, um caso real do começo ao fim, um caso real de erro que atrasou caminhão e o número de cargas atrasadas por semana (PD-03). (a definir)

## 3. Pessoas e papéis

| Código | Papel | O que faz no fluxo | Origem |
|---|---|---|---|
| PA-01 | Faturamento | Faz FA-01. | dito: anotacoes-visita.md, fluxo.excalidraw |
| PA-02 | Auxiliar (Lúcia) | Faz FA-02 e FA-05. | dito: anotacoes-visita.md, fluxo.excalidraw |
| PA-03 | Conferente (Jonas é um deles) | Faz FA-03 e FA-04. | dito: anotacoes-visita.md, fluxo.excalidraw |
| PA-04 | Supervisor (Marta) | Faz FA-06. Autoriza a carga urgente (RN-01). | dito: anotacoes-visita.md, fluxo.excalidraw |
| PA-05 | Portaria | Faz FA-07. | dito: fluxo.excalidraw (não está nas anotações; PD-11) |

- Para quem não é: não foi dito (PD-09). (a definir)

## 4. Glossário

| Termo | Significado | Origem |
|---|---|---|
| Carga | a definir (PD-13) | a definir |
| Carga atrasada | A que não saiu até 1 hora depois do horário combinado com a transportadora. O que conta como "saiu": a definir (PD-11). | dito: anotacoes-visita.md |
| Carga conferida | Carga que o conferente conferiu (FA-03). Na planilha, aparece com a marca "conferida" (FA-05). O que a conferência verifica: a definir (PD-13). | dito: anotacoes-visita.md |
| Carga urgente | a definir (PD-13) | a definir |
| Lista de cargas do dia | A lista que o faturamento manda por e-mail (FA-01). O que ela traz: a definir (PD-14). | dito: anotacoes-visita.md, fluxo.excalidraw |
| Planilha "Cargas do dia" | A planilha onde a auxiliar digita a lista (FA-02) e marca "conferida" (FA-05). O que tem em cada coluna: a definir (PD-14). | dito: anotacoes-visita.md |

## 5. Fluxo atual

Desenho: docs/origem/fluxo.excalidraw

| Código | Passo | Quem (PA) | O que recebe | O que entrega | Origem |
|---|---|---|---|---|---|
| FA-01 | Envia por e-mail a lista de cargas do dia, por volta das 7h. | PA-01 | Nada dentro deste fluxo: o dia começa aqui. | Lista de cargas do dia (DA-01). | dito: anotacoes-visita.md, fluxo.excalidraw |
| FA-02 | Digita a lista na planilha "Cargas do dia". | PA-02 | Lista de cargas do dia (DA-01). | Planilha preenchida (DA-02). | dito: anotacoes-visita.md, fluxo.excalidraw |
| FA-03 | Confere a carga no pátio. | PA-03 | A placa digitada em FA-02. Como ela chega ao conferente: a definir (PD-12). | Carga conferida. | dito: anotacoes-visita.md, fluxo.excalidraw |
| FA-04 | Avisa a auxiliar pelo rádio. | PA-03 | Carga conferida (FA-03). | Aviso pelo rádio (DA-03). | dito: anotacoes-visita.md (não está no desenho; PD-10) |
| FA-05 | Marca "conferida" na planilha. | PA-02 | Aviso pelo rádio (DA-03). | Marca "conferida" na planilha (DA-02). | dito: anotacoes-visita.md (não está no desenho; PD-10) |
| FA-06 | Libera o caminhão quando a carga está conferida. | PA-04 | A carga conferida. Como o supervisor fica sabendo: a definir (PD-12). | Caminhão liberado. | dito: anotacoes-visita.md, fluxo.excalidraw |
| FA-07 | Registra a saída do caminhão. | PA-05 | Caminhão liberado (FA-06). | Registro de saída (DA-05). | dito: fluxo.excalidraw (não está nas anotações; PD-11) |

## 6. Dores e exceções

| Código | O que acontece | Em que passo (FA) | Com que frequência | Origem |
|---|---|---|---|---|
| DOR-01 | Os erros de digitação atrasam a saída dos caminhões. | FA-02 | a definir (PD-03) | dito: DEMANDA-painel-cargas-do-dia.md, seção 2 |
| DOR-02 | A auxiliar digita a placa errada e o conferente procura o caminhão errado. | FA-02, FA-03 | Umas 3 vezes por semana, segundo a Marta. | dito: anotacoes-visita.md, fluxo.excalidraw (texto solto) |

## 7. Regras de negócio

- RN-01: Quando a carga não estiver conferida, o caminhão não pode sair. (dito: anotacoes-visita.md)
  - Exceção: quando a carga for urgente e o supervisor autorizar, o caminhão pode sair sem a carga estar conferida. (dito: anotacoes-visita.md)

A regra de carga atrasada está no glossário (seção 4).

## 8. Dados e sistemas

| Código | Dado, documento ou sistema | De onde vem | Quem usa (PA) | Origem |
|---|---|---|---|---|
| DA-01 | Lista de cargas do dia | Por e-mail, do faturamento (FA-01). | PA-02 | dito: anotacoes-visita.md, fluxo.excalidraw |
| DA-02 | Planilha "Cargas do dia" | Digitada a partir de DA-01 (FA-02). A marca "conferida" vem de DA-03 (FA-05). | PA-02. Se PA-03 e PA-04 também consultam: a definir (PD-12). | dito: anotacoes-visita.md |
| DA-03 | Aviso pelo rádio | Do conferente (FA-04). | PA-02 | dito: anotacoes-visita.md |
| DA-04 | Horário combinado com a transportadora | a definir (PD-15) | a definir (PD-15) | dito: anotacoes-visita.md |
| DA-05 | Registro de saída do caminhão | Da Portaria (FA-07). | a definir (PD-11) | dito: fluxo.excalidraw (não está nas anotações; PD-11) |

## 9. Resultado esperado

| Código | O que se espera | Para quem (PA) | Que dor resolve (DOR) | Origem |
|---|---|---|---|---|
| RE-01 | Acompanhar as cargas do dia. | PA-03, PA-04 | a definir (PD-05) | dito: DEMANDA-painel-cargas-do-dia.md, seção 3 |
| RE-02 | Ver, numa TV no pátio, quais cargas estão atrasadas. | PA-03, PA-04 | a definir (PD-05) | dito: DEMANDA-painel-cargas-do-dia.md, seção 3; anotacoes-visita.md |

- Primeira entrega: a definir (PD-07). O único pedido feito está em RE-01 e RE-02. (a definir)

## 10. Como saber que deu certo

Não foi dito que sinal mostra que o painel deu certo (PD-06). (a definir)

## 11. Fora do escopo

Não foi dito o que fica de fora. Em especial, não foi dito se acabar com a digitação à mão faz parte do pedido (PD-05). (a definir)

## 12. Restrições dadas

- Prazo: não foi dito (PD-08). (a definir)
- Sistemas obrigatórios e com que sistemas o painel conversa: não foi dito (PD-08). (a definir)

## 13. Suposições e pendências

| Código | Pendência ou suposição | O que muda se a resposta for outra | Quem responde |
|---|---|---|---|
| PD-01 | A ficha da demanda não tem decisão marcada: aprovada ou recusada, data e quem decidiu. | Se for recusada, o projeto para. Se for aprovada, este rascunho segue. | Quem assina a ficha. |
| PD-02 | Tipo de projeto: esta sessão não pôde perguntar. É projeto novo independente, módulo novo da Central Isobras ou mudança em sistema existente? | Muda o tipo registrado no cabeçalho. | Quem conduz a formalização. |
| PD-03 | Faltam evidências: cópia ou foto da planilha (e a de um dia com problema), um caso real do começo ao fim, um caso real de erro que atrasou caminhão (o que estava errado, como descobriram, quanto atrasou) e o número de cargas atrasadas e de erros por semana, com a fonte. O erro de placa é o único erro de digitação que atrasa caminhão? | A seção 2 passa a ter números e casos. DOR-01 e DOR-02 podem mudar ou ganhar itens. | Marta e Lúcia. |
| PD-04 | Quantas cargas passam por dia? Marta (supervisora) disse "umas 30". Jonas (conferente) disse "mais de 50". Não há registro. | Muda o volume que o painel precisa acompanhar. | Marta e Jonas, com a contagem de um dia na planilha. |
| PD-05 | O pedido não diz se acabar com a digitação à mão faz parte dele, ou se é só ver as cargas atrasadas. Sem acabar, os erros de digitação (DOR-01, DOR-02) podem continuar e os caminhões podem continuar saindo atrasados. Também não foi dito o que mais fica de fora. | Muda "que dor resolve" em RE-01 e RE-02, a primeira entrega e a seção 11. | Expedição (Marta, supervisora). |
| PD-06 | Que sinal mostra que o painel deu certo? | Preenche a seção 10. | Expedição (Marta, supervisora). |
| PD-07 | Qual é a menor entrega que já resolve? Só ver as cargas atrasadas (RE-02) já basta? O que "acompanhar as cargas do dia" (RE-01) inclui além disso? | Define a primeira entrega (seção 9) e o tamanho do trabalho. | Expedição (Marta, supervisora). |
| PD-08 | Existe prazo? Há sistema obrigatório, ou sistema com que o painel deva conversar? | Preenche a seção 12. Pode criar restrições novas. | Expedição (Marta, supervisora). |
| PD-09 | Quem usa o painel? A ficha cita só os conferentes e o supervisor. A auxiliar, o faturamento e a Portaria também usam? | Muda "para quem não é" (seção 3) e a coluna "para quem" da seção 9. | Expedição (Marta, supervisora). |
| PD-10 | O desenho não mostra o aviso pelo rádio nem a marca "conferida" (FA-04, FA-05). Eles estão nas anotações. No desenho, a seta vai do conferente direto ao supervisor (de FA-03 para FA-06). Pus FA-04 e FA-05 na ordem das anotações. Qual é a ordem certa? | Muda a ordem e os códigos FA e o que FA-06 recebe. | Marta, Jonas e Lúcia. |
| PD-11 | O desenho tem a Portaria registrando a saída do caminhão (FA-07). As anotações não falam da Portaria. Ela faz parte do fluxo? Onde ela registra a saída? O que conta como "saiu" na carga atrasada: a liberação do supervisor ou o registro da Portaria? | Muda PA-05, FA-07, DA-05 e a definição de "carga atrasada". | Marta. |
| PD-12 | Quem altera a planilha e quem só consulta? Como a placa chega ao conferente? Como o supervisor sabe que a carga está conferida: olha a planilha ou recebe o aviso de outro jeito? | Muda "o que recebe" em FA-03 e FA-06 e "quem usa" em DA-02. | Jonas, Marta e Lúcia. |
| PD-13 | Três termos sem definição no material: "carga" (uma carga é um caminhão?), "conferir" (o que o conferente confere?) e "carga urgente" (o que torna a carga urgente e quem decide?). | Muda o glossário, RN-01 e a exceção de RN-01. | Marta e Jonas. |
| PD-14 | O que traz a lista do faturamento? Chega uma lista por dia ou ela muda durante o dia? O que tem em cada coluna da planilha? | Muda DA-01 e DA-02 e as definições de "lista de cargas do dia" e "planilha". | Lúcia. |
| PD-15 | Quem combina o horário com a transportadora? Onde ele fica registrado? Há um horário por carga? | Muda DA-04. Sem o horário, não dá para saber quando a carga passa a contar como atrasada. | Marta e Lúcia. |

## 14. Conferência

- Itens ditos: 31
- Suposições: 0
- Itens a definir: 9
- Pendências abertas: 15

Contagem: cada linha de tabela e cada item de lista ou parágrafo com origem conta uma vez, pela origem que traz. A exceção de uma regra conta à parte. O cabeçalho não entra. "A definir" dentro de uma célula de linha "dito" não entra em "Itens a definir": está nas pendências.
