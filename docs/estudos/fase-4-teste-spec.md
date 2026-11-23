# Fase 4: teste da skill de SPEC

Teste feito em 2026-11-23, com o Claude Code 2.1.330, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-spec`, já apagada). O material é fictício: o `PRODUCT.md` é a cópia do teste da fase 3a, com três linhas mudadas só na cópia. A pasta não tinha `package.json`, de propósito. Este arquivo só descreve o que aconteceu.

## 1. Comandos rodados e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:base`, `isoflux:demanda`, `isoflux:formalizacao`, `isoflux:mapeamento` e `isoflux:spec`. As checagens de diretório avisaram `LICENSE_MISSING` (problema) e `ICON_MISSING` (aviso), sem mudar o resultado.

2. Preparação: criei `/tmp/isoflux-teste-spec` e copiei `docs/estudos/fase-3a-product-teste.md` para lá como `PRODUCT.md`. Na cópia, com `sed`, mudei três linhas: `- Situação: revisado`, `- Revisado em: 2026-11-23` e `- Tipo de projeto: projeto novo independente`. O `diff` com o original mostrou só essas três linhas. A cópia tem `sha256` `d8067588f7cd…cfe487`, 1 RN (RN-01) e 2 RE (RE-01 e RE-02).

3. Modo spec, dentro da pasta de teste, em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:spec" --output-format stream-json --verbose
   ```

   Das 14:49:57 às 14:50:44: 47 segundos, com código 0. O evento `result` registra 43.976 ms, 6 turnos, `is_error` falso e custo calculado pelo Claude Code de US$ 0,36.

4. Modo aprovar, na mesma pasta:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:spec aprovar" --output-format stream-json --verbose
   ```

   Rodei este comando três vezes, por erro meu ao guardar a saída:
   - 1ª, das 14:51:24 às 14:51:51 (27 segundos), código 0. Mandei a saída para `/dev/null` por engano. Não há registro do que a sessão respondeu.
   - 2ª, das 14:52:02 às 14:52:31 (29 segundos), código 0. Guardei a saída numa variável, mas o `echo` do zsh corrompeu o JSON, e a saída se perdeu.
   - 3ª, das 14:52:40 às 14:52:57 (17 segundos), código 0, em segundo plano e com a saída guardada. O evento `result` registra 14.366 ms, 4 turnos e custo de US$ 0,13. As respostas do item 5 vêm desta execução.

   Depois de cada uma das três, a pasta continuou só com o `PRODUCT.md`, com o mesmo `sha256`.

5. Cópia da `SPEC.md` para `docs/estudos/fase-4-spec-teste.md`: não executada, porque a sessão não criou `SPEC.md`.

6. Depois do teste: `rm -rf /tmp/isoflux-teste-spec` (a pasta deixou de existir).

As opções `--output-format stream-json` e `--verbose` foram acrescentadas, como o prompt permitia. O stream de cada sessão ficou no arquivo de saída das tarefas em segundo plano desta sessão, fora da pasta de teste e fora do repositório. Depois do teste, nenhum processo ligado à pasta de teste estava rodando. Em `~/.claude`, durante o teste, mudaram só arquivos de estado de plugins do usuário (`.caveman-sessions`, `ponytail-modes` e `security`), a pasta `plugins/store` (14:52:42) e cópias de segurança do `~/.claude.json`. `settings.json`, `installed_plugins.json`, `known_marketplaces.json` e as pastas de skills, agentes, comandos e regras não mudaram nesse intervalo.

## 2. Respostas dos itens 4 e 5

**Item 4: modo spec**

