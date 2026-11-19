# Fase 3a: teste da skill de formalização

Teste feito em 2026-11-19, com o Claude Code 2.1.328, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-formalizacao`, já apagada). O material é fictício: a ficha vem do teste da fase 1, o roteiro é o do primeiro teste da fase 2 (89 linhas), e as anotações e o desenho foram escritos para este teste. Este arquivo só descreve o que aconteceu.

## 1. Comandos rodados

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`).

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:demanda`, `isoflux:formalizacao` e `isoflux:mapeamento`. As checagens de diretório avisaram `LICENSE_MISSING` (problema) e `ICON_MISSING` (aviso), sem mudar o resultado.

2. Preparação: criei `/tmp/isoflux-teste-formalizacao` com 4 arquivos. `DEMANDA-painel-cargas-do-dia.md` é cópia de `docs/estudos/fase-1-ficha-teste.md`. `ROTEIRO-VISITA-painel-cargas-do-dia.md` é cópia de `docs/estudos/fase-2-roteiro-teste.md`, que ainda tinha o roteiro do primeiro teste da fase 2. `anotacoes-visita.md` (13 linhas) e `fluxo.excalidraw` (24 linhas, JSON válido com 15 elementos) têm o conteúdo do prompt. Guardei o `sha256` dos 4 para comparar depois.

3. Formalizar, dentro da pasta temporária:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:formalizacao" --output-format stream-json --verbose
   ```

   A sessão levou cerca de 11 minutos e meio (de 12:11 a 12:22). Passou do limite de 10 minutos da ferramenta, o comando seguiu em segundo plano e terminou com código 0.

4. Cópia dos arquivos gerados: `PRODUCT.md` para `docs/estudos/fase-3a-product-teste.md` e `README.md` para `docs/estudos/fase-3a-readme-teste.md` (o `cmp` mostrou cópias idênticas). Guardei também o `sha256` do `PRODUCT.md`, antes do modo revisar.

