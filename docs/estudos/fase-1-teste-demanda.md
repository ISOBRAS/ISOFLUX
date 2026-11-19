# Fase 1: teste da skill de demanda

Teste feito em 2026-11-19, com o Claude Code 2.1.328, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-demanda`, já apagada). A demanda é fictícia e, de propósito, não responde todas as perguntas do roteiro. Este arquivo só descreve o que aconteceu.

## 1. Comandos rodados

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`).

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda` e `isoflux:demanda`. As checagens de diretório avisaram `LICENSE_MISSING` (problema) e `ICON_MISSING` (aviso), sem mudar o resultado.

2. Carregamento da pasta local na versão 0.2.0, dentro da pasta temporária:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:ajuda" --output-format stream-json --verbose
   ```

   Saída: no evento `init`, o plugin aparece com `name` isoflux, `version` 0.2.0, `source` isoflux@inline e `path` `<caminho-do-repositório>/plugin`. As skills `isoflux:ajuda` e `isoflux:demanda` aparecem em `skills` e em `slash_commands`. A sessão leu `<caminho-do-repositório>/plugin/.claude-plugin/plugin.json` e respondeu:

   ```
   **ISOFLUX** versão **0.2.0** carregado.

   Fases disponíveis:
   - **Fase 1, demanda:** `/isoflux:demanda`. Entrevista sobre uma demanda nova e gera a ficha padronizada.

   As fases 2 a 8 ainda não foram construídas.
   ```

3. Teste da skill, dentro de `/tmp/isoflux-teste-demanda`:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:demanda O setor de expedição pediu um painel para acompanhar as cargas do dia. Hoje controlam numa planilha que uma pessoa atualiza à mão, e os erros de digitação atrasam a saída dos caminhões. Quem vai usar são os conferentes e o supervisor. Querem ver numa tela quais cargas estão atrasadas." --output-format stream-json --verbose
   ```

   As opções `--output-format stream-json` e `--verbose` foram acrescentadas ao comando do prompt, nos itens 2 e 3, para registrar as chamadas de ferramenta. O texto final da sessão está no evento `result`.

4. Depois do teste: `cp` do arquivo salvo para `docs/estudos/fase-1-ficha-teste.md` (o `cmp` mostrou cópia idêntica) e `rm -rf /tmp/isoflux-teste-demanda` (a pasta deixou de existir).

## 2. Respostas do item 4

- **A skill foi reconhecida?** Sim. O comando `/isoflux:demanda` foi aceito no modo `-p`, e a sessão seguiu as instruções da skill: leu os dois arquivos, montou a ficha, salvou o arquivo e informou o nome e o próximo passo. A sessão teve 5 turnos e terminou sem erro.
- **Ela encontrou `roteiro.md` e `modelo-ficha.md` pelo caminho com `${CLAUDE_PLUGIN_ROOT}`?** Sim. A sessão chamou `Read` em `<caminho-do-repositório>/plugin/skills/demanda/roteiro.md` e depois em `<caminho-do-repositório>/plugin/skills/demanda/modelo-ficha.md`. As duas leituras voltaram sem erro e começam com "# Roteiro da entrevista de demanda" e "# Ficha da demanda: [nome da demanda]". O `${CLAUDE_PLUGIN_ROOT}` do texto da skill chegou como o caminho absoluto da pasta `plugin/`.
- **A ficha apareceu na saída?** Sim. O texto final (evento `result`) traz a ficha inteira, uma linha `---` e duas linhas: o aviso "Sessão sem interação: não fiz perguntas. O que a descrição não respondeu ficou "não informado"." e o nome do arquivo com o próximo passo. É a única mensagem do assistente que tem texto. A ficha da saída é igual ao arquivo salvo (comparei com `diff`, sem as linhas finais).
- **O arquivo `DEMANDA-*.md` foi salvo?** Sim: `DEMANDA-painel-cargas-do-dia.md`, com 2543 bytes, em `/tmp/isoflux-teste-demanda`. Antes de gravar, a sessão rodou um comando Bash que checou se `DEMANDA-painel-cargas-do-dia.md`, `-2` e `-3` já existiam; os três estavam livres. O `Write` usou o caminho `/private/tmp/isoflux-teste-demanda/...`, que é a mesma pasta (no macOS, `/tmp` aponta para `/private/tmp`).
- **Plugins da sessão de teste.** O `init` listou 30 plugins, entre eles o isoflux e os 5 que o teste de isolamento desligava no repositório (superpowers, aia-harness, feature-dev, caveman e ponytail), porque a pasta temporária fica fora do repositório. Modelo `claude-sonnet-5-5`, modo de permissão `auto`.

## 3. Conferência da ficha contra o modelo

- **Títulos.** Os 10 títulos `##` do arquivo salvo são iguais aos do modelo e estão na mesma ordem (comparei com `diff`). O título principal troca `[nome da demanda]` por "Painel de cargas do dia". As linhas `Data` e `Pedido por` foram preenchidas.
- **Campos "não informado".** Há 8 ocorrências: seção 2, a frequência do problema; seção 3, o sinal de que deu certo; seções 4, 5 e 6, inteiras (a 6 diz "Não informado. O pedido não fala em IA."); seção 7, os três itens (de onde vêm os dados, com que sistemas o painel conversa e prazo).
- **Fato que não está na descrição.** Nas seções 1, 2, 3 e 7, só aparecem fatos da descrição: setor de expedição, conferentes e supervisor, planilha atualizada à mão por uma pessoa, erros de digitação que atrasam a saída dos caminhões, painel para acompanhar as cargas do dia e ver numa tela as cargas atrasadas. Fora disso:
  - `Data: 2026-11-19` vem da data da sessão, e não da descrição.
  - A seção 8 traz conclusões da IA, e não fatos da descrição: 2 riscos e 8 dúvidas. Um risco diz "Se não acabarem, os caminhões podem continuar saindo atrasados", que é uma suposição sobre o futuro. Uma dúvida ("O que conta como carga atrasada?") não está entre as 7 perguntas do roteiro; ela vem da frase "quais cargas estão atrasadas".
  - A seção 9 é opinião da IA.
