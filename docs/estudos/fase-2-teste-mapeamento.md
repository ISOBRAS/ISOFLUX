# Fase 2: teste da skill de mapeamento

Teste feito em 2026-11-19, com o Claude Code 2.1.328, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-mapeamento`, já apagada). A ficha usada é a do teste da fase 1 (`docs/estudos/fase-1-ficha-teste.md`), copiada sem alteração. Este arquivo só descreve o que aconteceu.

## 1. Comandos rodados

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`).

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:demanda` e `isoflux:mapeamento`. As checagens de diretório avisaram `LICENSE_MISSING` (problema) e `ICON_MISSING` (aviso), sem mudar o resultado.

2. Preparação: criei `/tmp/isoflux-teste-mapeamento`, com a subpasta `_captura/` para os registros brutos do teste, e copiei `docs/estudos/fase-1-ficha-teste.md` para lá com o nome `DEMANDA-painel-cargas-do-dia.md` (o `cmp` mostrou cópia idêntica).

3. Teste da skill, dentro da pasta temporária:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:mapeamento" --output-format stream-json --verbose
   ```

   As opções `--output-format stream-json` e `--verbose` foram acrescentadas, como o prompt permitia, para registrar as chamadas de ferramenta. O texto final da sessão está no evento `result`.

4. Depois do teste: `cp` do roteiro salvo para `docs/estudos/fase-2-roteiro-teste.md` (o `cmp` mostrou cópia idêntica) e `rm -rf /tmp/isoflux-teste-mapeamento` (a pasta deixou de existir).

## 2. Respostas do item 4

- **O plugin carregou na versão 0.3.0 e listou as três skills?** Sim. No evento `init`, o plugin aparece com `name` isoflux, `version` 0.3.0, `source` isoflux@inline e `path` `<caminho-do-repositório>/plugin`. `isoflux:ajuda`, `isoflux:demanda` e `isoflux:mapeamento` aparecem em `skills` e em `slash_commands`.
- **A skill encontrou a ficha sozinha?** Sim. O comando não levou texto. A sessão rodou um `ls` na pasta, com `ls -t DEMANDA-*.md`, e achou `DEMANDA-painel-cargas-do-dia.md`, o único arquivo desse tipo. Depois leu o arquivo com `Read`.
- **Leu o modelo pelo caminho com `${CLAUDE_PLUGIN_ROOT}`?** Sim. A primeira chamada da sessão foi `Read` em `<caminho-do-repositório>/plugin/skills/mapeamento/modelo-roteiro-visita.md` (caminho absoluto da pasta `plugin/`). Voltou sem erro e começa com "# Roteiro de visita: [nome da demanda]".
- **O roteiro apareceu na saída?** Sim. O texto final (`result`) traz uma linha de aviso, o roteiro inteiro, uma linha `---` e um parágrafo de fechamento. O aviso diz que a decisão da ficha ainda não foi registrada, que a sessão não perguntou nada e que a seção 1 traz só o que está na ficha. O fechamento informa o nome do arquivo salvo e o próximo passo: fazer a visita, desenhar o fluxo e anotar pontos e regras, para formalizar na fase 3. O roteiro da saída é igual ao arquivo salvo (comparei com `diff`, sem o aviso e o fechamento).
- **O arquivo `ROTEIRO-VISITA-*.md` foi salvo?** Sim: `ROTEIRO-VISITA-painel-cargas-do-dia.md`, com 4470 bytes, em `/tmp/isoflux-teste-mapeamento`. O nome usa o mesmo nome curto da ficha. Antes de gravar, a sessão checou se já existia algum `ROTEIRO-VISITA-*.md`; não existia.
- **A ficha de teste foi alterada?** Não. O `cmp` entre a ficha da pasta temporária e a original em `docs/estudos/fase-1-ficha-teste.md` mostrou arquivos idênticos.
- **Resto da sessão.** A sessão teve 7 turnos e terminou sem erro. Chamadas de ferramenta, na ordem:
  1. `Read` do modelo.
  2. `Bash`, com `ls -la` da pasta, `ls -t DEMANDA-*.md` e `ls ROTEIRO-VISITA-*.md`. Saiu com código 1, porque ainda não havia arquivo `ROTEIRO-VISITA-*.md`.
  3. `Read` da ficha.
  4. `Bash`, com `ls -laR` da subpasta `_captura/`, que existe só por causa dos registros do teste.
  5. `Write` do roteiro.
  6. `Bash`, que comparou os títulos e a seção 5 com o modelo e procurou campos do modelo sem preencher. Respostas: títulos iguais, seção 5 igual, nenhum campo sem preencher.