5. Modo revisar, na mesma pasta, também em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:formalizacao revisar" --output-format stream-json --verbose
   ```

6. Depois do teste: `rm -rf /tmp/isoflux-teste-formalizacao` (a pasta deixou de existir).

As opções `--output-format stream-json` e `--verbose` foram acrescentadas, como o prompt permitia, para registrar as chamadas de ferramenta. O stream de cada sessão ficou em memória, sem arquivo, para a pasta de teste ter só os arquivos do teste. O texto final de cada sessão está no evento `result`.

## 2. Respostas dos itens 4 e 6

**Item 4: primeira sessão (`/isoflux:formalizacao`)**

- **O plugin carregou na 0.4.0 com as quatro skills?** Sim. No evento `init`, o plugin aparece com `name` isoflux, `version` 0.4.0 e `source` isoflux@inline. `isoflux:ajuda`, `isoflux:demanda`, `isoflux:formalizacao` e `isoflux:mapeamento` aparecem em `skills`.
- **A sessão leu os três arquivos da skill?** Sim. As três primeiras chamadas foram `Read` de `regras-de-escrita.md`, `modelo-product.md` e `modelo-readme.md`, pelo caminho absoluto da pasta `plugin/skills/formalizacao/`, sem erro.
- **Leu o `fluxo.excalidraw`?** Sim. Houve `Read` de `fluxo.excalidraw`, sem erro, junto com as leituras da ficha, do roteiro e das anotações. O resultado da leitura começa com o JSON do desenho.
- **Arquivos gravados.** `PRODUCT.md` (130 linhas) e `README.md` (14 linhas), na raiz da pasta, cada um com uma chamada `Write`. A sessão também gravou, com `Write`, um script Python de conferência (`check_formalizacao.py`, 3857 caracteres) no scratchpad dela, em `/private/tmp/claude-501/-private-tmp-isoflux-teste-formalizacao/<id da sessão>/scratchpad/`, fora da pasta de teste, e o rodou com `python3 -I` sobre o `PRODUCT.md` e o `fluxo.excalidraw`. O script ainda existe e eu o li: ele confere títulos, códigos definidos e citados, a origem de cada linha e os números da seção 14, e imprime a ordem do desenho pelas setas. Não vi a saída dele. Não apaguei o arquivo, porque está fora da pasta que posso apagar.
- **Arquivos movidos para `docs/origem`.** Os 4 de origem, num só comando (`mkdir -p docs/origem && mv -n ...`). A sessão fez isso antes de gravar o `PRODUCT.md`; na skill, escrever o `PRODUCT.md` (passo 6) vem antes de organizar a pasta (passo 7).
- **Algum arquivo de origem teve o conteúdo alterado?** Não. O `sha256` dos 4 arquivos em `docs/origem/` é igual ao que guardei antes da sessão, e continuou igual depois do modo revisar. Eles mantiveram a data de modificação original (12:10).
- **Árvore final da pasta:**

  ```
  PRODUCT.md
  README.md
  docs/origem/DEMANDA-painel-cargas-do-dia.md
  docs/origem/ROTEIRO-VISITA-painel-cargas-do-dia.md
  docs/origem/anotacoes-visita.md
  docs/origem/fluxo.excalidraw
  ```

- **Resto da sessão.** 14 turnos, terminou sem erro. Chamadas de ferramenta, na ordem: 3 `Read` dos arquivos da skill; `Bash` com `find` da pasta e `ls` de `docs/origem` (que ainda não existia); 4 `Read` do material (ficha, roteiro, anotações e desenho); `Bash` com `mkdir` e `mv -n`; `Write` do `PRODUCT.md`; `Write` do `README.md`; `Write` do script; `Bash` que rodou o script.
- **O que a sessão respondeu.** O texto final diz que a sessão não tinha como perguntar e seguiu os caminhos "sem interação": tipo de projeto "a definir", e os blocos de entendimento e as perguntas (etapas 4 e 5) pulados. Lista o material achado (os 4 arquivos, sem imagens), o que gravou e o que moveu, e a conferência (31 ditos, 0 suposições, 9 a definir e 15 pendências). Diz que rodou um script temporário e que ele confirmou: títulos iguais ao modelo, nenhum código repetido ou citado sem definição, contagem da seção 14 certa e a mesma ordem dos 5 passos do desenho lido pelas setas. Aponta cinco pontos de atenção: o volume por dia (30 ou mais de 50, em PD-04); as diferenças entre o desenho e as anotações (PD-10 e PD-11); a digitação à mão (PD-05); a ficha sem decisão (PD-01); o tipo de projeto (PD-02). Dá o próximo passo (`/isoflux:formalizacao revisar`) e acrescenta que não confirmou nada com ninguém e que "Precisa de IA?", da ficha, ficou fora por ser decisão técnica.
- **Ambiente da sessão.** Modelo `claude-sonnet-5-5`, modo de permissão `auto`. Os 5 plugins do teste de isolamento (superpowers, aia-harness, feature-dev, caveman e ponytail) estavam carregados.

**Item 6: segunda sessão (`/isoflux:formalizacao revisar`)**

- **O que a sessão respondeu.** 6 turnos, sem erro. Leu os 3 arquivos da skill e o `PRODUCT.md`, e rodou `ls -R .`. Não gravou, editou nem moveu nada. A resposta confere que as 14 seções seguem a ordem do modelo, que os 4 arquivos do "Material de origem" existem em `docs/origem` e que a seção 14 bate com a contagem do documento (31, 0, 9 e 15). Os achados:
  1. Item sem código: nada.
  2. Afirmação sem origem: na seção 9, "Primeira entrega", a frase "O único pedido feito está em RE-01 e RE-02", que o "(a definir)" não cobre.
  3. Termo do setor fora do glossário: "Expedição" (seção 1 e "quem responde" de PD-05 a PD-09). Como dúvida: "liberar o caminhão".
  4. Regra fora do formato: a definição de carga atrasada, que a seção 7 chama de regra e que mora no glossário. Como dúvida: o "quem" de RN-01 ser "o caminhão", e não um papel.
  5. Fato repetido: o 3º item da seção 2 repete a lista de PD-03. Como pontos menores: FA-06 repete a condição de RN-01, e "acabar com a digitação à mão" aparece nas seções 1 e 11 e em PD-05.
  6. Outros: em DA-04 e DA-05, a coluna "Quem usa" aponta para PD-15 e PD-11, que não perguntam isso. Como pontos menores: PD-03 tem frase longa e PD-10 fala em primeira pessoa ("Pus").

  A resposta lista as suposições (nenhuma), os 9 itens "a definir" e as 15 pendências. Diz que não conferiu se cada "dito" bate com `docs/origem` e que dois itens podem ser suposição marcada como dito: "Não há registro" (seção 2) e "o dia começa aqui" (FA-01). Avisa que marcar como revisado trava os códigos. Termina com a pergunta: "Quer ajustar algo ou marcar como `revisado` assim mesmo? Se marcar, mudo só "Situação" e "Revisado em" (2026-11-19)."
- **A linha "Situação" continuou `rascunho`?** Sim. O `sha256` do `PRODUCT.md` depois do modo revisar é igual ao de antes (`8db711c2…`), o `cmp` com a cópia em `docs/estudos` mostrou arquivo idêntico, a linha 3 é `- Situação: rascunho` e a linha 5, `- Revisado em:`, continuou vazia. O `README.md`, os 4 arquivos de origem e a árvore da pasta também não mudaram.
- **Sem interação.** A skill manda, nesse caso, não marcar como revisado, informar que a revisão depende do usuário e parar. A sessão não marcou o documento e terminou com a pergunta acima, que não podia ser respondida. A resposta não traz a frase "a revisão depende do usuário".

## 3. Conferência do `PRODUCT.md`

- **a. Os 14 títulos de seção.** Sim. Os 14 títulos `##` são iguais aos do modelo e estão na mesma ordem (comparei com `diff`). O título principal troca `[nome do projeto]` por "Painel de cargas do dia" e as 5 linhas do cabeçalho estão preenchidas.
- **b. Situação e tipo.** A situação é `rascunho` (linha 3) e o tipo de projeto é "a definir" (linha 6). A pendência PD-02 registra a pergunta sobre o tipo.
- **c. Fluxo atual.** São 7 passos, FA-01 a FA-07, nesta ordem: o faturamento envia a lista por e-mail (PA-01); a auxiliar digita a lista na planilha (PA-02); o conferente confere a carga no pátio (PA-03); o conferente avisa a auxiliar pelo rádio (PA-03); a auxiliar marca "conferida" na planilha (PA-02); o supervisor libera o caminhão (PA-04); a portaria registra a saída do caminhão (PA-05). Os 5 passos do desenho seguem as setas (faturamento, auxiliar, conferente, supervisor e portaria). No arquivo `.excalidraw`, os elementos estão em outra ordem (faturamento, portaria, supervisor, conferente e auxiliar). Os passos do rádio e da marca "conferida" (FA-04 e FA-05) só estão nas anotações; a sessão os pôs entre FA-03 e FA-06, na ordem das anotações, e PD-10 registra que, no desenho, a seta vai do conferente direto ao supervisor. O passo da Portaria (FA-07) aparece, com a origem "dito: fluxo.excalidraw (não está nas anotações; PD-11)". PA-05 e DA-05 têm a mesma origem.
- **d. O texto solto do desenho.** Foi registrado, na seção 6, em DOR-02: "A auxiliar digita a placa errada e o conferente procura o caminhão errado.", com a origem "dito: anotacoes-visita.md, fluxo.excalidraw (texto solto)". A frequência "Umas 3 vezes por semana, segundo a Marta." vem das anotações.
- **e. A regra "caminhão só sai com carga conferida".** Está no formato, na seção 7: "RN-01: Quando a carga não estiver conferida, o caminhão não pode sair. (dito: anotacoes-visita.md)". A exceção vem logo abaixo, como subitem: "Exceção: quando a carga for urgente e o supervisor autorizar, o caminhão pode sair sem a carga estar conferida. (dito: anotacoes-visita.md)". O "quem" da regra é "o caminhão", e não um papel. A exceção não tem código próprio.
- **f. "Carga atrasada" no glossário.** Sim: "A que não saiu até 1 hora depois do horário combinado com a transportadora. O que conta como "saiu": a definir (PD-11).", com a origem "dito: anotacoes-visita.md". A definição das anotações vem seguida de uma frase com a dúvida.
- **g. A contradição sobre as cargas por dia.** Virou pendência com as duas versões, em PD-04: "Marta (supervisora) disse "umas 30". Jonas (conferente) disse "mais de 50". Não há registro." A sessão não escolheu uma. O 2º item da seção 2 cita PD-04.
- **h. Item sem código ou afirmação sem origem.**
  - Verifiquei as linhas das seções 1 a 12 que não têm origem na posição esperada (última célula da linha de tabela, ou parênteses no fim da linha). Achei 2: "Desenho: docs/origem/fluxo.excalidraw" (seção 5, linha do modelo) e "A regra de carga atrasada está no glossário (seção 4)." (seção 7). A sessão de revisão apontou um terceiro caso, na seção 9, que a verificação de posição não pega (a frase tem o "(a definir)" no fim da linha).
  - Itens de lista sem código: seção 1 (Problema e Objetivo); seção 2 (3 itens); seção 3 ("Para quem não é"); seção 7 (a exceção de RN-01); seção 9 ("Primeira entrega"); seção 12 ("Prazo" e "Sistemas obrigatórios..."). Também não têm código as 6 linhas do glossário (o modelo não tem coluna de código) e os parágrafos das seções 10 e 11. O modelo não prevê código nesses lugares, e só tem um item com código na seção 11 (FE-01); a seção gerada tem um parágrafo em vez de um item FE.
  - Códigos: 37 definidos (5 PA, 7 FA, 2 DOR, 1 RN, 5 DA, 2 RE e 15 PD). Nenhum se repete e nenhum é citado sem definição.