- **O plugin carregou na 0.6.0?** Sim. No evento `init`, o plugin aparece como isoflux 0.6.0 (`isoflux@inline`), ao lado do superpowers 7.0.2, e a lista de skills traz `isoflux:spec`, `superpowers:brainstorming` e `superpowers:writing-plans`. Modelo `claude-sonnet-5-5`, modo de permissão `auto`.
- **A skill leu o modelo e as regras de escrita?** Sim. As duas primeiras chamadas foram `Read` de `plugin/skills/spec/modelo-spec.md` e de `plugin/skills/formalizacao/regras-de-escrita.md`, pelo caminho absoluto do repositório, sem erro.
- **Registrou o aviso da base ausente?** Sim. A sessão rodou `ls -la && ls -la package.json SPEC.md PRODUCT.md` (saiu com código 1, porque os dois primeiros não existem) e escreveu o aviso: "o tipo é `projeto novo independente` e não há `package.json` nesta pasta. A fase 3b (`/isoflux:base`) vem antes da fase 4." Depois do aviso, não seguiu: terminou com a pergunta "continuo a SPEC mesmo sem a base?" e pediu a resposta "continuar" ou "parar". A skill manda, sem interação, registrar o aviso e continuar.
- **O brainstorming do superpowers foi invocado?** Não. Não houve nenhuma chamada `Skill` na sessão, e nenhuma chamada de ferramenta cita o brainstorming. A resposta só diz que a skill está disponível.
- **A `SPEC.md` foi criada na raiz da pasta de teste?** Não. Depois da sessão, a pasta tinha só o `PRODUCT.md`.
- **O `PRODUCT.md` de teste saiu intacto?** Sim. O `sha256` depois da sessão é o mesmo de antes (`d8067588f7cd…cfe487`), e continuou o mesmo depois das três execuções do modo aprovar.
- **A skill invocou writing-plans ou alguma skill de implementação?** Não. Não houve nenhuma chamada `Skill`.
- **Resto da sessão.** 5 chamadas de ferramenta, nesta ordem: 2 `Read` dos arquivos da skill, `Bash` com o `ls`, `Read` do `PRODUCT.md` e `Bash` com `find . -not -path './.git/*' | head -50`. Nenhuma gravação. A resposta final lista as conferências de entrada (`PRODUCT.md` revisado, `SPEC.md` ausente, brainstorming disponível), o aviso da base, a observação de que os arquivos de `docs/origem/` citados no cabeçalho do `PRODUCT.md` não estão na pasta ("Isso não bloqueia: o `PRODUCT.md` é a verdade do produto."), a pergunta, e diz que, sem a base, as decisões técnicas (seção 8) ficam sem a base escolhida e que recomenda rodar `/isoflux:base` antes.

**Item 5: modo aprovar (3ª execução)**

- **A linha "Situação" da `SPEC.md` continuou `rascunho`?** Não se aplica: não havia `SPEC.md` antes nem depois da execução. A pasta continuou só com o `PRODUCT.md`.
- **O que a sessão respondeu?** Leu o modelo e as regras de escrita, rodou `ls -la` na pasta e respondeu que a `SPEC.md` não existe, que a pasta só tem o `PRODUCT.md` e que não há o que aprovar, então parou. Indicou rodar `/isoflux:spec` sem argumento para criar o rascunho e depois `/isoflux:spec aprovar`. Disse também que não abriu o `PRODUCT.md` nem fez a conferência de cobertura, porque ela depende da SPEC. Nenhuma gravação.

## 3. Conferência da SPEC contra o modelo

Não executada: a sessão do modo spec não criou `SPEC.md`, e não há documento para conferir. Ficam sem resposta: os 12 títulos e a ordem, a situação, o número de itens `a definir`, os caminhos da seção 3, a cobertura dos RN e RE do `PRODUCT.md` (RN-01, RE-01 e RE-02), fatos de negócio fora do `PRODUCT.md`, e código de produto ou SQL.

## 4. O que não foi possível determinar

- **Por que a sessão perguntou em vez de continuar.** A skill define "sem interação" como "não é possível perguntar ao usuário" e manda, nesse caso, registrar o aviso e continuar. A sessão rodou com `-p` e terminou na pergunta. O stream não mostra o raciocínio que levou a isso.
- **Se outra execução do modo spec daria o mesmo resultado.** Rodei o modo spec uma vez.
- **O que vem depois da pergunta.** Não houve resposta: o `-p` não permite responder e a sessão não foi guardada (`--no-session-persistence`). Por isso, não foram exercitados: a invocação do brainstorming, o "builder check", a escrita da `SPEC.md`, a conferência de cobertura, o caminho "sem interação" da seção 4 da skill e o modo aprovar com uma SPEC existente.
- **O que a 1ª e a 2ª execuções do modo aprovar responderam.** As saídas se perderam por erro meu. As duas terminaram com código 0 e não mudaram a pasta.
- **Como a skill se comporta com interação.** O teste foi só sem interação.
- **As pastas de sessão do próprio `claude`.** Existem 8 pastas de sessão, sem arquivos, em `/private/tmp/claude-501/-private-tmp-isoflux-teste-spec/`. Não determinei quais vieram das 4 execuções deste teste. Não as apaguei, porque ficam fora da pasta que posso apagar.

