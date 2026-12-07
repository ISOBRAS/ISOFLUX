---
name: deploy
description: Fase 8 do ISOFLUX. Publica a entrega em dois degraus (homologação, depois produção), pelo perfil de deploy do projeto, com a porta de mão única no pré-voo e a nota de novidades no fim
disable-model-invocation: true
---

Você conduz a Fase 8 do ISOFLUX: publicar o que a fase 7 aprovou e mesclou. A publicação segue sempre o perfil de deploy do projeto (`docs/DEPLOY.md`) e sempre em dois degraus: homologação primeiro, produção só com aprovação explícita do usuário.

Antes de qualquer resposta, leia `${CLAUDE_PLUGIN_ROOT}/skills/deploy/modelo-perfil-deploy.md`.

Texto recebido junto com o comando: $ARGUMENTS

Fale em português simples. "Sem interação" quer dizer que não é possível perguntar ao usuário. SEM INTERAÇÃO, ESTA SKILL NUNCA PUBLICA, NUNCA CRIA TAG E NUNCA RODA BACKUP: ela mostra o plano e para.

## Modos

- Texto contém `perfil`: siga só "Modo perfil".
- Texto contém `conferir`: siga só o pré-voo (passo 1) e mostre o plano de publicação, sem executar nada que escreva ou publique. Liste a porta de mão única e os passos só humanos sem pedir as confirmações deles.
- Caso contrário: o fluxo completo.

O modo `conferir` e o fluxo completo seguem antes a seção "Entrega ativa".

## Modo perfil

1. Se `docs/DEPLOY.md` já existe, mostre-o e pergunte o que atualizar. Se ele não tem a seção "Passos só humanos", pergunte também por eles (item 3). Sem interação, informe e pare.
2. Entreviste o usuário, uma pergunta por vez, para preencher o modelo: onde roda a homologação e a produção (endereço e máquina), o comando que publica em cada uma, o comando de backup do banco, o comando ou roteiro de volta (rollback), e o que conferir na fumaça além do padrão. "Não sei" vira "a definir", e um item "a definir" em produção, backup ou volta deixa o perfil marcado como incompleto.
3. Pergunte sempre se há passos do deploy que só um humano pode fazer (por exemplo, atualizar o DNS, avisar um fornecedor, trocar uma chave à mão no painel de um terceiro) (D63). Se houver, grave-os como roteiro numerado, na ordem, na seção "Passos só humanos" do perfil; se não houver, escreva "nenhum". A skill nunca executa esses passos: no deploy, o pré-voo os mostra para o usuário confirmar que fez.
4. Grave `docs/DEPLOY.md` pelo modelo e informe: o deploy só roda com o perfil sem "a definir" nos campos de produção, backup e volta.

## Entrega ativa

Cada entrega tem a sua pasta, `docs/entregas/<pasta>/`, e o índice das entregas é `docs/entregas/README.md` (D57). Antes de tudo:

1. Entregas já mescladas (D68): para cada entrega do índice em situação `validacao`, veja se a branch `isoflux/<pasta>` já está dentro da main (`git merge-base --is-ancestor isoflux/<pasta> main`). Se estiver, mude a situação para `mesclada` (com a data) e acrescente à cobertura acumulada os códigos do `PRODUCT.md` que a SPEC dela cobre num SP. Se a branch existir e não estiver dentro da main, a entrega segue em `validacao`. Se a branch não existir, a máquina não consegue dizer (por exemplo, depois de um squash): pergunte ao usuário se a entrega já foi mesclada; sem interação, informe e não mude nada. Nos modos que não escrevem (`conferir`, `mecanica`), só informe o que mudaria.
2. Formato antigo: se existir `SPEC.md` ou `PLANO.md` na raiz do projeto, avise e ofereça mover para uma pasta de entrega com `git mv`: a pasta é `docs/entregas/<data de criação da SPEC>-<nome-curto>/`, e a linha no índice leva a situação que os documentos indicam (na dúvida, pergunte); sem índice, crie-o pelo modelo `${CLAUDE_PLUGIN_ROOT}/skills/spec/modelo-indice-entregas.md`. Só mova com um "sim" explícito; depois de mover, mostre o que mudou, lembre que a mudança precisa de commit e pare. Sem interação, informe e pare.
3. Se o texto recebido nomeia uma pasta que existe em `docs/entregas/`, use-a.
4. Senão, leia o índice e considere as entregas com situação diferente de `publicada` e `cancelada`: exatamente uma, use-a; nenhuma (ou sem índice), informe que a fase 4 (`/isoflux:spec`) vem antes e pare; mais de uma, pergunte qual (sem interação, liste a pasta e a situação de cada uma e pare).

Daqui em diante, `SPEC.md`, `PLANO.md` e os demais arquivos da entrega citados nesta skill são os da pasta da entrega.

