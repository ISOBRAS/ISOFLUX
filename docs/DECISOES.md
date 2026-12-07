# Decisões do ISOFLUX

## Aprovadas

| Nº | Data | Decisão |
|---|---|---|
| D1 | 2026-11-17 | Regras e verificações moram no repositório de cada projeto. O plugin instala e conduz. O CI é a autoridade final. |
| D2 | 2026-11-17 | Stack padrão: a do vibe-coding-toolkit (Next.js App Router, TypeScript, Tailwind, ESLint, Vitest, Drizzle com PostgreSQL, Zod, Pino). A lista fica fixada e versionada no ISOFLUX. |
| D3 | 2026-11-17 | Documento de produto único: `PRODUCT.md`, com seções fixas. |
| D4 | 2026-11-17 | Projeto de referência para o caminho de projeto existente: Portal do Representante. |
| D5 | 2026-11-18 | Arquitetura em três camadas: plugin no Claude Code, repositório do projeto, CI. |
| D6 | 2026-11-18 | Escopo inicial: uso só pelo Gabriel, só no Claude Code, para projetos novos e existentes. |
| D7 | 2026-11-18 | Modo de trabalho: o chat orquestra e valida, o Claude Code executa, o Gabriel decide. |
| D8 | 2026-11-18 | Roteiro de construção em etapas 0 a 10. Substituída pela D10. |
| D9 | 2026-11-18 | Nome ISOFLUX. Repositório em `development/isoflux`, já em formato de plugin, carregado de pasta local durante a construção. |
| D10 | 2026-11-19 | O fluxo de 8 fases do Gabriel é a espinha do ISOFLUX (ver `ROTEIRO.md`). Substitui o roteiro da D8. |
| D11 | 2026-11-19 | Método por fase: estudar o que o vibe-coding-toolkit e o ECC dizem, juntar o melhor, o Gabriel decide, plano, construção, validação e registro. |
| D12 | 2026-11-19 | Fase 1: skill `/isoflux:demanda`, com entrevista de 7 perguntas e ficha padronizada. Vale para projeto novo ou módulo novo; ajuste pequeno pula a fase 1. |
| D13 | 2026-11-19 | Na ficha, a IA dá opinião com motivo. A decisão de prosseguir é do Gabriel com o gestor. |
| D14 | 2026-11-19 | A ficha é mostrada na conversa e salva como `DEMANDA-<nome>.md` na pasta onde o Claude Code estiver aberto. O Gabriel cria a pasta do projeto e leva a ficha. Não há pasta central de demandas. |
| D15 | 2026-11-19 | O roteiro de perguntas e o modelo da ficha ficam em arquivos separados da skill, para outros canais reaproveitarem. |
| D16 | 2026-11-19 | Fase 2: o mapeamento é feito pessoalmente pelo Gabriel no setor. A skill `/isoflux:mapeamento` só prepara o roteiro de visita, a partir da ficha da demanda. |
| D17 | 2026-11-19 | O desenho do fluxo é feito à mão pelo Gabriel (no Excalidraw, por exemplo). A IA não desenha. |
| D18 | 2026-11-19 | A formalização das anotações e do desenho é a fase 3. Depois de formalizado e revisado, o brainstorming do superpowers lê tudo e conduz a geração da SPEC na fase 4. |
| D19 | 2026-11-19 | A base técnica do projeto nasce na fase 3, depois do `PRODUCT.md` e antes da SPEC e do plano. |
| D20 | 2026-11-19 | Três tipos de projeto, cada um com um perfil: projeto novo independente (perfil do vibe-coding-toolkit, com a stack da D2); módulo novo da Central Isobras (perfil da Central: mesma stack, mesmo login e mesma estrutura dos módulos existentes); mudança em sistema existente (sem base nova, preserva o que há). |
| D21 | 2026-11-19 | A fase 3 é dividida em 3a (formalização: `PRODUCT.md`, `README.md` e `docs/origem`) e 3b (base técnica por perfil). |
| D22 | 2026-11-19 | O `PRODUCT.md` segue as regras de escrita do ISOFLUX: código em todo item, origem de toda afirmação, cada fato em um lugar só, glossário e regra de negócio em formato fixo. A SPEC da fase 4 cita os códigos. |
| D23 | 2026-11-19 | A pasta do projeto é criada pelo Gabriel quando a demanda é aprovada, e as skills rodam dentro dela. O material bruto fica em `docs/origem` e não é editado. |
| D24 | 2026-11-19 | O desenho do fluxo chega em dois arquivos: o `.excalidraw` e a imagem exportada. |
| D25 | 2026-11-19 | O `PRODUCT.md` nasce como rascunho. Só o Gabriel o marca como revisado, por `/isoflux:formalizacao revisar`. A fase 4 só aceita documento revisado. |
| D26 | 2026-11-19 | O roteiro de visita cabe em uma página: no máximo dois itens por bloco, com uma pergunta por item. |
| D27 | 2026-11-23 | A base técnica vem da receita do vibe-coding-toolkit em revisão fixada. Revisão inicial: `7ef68dd7b00ddfc5cd464458855e4ab66dd2128f` (2026-11-08). Trocar de revisão é decisão do Gabriel, após estudo do que mudou. |
| D28 | 2026-11-23 | Verificação do projeto: o comando `check` do toolkit, sem mudanças, sem meta de cobertura e sem Biome. Busca de segredos e revisão do que mudou entram na fase 7. Travas automáticas são decisão da fase 6. |
| D29 | 2026-11-23 | Todo projeto novo nasce com o arquivo de CI que roda o `check`, inativo até haver hospedagem (P8). |
| D30 | 2026-11-23 | A fase 3b é a skill `/isoflux:base`. O projeto grava `.isoflux.json` com a versão do ISOFLUX, o perfil e a revisão do toolkit usada. |
| D31 | 2026-11-23 | Regras de escrita ajustadas: códigos EV e GL; conclusão montada de duas falas é suposição; regra de negócio sempre nomeia um papel (PA). |
| D32 | 2026-11-23 | A SPEC é o arquivo `SPEC.md` na raiz do projeto, no formato ISOFLUX (modelo próprio, códigos TL/ET/SP/DT, regras de escrita da D22). Nasce rascunho; só o Gabriel aprova, por `/isoflux:spec aprovar`. A fase 5 só aceita SPEC aprovada. (caminho revisto pela D57) |
| D33 | 2026-11-23 | A fase 4 é conduzida pelo brainstorming do superpowers, acionado por `/isoflux:spec`, que declara as preferências do ISOFLUX (lugar, formato, códigos). A fase termina na SPEC aprovada, sem emendar no writing-plans. Versão do superpowers na construção: 7.0.2. |
| D34 | 2026-11-23 | Cobertura obrigatória: toda RN e RE do `PRODUCT.md` aparece na SPEC citada em um SP ou na seção "Fora desta entrega", e a conferência roda antes da aprovação. |
| D35 | 2026-11-23 | `/isoflux:spec rascunho` gera a SPEC rascunho direto do `PRODUCT.md`, sem acionar o brainstorming. Serve para teste e para primeira versão rápida; a conversa e a aprovação continuam obrigatórias. |
| D36 | 2026-11-24 | O plano é o arquivo `PLANO.md` na raiz, formato ISOFLUX (tarefas TA-xx citando os SP, passos teste-primeiro). Nasce rascunho; só o Gabriel aprova, por `/isoflux:plano aprovar`. A fase 6 só aceita plano aprovado. (caminho revisto pela D57) |
| D37 | 2026-11-24 | A fase 5 é conduzida pelo writing-plans do superpowers, acionado por `/isoflux:plano`, que declara as preferências do ISOFLUX. Termina no plano aprovado, sem executar; o método de execução fica só registrado e é decidido na fase 6. Modo `rascunho` gera direto da SPEC, sem o writing-plans. |
| D38 | 2026-11-24 | Toda tarefa carrega as etiquetas Arquivos, Recursos e Depende-de, e as ondas seguem a regra do vibe-coding-toolkit: só rodam juntas tarefas com arquivos disjuntos, recursos independentes e sem dependência. Na dúvida, serial. Executores não commitam; o controlador commita uma tarefa por vez. |
| D39 | 2026-11-24 | Cobertura do plano: todo SP da SPEC aparece numa TA ou em "Fora deste plano", conferido antes da aprovação. |
| D40 | 2026-11-26 | Governança das referências: o vibe-coding-toolkit é o padrão; o ECC entra onde a validação do orquestrador mostrar vantagem concreta. |
| D41 | 2026-11-26 | Base de conhecimento: o vault é a pasta `docs/` do projeto, aberta no Obsidian; o Graphify dá as relações de impacto do código. O estudo (vault + grafo + código) acontece uma vez, na entrada da fase 4, antes da SPEC; a gravação de volta (nota de decisão + grafo regenerado) é da fase 7. Vault e grafo previnem; tipos, testes e validação detectam. Resolve P5. (caminho revisto pela D57) |
| D42 | 2026-11-26 | Hooks de projeto, instalados pela base: H1 (início de sessão, entrega o contexto), H2 (bloqueia push para a main, push --force e alteração do harness do projeto), H3 (pós-edição, formata e linta o arquivo tocado). H1 e H3 liberam em erro; H2 bloqueia só em acerto positivo. A verdade continua no check e no CI (D1). |
| D43 | 2026-11-26 | A fase 6 tem dois caminhos, escolhidos na aprovação do plano (seção 8): motor completo (subagente novo + revisor por tarefa + revisão final no modelo mais forte) e caminho curto inline (uma sessão, revisão final). A régua: subagente só quando há proteção de contexto, paralelismo real ou especialização genuína. O plano ordena por fatias verticais finas. Regras do executor: nunca acumular estado quebrado (valida a cada arquivo) e, na main com árvore suja, parar e perguntar. |
| D44 | 2026-11-26 | Ponytail (nível full) e caveman ficam ativos nos projetos ISOFLUX, registrados no AGENTS.md de cada projeto. Comentários `shortcut:` viram insumo da nota de decisão da fase 7. |
| D45 | 2026-11-26 | A fase 6 é a skill `/isoflux:dev`: conferências de entrada (plano e SPEC aprovados, git limpo fora da main, check presente), caminho escolhido na seção 8 do plano ou por argumento, preferências do ISOFLUX sobre o motor do superpowers (ondas da D38 com commits do controlador, check por tarefa via `bash -c`, sem merge nem push). O modo `conferir` faz o pré-voo sem executar. |
| D46 | 2026-11-26 | Fase 7 = `/isoflux:validacao`. QA de navegador nas 4 fases do ECC com veredicto (SHIP / SHIP COM AJUSTES / NÃO SHIP / INCONCLUSIVO), via agent-browser ou MCP, só leitura, credencial de teste, nunca produção. Completo na primeira entrega; incremental (fumaça + fluxos tocados) nas seguintes. |
| D47 | 2026-11-26 | Validação deixa um teste: todo fluxo aprovado vira teste E2E no repositório e roda no CI. Resolve P6. |
| D48 | 2026-11-26 | Busca de segredos (bloqueante) e revisão do diff do conjunto rodam antes da validação do Gabriel. Fecha a parte da D28 reservada à fase 7. |
| D49 | 2026-11-26 | Nota de decisão no vault (`docs/decisoes/`) e grafo regenerado são condição de "pronto" da fase 7. Fecha o lado de gravação da D41. (caminho revisto pela D57) |
| D50 | 2026-11-26 | Merge pelo menu de 3 opções (mesclar local / subir e abrir PR / deixar), executado só após escolha explícita do Gabriel. Mecanismo da P7. |
| D51 | 2026-11-26 | Validação por entrega, ou por fatia vertical quando o plano fatiar; nunca por tarefa ou onda. Por tarefa valida o check e o revisor (fase 6); por onda, nada além dos commits do controlador. |
| D52 | 2026-11-26 | A busca da fase 7 cobre a diferença final e cada commit da branch. Achado em qualquer ponto do histórico bloqueia; a orientação é trocar o valor exposto e reescrever o histórico antes do merge. |
| D53 | 2026-11-26 | Fase 8 = `/isoflux:deploy`, sempre em dois degraus: homologação com fumaça, aprovação explícita do Gabriel, produção com fumaça. Sem interação, a skill nunca publica, etiqueta ou faz backup: mostra o plano e para. |
| D54 | 2026-11-26 | Pré-voo obrigatório: main limpa, check verde, variáveis documentadas, migração compatível (destrutiva bloqueia e separa em duas entregas), versão etiquetada e backup do banco antes de publicar. A volta fica documentada e pronta no perfil. |
| D55 | 2026-11-26 | Perfil de deploy por projeto em `docs/DEPLOY.md`, criado por entrevista (`/isoflux:deploy perfil`). O deploy só roda com produção, backup e volta sem "a definir". |
| D56 | 2026-11-26 | Projetos novos nascem com as variáveis de ambiente validadas na partida (Zod, `src/lib/env.ts`) e `.env.example` documentado. |
| D57 | 2026-12-04 | Cada entrega tem a sua pasta, `docs/entregas/AAAA-MM-DD-nome-curto/` (data de criação da SPEC; nome em minúsculas com hífens), com `SPEC.md`, `PLANO.md`, `nota-decisao.md` e `validacao/`. Revê D32 e D36 (que punham SPEC e PLANO na raiz). `docs/entregas/README.md` é o índice. `docs/deploys.md` continua global. |
| D58 | 2026-12-04 | A SPEC ganha a seção "Desenho e costuras": formato dos módulos (entrada simples, regra escondida), onde o teste se encaixa e o tipo de cada dependência (interna, substituível local, externa de terceiro). Sistema externo, como o Sankhya, fica sempre atrás de uma porta com adaptador real e adaptador falso para teste. (etapa 2) |
| D59 | 2026-12-04 | A SPEC ganha a seção "Comportamentos protegidos" (o que não pode mudar: contratos, dados existentes, permissões). Em código sem teste, o plano começa por uma tarefa de teste de caracterização, que fixa o comportamento atual. (etapas 2 e 3) |
| D60 | 2026-12-04 | Caminho de correção de bug: `/isoflux:dev corrigir`. Primeiro um comando que fica vermelho com o bug, reduzir o caso, de 3 a 5 hipóteses com previsão, corrigir e deixar o teste de regressão; depois fase 7 em modo curto. (etapa 4) |
| D61 | 2026-12-04 | O perfil da base ganha duas regras de lint: proibir dependência circular e fronteira de integração (só a pasta da integração importa o cliente do sistema externo). (etapa 4) |
| D62 | 2026-12-04 | A revisão da fase 7 troca o revisor genérico por três lentes que a fase 6 não cobre: casos-limite, subtração e auditoria SP → teste, que inclui os comportamentos protegidos. Mais o `npm audit`. (etapa 5) (implementada na etapa 5) |
| D63 | 2026-12-04 | Fase 8: o pré-voo classifica o que não volta com a volta do código (dados gravados em sistema externo, mensagens enviadas, migração) e pede confirmação explícita; ao publicar, gera uma nota de novidades em português simples para quem usa; o modo perfil gera um roteiro guiado para os passos que só o usuário pode fazer. (etapa 6) (implementada na etapa 6) |
| D64 | 2026-12-04 | Conversa da fase 4: perguntas em rodadas, cada uma com resposta recomendada, profundidade calibrada pelo tamanho da demanda, e lote depois de 3 "como você recomendar". A SPEC passa por autovalidação (coerência e preservação) antes do portão; códigos nunca se reutilizam. Substitui o brainstorming. (etapa 2) |
| D65 | 2026-12-04 | Plano com fatia vertical e expandir/contrair para mudança larga, detectada pelo grafo; commit cita TA e SP; questionário assíncrono na fase 2; retro do ambiente ao fim da fase 7, que só propõe. (etapas 3, 5 e 6) (retro do ambiente implementado na etapa 5) (questionário assíncrono implementado na etapa 6) |
| D66 | 2026-12-04 | Os comandos do ISOFLUX são sempre disparados pelo usuário, mas as skills reconhecem a situação e redirecionam (por exemplo, um bug descrito em `/isoflux:spec` é encaminhado para `/isoflux:dev corrigir`). |
| D67 | 2026-12-04 | Os códigos TL, ET, SP, DT, CP, MD (na SPEC) e TA (no plano) têm numeração contínua no projeto inteiro e nunca se reutilizam. Para achar o próximo número, leia todas as `SPEC.md` e `PLANO.md` de `docs/entregas/`. O que já existe mantém o código: uma entrega que altera a tela TL-02 cita TL-02 e diz que altera. O mesmo vale para qualquer código (SP, módulo, tarefa): o que já existe mantém o código e leva a marca "(alterada)", nunca ganha um código novo. |
| D68 | 2026-12-04 | Uma entrega em `validacao` cuja branch `isoflux/<pasta>` já está dentro da main (`git merge-base --is-ancestor`) passa a `mesclada`, e a cobertura acumulada é atualizada. Quando a máquina não consegue detectar (branch ausente e não ancestral, por exemplo depois de squash), a skill pergunta ao usuário; sem interação, informa e não muda nada. |
| D69 | 2026-12-04 | Demanda que cria ou altera RN, RE, PA ou GL: a fase 4 mostra a mudança proposta no `PRODUCT.md` (código, texto, origem "dito") e só aplica com "sim" explícito, atualizando "Revisado em". Sem interação ou no modo rascunho, lista as propostas em "Perguntas em aberto" e não toca no `PRODUCT.md`. |
| D70 | 2026-12-05 | Código sem teste que a entrega vai alterar: a primeira tarefa do plano é um TA de teste de caracterização (técnica de Michael Feathers), que fixa o comportamento atual do trecho tocado, certo ou errado, citando o(s) CP da SPEC que ele garante. As tarefas de mudança vêm depois e dependem dela. Vale só para o código que as tarefas vão tocar, não para o projeto inteiro. |
| D71 | 2026-12-05 | Mudança que o grafo de impacto (ou, sem grafo, a leitura do código) mostra espalhada por muitos pontos (por exemplo, renomear algo usado em vários lugares): o plano organiza em três fases sucessivas — expandir (o novo convive com o velho), migrar (trocar os usos, aos poucos, um TA por grupo) e contrair (remover o velho, só depois de tudo migrado). O check fica verde ao final de cada TA, nas três fases. Fora desse caso, o plano segue como hoje. |
| D72 | 2026-12-05 | Toda tarefa do plano organiza seus passos em fatia vertical: cada passo de implementação entrega um pedaço do comportamento observável do SP (não "a camada de dados toda, depois a tela toda"). Ao fim de cada TA, pelo menos um critério de aceite do SP que ela cobre já é verificável de ponta a ponta. Nota: não vale para tarefa de "Fases da mudança" (D71): essas se provam por teste de convivência ou de remoção, não por critério de SP visível. |
| D73 | 2026-12-05 | A mensagem de commit de cada passo cita o TA e os SP que ele cobre, por exemplo "TA-03 (SP-02): nome do passo". |
| D74 | 2026-12-05 | Caminho de correção de bug: `/isoflux:dev corrigir`. Sem SPEC nem PLANO. Fases: 1) construir um comando (teste, script ou chamada) que fica vermelho exatamente com o bug descrito, mostrando a saída; 2) reduzir o caso ao mínimo que ainda fica vermelho; 3) levantar de 3 a 5 hipóteses, cada uma com uma previsão testável ("se for X, mudar Y faz o comando ficar verde"); mostrar a lista ao usuário antes de testar qualquer uma, exceto sem interação; 4) testar as hipóteses na ordem, uma mudança por vez; 5) corrigir e deixar o comando que ficou vermelho como teste de regressão no repositório, citando o bug no nome ou no comentário. Ao final, sugerir `/isoflux:validacao mecanica` (ou o modo que o usuário preferir) antes do merge. Sem um comando que fique vermelho com o bug, a skill para e pede mais informação (acesso, log, passo a passo de reprodução) em vez de teorizar. |
| D75 | 2026-12-05 | O perfil de projeto novo independente ganha duas regras de lint, adaptando o mecanismo `quality/no-direct-data-access` que o toolkit já usa para o banco: proibir dependência circular entre módulos (ferramenta que o toolkit já traz ou madge/eslint-plugin-import, o que a receita instalar com menos atrito) e fronteira de integração: só a pasta de integração de cada sistema externo (por exemplo `src/integracao/sankhya`) pode importar o cliente desse sistema; o resto do código importa só a porta que a integração expõe. |
| D76 | 2026-12-06 | Ajustes dos achados do teste da etapa 4 (dev): no `/isoflux:dev corrigir`, exemplo literal que não reproduz leva a procurar a menor variação com o mesmo sintoma e a perguntar se é esse o bug (sem interação, registra a suposição); cada hipótese é uma mudança atômica; o aviso de entrega aberta no mesmo código sai assim que os arquivos em comum aparecem, antes da fase 3, e de novo no relatório. No plano (D73), o commit da tarefa de caracterização cita o CP no lugar do SP: `TA-xx (CP-yy)`. |
| D77 | 2026-12-06 | Ajustes dos achados do teste da etapa 5 (validação): na lente de casos-limite, lacuna da SPEC (a SPEC não diz o que acontece na fronteira) aparece à parte e não baixa o veredicto por si; só defeito do código contra a SPEC conta. Entrega sem tela: o QA de navegador não se aplica, e o teste deixado é o automatizado que já prova os SP. A fase 7 não escolhe entrega pelo índice numa branch `isoflux/corrigir-*` (roda só segredos, `npm audit` e o fechamento), para numa branch de entrega fora de `validacao` (pergunta se segue) e para quando a branch não bate com a entrega aberta. |