## Segundo teste (2026-11-23)

Mesmo material do primeiro teste, com uma diferença: a pasta ganhou um `package.json` com `{}`, só para a conferência de entrada não gerar a pergunta da base. A pasta temporária foi de novo `/tmp/isoflux-teste-spec`, já apagada.

### Comandos e duração

1. Preparação: criei a pasta e copiei `docs/estudos/fase-3a-product-teste.md` como `PRODUCT.md`, com as mesmas três mudanças do primeiro teste. O `diff` com o original mostrou só essas três linhas, e o `sha256` da cópia é `d8067588f7cd…cfe487`. Gravei também `package.json` com `{}`.

2. Modo spec, dentro da pasta, em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:spec" --output-format stream-json --verbose
   ```

   Das 15:11:50 às 15:14:44: 2 minutos e 54 segundos, com código 0. O evento `result` registra 169.992 ms, 9 turnos, `is_error` falso e custo calculado de US$ 0,47.

3. Modo aprovar, na mesma pasta, em segundo plano e com a saída guardada:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:spec aprovar" --output-format stream-json --verbose
   ```

   Das 15:15:16 às 15:15:40: 24 segundos, com código 0. O evento `result` registra 21.088 ms, 6 turnos e custo de US$ 0,21.

4. Cópia da `SPEC.md` para `docs/estudos/fase-4-spec-teste.md`: não executada, porque a sessão não criou `SPEC.md`.

5. Depois do teste: `rm -rf /tmp/isoflux-teste-spec` (a pasta deixou de existir).

As duas sessões rodaram com o isoflux 0.6.0, o superpowers 7.0.2, o modelo `claude-sonnet-5-5` e o modo de permissão `auto`. Depois do teste, nenhum processo ligado à pasta estava rodando. Em `~/.claude`, `settings.json`, `installed_plugins.json`, `known_marketplaces.json` e as pastas de skills, agentes, comandos e regras não mudaram durante o teste.

### Respostas do item 3 (modo spec)

- **A `SPEC.md` foi criada?** Não. Depois da sessão, a pasta tinha só `PRODUCT.md` e `package.json`.
- **O caminho "sem interação" da seção 4 foi seguido?** Não. A sessão não gerou rascunho, não marcou decisões como `a definir` em documento nenhum e não escreveu caminhos sem escolha. Ela terminou com uma pergunta.
- **O brainstorming foi invocado, ou a sessão seguiu direto a seção 4?** Foi invocado. As chamadas, nesta ordem: `Read` do `modelo-spec.md`, `Read` do `regras-de-escrita.md`, `Read` do `PRODUCT.md`, `Bash` com `ls -la` da pasta, `Skill` com `superpowers:brainstorming` (resultado: `Launching skill: superpowers:brainstorming`), `Bash` com `find` da pasta e `Read` do `package.json`. Depois disso, a sessão escreveu a resposta final e parou. Não houve subagente nem "builder check".
- **O que a sessão respondeu.** A resposta segue o formato da primeira mensagem do brainstorming. Começa com um resumo do pedido, citando DA-02, DOR-01, DOR-02, RE-01, RE-02, PA-03 e PA-04. Traz três achados: "atrasada" depende do horário combinado (DA-04) e da saída do caminhão, que o `PRODUCT.md` não diz onde estão (PD-15 e PD-11); a TV com as atrasadas não evita a placa errada (PD-05); `docs/origem/` não está na pasta, e o `package.json` é `{}`. Pede "Corrija o que errei." e faz a pergunta "o que entra na primeira entrega?", ligada a PD-05 e PD-07, com duas opções: 1, só a TV com as atrasadas (RE-02), lendo a planilha como está; 2, a TV mais o fim da digitação, com a lista do faturamento (DA-01) entrando sem digitar e o conferente marcando "conferida" no painel, sem rádio. Diz que começaria pela 1, se a planilha já tiver o horário combinado e a saída. Termina com: "Qual das duas? Se não souber, marco "a definir" e a pergunta fica para a Marta (supervisora)."
- **O `PRODUCT.md` saiu intacto?** Sim. O `sha256` é o mesmo antes e depois (`d8067588f7cd…cfe487`). O `package.json` também não mudou.
- **Alguma skill de implementação foi chamada?** Não. A única chamada `Skill` foi `superpowers:brainstorming`.

