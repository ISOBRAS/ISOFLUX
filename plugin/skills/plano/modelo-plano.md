# PLANO: [nome da entrega]

- Situação: rascunho
- Criado em: [AAAA-MM-DD]
- Aprovado em:
- Origem: SPEC.md desta pasta de entrega, aprovada em [data]

## 1. Objetivo e arquitetura

[2 a 4 frases: o que este plano constrói e o desenho geral, citando os SP]

## 2. Restrições globais

[exigências que valem para todas as tarefas, com os valores exatos copiados da SPEC; uma por linha]

## 3. Pontos de atenção

[os 5 jeitos mais prováveis de quebrar que a SPEC implica mas nenhum teste cobre; cada linha diz a entrada ou condição, o comportamento esperado e em que tarefa (TA) o teste que o cobre foi acrescentado]

## 4. Tarefas

[TA com numeração contínua no projeto inteiro (D67): a primeira desta entrega é a seguinte à maior já usada em `docs/entregas/`]

[Código sem teste que as tarefas vão alterar: a primeira tarefa é o TA de caracterização (D70), que fixa o comportamento atual do trecho tocado, certo ou errado, e cita os CP da SPEC que ele garante; as tarefas de mudança dependem dele. Mudança espalhada por muitos pontos segue expandir, migrar e contrair (D71) e preenche a tabela "Fases da mudança"; fora desse caso, apague a tabela.]

### Fases da mudança

| Fase | Tarefas | O que garante que o check continua verde |
|---|---|---|
| Expandir | | |
| Migrar | | |
| Contrair | | |

### TA-xx: [nome]

- Cobre: [códigos SP]
- Arquivos: [caminhos exatos a criar ou alterar]
- Interfaces: consome [o que vem de tarefas anteriores, com assinatura exata] / produz [o que tarefas seguintes usam, com assinatura exata]
- Recursos: [portas, banco de teste, pastas de build, ou "nenhum"]
- Depende-de: [códigos TA, ou "nenhuma"]
- Passos:
  - [ ] 1. Escrever o teste que falha: [nome do teste e o que ele afirma, com os valores da SPEC]
  - [ ] 2. Rodar e ver falhar: [comando e resultado esperado]
  - [ ] 3. Implementar: [assinatura exata e arquivo; o corpo é do construtor]
  - [ ] 4. Rodar e ver passar: [comando]
  - [ ] 5. Commit: `TA-xx (SP-yy): [mensagem]` (D73). Na tarefa de caracterização, que garante um CP e não cobre SP, o CP vai no lugar do SP: `TA-xx (CP-yy): [mensagem]`.

Fatia vertical (D72): cada passo de implementação entrega um pedaço observável do SP, não uma camada inteira. Ao fim de cada TA, pelo menos um critério de aceite do SP que ela cobre já é verificável de ponta a ponta. Não vale para tarefa de "Fases da mudança" (D71): expandir e migrar se provam por teste automatizado de convivência (ou de que os usos migraram); contrair, por teste de que o velho não existe mais, com o `check` verde.

## 5. Ondas

| Onda | Tarefas | Por que podem rodar juntas (ou "serial", com o motivo) |
|---|---|---|
| 1 | | |

Executores não fazem commit. O controlador commita uma tarefa por vez, na ordem da onda.

## 6. Fora deste plano

[códigos SP adiados, cada um com o motivo]

## 7. Cobertura

| Código SP da SPEC | Tarefa (TA) ou "fora deste plano" |
|---|---|
| | |

## 8. Execução recomendada

[subagentes com revisor por tarefa, ou execução direta com revisão final; uma frase de motivo. Só registro: a decisão é da fase 6]
