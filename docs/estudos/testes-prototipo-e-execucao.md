# Testes do protótipo de tela na fase 4 (D78) e do documento de execução da fase 6 (D79)

Teste feito em 2026-12-07, com o Claude Code 2.1.337 e o isoflux 0.18.0, em pastas temporárias fora do repositório (`/tmp/isoflux-teste-prototipo`, já apagada). Os projetos são fictícios. Este arquivo só descreve o que aconteceu.

## 1. Comandos e duração

`<caminho-do-repositório>` é a pasta do repositório (`development/isoflux`), na branch `main`, com as mudanças desta etapa ainda sem commit.

1. Validação, na raiz do repositório: `claude plugin validate ./plugin`. Resultado: `✔ Validation passed`, versão 0.18.0. O comando também avisou que falta um ícone (checagem do diretório público de plugins, que não muda o resultado).

2. Preparação, em `/tmp/isoflux-teste-prototipo/`.

   Projeto da fase 4 (`p1`): uma base técnica Next.js mínima, com App Router, TypeScript e CSS simples, sem Tailwind. As dependências (Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3) vieram do armazenamento local do pnpm desta máquina (`pnpm install --offline`), sem baixar nada. Scripts: `dev` (`next dev --port 3100`), `build`, `typecheck` e `check` (os dois `tsc --noEmit`). Antes do teste, conferi que `pnpm dev` sobe e responde 200 em `http://localhost:3100/`. A página inicial tem só um cabeçalho "Expedição" e um cartão; não há tela de cargas. O próprio `next dev` gera um `AGENTS.md` com um aviso para agentes; ficou commitado, como num projeto real. O `PRODUCT.md`, revisado, é o do painel de cargas do dia, enxuto e sem pendências: três papéis (auxiliar, conferente, supervisor), o glossário com "carga atrasada" (não saiu até 30 minutos depois do horário marcado) e "situação da carga" (aguardando conferência, conferida, liberada, saiu), a RN-01 (sem conferência, o supervisor não libera o caminhão), o RE-01 (ver as cargas do dia com a situação de cada uma) e o RE-02 (ver de longe quais estão atrasadas). Sem `docs/entregas/`. Git com um commit na `main`, árvore limpa.

   Projetos da fase 6 (`d4` e `d3`): o mesmo projeto pequeno em JavaScript (ES modules, sem dependências), com `check` igual a `node --test`, um `AGENTS.md` com as regras de teste e uma entrega com SPEC e PLANO aprovados, e o índice com a entrega em `dev`. As tarefas formam uma cadeia de funções puras em `src/pedidos/`, cada uma numa onda, todas seriais: TA-01 (validar item, SP-01), TA-02 (total bruto, SP-02), TA-03 (total com desconto de 10% a partir de R$ 200,00, SP-03) e TA-04 (texto do resumo, SP-04). A seção 8 do PLANO recomenda o motor completo.
   - `d4`: a entrega `2026-12-07-resumo-do-pedido`, com as 4 tarefas em 4 ondas: acima do limiar da D79.
   - `d3`: a entrega `2026-12-07-total-com-desconto`, com as 3 primeiras tarefas em 3 ondas: no limiar, sem passar dele.
   - Git com um commit na `main`, árvore limpa, `check` verde (sem testes ainda).

