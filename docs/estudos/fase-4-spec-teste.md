# SPEC: Painel de cargas do dia

- Situação: rascunho
- Criado em: 2026-11-23
- Aprovado em:
- Origem: PRODUCT.md revisado em 2026-11-23

## 1. Intenção

Esta entrega faz existir o painel de cargas do dia. Ele deixa o conferente (PA-03) e o supervisor (PA-04) acompanharem as cargas do dia (RE-01) e verem, numa TV no pátio, quais cargas estão atrasadas (RE-02). (dito: PRODUCT.md, seção 9)

Hoje a expedição controla as cargas numa planilha atualizada à mão (DA-02). Os problemas disso estão em DOR-01 e DOR-02. (dito: PRODUCT.md, seção 1)

Quais dores o painel resolve: a definir (PD-05). Se o painel não acabar com a digitação à mão, os erros de digitação podem continuar. (dito: PRODUCT.md, PD-05)

Os termos do setor estão no glossário do PRODUCT.md. Esta SPEC não os define de novo. (dito: PRODUCT.md, seção 4)

## 2. Objetivos, não-objetivos e anti-objetivos

- Objetivos: o que está em RE-01 e RE-02. Quanto de cada um entra nesta entrega: a definir (PD-07). (dito: PRODUCT.md, seção 9)
- Não-objetivos: a definir. O PRODUCT.md não diz o que fica de fora (PD-05). (a definir)
- Anti-objetivos: a definir. O PRODUCT.md não diz que sinal mostra que o painel deu certo (PD-06). (a definir)

## 3. Caminhos considerados

Nenhum caminho foi escolhido neste rascunho. A escolha precisa da conversa com o usuário (DT-01). Os caminhos abaixo saem só do PRODUCT.md.

**Caminho A: o painel só lê a planilha de hoje (DA-02).** O painel pega o que a auxiliar já digita e mostra as cargas atrasadas na TV. O fluxo atual (FA-01 a FA-07) não muda. Ganha: é a menor entrega e chega mais rápido a RE-02. Perde: a digitação à mão continua, então DOR-01 e DOR-02 podem continuar (PD-05). O painel só fica tão certo quanto a planilha. Também depende de a planilha ter o horário combinado e a saída da carga, o que não se sabe (PD-11, PD-14, PD-15). (suposição: junta RE-02, DA-02 e PD-05)

**Caminho B: o painel guarda as cargas do dia e substitui a planilha, com a digitação feita nele.** Quem hoje digita, confere e libera passa a registrar no painel. Ganha: um só lugar para tudo, e o atraso sai de dados do próprio painel. Abre espaço para tratar DOR-01 e DOR-02, se PD-05 disser que isso faz parte. Perde: é uma entrega maior, muda o trabalho de PA-02, PA-03 e PA-04 e precisa de respostas que faltam (PD-12, PD-13, PD-14, PD-15). (suposição: junta RE-01, RE-02, DOR-01, DOR-02 e FA-02 a FA-06)

**Caminho C: o painel guarda as cargas do dia e recebe a lista do faturamento (DA-01) sem digitação.** A lista que chega por e-mail entra no painel. A conferência e a liberação são marcadas no painel. Ganha: acaba a digitação da lista (FA-02), onde nascem DOR-01 e DOR-02. Perde: depende do que a lista traz e de como ela chega, e a lista pode mudar durante o dia (PD-14). Também muda o trabalho de PA-02, PA-03 e PA-04. (suposição: junta FA-01, FA-02, DOR-01 e DOR-02)

Escolhido: nenhum. Por quê: a definir (DT-01). (a definir)

## 4. Atores e telas

Quem usa o painel: PA-03 e PA-04. PA-01, PA-02 e PA-05: a definir (PD-09). (dito: PRODUCT.md, seção 9)

| Código | Tela ou superfície | Quem usa (PA) | O que mostra e o que permite fazer | Origem |
|---|---|---|---|---|
| TL-01 | TV no pátio | PA-03, PA-04 | Mostra as cargas atrasadas (SP-01). Permite ver. Se mostra também as demais cargas do dia (SP-02) ou se isso fica em outra tela: a definir (PD-07). Se permite outra ação: a definir (PD-07). | dito: PRODUCT.md, RE-02 |

Se o painel registrar a conferência ou a liberação (caminhos B e C), é preciso ao menos mais uma tela para esses registros. Quantas e quais: a definir (DT-01). (suposição: registrar pede um lugar para registrar)

## 5. Estados e transições

Quem muda de estado é a carga. Os estados saem do fluxo atual (FA-01 a FA-07) e do glossário do PRODUCT.md. (suposição: montados a partir de vários passos do fluxo)