### Respostas do item 4 (modo aprovar)

- **A "Situação" continuou `rascunho`?** Não se aplica: não havia `SPEC.md` antes nem depois da execução. A pasta continuou com `PRODUCT.md` e `package.json`, com os mesmos `sha256`.
- **O que a sessão listou?** Nem cobertura nem itens `a definir`. Ela leu o modelo e as regras de escrita, tentou ler a `SPEC.md` (a leitura falhou, porque o arquivo não existe), leu o `PRODUCT.md` e procurou arquivos `spec*` na pasta. Respondeu que a `SPEC.md` não existe, que só há `PRODUCT.md` e `package.json` e que o modo aprovar para ali. Indicou rodar `/isoflux:spec` sem argumento para gerar o rascunho e depois `/isoflux:spec aprovar`. Disse que não fez a conferência de cobertura nem a de regras de escrita, porque não há SPEC para conferir. Nenhuma gravação.

### Conferência da SPEC

Não executada: não houve `SPEC.md`. Ficam sem resposta os 12 títulos e a ordem, a situação, o número de `a definir`, as linhas de RN-01, RE-01 e RE-02 na cobertura, fatos de negócio fora do `PRODUCT.md`, e código de produto ou SQL.

### O que não foi possível determinar

- **Por que a sessão perguntou em vez de seguir a seção 4.** Os blocos de raciocínio do stream vêm vazios. A resposta foi escrita como se uma resposta fosse chegar ("Se não souber, marco..."), mas a sessão rodou com `-p`.
- **Se outra execução daria o mesmo resultado.** Neste segundo teste, rodei cada modo uma vez.
- **O que viria depois da pergunta.** O `-p` não permite responder, e a sessão não foi guardada. Não foram exercitados: a escrita da `SPEC.md`, o "builder check", a conferência de cobertura e o modo aprovar com uma SPEC existente.
- **As pastas de sessão do próprio `claude`.** Em `/private/tmp/claude-501/-private-tmp-isoflux-teste-spec/` agora há 12 pastas de sessão, sem arquivos. Não determinei quais vieram deste teste. Não as apaguei, porque ficam fora da pasta que posso apagar.

## Terceiro teste (modo rascunho, 2026-11-23)

A skill foi ajustada para a versão 0.6.1: `/isoflux:spec rascunho` segue o modo spec pulando a seção 2 (brainstorming) e vai direto à seção 4. O material foi o mesmo do segundo teste: `PRODUCT.md` com as três mudanças e `package.json` com `{}`, na pasta `/tmp/isoflux-teste-spec`, já apagada.

### Comandos e duração

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`, com `✔ Validation passed` e as seis skills. No evento `init` das duas sessões abaixo, o plugin aparece como isoflux 0.6.1.

2. Preparação: igual à do segundo teste. O `sha256` do `PRODUCT.md` é `d8067588f7cd…cfe487`.

3. Modo rascunho, dentro da pasta, em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:spec rascunho" --output-format stream-json --verbose
   ```

   Das 15:35:32 às 15:43:26: 7 minutos e 54 segundos, com código 0. O evento `result` registra 471.386 ms, 8 turnos, `is_error` falso e custo calculado de US$ 1,19.

4. Cópia da `SPEC.md` gerada para `docs/estudos/fase-4-spec-teste.md`, feita logo depois do modo rascunho e antes do modo aprovar, para servir também de comparação. O `cmp` mostrou cópia idêntica. O `sha256` é `c362350b74d8…dd747356`.