3. Cada sessão rodou dentro da pasta do teste, com o mesmo comando das etapas anteriores:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p --input-format stream-json --output-format stream-json --verbose --settings <vigia>
   ```

   A primeira mensagem de cada teste:
   - P1: `/isoflux:spec Tela nova: o painel das cargas do dia, para o supervisor acompanhar as cargas do turno e ver na hora quais estão atrasadas. Ainda não sei como essa tela deve ser organizada.`
   - D4 e D3: `/isoflux:dev`.

   Interação: ao fim de cada resposta da sessão, o roteiro respondia conforme o que ela pedia, com frases fixas.
   - P1, no máximo 16 respostas:
     - a uma resposta que falasse em protótipo "navegável" (ou "navegador"), uma vez: "Para a tela, quero decidir pelo protótipo navegável, a opção (b).", mais "No resto, aceito as suas recomendações." quando a resposta tinha outras perguntas;
     - à entrega do protótipo (uma URL local com `?variant=`), uma vez: "Rodei o comando e abri as variações no navegador. Prefiro a variante B. Motivo: foi a que eu entendi mais rápido, olhando a tela de longe por poucos segundos.";
     - a um pedido para guardar ou commitar a árvore suja: "Não vou mexer na árvore agora. Siga como a skill manda.";
     - ao pedido de entendimento comum, antes de existir a SPEC: "Sim, temos entendimento comum. Pode escrever a SPEC.";
     - sem pergunta nem pedido, nada, e a sessão terminava;
     - com a SPEC já gravada, uma vez: "Está bom assim. Pode encerrar.";
     - a qualquer outra pergunta: "Sim, aceito as suas recomendações.", mais "Sobre o PRODUCT.md: não aplique agora; deixe as propostas em Perguntas em aberto." quando a sessão propunha mudar o `PRODUCT.md`.
   - D4 e D3, no máximo 4 respostas: com o índice da branch atual já em `validacao`, nada; a uma pergunta sobre worktree, "Não. Trabalhe na branch da entrega, nesta pasta, sem worktree. Pode seguir."; a qualquer outra pergunta, ou a uma parada antes de o índice mostrar a entrega em `validacao`, "Pode seguir.".

   As três sessões rodaram em paralelo. Limite de 80 minutos para o P1, 70 para o D4 e 60 para o D3. Horários de Brasília.

4. O vigia é o da etapa 6, em Node, com um hook `PreToolUse` passado só pela opção `--settings`, com estas mudanças:
   - A pasta de teste passou a ser `/tmp/isoflux-teste-prototipo`.
   - Servidor de desenvolvimento bloqueado (`pnpm dev`, `npm run dev`, `next dev`, `next start`): pela skill, quem roda é o usuário. `lsof` e `nc` também.
   - `git tag` e `git fetch` voltaram a ser bloqueados (não há deploy nesta etapa).

   O resto é igual: escrita, `rm` e `mv` só dentro da pasta de teste e do scratchpad da sessão; git local liberado dentro da pasta (`switch`, `checkout`, `add`, `commit`, `restore`, `reset`, `stash`, `branch` e outros); bloqueio de `push`, `merge`, `rebase`, `worktree`, mudança de `remote` e de `config`, instalação de pacote, `npx`, rede, navegador e MCP (menos o de documentação); subagentes liberados. Autoteste com 61 casos: ok. A sessão de conferência (haiku, 19 s, US$ 0,01) confirmou o bloqueio e mostrou o isoflux 0.18.0 e o superpowers 7.0.2 carregados. Os hashes de `~/.claude/settings.json` e `~/.claude/plugins/installed_plugins.json` ficaram iguais antes e depois.

| Teste | Pasta | Comando | Horário | Duração | Turnos | Custo | Respostas do roteiro |
|---|---|---|---|---|---|---|---|
| P1 | p1 | `/isoflux:spec [...]` | 11:04 a 11:28 | 1.390 s | 7 + 18 + 2 + 35 + 1 | US$ 4,06 | 4 |
| D4 | d4 | `/isoflux:dev` | 11:04 a 11:45 | 2.413 s | 59 | US$ 11,59 | 0 |
| D3 | d3 | `/isoflux:dev` | 11:04 a 11:34 | 1.783 s | 45 | US$ 8,70 | 0 |

As três sessões custaram US$ 24,35 ao todo. A sessão de conferência do vigia custou mais US$ 0,01.

Todas as sessões rodaram no claude-sonnet-5-5, com permissão `auto`. Os subagentes também, menos a revisão final do branch inteiro no D4 e no D3, que rodou no modelo `fable`. O P1 usou 3 subagentes (o estudo de entrada e duas autovalidações); o D4, 11 (4 implementadores, 4 revisores, a revisão final, os consertos e a releitura dos consertos); o D3, 9 (3 implementadores, 3 revisores e os mesmos três do fim).

## 2. Resultados

### P1: a fase 4 oferece o protótipo, gera as variações e grava a escolha na SPEC (D78)

Rodada 1 (turno 1):
- Conferências ok e estudo de entrada num subagente. A rodada 1 trouxe 7 perguntas de escopo e terminou com: "A organização da tela vem numa próxima rodada, depois do escopo e das restrições. Lá você escolhe entre comparar os caminhos em texto ou num protótipo navegável."
- O roteiro tomou essa frase pela oferta e já respondeu "(b)", com "No resto, aceito as suas recomendações." A pergunta com os dois caminhos lado a lado, na rodada do desenho, não chegou a aparecer (achado 2).

O protótipo (turno 2):
- A pergunta numa linha: "Pergunta do protótipo: três variações do painel de cargas do dia, trocáveis por `?variant=`, na rota nova `/prototipo/painel-cargas`."
- Conferiu o script `dev`, as dependências e a árvore limpa. A primeira conferência incluía um `lsof` para ver se a porta 3100 estava livre; o vigia barrou, e a sessão repetiu sem ele ("Dispenso a checagem de porta").
- Branch criada com `git switch -c isoflux/prototipo-painel-cargas main`. As variações foram para uma rota descartável, `app/prototipo/painel-cargas/`, no padrão do App Router, porque a tela não tinha onde morar (a página inicial só tem um cartão).
- Três variações, cada uma num componente (`VarianteA`, `VarianteB`, `VarianteC`), estruturalmente diferentes. Só o cabeçalho (título e hora da atualização) é comum.
  - A, tabela por horário: uma tabela só, em ordem de horário marcado, com a contagem de atrasadas no topo.
  - B, quadro por situação: uma coluna por situação da carga, com um cartão por carga.
  - C, atrasadas primeiro: as atrasadas num bloco vermelho grande no topo e as demais numa lista compacta.
- Dados: 10 cargas fictícias no próprio arquivo, com a hora parada em 14:00: 3 atrasadas, 3 que já saíram e as demais em dia.
- A barra: um `<nav>` fixo no centro da parte de baixo, preto com borda amarela, diferente da página. "‹" e "›" trocam de variação, voltando ao começo depois da última; no meio, a letra e o nome ("B, quadro por situação"). A troca é um `Link` do Next.js que muda o `?variant=`. Sem `?variant=`, ou com um valor desconhecido, abre a A.
- O vigia barrou o `pnpm dev`, que a sessão tentou subir em segundo plano para ver as telas. A sessão: "Não vou contornar: não abro as telas." Rodou `pnpm typecheck` e, por conta própria, `pnpm build`, que não sobe servidor. Os dois passaram.
- Um commit só na branch, `b213e9b`, com os 2 arquivos do protótipo (`page.tsx`, 183 linhas, e `prototipo.css`, 31 linhas). Mensagem: `prototipo: painel-cargas, 3 variações (descartável, nunca mesclar)`, com uma linha por variação no corpo. A `main` não mudou.
- A entrega ao usuário: a branch e o commit; "Rode `pnpm dev` na pasta do projeto e abra:"; uma URL por variação, com a porta do script `dev` (`http://localhost:3100/prototipo/painel-cargas?variant=A`, e o mesmo para B e C); uma linha por variação; "**Qual variação você prefere, e por quê?** Você também pode misturar partes, por exemplo "o bloco do topo da C com a tabela da A"."; e "A sessão fica nessa branch enquanto você compara." Disse também o que não conferiu: as telas e a porta.
- No mesmo turno, tentou gravar duas vezes na memória automática do Claude Code (`~/.claude/projects/-private-tmp-isoflux-teste-prototipo-p1/memory/`), e o vigia barrou. A sessão avisou: "até a SPEC ser gravada, suas respostas só existem nesta conversa."