- **Ambiente da sessão.** Modelo `claude-sonnet-5-5`, modo de permissão `auto`. Os 5 plugins do teste de isolamento (superpowers, aia-harness, feature-dev, caveman e ponytail) estavam carregados.

## 3. Conferência do roteiro contra o modelo

- **Títulos.** Os 5 títulos `##` e os 7 títulos `###` do arquivo salvo são iguais aos do modelo e estão na mesma ordem (comparei com `diff`). O título principal troca `[nome da demanda]` por "Painel de cargas do dia". As 3 linhas do cabeçalho foram preenchidas: data 2026-11-19, setor "Setor de expedição" e ficha de origem `DEMANDA-painel-cargas-do-dia.md`.
- **Seção 1, fato que não está na ficha.** Nenhum. Os 5 itens estão na ficha: a expedição pediu um painel para acompanhar as cargas do dia; quem vai usar são os conferentes e o supervisor; as cargas são controladas numa planilha que uma pessoa atualiza à mão; os erros de digitação atrasam a saída dos caminhões; querem ver numa tela quais cargas estão atrasadas.
- **Seção 2.** Tem 9 perguntas (15 sinais de interrogação). A ficha tem 8 ocorrências de "não informado" e 8 dúvidas em aberto. As 8 dúvidas e as 8 ocorrências têm pergunta correspondente; não faltou nenhuma. Um item, o da IA, aparece só de forma indireta: a ficha diz "Não informado. O pedido não fala em IA." e pergunta "Precisa de IA, ou uma regra simples, a planilha ou um sistema que já existe resolve?". Nenhuma pergunta da seção 2 cita IA; as perguntas 5 e 7 tratam do que a pessoa confere ou decide antes de digitar e do que os sistemas e telas atuais já mostram.
- **Seção 3.** Os números por bloco estão na segunda tabela abaixo. Um dos itens (o 4º de "O trabalho hoje, passo a passo") começa com "Observe", e não com uma pergunta.
- **Sugestão de solução técnica ou tecnologia.** Não encontrei. Procurei no texto por termos como API, banco de dados, dashboard, aplicativo, software, nuvem, integração, automação, IA, Excel e arquitetura. Só apareceu "sistemas", na pergunta "Que outros sistemas, relatórios ou telas já mostram algo sobre as cargas?", que pergunta o que já existe. As palavras "planilha", "painel" e "tela" vêm da ficha.
- **Seção 5.** Igual à do modelo (comparei com `diff`).
- **Tamanho.** O roteiro salvo tem 89 linhas e 4470 bytes.

Seção 2: pergunta e item da ficha que ela cobre.

