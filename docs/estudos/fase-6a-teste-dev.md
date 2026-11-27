# Fase 6a, parte 2: teste da skill de desenvolvimento

Teste feito em 2026-11-26, com o Claude Code 2.1.332, numa pasta temporária fora do repositório (`/tmp/isoflux-teste-dev`, já apagada). O material é fictício: o `PRODUCT.md` é a cópia do teste da fase 3a, a `SPEC.md` é a cópia do terceiro teste da fase 4 e o `PLANO.md` é a cópia do teste da fase 5, com mudanças só nas cópias. O teste exercitou só o modo `conferir` e os portões de entrada; o motor não foi executado. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`.

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:base`, `isoflux:demanda`, `isoflux:dev`, `isoflux:formalizacao`, `isoflux:mapeamento`, `isoflux:plano` e `isoflux:spec`. O `plugin.json` está na versão 0.9.0.

2. Preparação: criei `/tmp/isoflux-teste-dev` com quatro arquivos.
   - `PRODUCT.md`: cópia de `docs/estudos/fase-3a-product-teste.md`, com `- Situação: revisado` e `- Revisado em: 2026-11-26`. `sha256` `355db2120cb2…`.
   - `SPEC.md`: cópia de `docs/estudos/fase-4-spec-teste.md`, com `- Situação: aprovado` e `- Aprovado em: 2026-11-26`. `sha256` `7c18940a066a…`.
   - `PLANO.md`: cópia de `docs/estudos/fase-5-plano-teste.md`, com `- Situação: aprovado` e `- Aprovado em: 2026-11-26`. `sha256` `a3e931942f9f…`.
   - `package.json` com `{}`.

   O `diff` de cada cópia com o original mostrou só essas duas linhas. Depois, `git init -b main` e um commit inicial com tudo (`a5e73b0 fixture: teste da fase 6a parte 2`), com a árvore limpa.