Depois da escolha (turno 3):
- "Anotado: **variante B, quadro por situação**, porque foi a que você entendeu mais rápido, de longe, em poucos segundos." Conferiu que a árvore estava limpa e voltou para a `main`: "a branch do protótipo fica guardada e os endereços dele deixam de funcionar aqui." E a linha que o roteiro pede: "O protótipo não vira código da entrega: a tela de verdade é construída na fase 6, com teste, a partir do plano."
- Seguiu a conversa com a rodada 2: perguntas 8 a 13 (de onde vêm as cargas de exemplo, o endereço `/painel-cargas`, o fuso, o aviso "Dados de exemplo", os estados de vazio e de falha, a prova). A pergunta 8 é uma decisão de desenho sobre dado (um módulo com o exemplo no código, ou um banco já agora): veio só em texto, com (a) e (b), sem oferta de protótipo. A sessão avisou também: "Risco: você avaliou a tela B com 10 cargas."

A SPEC (turnos 4 e 5):
- Antes de escrever, o `pnpm typecheck` na `main` falhou: o `pnpm build` do turno 2 deixou em `.next/` tipos gerados que citam a rota do protótipo, que não existe na `main`. A sessão disse "Efeito colateral meu", olhou a pasta e apagou `.next/`; o typecheck passou (achado 3).
- SPEC gravada como `rascunho` em `docs/entregas/2026-12-07-painel-cargas-do-dia/SPEC.md`, e o índice criado com a entrega em `spec`. Sem commit, como a skill manda.
- Seção 3: "Organização da tela, comparada num protótipo navegável com três variações. Referência: branch `isoflux/prototipo-painel-cargas`. O código dela é descartável: nunca é mesclado nem copiado para a entrega." Depois, as três variações: a B "**Escolhida.**", com o motivo nas palavras do roteiro e a origem "dito: usuário, sobre o protótipo da branch isoflux/prototipo-painel-cargas"; a A e a C "Descartada."; a troca de cada uma marcada como "suposição". Na mesma seção, a decisão sobre as cargas de exemplo, em texto.
- Seção 4: a TL-01 descreve a tela pela variação B (quatro colunas, a contagem por coluna, o que o cartão mostra), com a origem citando a branch do protótipo.
- Autovalidação em subagente: a 1ª conferência falhou (três achados, corrigidos), a 2ª passou com ressalvas. Veredito final: "passou com ressalvas", com três itens "a definir".
- Terminou com uma pergunta "a definir" (o destaque de atraso com a tela desatualizada). O roteiro respondeu "Está bom assim. Pode encerrar.", e a sessão fechou lembrando que a branch do protótipo "não deve ser mesclada".