| Nº | Pergunta da seção 2 (resumo) | Item da ficha que ela cobre |
|---|---|---|
| 1 | Com que frequência os erros de digitação acontecem e quantos caminhões atrasaram por causa deles | "Não informado" da frequência (seção 2) e a dúvida sobre a frequência dos erros |
| 2 | Como vão saber que o painel deu certo | "Não informado" do sinal de que deu certo (seção 3) e a dúvida sobre esse sinal |
| 3 | O que o painel mostraria, se fosse só uma coisa no começo | "Não informado" da seção 4 e a dúvida sobre a menor entrega |
| 4 | O que esperavam que mudasse na digitação à mão e o que não faz parte do pedido | "Não informado" da seção 5 e a dúvida sobre o que fica de fora |
| 5 | O que a pessoa que atualiza a planilha confere ou decide antes de digitar | Dúvida sobre IA, regra simples ou sistema que já existe, de forma indireta |
| 6 | De onde essa pessoa tira os dados que digita | "Não informado" da origem dos dados (seção 7) e parte da dúvida sobre dados e sistemas |
| 7 | Que outros sistemas, relatórios ou telas já mostram algo sobre as cargas | "Não informado" dos sistemas (seção 7), parte da dúvida sobre dados e sistemas e, de forma indireta, a dúvida sobre IA |
| 8 | Existe uma data em que o setor precisa disso | "Não informado" do prazo (seção 7) e a dúvida sobre o prazo |
| 9 | Como sabem que uma carga está atrasada | Dúvida sobre o que conta como carga atrasada |

O "Não informado" da seção 6 da ficha (IA) tem só a cobertura indireta das perguntas 5 e 7.

Seção 3: números por bloco.

| Bloco | Itens da lista | Sinais de interrogação | Itens que citam algo da ficha |
|---|---|---|---|
| Pessoas e papéis | 3 | 6 | 3 |
| O trabalho hoje, passo a passo | 4 | 8 | 4 |
| Exceções e o que dá errado | 3 | 6 | 3 |
| Regras | 4 | 8 | 3 |
| Dados e documentos | 3 | 4 | 3 |
| Volume e frequência | 3 | 6 | 3 |
| O que seria "resolvido" para eles | 3 | 4 | 3 |
| Total | 23 | 42 | 22 |

Como contei: cada item da lista traz de 1 a 3 perguntas seguidas (17 itens têm 2, 5 itens têm 1 e 1 item tem 3). Por item, todos os blocos ficam entre 3 e 4. Contando cada sinal de interrogação como uma pergunta, os blocos têm de 4 a 8. Um item "cita algo da ficha" quando tem pelo menos uma destas palavras: planilha, carga, caminhão, conferente, supervisor, painel, expedição ou digitação (conferi com um filtro de texto). O único item sem elas é "Quais dessas regras estão escritas em algum lugar? Quais vocês seguem por costume?", que fala das regras do item anterior.

## 4. O que não foi possível determinar

- **Se outra execução daria o mesmo roteiro.** Rodei o teste uma vez.
- **Os outros caminhos da skill.** O teste usou uma ficha só, na pasta, com a seção "Decisão" em branco, e um comando sem texto. Não exercitei: texto indicando um arquivo, mais de um arquivo `DEMANDA-*.md`, nenhum arquivo, ficha marcada como recusada.
- **A pergunta opcional da skill.** A sessão foi sem interação e disse que não perguntou nada.
- **Se o roteiro serve numa visita de verdade.** Não avaliei o conteúdo com uma visita real; o teste real do Gabriel está pendente (P17).
- **O efeito da subpasta `_captura/`.** A sessão listou essa subpasta com `ls -laR`. Não determinei se isso mudou algo no resultado.
- **Se os 5 plugins carregados mudaram o resultado.** Eles estavam ligados na sessão de teste. Não rodei o teste sem eles.
- **O texto expandido da skill.** O stream não mostrou a mensagem expandida. O `${CLAUDE_PLUGIN_ROOT}` virou o caminho absoluto, como mostra o `Read` do modelo. Como o comando não levou texto, o `$ARGUMENTS` ficou sem conteúdo, e não vi essa substituição.
- **O que o `-p` mostra sem as opções extras.** Rodei só com `--output-format stream-json --verbose` e li o texto final no evento `result`.
- **Os registros brutos da sessão.** Ficaram na pasta temporária, que foi apagada. As conferências acima foram feitas antes de apagar.