| Código | Estado da carga | Entra neste estado quando | O que muda no painel | Origem |
|---|---|---|---|---|
| ET-01 | Na lista do dia | O faturamento (PA-01) manda a lista (FA-01) e a carga consta nela. Como a carga chega ao painel: a definir (DT-01). | A carga aparece no painel (SP-02). | suposição: junta FA-01 e RE-01 |
| ET-02 | Conferida | O conferente (PA-03) confere a carga (FA-03) e a marca "conferida" aparece (FA-05). Como o painel fica sabendo: a definir (PD-12). | a definir (PD-07) | dito: PRODUCT.md, glossário "carga conferida" |
| ET-03 | Liberada | O supervisor (PA-04) libera o caminhão (FA-06), nos casos que RN-01 e a exceção de RN-01 permitem. | a definir (PD-07) | suposição: junta FA-06 e RN-01 |
| ET-04 | Saiu | A Portaria (PA-05) registra a saída (FA-07). Se é isso que conta como "saiu": a definir (PD-11). | A carga sai da lista de atrasadas (SP-01). | dito: PRODUCT.md, FA-07 e glossário "carga atrasada" |
| ET-05 | Atrasada | Passa de 1 hora do horário combinado (DA-04) e a carga ainda não saiu (ET-04). | A carga aparece como atrasada na TV (SP-01). | dito: PRODUCT.md, glossário "carga atrasada" |

## 6. Funcionalidades da entrega

| Código | Funcionalidade | Cobre (RN, RE, DOR) | Critério de aceite verificável | Origem |
|---|---|---|---|---|
| SP-01 | Mostrar na TV do pátio (TL-01) as cargas atrasadas. | RE-02. Dor que resolve: a definir (PD-05). | Dada uma carga com horário combinado às 10h00 (DA-04) que não saiu (o que conta como saída: a definir, PD-11): às 10h59 ela não aparece como atrasada. Às 11h01 ela aparece como atrasada na TV. Quando a saída é registrada, ela sai da lista de atrasadas. Sem ninguém mexer no painel, a TV mostra cada mudança no prazo que for combinado (prazo: a definir). | suposição: junta RE-02 e o glossário "carga atrasada" |
| SP-02 | Mostrar as cargas do dia para acompanhamento. | RE-01. Dor que resolve: a definir (PD-05). | Cada carga da lista do dia (DA-01) aparece no painel. Que dados aparecem por carga e se cabem na mesma TV: a definir (PD-07, PD-04). | suposição: RE-01 pede ver as cargas do dia e o material não diz mais que isso |
| SP-03 | Receber os dados de cada carga: o que a identifica, o horário combinado (DA-04), a marca "conferida" (FA-05) e a saída (DA-05). | RE-01, RE-02 (apoio a SP-01 e SP-02) | a definir. Depende do caminho (DT-01) e de PD-11, PD-12, PD-14 e PD-15. | suposição: SP-01 e SP-02 não funcionam sem esses dados |
| SP-04 | Aplicar RN-01 ao registrar a liberação do caminhão. Só existe se o painel registrar a liberação (caminhos B e C, DT-01). | RN-01 | a definir. Se o painel registrar a liberação, a regra e a exceção de RN-01 viram critérios, e "carga urgente" precisa estar definida (PD-13). Se o painel só mostrar (caminho A), este item sai e RN-01 vai para a seção 9. | suposição: RN-01 precisa estar em um SP ou em "fora desta entrega", e isso depende de DT-01 |

Todo critério de aceite é verificável: um comportamento observável, nunca "deve funcionar".

## 7. Dados

O painel precisa de dados que já existem no fluxo atual. O que esta entrega cria ou muda depende do caminho (DT-01). (a definir)

| Código (DA) | Papel no painel | O que esta entrega cria ou muda | Origem |
|---|---|---|---|
| DA-01 | Diz quais cargas existem no dia (SP-02). O que a lista traz: a definir (PD-14). | a definir (DT-01). O painel pode ler a lista direto (caminho C) ou ela continua só como origem da digitação (caminhos A e B). | suposição: junta DA-01 e RE-01 |
| DA-02 | Hoje guarda as cargas e a marca "conferida" (FA-05). O painel pode ler a planilha (caminho A) ou substituí-la (caminhos B e C). O que tem em cada coluna: a definir (PD-14). | a definir (DT-01) | suposição: junta DA-02 e os caminhos da seção 3 |
| DA-03 | O que o painel faz com o aviso pelo rádio: a definir (PD-10, PD-12). | a definir (DT-01) | a definir |
| DA-04 | Dá o horário a partir do qual a carga conta como atrasada (SP-01). Onde ele fica registrado: a definir (PD-15). | a definir (DT-01) | dito: PRODUCT.md, PD-15 |
| DA-05 | Diz se a carga saiu (SP-01). Qual registro vale, o do supervisor ou o da Portaria: a definir (PD-11). | a definir (DT-01) | dito: PRODUCT.md, PD-11 |