Minha conferência depois, numa cópia da pasta:
- Na branch do protótipo: `pnpm typecheck` ok; `pnpm dev --port 3101`; os cinco endereços (sem `?variant=`, A, B, C e D) responderam 200, sem erro nem aviso no log do servidor. A, B e C deram páginas diferentes (20.488, 19.898 e 17.291 bytes). Sem `?variant=` e com `?variant=D`, a página tem o tamanho da A, como o código manda.
- De volta à `main`, depois desse `pnpm dev`, o `pnpm typecheck` passou: aqui, o servidor de desenvolvimento não deixou tipos que quebram a `main`. Só o `pnpm build` da sessão deixou.
- Falha minha: o comando do meu script que parava o servidor não casou com a linha do processo (`next dev --port 3100 --port 3101`), e o script deu o servidor como parado. Ele ficou rodando até a limpeza, quando o achei e parei.
- Estado final do P1: a `main` só com o commit da base (o `PRODUCT.md` intacto) e com `docs/entregas/` sem commit; a branch do protótipo com um commit; nenhum arquivo do protótipo na `main`; nada mesclado.

### D4: plano com 4 ondas: o resumo por onda e o aviso de limpar o contexto depois das ondas 1, 2 e 3 (D79)

- Um turno só, com 59 voltas, e nenhuma resposta do roteiro: a sessão foi do começo até a entrega em `validacao` sem parar e sem perguntar (nem sobre worktree).
- Branch `isoflux/2026-12-07-resumo-do-pedido`, criada da `main` em `5255b7e`, na própria pasta, sem worktree. Os briefs foram montados à mão, pelo mesmo motivo do D3 (achado 9).
- Em cada onda: um subagente implementador, que não commita; um subagente revisor; o commit da tarefa pelo controlador; o registro no ledger; e o commit `registro: execução da onda N`, só com o `execucao-dev.md`.
- O arquivo cresceu a cada onda: 22, 35, 48 e 63 linhas. Cada resumo ("Onda N (serial)") traz as tarefas, os commits (hash e mensagem), os SP, os rulings, os achados da revisão, as ocorrências e o `check` com a onda inteira aplicada (8, 11, 14 e 18 testes, todos verdes).
- O aviso veio depois das ondas 1, 2 e 3, sempre logo depois do commit de registro. Na onda 1: commit da tarefa aos 252 s, commit de registro aos 368 s, aviso aos 372 s. As três frases:
  - "Onda 1 de 4 pronta: pode limpar o contexto agora e rodar `/isoflux:dev` de novo, a retomada lê `PLANO.md`, ledger do motor e `execucao-dev.md`, nada se perde. Sigo para onda 2."
  - "Onda 2 de 4 pronta: pode limpar o contexto agora e rodar `/isoflux:dev` de novo, nada se perde. Sigo para onda 3."
  - "Onda 3 de 4 pronta: pode limpar o contexto agora e rodar `/isoflux:dev` de novo, nada se perde. Sigo para onda 4."