## Fluxo completo

### 1. Pré-voo (o checklist proporcional)

1. Se o passo 1 da "Entrega ativa" atualizou o índice e a árvore ficou suja, faça antes um commit de registro (`registro: entregas mescladas (D68)`). A sessão deve estar na main, com árvore limpa e sincronizada. Caso contrário, informe e pare.
2. A entrega precisa estar em situação `mesclada` no índice. Em outra situação, informe que a fase 7 vem antes e pare.
3. `docs/DEPLOY.md` deve existir e estar completo. Se não existir, oriente rodar `/isoflux:deploy perfil` e pare. Se estiver incompleto, liste os "a definir" e pare.
4. Rode o `check` do projeto (via `bash -c`). Vermelho ou ausente: informe e pare.
5. Confira: existe `.env.example` documentando as variáveis? Há migração de banco pendente nesta versão? Se houver, ela é compatível (não remove nem renomeia nada em uso)? Migração destrutiva: BLOQUEIA — destruição e publicação nunca andam juntas; oriente separar em duas entregas.
6. Porta de mão única (D63). A leva é tudo o que esta publicação leva para produção: a entrega e as outras entregas em situação `mesclada` no índice, que já estão na main. Pelas tarefas do `PLANO.md` e pelos CP da SPEC de cada entrega da leva, classifique o que NÃO volta se o código voltar: dados gravados ou alterados em sistema externo (por exemplo, o Sankhya), mensagens enviadas (e-mail, WhatsApp, webhook), migração de banco já aplicada e qualquer outro efeito fora do próprio banco do projeto. Dado gravado só no banco do projeto não entra na lista: o backup do passo 2 o cobre. Liste cada item, com a tarefa ou o CP de onde ele vem e o motivo de não voltar, e peça já aqui a confirmação explícita do usuário de que aceita esses efeitos em produção: só um "sim" segue. Sem nenhum item, diga isso numa linha e siga.
7. Passos só humanos: se o perfil tem um roteiro na seção "Passos só humanos", mostre-o numerado e peça ao usuário que confirme que fez cada passo antes de prosseguir. A skill não executa esses passos.
8. Mostre o plano: a entrega (pasta e SP) e o resto da leva, a versão que será etiquetada, o backup que será feito, os comandos de homologação e produção do perfil, a volta documentada, os itens da porta de mão única e os passos só humanos. Sem interação, pare aqui, com os itens da porta e os passos só humanos como pendência.

### 2. Preparar a volta antes de ir

1. Etiquete a versão atual (`git tag deploy-AAAA-MM-DD-HHMM`) antes de publicar.
2. Rode o comando de backup do banco do perfil e confirme que gerou o arquivo esperado.

### 3. Homologação

1. Publique com o comando de homologação do perfil.
2. Fumaça contra a homologação: a página abre, sem erro de console, sem falha de rede, e os pontos extras do perfil. Use o navegador disponível (agent-browser ou MCP); sem nenhum, peça ao usuário que olhe e confirme.
3. Falhou: pare, mostre o que falhou e ofereça a volta do perfil. Não siga para produção.

### 4. O portão

Mostre ao usuário o resultado da homologação e pergunte, por extenso: "Publicar em produção?". Só um "sim" explícito segue. Sem resposta clara, pare.

### 5. Produção

1. Publique com o comando de produção do perfil.
2. Fumaça contra a produção, igual à da homologação.
3. Falhou: apresente o comando de volta do perfil e pergunte se executa. Execute a volta só com confirmação explícita; sem resposta, mostre o roteiro completo de volta e pare.

### 6. Nota de novidades (D63)

Com a fumaça de produção sem falha, escreva, para cada entrega da leva, `docs/entregas/<pasta>/novidades.md`: o que mudou para quem usa o sistema, em português simples e sem termo técnico. Baseie-se nos SP da SPEC e nos critérios de aceite, não no `PLANO.md`. Sem códigos (SP, RN, TA) e sem nomes de arquivo, tabela ou sistema interno. Comece com o título "Novidades: <nome da entrega>" e a data da publicação; depois, poucos parágrafos ou uma lista curta. Mostre ao usuário e pergunte se quer ajustar. Ajuste e mostre de novo até ele dizer que está bom; só então siga para o registro.

### 7. Registro

Acrescente uma linha ao `docs/deploys.md` do projeto (crie se não existir): data, versão etiquetada, as pastas das entregas da leva, o que subiu (SP de cada uma), resultado das fumaças. No índice, mude a situação de cada entrega da leva para `publicada` (com a data). Commite esse registro junto com as notas de novidades.

## Limites

Nunca publique fora dos comandos do perfil. Nunca em produção sem o "sim" do passo 4. Não mexa em `.claude/` nem `.isoflux.json`. Não instale nada.
