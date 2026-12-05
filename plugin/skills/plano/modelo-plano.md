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
  - [ ] 5. Commit: [mensagem]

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