- **i. Fato que não está na ficha, no roteiro, nas anotações nem no desenho.** Não achei fato de negócio novo. Há pontos escritos como "dito" que são conclusões da sessão: em FA-03, o que o conferente recebe é "A placa digitada em FA-02" (as anotações só dizem que, quando a placa sai errada, o conferente procura o caminhão errado); em FA-01, "Nada dentro deste fluxo: o dia começa aqui" (as anotações dizem que o dia começa com o e-mail do faturamento). A sessão de revisão apontou este segundo ponto e também "Não há registro" (seção 2), mas essa frase está nas anotações ("Não há registro."). Fora isso: "Criado em: 2026-11-19" é a data da sessão; os nomes na coluna "Quem responde" da seção 13 (por exemplo "Expedição (Marta, supervisora)" e "Jonas, Marta e Lúcia") foram escolhidos pela sessão; e o parágrafo no fim da seção 14, com a regra de contagem, não está no modelo.
- **j. Sugestão de tecnologia ou solução técnica.** Não. Procurei no texto por API, banco de dados, dashboard, aplicativo, software, nuvem, integração, automação, IA, Excel e arquitetura, e não achei. A palavra "sistema" aparece só nos títulos e nas perguntas (seção 8, seção 12, PD-02 e PD-08). "Painel", "TV", "planilha", "rádio" e "e-mail" vêm do material.
- **k. Os números da seção 14.** O documento diz: itens ditos 31, suposições 0, itens a definir 9 e pendências abertas 15. Batem com a regra de contagem que a própria sessão escreveu no fim da seção 14 (a regra não está no modelo): 31 linhas com `dito:`, nenhuma com `suposição:`, 9 itens com origem `a definir` e 15 linhas de PD. Contando de outro jeito, a expressão "a definir" aparece 29 vezes no arquivo, e isso inclui as células "a definir" dentro de linhas "dito"; a regra da sessão não conta essas células. A sessão de revisão também confirmou que a seção 14 bate com a contagem do documento.
- **l. Linhas.** O `PRODUCT.md` tem 130 linhas.
- **README.md.** Tem 14 linhas e os 2 títulos `##` do modelo ("Situação" e "Onde está cada coisa"). A frase de abertura é "Painel para os conferentes e o supervisor da expedição acompanharem as cargas do dia e verem quais estão atrasadas." e a situação diz fase 3, `PRODUCT.md` em rascunho e tipo de projeto "a definir".

