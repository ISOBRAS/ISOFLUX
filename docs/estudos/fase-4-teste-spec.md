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
