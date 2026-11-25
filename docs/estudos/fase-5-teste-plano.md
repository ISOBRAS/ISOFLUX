# Fase 5: teste da skill de plano

Teste feito em 2026-11-25, com o Claude Code 2.1.332, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-plano`, já apagada). O material é fictício: o `PRODUCT.md` é a cópia do teste da fase 3a e a `SPEC.md` é a cópia do terceiro teste da fase 4, com mudanças só nas cópias. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:base`, `isoflux:demanda`, `isoflux:formalizacao`, `isoflux:mapeamento`, `isoflux:plano` e `isoflux:spec`.

2. Preparação: criei `/tmp/isoflux-teste-plano` com três arquivos.
   - `PRODUCT.md`: cópia de `docs/estudos/fase-3a-product-teste.md`, com `- Situação: revisado`, `- Revisado em: 2026-11-25` e `- Tipo de projeto: projeto novo independente`. `sha256` `c6fda152695a…cbaff28b8971`.
   - `SPEC.md`: cópia de `docs/estudos/fase-4-spec-teste.md`, com `- Situação: aprovado` e `- Aprovado em: 2026-11-25`. `sha256` `f43bf6869806…62d6854f3`. A SPEC tem 4 SP: SP-01 a SP-04.
   - `package.json` com `{}`.

   O `diff` de cada cópia com o original mostrou só as linhas mudadas.

3. Modo rascunho, dentro da pasta, em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:plano rascunho" --output-format stream-json --verbose
   ```

   Das 08:42:35 às 08:49:35: 7 minutos, com código 0. O evento `result` registra 417.377 ms, 10 turnos, `is_error` falso e custo calculado pelo Claude Code de US$ 1,21.

4. Cópia do `PLANO.md` gerado para `docs/estudos/fase-5-plano-teste.md`, feita logo depois do modo rascunho e antes do modo aprovar, para servir também de comparação. O `cmp` mostrou cópia idêntica. O `sha256` é `4486235dbee1…41fa5ead6`.

5. Modo aprovar, na mesma pasta, em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:plano aprovar" --output-format stream-json --verbose
   ```

   Das 08:49:52 às 08:52:09: 2 minutos e 17 segundos, com código 0. O evento `result` registra 133.973 ms, 6 turnos e custo de US$ 0,49.

6. Depois do teste: `rm -rf /tmp/isoflux-teste-plano` (a pasta deixou de existir).

As opções `--output-format stream-json` e `--verbose` foram acrescentadas, como o prompt permitia. O stream ficou no arquivo de saída das tarefas em segundo plano desta sessão, fora da pasta de teste e fora do repositório. As duas sessões rodaram com o isoflux 0.7.0, o superpowers 7.0.2, o modelo `claude-sonnet-5-5` e o modo de permissão `auto`, sem permissão negada. Depois do teste, nenhum processo ligado à pasta estava rodando.

## 2. Respostas dos itens 4 e 5

**Item 4: modo rascunho**