## Pendentes

| Nº | Assunto | Fase em que será decidido |
|---|---|---|
| P1 | Projeto piloto | 1 a 3 |
| P2 | Critérios de sucesso do ecossistema | A definir |
| P3 | Conteúdo do comando de verificação | Resolvida pela D28 |
| P4 | Uso do Biome | Resolvida pela D28: sem Biome |
| P5 | Vault do Obsidian | Resolvida pela D41 |
| P6 | Papel do vault e do grafo frente aos testes; regra "validação deixa um teste" | Resolvida pelas D41 e D47 |
| P7 | Quem leva o código para a branch principal | Resolvida pelas D43 e D50 |
| P8 | Onde hospedar o ISOFLUX e os projetos. Recomendação registrada: GitHub privado, que acorda o CI (P21) | Em aberto, decisão do Gabriel, sem bloquear nada |
| P9 | Quais plugins e ferramentas ficam ligados em cada fase. Superpowers, ponytail, caveman, rtk e graphify fazem parte do vibe-coding-toolkit | Em cada fase |
| P10 | Licença e ícone do plugin, caso seja publicado | Depois |
| P11 | Sessão aberta em subpasta ignora o `.claude/settings.json` do projeto (ver `estudos/etapa-1-teste-isolamento.md`) | Quando houver configuração por projeto |
| P12 | Testar se o rtk esconde erro do check num projeto real; o caminho `bash -c` do piloto mitigou | Primeira execução real da fase 6 |
| P13 | Canal WhatsApp para a fase 1 | Depois |
| P14 | Ficha com identidade visual e papel timbrado | Depois |
| P15 | Estrutura da pasta do projeto depois da base técnica (a parte de documentos está na D23) | 3b |
| P16 | Acionamento do brainstorming e do writing-plans | Resolvida pelas D33 e D36 a D39 |
| P17 | Teste real das fases 1, 2 e 3a pelo Gabriel, com uma demanda de verdade, incluindo a conversa da formalização, a leitura de um desenho real e o modo revisar | Quando o Gabriel percorrer o fluxo |
| P19 | Perfil da Central Isobras: estudo só de leitura da Central e de um módulo pronto | 3b |
| P20 | Perfil de projeto novo independente | Resolvida pelas D27 a D30, condicionada ao piloto |
| P21 | Validar o CI de verdade quando houver hospedagem | Junto com a P8 |
| P22 | O superpowers se atualiza sozinho; testar a fase 4 quando a versão instalada passar da 7.0.2 | Contínua |
| P23 | spec-miner do ECC como peça do caminho de projeto existente | 9 |
| P24 | A receita da 3b instala a skill writing-guidelines, que busca regras na main do repositório de origem, sem versão fixa (achado do piloto) | Quando revisar a receita (D27) |
| P25 | Atualizar o Graphify da máquina (0.9.38 → atual); comando roda o Gabriel | Antes do primeiro uso real da fase 4 em projeto com grafo |
| P26 | Atualizar o agent-browser da máquina (0.27 → atual); comando roda o Gabriel | Antes do primeiro QA de navegador real |
| P27 | Linha de base de projeto existente do Wize (visão geral, arquitetura, convenções, dependências, pontos de risco) | 9, junto com a P23 |