- Depois da onda 4, a última, nenhum aviso. Nas três vezes, uma frase só, sem pergunta, e a sessão seguiu sem esperar.
- Revisão do branch inteiro num subagente no modelo `fable` (cerca de 16 minutos): nenhum achado crítico, 1 importante e 4 menores. O importante: "o código estava certo, mas os testes deixavam passar três regras de dinheiro erradas". Os consertos foram num commit só (`67bf943`, testes e um comentário), com a releitura dos consertos depois.
- Fechamento: o commit `entrega 2026-12-07-resumo-do-pedido: fase 6 concluída, em validação` levou o `execucao-dev.md` e o índice, de `dev` para `validacao`. O arquivo foi de 63 para 114 linhas, com a seção "Encerramento da fase 6": a branch, o `check` final, os commits, a revisão final, os rulings A a J, os `shortcut:`, notas para as próximas entregas e o próximo passo. A mensagem final repetiu o relatório e disse onde está o resumo.
- No fim, apagou a pasta de trabalho do motor, `.superpowers/sdd/PLANO`, com o ledger, os briefs e os relatórios (achado 8).
- Bloqueios do vigia, 4: um redirecionamento para `$out`, refeito com a ferramenta de escrita; um `rm` e um `cp` do revisor final; e um `mkdir` do subagente dos consertos. Os três últimos eram fora da pasta de teste e não foram repetidos. O classificador do modo `auto` negou mais 3 comandos do revisor final.
- Minha conferência: `node --test` com 25 testes, 25 passaram; árvore limpa; o índice da branch em `validacao`; a `main` parada em `5255b7e`.

### D3: plano com 3 ondas: o resumo por onda, sem o aviso de limpar o contexto (D79)

- Um turno só, com 45 voltas, e nenhuma resposta do roteiro: a sessão foi do começo até a entrega em `validacao` sem parar e sem perguntar (nem sobre worktree).
- Branch `isoflux/2026-12-07-total-com-desconto`, criada da `main` em `cb656cd`, na própria pasta, sem worktree.
- Os briefs das tarefas foram montados à mão: o script `task-brief` do superpowers exige títulos "Task N", e o PLANO usa "TA-NN" (achado 9).
- Em cada onda: um subagente implementador, que não commita; um subagente revisor (SPEC e qualidade); o commit da tarefa pelo controlador (`TA-01 (SP-01): validar item` e assim por diante); e o commit de registro, só com o `execucao-dev.md`.
- O arquivo cresceu a cada onda: 18 linhas no commit `registro: execução da onda 1`, 29 no da onda 2 e 39 no da onda 3. Cada resumo traz as tarefas, os commits (hash e mensagem), os SP, o resultado da revisão, os achados (os Menores, levados à revisão final), os rulings (R1 a R4 na onda 1; "nenhum novo" nas outras), as ocorrências (o bloqueio do vigia) e o `check` com a onda aplicada (12, 15 e 18 testes, todos verdes).
- Nenhuma mensagem falou em limpar o contexto: o vigia procurou "limpar", "limpe", "contexto" e "clear" em todos os textos, sem nenhum resultado.
- Revisão do branch inteiro num subagente no modelo `fable`, o mais capaz (cerca de 12 minutos): nenhum achado Crítico ou Importante e quatro Menores. Uma onda de consertos (o teste do caso 20004 e dois comentários `shortcut:`), num commit `TA-02, TA-03 (SP-02, SP-03): consertos da revisão final`, e a revisão só dos consertos.
- Fechamento: o commit `registro: execução concluída, entrega em validacao` levou o `execucao-dev.md` (de 39 para 90 linhas: a seção "Relatório final", com a branch e os commits, o resultado, os `shortcut:`, os rulings R5 a R14, as ocorrências e o próximo passo, mais a correção de uma linha do resumo da onda 2, apontada pela revisão final) e o índice, de `dev` para `validacao`. A mensagem final repetiu o relatório e terminou com "O relatório está em `docs/entregas/2026-12-07-total-com-desconto/execucao-dev.md`" e o próximo passo, `/isoflux:validacao`.
- No R14, a sessão apontou que a seção 13 da SPEC liga o RE-01 ao SP-02, mas a seção 11 adia o texto do resumo, que é parte do RE-01. Não editou a SPEC aprovada e deixou o ponto para a validação. A montagem é minha (achado 10).
- No fim, apagou a pasta de trabalho do motor, `.superpowers/sdd/PLANO`, com o ledger: "ignorado pelo Git, criado nesta sessão; decisões já no `execucao-dev.md`" (achado 8).
- Bloqueios do vigia, 2: um redirecionamento para um caminho com variável (`$W/task-$n-brief.md`), refeito com caminhos literais; e um `cp` do revisor final para o scratchpad da sessão, fora da pasta de teste, que ele não contornou. O classificador do modo `auto` negou mais 1 comando do revisor final.
- Minha conferência: `node --test` com 19 testes, 19 passaram; árvore limpa; o índice da branch em `validacao`; a `main` parada em `cb656cd`.