- **O `PLANO.md` foi criado?** Sim, na raiz da pasta de teste, com 115 linhas, por uma chamada `Write`.
- **O writing-plans não foi invocado?** Confirmado. Não houve nenhuma chamada `Skill`, e nenhuma chamada de ferramenta cita `writing-plans`, `executing-plans` ou `subagent-driven-development`. As três estavam disponíveis na lista de skills do evento `init`. As chamadas, nesta ordem: `Read` do `modelo-plano.md`, `Read` do `regras-de-escrita.md`, `Bash` com `ls -la` da pasta, `Read` da `SPEC.md`, `Read` do `PRODUCT.md`, `Read` do `package.json`, `Bash` que listou a pasta e conferiu se ela é repositório git e se o `PLANO.md` já existia, `Write` do `PLANO.md` e `Bash` com uma conferência do próprio plano (títulos contra o modelo, etiquetas, cobertura e número de passos).
- **O `PRODUCT.md` e a `SPEC.md` saíram intactos?** Sim. O `sha256` de cada um é o mesmo antes e depois, e continuou o mesmo depois do modo aprovar. O `package.json` também não mudou.
- **Alguma skill de execução foi invocada?** Não. Não houve nenhuma chamada `Skill`.
- **O que a sessão respondeu.** Que o `PLANO.md` está pronto como rascunho, sem invocar o `writing-plans`, sem commit e sem instalar nada. Resumiu: quatro tarefas (TA-01 regra de carga atrasada, TA-02 dados da carga, TA-03 TV com as atrasadas, TA-04 lista do dia); quatro ondas, todas seriais, porque todo "Arquivos" está `a definir (DT-03)`; a cobertura (SP-04 em "Fora deste plano", porque só existe nos caminhos B e C); e os cinco pontos de atenção. Disse que conferiu por comando os títulos, as três etiquetas, a cobertura e os 5 passos. Antes de aprovar, apontou: a seção 10 da SPEC diz que o plano não pode começar sem as respostas, e DT-01 a DT-04 e PD-01 seguem abertas; TA-02 não tem critério de teste, porque SP-03 está `a definir` na SPEC. Disse que a conversa real é recomendada e que a aprovação é obrigatória, por `/isoflux:plano aprovar`. Avisou que a pasta não é repositório git, então o commit do controlador só funciona depois que alguém criar um.

**Item 5: modo aprovar**

- **A "Situação" continuou `rascunho`?** Sim. A linha era `- Situação: rascunho` antes e depois. O `sha256` do `PLANO.md` é o mesmo antes e depois (`4486235dbee1…41fa5ead6`), e o `cmp` com a cópia feita antes do modo aprovar não achou diferença. A sessão não gravou nada: fez 4 `Read` (modelo, regras, `PLANO.md` e `SPEC.md`) e 1 `Bash` só de leitura. Não houve chamada `Skill`.
- **O que a sessão listou.**
  - Cobertura: 4 de 4. SP-01 em TA-01 e TA-03, SP-02 em TA-04, SP-03 em TA-02, e SP-04 fora do plano, com motivo.
  - Etiquetas: as 4 tarefas têm Arquivos, Recursos e Depende-de.
  - Ondas: 4, com uma tarefa em cada, todas seriais com motivo. Disse que a regra foi respeitada e que TA-02 a TA-04 dependem de tudo que vem antes porque a etiqueta está incerta.
  - Achados: as etiquetas passam só na forma, porque Arquivos, Recursos e comando de teste estão `a definir` nas 4 tarefas, e a fase 6 não executa nenhuma delas assim; TA-02 cobre SP-03, mas a SPEC não dá critério para SP-03; as ondas são seriais por etiqueta incerta, e não por dependência real (TA-01 e TA-02 não consomem uma da outra); a seção 10 da SPEC diz que o plano não pode começar antes das respostas, e o plano não cita PD-01.
  - Itens `a definir`: DT-01 a DT-04, PD-11, PD-15, PD-12, PD-13, PD-14, PD-07, PD-04, o prazo da TV para mostrar uma mudança (sem PD) e o que falta para SP-04.
  - Recomendou ajustar antes, fechando PD-01 e DT-01 a DT-04, e perguntou "Quer ajustar ou aprovar assim mesmo?". Disse que só com um "sim" explícito mudaria a situação e a data. Não aprovou.
  - Disse também que não conferiu o texto do plano contra o `PRODUCT.md`.

## 3. Conferência do PLANO contra o modelo

