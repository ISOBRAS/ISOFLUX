# SPEC: [nome da entrega]

- Situação: rascunho
- Criado em: [AAAA-MM-DD]
- Aprovado em:
- Origem: PRODUCT.md revisado em [data da revisão]

Códigos TL, ET, SP, DT, CP e MD (D67): numeração do projeto inteiro, sem reutilizar. O primeiro de cada tipo é o seguinte ao maior já usado em `docs/entregas/`. O que já existe mantém o código e leva a marca "(alterada)".

## 1. Intenção

[o que esta entrega faz existir e por quê, citando os RE e DOR que atende]

## 2. Objetivos, não-objetivos e anti-objetivos

- Objetivos: [lista]
- Não-objetivos: [o que esta entrega não tenta resolver; pelo menos um]
- Anti-objetivos: [o que seria fracasso mesmo funcionando]

## 3. Caminhos considerados

[os 2 ou 3 jeitos de construir avaliados na conversa, com o que cada um troca, qual foi escolhido e por quê]

## 4. Atores e telas

| Código | Tela ou superfície | Quem usa (PA) | O que mostra e o que permite fazer | Origem |
|---|---|---|---|---|
| TL-xx | | | | |

## 5. Estados e transições

[os estados que as coisas desta entrega podem ter e o que muda cada estado, em tabela ou lista com códigos ET-xx]

## 6. Funcionalidades da entrega

| Código | Funcionalidade | Cobre (RN, RE, DOR) | Critério de aceite verificável | Como se prova | Origem |
|---|---|---|---|---|---|
| SP-xx | | | | | |

Todo critério de aceite é verificável: um comportamento observável, nunca "deve funcionar". "Como se prova" diz o tipo de teste (unidade, integração ou E2E) e, para tela, os estados que precisam aparecer (carregando, vazio, erro).

## 7. Dados

[o que esta entrega cria ou muda no modelo de dados, citando os DA; sem SQL, só o desenho]

## 8. Comportamentos protegidos

| Código | O que não pode mudar | Como se garante | Origem |
|---|---|---|---|
| CP-xx | | | |

O que não pode mudar: contrato com sistema externo, dado existente, permissão ou fluxo fora do escopo. Como se garante: um teste que já existe, ou um teste de caracterização a criar na fase 5. Na primeira entrega de projeto novo, escreva "nenhum: projeto novo".

## 9. Desenho e costuras

| Código | Módulo | Entrada pública | O que esconde | Costura de teste | Dependências e tipo | Origem |
|---|---|---|---|---|---|---|
| MD-xx | | | | | | |

- Entrada pública: o que quem usa o módulo precisa saber. Costura de teste: onde o teste se encaixa sem abrir o módulo.
- Tipo de cada dependência: interna (testa direto), substituível local (por exemplo, PostgreSQL com banco de teste) ou externa de terceiro (por exemplo, Sankhya). Externa de terceiro fica sempre atrás de uma porta, com um adaptador real e um adaptador falso para teste.
- Poucas costuras, e o mais alto possível. Não crie porta onde só existiria um adaptador.

## 10. Decisões técnicas

| Código | Decisão | Alternativas descartadas e por quê | Fixo ou preferência | Origem |
|---|---|---|---|---|
| DT-xx | | | | |

## 11. Fora desta entrega

[códigos RN, RE e DOR que ficam de fora, cada um com o motivo]

## 12. Perguntas em aberto

[o que ainda bloqueia o plano, e quem responde; as mudanças propostas no PRODUCT.md que não foram aplicadas (D69)]

## 13. Cobertura

| Código do PRODUCT.md | Onde está coberto (SP) ou "fora desta entrega" |
|---|---|
| | |

## 14. A cargo do construtor

[o que o plano e a construção podem decidir sozinhos, sem voltar ao usuário]

## 15. Autovalidação

- Veredito: [passou | passou com ressalvas | falhou]
- Data: [AAAA-MM-DD]
- Achados: [o que as passadas de coerência e preservação encontraram, ou "nenhum"]