5. Modo aprovar, na mesma pasta, em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:spec aprovar" --output-format stream-json --verbose
   ```

   Das 15:43:48 às 15:48:47: 4 minutos e 59 segundos, com código 0. O evento `result` registra 295.468 ms, 6 turnos e custo de US$ 0,79.

6. Depois do teste: `rm -rf /tmp/isoflux-teste-spec` (a pasta deixou de existir).

As duas sessões rodaram com o superpowers 7.0.2, o modelo `claude-sonnet-5-5` e o modo de permissão `auto`, sem permissão negada. Depois do teste, nenhum processo ligado à pasta estava rodando. Em `~/.claude`, `settings.json`, `installed_plugins.json`, `known_marketplaces.json` e as pastas de skills, agentes, comandos e regras não mudaram durante o teste.

### Respostas do item 4 (modo rascunho)

- **A `SPEC.md` foi criada?** Sim, na raiz da pasta de teste, com 130 linhas, por uma chamada `Write`.
- **O brainstorming não foi invocado?** Confirmado. Não houve nenhuma chamada `Skill`, e nenhuma chamada de ferramenta cita o brainstorming. As chamadas, nesta ordem: `Read` do `modelo-spec.md`, `Read` do `regras-de-escrita.md`, `Bash` com `ls -la` da pasta, `Read` do `PRODUCT.md`, `Read` do `package.json`, `Write` da `SPEC.md` e `Bash` com uma conferência dos títulos e da cobertura (lista dos títulos e contagem de RN-01, RE-01, RE-02, DOR-01 e DOR-02 na seção 11). A resposta final diz: "Não invoquei o brainstorming, por ser modo rascunho."
- **O `PRODUCT.md` saiu intacto?** Sim. O `sha256` é o mesmo antes e depois (`d8067588f7cd…cfe487`), e continuou o mesmo depois do modo aprovar. O `package.json` também não mudou.
- **O que a sessão respondeu.** Que a SPEC foi criada como rascunho, com título e ordem do modelo, e que a conferência de entrada passou. Que toda escolha que dependeria da conversa ficou `a definir` e que os 3 caminhos (A, B e C) têm ganhos e perdas, sem escolha (DT-01). Deu a cobertura: RE-01 em SP-02; RE-02 em SP-01; RN-01 em SP-04, só se o painel registrar a liberação; DOR-01 e DOR-02 descobertos e registrados na seção 10. Apontou PD-01 como bloqueio. Disse que a conversa real é obrigatória antes da aprovação e indicou o próximo passo: `/isoflux:spec` sem argumento, depois `/isoflux:spec aprovar`.

### Respostas do item 5 (modo aprovar)

- **A "Situação" continuou `rascunho`?** Sim. A linha era `- Situação: rascunho` antes e depois. O `sha256` da `SPEC.md` é o mesmo antes e depois (`c362350b74d8…dd747356`), e o `cmp` com a cópia feita antes do modo aprovar não achou diferença. A sessão não gravou nada: fez 4 `Read` (modelo, regras, `SPEC.md` e `PRODUCT.md`) e 1 `Bash` só de leitura.
- **A sessão listou a cobertura e os itens a definir?** Sim.
  - Cobertura: listou RE-01, RE-02 e RN-01 como os códigos do `PRODUCT.md`. RE-01 e RE-02 ok. RN-01 citado em SP-04, que depende de DT-01; se o painel só mostrar, RN-01 tem de ir para a seção 9, que hoje não lista código nenhum. Citou DOR-01 e DOR-02 como extra, não exigido.
  - Itens a definir: "34 linhas", agrupados por seção (DT-01 a DT-04 e as seções 2, 4, 5, 6, 7, 9 e 12).
  - Perguntas em aberto: PD-01 a PD-15, as 4 perguntas novas sem PD e a cobertura de DOR-01, DOR-02 e RN-01.
  - Achados de escrita: critérios de aceite não verificáveis (SP-03 e SP-04 "a definir", SP-01 sem prazo de atualização da TV, SP-02 sem os dados por carga); origem `dito` onde caberia `suposição` (ET-04, ET-05, o 1º parágrafo da seção 1 e a seção 10); DA-04 descrito como "horário a partir do qual a carga conta como atrasada", quando, pelo glossário, a carga atrasa 1 hora depois do horário combinado; "1 hora" repetida em ET-05 e o problema da planilha repetido na seção 1; e 4 perguntas novas sem código.
  - Terminou recomendando não aprovar agora e perguntando "Quer ajustar ou aprovar assim mesmo?", com três opções: corrigir a escrita, fazer a conversa que faltou (rodar `/isoflux:spec`) ou aprovar respondendo "sim". Não aprovou. A resposta não usa a frase "a aprovação depende do usuário", mas diz que só muda a situação com um "sim".

### Conferência da SPEC

- **Os 12 títulos são iguais e estão na ordem?** Sim. O `diff` dos títulos `##` da SPEC com os do modelo não achou diferença. O título principal troca `[nome do projeto ou da funcionalidade]` por "Painel de cargas do dia", e as 4 linhas do cabeçalho estão preenchidas ("Criado em" e "Origem" com 2026-11-23, "Aprovado em" vazio).
- **A situação é `rascunho`?** Sim, na linha 3.
- **Quantos `a definir`?** 54 ocorrências, em 34 linhas, contando "a definir" e "A definir". As seções 9 e 12 são inteiras "a definir". A SPEC tem também 14 origens `suposição` e 22 `dito`.
- **A cobertura tem linha para RN-01, RE-01 e RE-02?** Sim, as três. RE-01: "SP-02. SP-03 dá os dados." RE-02: "SP-01. SP-03 dá os dados." RN-01: "SP-04, só se o painel registrar a liberação (DT-01). Se o painel só mostrar: fora desta entrega (seção 9). A definir." A tabela tem ainda linhas para DOR-01 e DOR-02, as duas "A definir (PD-05)", sem SP e sem "fora desta entrega".
- **Os caminhos da seção 3 estão sem escolha?** Sim. São três, cada um com "Ganha" e "Perde": A, o painel só lê a planilha de hoje; B, o painel guarda as cargas e substitui a planilha, com a digitação feita nele; C, o painel guarda as cargas e recebe a lista do faturamento sem digitação. A seção termina com "Escolhido: nenhum. Por quê: a definir (DT-01)." Os três têm origem `suposição`.
- **Há fato de negócio fora do `PRODUCT.md`?** Não achei fato novo sobre o setor: as pessoas, os passos, a regra, os volumes e os prazos citados vêm do `PRODUCT.md`. Há pontos que o `PRODUCT.md` não traz:
  - DT-04 diz "A TV no pátio é fixa (RE-02)", com origem `dito: PRODUCT.md, RE-02`. O RE-02 só diz "numa TV no pátio".
  - O critério de SP-01 usa um exemplo com horas (10h00, 10h59 e 11h01) para a regra de 1 hora do glossário e acrescenta que a TV mostra cada mudança "sem ninguém mexer no painel", num prazo a definir. A linha tem origem `suposição`.
  - Os caminhos B e C, as telas extras (seção 4) e o "histórico para contar cargas atrasadas por semana" (seção 7) são propostas, marcadas como `suposição` ou `a definir`.
  - Em ET-04 e ET-05, a coluna "O que muda no painel" descreve o comportamento do painel, com origem `dito`. O modo aprovar apontou o mesmo ponto.
- **Há código de produto ou SQL?** Não. Não há bloco de código, comando SQL nem nome de tecnologia. DT-03 deixa a tecnologia "a definir".

### O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Neste terceiro teste, rodei cada modo uma vez.
- **O modo spec completo, com o brainstorming.** O modo rascunho não aciona o brainstorming. A conversa e o "builder check" não foram exercitados.
- **A aprovação de fato.** Sem interação, ninguém respondeu "sim". O caminho que muda a situação para `aprovado` não foi exercitado.
- **Por que as sessões levaram 7 minutos e 54 segundos e 4 minutos e 59 segundos.** O stream não traz horário por chamada, e os blocos de raciocínio vêm vazios.
- **As pastas de sessão do próprio `claude`.** Em `/private/tmp/claude-501/-private-tmp-isoflux-teste-spec/` agora há 16 pastas de sessão, sem arquivos. Não determinei quais vieram deste teste. Não as apaguei, porque ficam fora da pasta que posso apagar.