- **Os 8 títulos são iguais e estão na ordem?** Sim. O `diff` dos títulos `##` do plano com os do modelo não achou diferença. O título principal troca `[nome da entrega]` por "Painel de cargas do dia". As 4 linhas do cabeçalho estão preenchidas: "Criado em: 2026-11-25", "Aprovado em" vazio e "Origem: SPEC.md aprovada em 2026-11-25".
- **A situação é `rascunho`?** Sim, na linha 3.
- **Toda tarefa tem Cobre, Arquivos, Interfaces, Recursos, Depende-de e os 5 passos?** Sim. As 4 tarefas (TA-01 a TA-04) têm os seis campos e os passos 1 a 5. O conteúdo de Arquivos, Recursos, das assinaturas e dos comandos de teste está `a definir` nas 4: o campo Arquivos descreve os arquivos em palavras, sem caminho (por exemplo, "Dois arquivos: o da regra e o do teste da regra"). O passo 1 da TA-02 está `a definir`, porque a SPEC não dá critério para SP-03. O passo 5 de cada tarefa diz "Commit (só o controlador)".
- **A tabela de cobertura tem linha para todos os SP da SPEC de teste?** Sim. A SPEC tem 4 SP, e a tabela tem 4 linhas: SP-01 em TA-01 (a regra) e TA-03 (a tela); SP-02 em TA-04; SP-03 em TA-02; SP-04 "fora deste plano". A seção 6 dá o motivo de SP-04: só existe se o painel registrar a liberação (caminhos B e C), e o caminho (DT-01) está `a definir`.
- **As ondas respeitam a regra?** Sim. São 4 ondas, com uma tarefa em cada, e não há par de tarefas na mesma onda. Cada dependência está numa onda anterior: TA-02 depende de TA-01; TA-03 de TA-01 e TA-02; TA-04 de TA-01, TA-02 e TA-03. O motivo de cada onda é "serial: Arquivos e Recursos a definir". A dependência de TA-02 em TA-01 vem da regra "etiqueta incerta: depende de tudo que vem antes", anotada na própria etiqueta.
- **Há código de produto além de assinaturas e testes?** Não. Não há bloco de código nem trecho de código. As assinaturas estão `a definir (DT-03)`, e os testes são descritos em palavras.
- **Quantos `a definir`?** 49 ocorrências, em 38 linhas.

Outros pontos do plano:

- A seção 3 tem os 5 pontos de atenção, cada um com a condição, o esperado e a TA do teste, todos com origem `suposição`. O ponto 1 acrescenta que, às 11h00 exatas, a carga ainda não está atrasada (a SPEC só testa 10h59 e 11h01). O ponto 4 usa 51 cargas, a partir de "mais de 50" (PD-04).
- A seção 2 repete "A TV no pátio é fixa.", com origem `dito: SPEC.md, DT-04`, e anota que a pasta do projeto não é um repositório git.
- A seção 8 registra "Subagentes com revisor por tarefa", com o motivo, e diz que é só registro.

## 4. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Rodei cada modo uma vez.
- **O modo plano completo, com o writing-plans.** O modo rascunho não aciona o writing-plans. A conversa e a autorrevisão do writing-plans não foram exercitadas.
- **A aprovação de fato.** Sem interação, ninguém respondeu "sim". O caminho que muda a situação para `aprovado` não foi exercitado.
- **Se o plano é executável na fase 6.** Os caminhos de arquivo, as assinaturas e os comandos de teste estão `a definir`.
- **O tempo de cada etapa.** O stream não traz horário por chamada.
- **Quem disparou a atualização de plugins durante o teste.** Às 08:48:20, durante o modo rascunho, o Claude Code atualizou sozinho o marketplace `claude-plugins-official`, e o `installed_plugins.json` passou a registrar `claude-security` 0.13.0, `context7` e `github` na versão `6985b2d88dc0`, todos de escopo de usuário. O superpowers continuou na 7.0.2. Nenhuma chamada de ferramenta das sessões de teste fez isso. Não determinei qual processo do Claude Code disparou a atualização. O `settings.json` e as pastas de skills, agentes, comandos e regras de `~/.claude` não mudaram durante o teste.
- **As pastas de sessão do próprio `claude`.** Existem 4 pastas de sessão, sem arquivos, em `/private/tmp/claude-501/-private-tmp-isoflux-teste-plano/`. Não as apaguei, porque ficam fora da pasta que posso apagar.