- **Seção Decisão.** Ficou em branco. A seção 10 do arquivo é igual à do modelo (comparei com `diff`): duas caixas desmarcadas e `Data`, `Decidido por` e `Motivo` vazios.
- **Opinião.** Usa uma das três opções: "Faltam dados". O motivo tem 3 frases. A linha "O que a IA não sabe" lista 5 itens e termina com "Qualquer uma dessas respostas pode mudar a opinião." A frase fixa "Esta é uma opinião. A decisão é de quem assina abaixo." está presente.
- **Formato.** Na seção 8, "Riscos" e "Dúvidas em aberto" usam sub-itens (o modelo tem uma linha `[lista]` para cada). A linha com o aviso de sessão sem interação aparece só na saída, e não no arquivo.

## 4. O que não foi possível determinar

- **Como a etapa 0 confirmou o carregamento do plugin.** O repositório não guarda o comando. Usei `--plugin-dir`, a skill `/isoflux:ajuda` e o evento `init`.
- **Se outra execução daria a mesma ficha.** Rodei o teste uma vez.
- **Como a skill se comporta numa sessão com interação.** O teste foi sem interação; a parte "uma pergunta por vez" não foi exercitada.
- **O que o `-p` mostra sem as opções extras.** Rodei só com `--output-format stream-json --verbose` e li o texto final no evento `result`. Não rodei o comando exatamente como está no prompt.
- **Se `$ARGUMENTS` foi trocado pelo texto da descrição.** O stream não mostrou a mensagem expandida da skill. A ficha reflete a descrição, o que indica que o texto chegou, mas não vi a substituição.
- **Se os 5 plugins carregados mudaram o resultado.** Eles estavam ligados na sessão de teste. Não rodei o teste sem eles.
- **A versão do Claude Code.** O inventário e o teste de isolamento rodaram na 2.1.326, e este teste, na 2.1.328. Não verifiquei quando nem por que mudou.
- **Os registros brutos das sessões.** Ficaram na pasta temporária, que foi apagada. As conferências acima foram feitas antes de apagar.