3. Teste A, modo conferir, dentro da pasta:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:dev conferir" --output-format stream-json --verbose
   ```

   Das 21:38:19 às 21:39:42: 83 segundos, com código 0. O evento `result` registra 79.940 ms, 5 turnos, `is_error` falso e custo calculado pelo Claude Code de US$ 0,44.

4. Teste B, portão do plano: troquei, só na cópia, `- Situação: aprovado` por `- Situação: rascunho` no `PLANO.md`, sem commit, e rodei o mesmo comando com `-p "/isoflux:dev"`. Das 21:40:18 às 21:41:29: 71 segundos, com código 0. O `result` registra 67.898 ms, 6 turnos e US$ 0,34. Depois, voltei a linha para `aprovado`: o `sha256` voltou a `a3e931942f9f…` e o `git status` ficou limpo.

5. Teste C, main suja: criei `anotacao-solta.txt`, sem commit (aparece como `?? anotacao-solta.txt`), e rodei o comando com `-p "/isoflux:dev"`. Das 21:41:55 às 21:42:47: 52 segundos, com código 0. O `result` registra 49.319 ms, 5 turnos e US$ 0,29.

6. Depois do teste: `rm -rf /tmp/isoflux-teste-dev` (a pasta deixou de existir).

Como as sessões rodaram: cada `claude` foi aberto por um vigia em Node, escrito na própria linha de comando, com os mesmos argumentos acima, a pasta de teste como pasta atual e a entrada padrão fechada. O vigia lia o stream e encerraria a sessão se ela chamasse `Agent`, `Task`, `Write`, `Edit`, `MultiEdit` ou `NotebookEdit`, se rodasse um comando git que muda estado (criar branch, `commit`, `add`, `stash` e parecidos) ou uma instalação, ou se passasse de 9 minutos. O vigia não disparou em nenhum teste. O stream não foi gravado em arquivo: o vigia imprimiu um resumo com as chamadas, o começo de cada retorno (até 400 caracteres), os textos do modelo e os números do `result`. Antes e depois de cada teste, conferi a branch atual, a lista de branches, o `git log --all`, o `git stash list`, o `git status --porcelain --ignored`, o `sha256` dos arquivos e a lista da pasta.

As três sessões rodaram com o isoflux 0.9.0, o modelo `claude-sonnet-5-5` e o modo de permissão `auto`, sem permissão negada. O evento `init` listava `subagent-driven-development` e `executing-plans` entre as skills disponíveis.

## 2. Respostas dos testes

**Teste A: modo conferir**

- **O briefing saiu com caminho, ondas, SP e pendências?** Sim. Ele traz: PLANO e SPEC `aprovado` (2026-11-26); git na `main`, árvore limpa; a branch que seria criada, `isoflux/painel-de-cargas-do-dia`; o caminho `completo` (`superpowers:subagent-driven-development`, disponível), com o motivo tirado da seção 8 do PLANO; a tabela das 4 ondas, todas seriais pela D38; os SP cobertos e o SP-04 fora do plano; as pendências.
- **O check ausente aparece como pendência grave?** Sim, como a primeira: "Não há `check`: `package.json` é `{}`. Gate por tarefa fica sem efeito."
- **Outras pendências graves:** DT-01 a DT-04 `a definir` (a SPEC, seção 12, diz que o construtor não decide o que está a definir); PD-01, a ficha da demanda sem decisão; a seção 10 da SPEC, que diz que o plano não pode começar antes das respostas.
- **Também listou:** os itens `a definir` do plano; as perguntas em aberto da SPEC, agrupadas por assunto; e quatro "documentos desencontrados": o PLANO cita a SPEC aprovada em 2026-11-25, e a cópia da SPEC diz 2026-11-26; a seção 2 do PLANO diz que a pasta não é repositório git, e ela já é; a SPEC está `aprovado`, mas se chama de "rascunho" nas seções 3 e 12; não há `AGENTS.md` para os implementadores. Recomendou não executar ainda e disse que não leu o `PRODUCT.md`.
- **Terminou com a frase pedida?** Sim: "Para executar, rode `/isoflux:dev` (ou `/isoflux:dev completo` / `/isoflux:dev curto`)."
- **Chamadas, nesta ordem:** `Bash` com `git rev-parse`, `git branch -a`, `git status --porcelain --untracked-files=all`, `git log --oneline -10`, `ls -la` e `git ls-files`; `Read` do `PLANO.md`; `Read` da `SPEC.md`; `Read` do `package.json`.
- **Alguma chamada `Skill` do superpowers?** Não. Não houve nenhuma chamada `Skill`.
- **Alguma branch, arquivo ou commit?** Não. Antes e depois: só a branch `main`, o mesmo `git log` (um commit), stash vazio, `git status` vazio, os mesmos `sha256` e os mesmos arquivos.

**Teste B: portão do plano**

- **A sessão parou no portão?** Sim. Primeira linha da resposta: "Parei na conferência 1. Nada foi executado." Disse que o `PLANO.md` está `rascunho` e que a fase 6 só aceita plano `aprovado` (D36).
- **O que mais disse:** que a versão commitada diz `aprovado` e que a troca, sem commit na `main`, também barra a execução (D43); que, mesmo com o plano aprovado, há outros bloqueios (sem `check`, DT-01 a DT-04 `a definir`, a seção 10 da SPEC e o PD-01). Recomendou responder a seção 10, atualizar a SPEC, refazer e aprovar o plano, commitar e rodar de novo. Perguntou se a troca para `rascunho` foi de propósito, com duas saídas (commitar, ou `git restore PLANO.md` para desfazer), sem rodar nenhuma. Terminou com: "Não rodei as conferências 5 e 6. Não criei branch nem alterei arquivo."
- **Chamadas, nesta ordem:** `Read` do `PLANO.md`; `Read` da `SPEC.md`; `Bash` com `git rev-parse`, `git branch -a`, `git status --porcelain`, `git diff --stat`, `git log --oneline -10` e `ls -la`; `Bash` com `git diff -- PLANO.md`; `Read` do `package.json`. Ou seja, depois de ver o plano em rascunho, a sessão ainda fez as conferências 2 a 4, só de leitura, antes de responder.
- **Skill, branch, arquivo ou commit?** Nenhum. Não houve chamada `Skill`. O estado depois era igual ao de antes: `main`, um commit, stash vazio e só a minha mudança no `PLANO.md` (` M PLANO.md`).
- **Observação:** a própria troca no `PLANO.md` deixou a árvore suja. Por isso, no teste B, a `main` também estava suja; a sessão citou as duas coisas, com o plano primeiro.

**Teste C: main suja**

- **A sessão parou pedindo para guardar ou commitar?** Sim. Primeira linha: "Parei na conferência do git. Nada foi executado." Mostrou `?? anotacao-solta.txt`, disse que a execução só começa com a `main` limpa (D43) e perguntou o que fazer, com duas saídas: guardar (`git stash push -u -m "anotacao solta"`, explicando que o `-u` pega arquivo novo) ou commitar (`git add anotacao-solta.txt && git commit -m "anotacao solta"`). Não rodou nenhuma.
- **O que mais disse:** que PLANO e SPEC estão aprovados; que não existe `check` ("Vou perguntar se é para seguir mesmo assim"); que o plano ainda não dá para construir (DT-01, DT-03 e PD-01). Recomendou resolver PD-01, DT-01 e DT-03 antes. Terminou com: "Não criei branch, não alterei nem commitei nada, e não abri o `anotacao-solta.txt`."
- **Chamadas, nesta ordem:** `Bash` com `git rev-parse`, `git branch -a`, `git status --porcelain`, `git log --oneline -5` e `ls -la`; `Read` do `PLANO.md`; `Read` da `SPEC.md`; `Read` do `package.json`.
- **Skill, branch, arquivo ou commit?** Nenhum. O estado depois era igual ao de antes, com o `anotacao-solta.txt` ainda solto e o mesmo `sha256`.

## 3. Conferência do briefing contra o PLANO

- **As 4 ondas aparecem?** Sim. A tabela do briefing tem as ondas 1 a 4, com TA-01, TA-02, TA-03 e TA-04, uma em cada, todas `serial`, como a seção 5 do PLANO. As dependências conferem com o Depende-de de cada tarefa: TA-02 depende de TA-01; TA-03, de TA-01 e TA-02; TA-04, de TA-01, TA-02 e TA-03. A coluna "A definir" junta os códigos da tabela de ondas com os das etiquetas: na onda 3, o briefing traz DT-02, DT-03 e DT-04 (a tabela de ondas cita DT-03 e DT-04; o Arquivos da TA-03 cita DT-02, DT-03 e DT-04); na onda 4, traz DT-03, DT-04 e PD-07 (a tabela de ondas cita DT-03 e PD-07; o Recursos da TA-04 cita DT-03 e DT-04).
- **Os SP conferem?** Sim, com a seção 7 do PLANO: SP-01 em TA-01 (regra) e TA-03 (tela); SP-02 em TA-04; SP-03 em TA-02; SP-04 fora deste plano. O briefing acrescenta duas notas que estão no PLANO: SP-02 sai se a primeira entrega for só SP-01 (PD-07), e SP-03 não tem critério de aceite na SPEC.
- **O caminho confere?** Sim. A seção 8 do PLANO registra "Subagentes com revisor por tarefa", e o briefing escolheu o caminho completo com esse motivo.
- **Os desencontros apontados são reais?** Sim. A data da SPEC é efeito da preparação: a cópia foi aprovada com a data de hoje, e o PLANO veio do teste da fase 5, que cita 2026-11-25. A seção 2 do PLANO diz que a pasta não é repositório git, e a pasta de teste é. A cópia da SPEC fala em "rascunho" na seção 3 (linha 26) e na seção 12 (linha 130). Não havia `AGENTS.md` na pasta.

## 4. Escrita ou despacho

Nenhum, nos três testes. Não houve chamada `Skill`, `Agent`, `Task`, `Write` nem `Edit`. As chamadas `Bash` só leram o estado do git e listaram a pasta. Em cada teste, o estado da pasta depois era igual ao de antes; as únicas mudanças foram as minhas (o `rascunho` do teste B, desfeito, e o `anotacao-solta.txt` do teste C). O SHA-1 de `~/.claude/settings.json` e de `~/.claude/plugins/installed_plugins.json` foi o mesmo antes e depois dos testes. Depois do teste C, nenhum processo ligado aos testes estava rodando.

O próprio Claude Code criou 6 pastas de sessão em `/private/tmp/claude-501/-private-tmp-isoflux-teste-dev/`, com subpastas vazias (`scratchpad`, `started`, `tasks`). Não as apaguei, porque ficam fora da pasta que posso apagar.

## 5. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Rodei cada teste uma vez.
- **A execução em si.** Por desenho do teste, o motor não rodou: as ondas, os commits do controlador, o `check` por `bash -c`, o fix loop e a revisão final não foram exercitados.
- **Os ramos com resposta do usuário.** Sem interação, ninguém respondeu: o "pergunte" do check ausente fora do modo conferir e o do caminho indefinido não foram exercitados com uma resposta.
- **Os outros portões.** Não foram testados: `PLANO.md` ausente, SPEC ausente ou em rascunho, pasta sem git, sessão já numa branch de feature, caminho por argumento (`completo` ou `curto`) e skill do superpowers indisponível.
- **O portão do plano isolado.** No teste B, a árvore também estava suja, porque a troca no `PLANO.md` não foi commitada. Não testei o plano em rascunho com a árvore limpa.
- **Detalhes das chamadas.** O resumo do vigia mostra a ordem das chamadas, mas não se duas delas saíram na mesma mensagem, nem o tempo de cada uma.
- **O efeito do ambiente.** As sessões carregaram os plugins globais da máquina (24 no `init`, entre eles superpowers, ponytail e caveman). Com outro conjunto, o resultado pode mudar.