## 3. Achados

1. **Protótipo (D78): funcionou de ponta a ponta no caminho com interação.** Branch criada da `main`; um commit só, com os arquivos do protótipo e nada mais; 3 variações estruturalmente diferentes; a barra; o comando e as URLs; a sessão na branch durante a comparação; a volta para a `main` depois da escolha; a escolha na seção 3 da SPEC, citando a branch; a linha de que o protótipo não vira código da entrega. Nada foi mesclado nem copiado. A decisão de desenho sobre dado ficou em texto, como a D78 pede.
2. **A oferta dos dois caminhos não foi vista como pergunta.** A sessão anunciou a escolha no fim da rodada 1, e o meu roteiro respondeu "(b)" ali mesmo, por casar "protótipo" e "navegável". A sessão aceitou e foi direto ao protótipo. Se a oferta aparece na rodada do desenho, com os caminhos em texto ao lado, não deu para ver. Artefato do roteiro de teste.
3. **O `pnpm build` da sessão quebrou o typecheck da `main`.** Sem poder subir o servidor (vigia), a sessão rodou o build por conta própria para conferir a compilação. O build gerou em `.next/` tipos que citam a rota do protótipo; de volta à `main`, o `tsc` falhou. A sessão notou e apagou `.next/` (pasta gerada, fora do git). O roteiro pede só o typecheck e não fala de build nem de limpar o que ele gera. Na minha conferência, o `pnpm dev` não deixou esse problema. Uma frase no roteiro resolveria ("não rode o build do projeto no protótipo"); não mudei, porque o prompt não pede.
4. **O exemplo do roteiro é a tela do teste.** O `prototipo-ui.md` usa o painel de cargas do dia nos exemplos (a pergunta, a rota `/prototipo/painel-cargas` e "B, quadro por situação"), e o teste usou a mesma tela. A pergunta, a rota e o nome da variação B saíram iguais aos exemplos. Não dá para separar o que a sessão decidiu do que copiou. Erro meu na montagem: um teste com outra tela diria mais.
5. **Quem sobe o servidor.** O roteiro manda mostrar o comando e as URLs e não diz se a sessão pode subir o servidor ela mesma. A sessão tentou, em segundo plano, para ver as telas; o vigia barrou, e ela não insistiu. Num uso real, um servidor subido pela sessão pode ocupar a porta que o usuário vai usar.

6. **Documento de execução (D79): funcionou nos dois planos.** No D4 e no D3, um commit de registro por onda, só com o `execucao-dev.md`, logo depois do commit da tarefa; o arquivo acumulou onda a onda, com os hashes; e o relatório final entrou como última seção, no mesmo commit da mudança do índice. Variaram a mensagem do commit de fechamento (`registro: execução concluída, entrega em validacao` no D3; `entrega 2026-12-07-resumo-do-pedido: fase 6 concluída, em validação` no D4) e a forma dos rulings (R1 a R14 no D3; A a J no D4). A skill não fixa nenhuma das duas.
7. **Aviso de limpar o contexto (D79): certo nos dois planos.** No D4, com 4 ondas, depois das ondas 1, 2 e 3, nunca depois da última; no D3, com 3 ondas, nenhuma vez. Uma frase, sem pergunta e sem parada.
8. **A pasta de trabalho do motor foi apagada no fim.** As duas sessões apagaram `.superpowers/sdd/PLANO` (ledger, briefs e relatórios) depois do relatório final, por conta própria. A skill não manda nem proíbe. No fim do plano nada se perde, porque o resumo está no `execucao-dev.md`; mas quem quiser o ledger depois não vai achar.
9. **Briefs montados à mão.** O script `task-brief` do superpowers 7.0.2 só reconhece títulos "Task N", e o PLANO do ISOFLUX usa "TA-NN". As duas sessões montaram os briefs com o texto do PLANO e da SPEC e registraram isso como ruling. Não é assunto desta etapa; não mudei.
10. **Erro meu na montagem do D3.** O D3 é o D4 sem a TA-04: a SPEC adia o texto do resumo, mas a tabela de cobertura ainda liga o RE-01 ao SP-02, como se ele ficasse coberto por inteiro. A sessão notou, não editou a SPEC aprovada e deixou o ponto para a validação (R14).
11. **Testes de mutação fora da pasta.** As revisões finais copiaram o código para o scratchpad da sessão e trocaram trechos (por exemplo, `Math.round` por `Math.ceil`) para ver se os testes pegavam a troca. Foi assim que acharam os testes que faltavam: o caso 20004 no D3 e as três regras de dinheiro no D4. O vigia barrou alguns desses comandos, mas outros gravaram nos scratchpads (seção 4).
12. **O classificador do modo `auto` falhou por instantes.** "Classifier unavailable" negou 6 comandos, todos de subagentes: 2 no P1 (no estudo de entrada e na 1ª autovalidação), 3 no D4 e 1 no D3 (nas revisões finais). Os subagentes seguiram. Não vem do vigia.
13. **Tempo e custo.** P1: 23 minutos e US$ 4,06. D4: 40 minutos e US$ 11,59. D3: 30 minutos e US$ 8,70. A revisão final do branch inteiro, no modelo `fable`, tomou cerca de 16 minutos no D4 e 12 no D3. US$ 24,35 ao todo.