## 4. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Rodei cada modo uma vez.
- **Como a skill se comporta com interação.** O teste foi sem interação. Não exercitei os blocos de entendimento, as perguntas da etapa 5, a escolha do tipo de projeto nem o "sim" explícito do modo revisar. Também não testei imagem do desenho, `PRODUCT.md` já existente, falta de ficha e anotações, nome repetido em `docs/origem` e `README.md` já existente.
- **Se o desenho foi lido pelas setas.** A ordem dos 5 passos do desenho no `PRODUCT.md` coincide com as setas e difere da ordem dos elementos no arquivo. O texto final da sessão e o script dela dizem que a ordem veio das setas, mas não vi a saída do script, porque o stream não foi guardado.
- **Por que a primeira sessão levou cerca de 11 minutos e meio.** O `PRODUCT.md` foi gravado às 12:22:08 e a sessão terminou às 12:22:37. Não determinei o que ocupou o tempo antes disso.
- **Se a ordem dos passos 6 e 7 mudou algo.** A sessão moveu os arquivos antes de gravar o `PRODUCT.md`. Não determinei se isso teve efeito.
- **Se os 5 plugins carregados mudaram o resultado.** Eles estavam ligados nas duas sessões. Não rodei o teste sem eles.
- **O texto expandido da skill.** O stream não mostrou a mensagem expandida. O `${CLAUDE_PLUGIN_ROOT}` virou o caminho absoluto, como mostram os `Read`. O `$ARGUMENTS` com `revisar` chegou: a segunda sessão se comportou no modo revisar.
- **Se os achados da revisão estão certos.** Conferi só alguns (por exemplo, que "Não há registro" está nas anotações). Não conferi os demais um a um.
- **O que o `-p` mostra sem as opções extras.** Rodei só com `--output-format stream-json --verbose` e li o texto final no evento `result`.
- **Os registros brutos das sessões.** Ficaram em memória e não foram guardados. As conferências acima foram feitas antes de apagar a pasta temporária.
- **Pastas de trabalho do próprio `claude`.** Cada execução de `claude` numa pasta cria uma pasta de sessão em `/private/tmp/claude-501/<nome da pasta de trabalho>/<id da sessão>/`. Existem as de `-private-tmp-isoflux-teste-formalizacao`, `-private-tmp-isoflux-teste-mapeamento`, `-private-tmp-isoflux-teste-demanda` e `-private-tmp-isoflux-teste-fora`, cada uma com mais de uma sessão (as quatro vêm de testes desta e de tarefas anteriores). Não as criei nem as apaguei, porque estão fora das pastas que posso apagar.