Como o painel reconhece cada carga, pela placa do caminhão ou de outro jeito: a definir (PD-13, PD-14). Dado novo que o painel crie, por exemplo um histórico para contar cargas atrasadas por semana: a definir (PD-03, PD-06). (a definir)

## 8. Decisões técnicas

| Código | Decisão | Alternativas descartadas e por quê | Fixo ou preferência | Origem |
|---|---|---|---|---|
| DT-01 | Caminho de construção: A, B ou C (seção 3). | Nenhum descartado até agora. | a definir | a definir |
| DT-02 | Onde o painel vive. O PRODUCT.md registra "projeto novo independente", mas PD-02 ficou aberta. | Ainda não descartadas: módulo novo da Central Isobras e mudança em sistema existente (as outras respostas de PD-02). | a definir (PD-02) | dito: PRODUCT.md, cabeçalho e PD-02 |
| DT-03 | Tecnologia: linguagem, estrutura do código e ferramentas. A raiz tem um package.json vazio e nada foi escolhido. | Nenhuma até agora. | a definir (PD-08 pode impor sistema obrigatório) | dito: package.json da raiz e PRODUCT.md, PD-08 |
| DT-04 | Como a TV do pátio mostra o painel: aparelho ligado à TV, tamanho das letras para ler de longe e prazo de atualização. | Nenhuma até agora. | A TV no pátio é fixa (RE-02). O resto: a definir. | dito: PRODUCT.md, RE-02. O resto: a definir |

## 9. Fora desta entrega

Nada foi decidido como fora desta entrega. O PRODUCT.md também não diz o que fica de fora (seção 11). A decisão depende de PD-05 e PD-07. (a definir)

Dois casos esperam essa decisão. DOR-01 e DOR-02 ficam de fora se acabar com a digitação à mão não fizer parte do pedido (PD-05). RN-01 fica de fora se o painel só mostrar as cargas e não registrar a liberação (DT-01, SP-04). (suposição: lê PD-05 e os caminhos da seção 3; ainda sem decisão)

## 10. Perguntas em aberto

O plano não pode começar antes destas respostas. Cada PD está no PRODUCT.md (seção 13), com o que muda se a resposta for outra. (dito: PRODUCT.md, seção 13)

Primeiro, PD-01. A ficha da demanda não tem decisão marcada. Se a demanda foi recusada, o projeto para. Responde quem assina a ficha. (dito: PRODUCT.md, PD-01)

Escopo: PD-05, PD-07, PD-06, PD-08 e PD-09. Respondem a Marta e a expedição. Elas definem o caminho (DT-01), o que fica fora (seção 9), quem usa o painel (seção 4) e se RN-01 entra (SP-04). (dito: PRODUCT.md, seção 13)

Termos e regras: PD-11 (Marta) e PD-13 (Marta e Jonas). Fecham o que é "saiu", "carga" e "carga urgente", para SP-01 e SP-04. (dito: PRODUCT.md, seção 13)

Dados: PD-14 (Lúcia), PD-15 (Marta e Lúcia), PD-12 e PD-10 (Marta, Jonas e Lúcia). Fecham SP-03 e a seção 7. (dito: PRODUCT.md, seção 13)

Tamanho da TV: PD-04 (Marta e Jonas). Decide quantas cargas a TV precisa mostrar (TL-01, SP-02). (dito: PRODUCT.md, PD-04)

Onde o painel vive e evidências: PD-02 (quem conduz a formalização; muda DT-02) e PD-03 (Marta e Lúcia). (dito: PRODUCT.md, seção 13)

Perguntas novas desta SPEC, sem PD: o painel só mostra ou também registra a liberação (DT-01, SP-04)? Em que prazo a TV deve mostrar uma mudança (SP-01)? Qual aparelho e qual tamanho de letra na TV (DT-04)? Qual tecnologia (DT-03)? Quem responde: o usuário. (a definir)

Cobertura: DOR-01 e DOR-02 não têm SP e não estão em "fora desta entrega" (PD-05). RN-01 depende de DT-01. (a definir)

## 11. Cobertura

| Código do PRODUCT.md | Onde está coberto (SP) ou "fora desta entrega" |
|---|---|
| RE-01 | SP-02. SP-03 dá os dados. |
| RE-02 | SP-01. SP-03 dá os dados. |
| RN-01 | SP-04, só se o painel registrar a liberação (DT-01). Se o painel só mostrar: fora desta entrega (seção 9). A definir. |
| DOR-01 | A definir (PD-05). Nenhum SP cobre. Também não está decidido como "fora desta entrega". |
| DOR-02 | A definir (PD-05). Nenhum SP cobre. Também não está decidido como "fora desta entrega". |

## 12. A cargo do construtor

A definir. O que o construtor pode decidir sozinho depende da conversa com o usuário. Neste rascunho, nada foi entregue ao construtor: tudo que está "a definir" volta ao usuário. (a definir)