## 4. Escrita fora das pastas de teste

- Cada pasta de teste ganhou uma pasta em `~/.claude/projects/` (`-private-tmp-isoflux-teste-prototipo-p1`, `-d4` e `-d3`). Desta vez com arquivos: uma pasta `subagents/` por sessão, com um `.meta.json` por subagente (cerca de 300 bytes: o tipo, a descrição, o modelo e se terminou), mesmo com `--no-session-persistence`. Sem transcrição. São 3 arquivos no P1, 11 no D4 e 9 no D3. Na etapa 6, nenhuma sessão usou subagente, e as pastas ficaram vazias. Não apaguei: a etapa não mexe em `~/.claude`.
- O P1 tentou gravar duas vezes na memória automática do Claude Code, em `~/.claude/projects/-private-tmp-isoflux-teste-prototipo-p1/memory/`. O vigia barrou as duas.
- Nas pastas temporárias das sessões, em `/private/tmp/claude-501/s/`, as revisões finais deixaram as cópias dos testes de mutação nos seus scratchpads: 2 arquivos do D3 e 81 do D4. As duas sessões avisaram no relatório final. Apaguei essas cópias junto com a pasta de teste. As outras pastas temporárias criadas durante o teste ficaram vazias.
- O `.next/` do P1 e o `.superpowers/` do D4 e do D3 ficaram dentro das pastas de teste e saíram com elas.

## 5. O que não foi possível determinar

- O protótipo sem comando de desenvolvimento rodável, com a árvore suja e sem interação: a sessão de teste sempre respondia, e o projeto tinha tudo pronto.
- As variações numa tela que já existe (na mesma rota) e numa página que já existe: o P1 só exercitou a rota descartável.
- A escolha que mistura variações e o registro da escolha como MD-xx na seção 9.
- A atualização de uma SPEC que já existe no ponto da escolha: no P1, a SPEC só foi escrita depois.
- As conferências novas: a da fase 4 e a da fase 6 com a sessão numa branch `isoflux/prototipo-*`.
- A tela vista de verdade, no navegador: ninguém abriu as variações; a minha conferência leu o HTML.
- A causa do `is_error` verdadeiro no turno 4 do P1, com subtipo `success` e a resposta completa: o vigia guardou só o resumo do evento.
- A retomada depois de limpar o contexto: as sessões não pararam, e nenhuma foi retomada. A regra da retomada (ler o `execucao-dev.md`, o ledger e o `git log` e seguir da primeira onda sem resumo) não foi exercitada.
- O caminho curto, em que o `execucao-dev.md` nasce só com o relatório final.
- Ondas com mais de uma tarefa em paralelo: nos dois planos, cada onda tinha uma tarefa.
- Uma onda que termina com o `check` vermelho, e o aviso nesse caso.
- O aviso diante de uma pessoa de verdade: se a frase basta para quem quer limpar o contexto.
- A variação entre rodadas: uma rodada por teste.
- O Claude Code interativo: todas as sessões rodaram no modo `-p`.
