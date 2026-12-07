# Protótipo de tela navegável (D78)

Este arquivo é seguido quando, na conversa da fase 4, o usuário escolhe decidir a aparência ou a interação de uma tela por um protótipo navegável, e não pelos caminhos descritos em texto. Ao terminar, volte para a conversa da skill no ponto em que parou.

Fale em português simples. "Sem interação" quer dizer que não é possível perguntar ao usuário.

O protótipo é código descartável que responde a uma pergunta só: como esta tela deve ser. Ele não é o começo da implementação.

## Regras que não mudam

1. O código do protótipo nunca é promovido direto: não é copiado, mesclado nem aproveitado como base da entrega. A implementação de verdade, com teste, acontece na fase 6, seguindo o plano.
2. A branch do protótipo nunca é mesclada. Fica como registro histórico, citada pela SPEC.
3. O protótipo nunca é feito na main. Mora numa branch própria, `isoflux/prototipo-<nome-curto>`, criada da main.
4. Sem teste, sem persistência real e sem polimento. Os dados ficam em memória, e ação que gravaria algo não faz nada.
5. Nada é instalado: o protótipo usa a stack e as bibliotecas que a base técnica já tem.

## 1. Conferir se dá para fazer

1. Comando de desenvolvimento rodável: o projeto tem `package.json` com o script `dev` (ou o equivalente da stack) e as dependências já instaladas (`node_modules`, ou o equivalente da stack). Sem isso, diga que o protótipo não dá neste projeto, apresente os caminhos em texto e volte à conversa.
2. Git: a pasta é um repositório e a árvore está limpa. Árvore suja (por exemplo, uma mudança no `PRODUCT.md` ainda sem commit): diga que o protótipo precisa da árvore limpa e ofereça duas saídas: o usuário guarda ou commita e você segue, ou a decisão fica nos caminhos em texto.
3. Anote a branch em que a sessão está. É para ela que você volta no fim.

## 2. A pergunta e a branch

1. Escreva a pergunta numa linha, com o número de variações e onde elas vão morar. Por exemplo: "Três variações do painel de cargas do dia, trocáveis por `?variant=`, na rota nova `/prototipo/painel-cargas`."
2. O nome curto sai da tela: duas a quatro palavras, minúsculas, sem acento, separadas por hífen. Crie a branch a partir da main: `git switch -c isoflux/prototipo-<nome-curto> main`. Se ela já existir, acrescente `-2`, `-3`.

## 3. Onde as variações moram

- A tela já existe: as variações ficam na mesma rota, escolhidas pelo parâmetro `?variant=`. A busca de dados, os parâmetros e o login da página continuam como estão; só a parte desenhada muda.
- Tela nova que cabe dentro de uma página que já existe (uma seção nova, um cartão novo, um passo novo de um fluxo): monte as variações dentro dessa página, do mesmo jeito. Uma tela perto do resto do sistema, com o cabeçalho e o menu de verdade, se julga melhor do que uma página vazia.
- Tela nova que não tem onde morar: uma rota descartável com a palavra `prototipo` no caminho, seguindo o jeito de criar rotas que o projeto já usa (por exemplo, `app/prototipo/<nome-curto>/page.tsx` num projeto Next.js com App Router). Não invente uma estrutura nova de pastas.

## 4. Gerar as variações

1. De 2 a 3 variações, cada uma um componente com nome claro (por exemplo, `VarianteA`, `VarianteB`, `VarianteC`), feito com os componentes e o jeito de estilizar que o projeto já usa.
2. As variações são estruturalmente diferentes: muda o layout, a hierarquia da informação ou a ação principal da tela. Variação que muda só cor ou texto não serve. Se duas saírem parecidas, refaça uma com outra estrutura (por exemplo, "sem grade de cartões").
3. Cada variação mostra o que a tela precisa mostrar pela conversa e pelo `PRODUCT.md`, com os nomes do glossário (GL). Pode compartilhar uma peça pequena, como um cabeçalho; não compartilhe o layout, que é o que está sendo comparado.
4. Dados: na tela que já existe, os dados reais que a página já busca. Na tela nova, dados fictícios em memória, no próprio arquivo do protótipo, parecidos com os do setor (por exemplo, 6 a 10 linhas, com casos normais e casos de exceção).

## 5. A barra para alternar

Um componente só, fixo no centro da parte de baixo da tela, visualmente diferente da página para não ser confundido com o desenho avaliado:

- Um botão para a variação anterior e outro para a seguinte, voltando ao começo depois da última.
- No meio, a letra da variação atual e um nome curto do que ela muda (por exemplo, "B, quadro por situação").
- Ao trocar, a URL muda o `?variant=` pelo roteador do framework, para que a escolha sobreviva ao recarregar e possa ser compartilhada. Sem `?variant=`, abre a variação A.

## 6. Conferir e registrar na branch

1. Rode o typecheck do projeto, se ele tiver um. Erro de tipo no protótipo se corrige antes de entregar.
2. Faça um commit na branch do protótipo, com os arquivos do protótipo e nada mais. Mensagem: `prototipo: <nome-curto>, <n> variações (descartável, nunca mesclar)`, e no corpo uma linha por variação com o que ela muda.

## 7. Entregar ao usuário

Mostre:

- A branch do protótipo.
- O comando para rodar (o script `dev` do projeto, pelo gerenciador do arquivo de trava: `bun run dev` com `bun.lock`, o padrão dos projetos novos (D93); `pnpm dev` com `pnpm-lock.yaml`; `npm run dev` com `package-lock.json`) e a URL local de cada variação (por exemplo, `http://localhost:3000/prototipo/painel-cargas?variant=B`).
- Uma linha por variação: o que ela muda.

A sessão fica na branch do protótipo enquanto o usuário compara, porque é ela que o comando roda. Pergunte qual variação ele prefere, ou se quer misturar partes delas (por exemplo, "o resumo do topo da A com a lista da C").

Sem interação: não escolha. Volte para a branch anotada na seção 1, liste as variações (a branch, o comando, as URLs e o que cada uma muda), diga que para ver é preciso `git switch isoflux/prototipo-<nome-curto>` e o comando de desenvolvimento, e que a conversa continua com `/isoflux:spec` depois da escolha. Pare.

## 8. Depois da escolha

1. Volte para a branch de trabalho da entrega, se ela já existir, ou para a branch anotada na seção 1 (em geral, a main). A branch do protótipo fica como está.
2. Registre a escolha e o motivo, como o usuário disse. Ela entra no resumo das decisões da conversa e, ao escrever a SPEC, vai para a seção 3 (Caminhos considerados) ou, quando a escolha define um módulo, para a seção 9 (Desenho e costuras), como MD-xx. O registro diz as variações comparadas, a escolhida (ou a mistura) e o motivo, e cita a branch do protótipo como referência, com a origem `dito: usuário, sobre o protótipo da branch isoflux/prototipo-<nome-curto>`. Se a SPEC já existe, atualize-a nesse ponto.
3. Volte para a conversa da skill. Lembre ao usuário, numa linha, que o protótipo não vira código da entrega: a tela de verdade é construída na fase 6, com teste, a partir do plano.

## 9. Limites

Valem os limites da skill, com uma exceção só: o código do protótipo e o commit dele, na branch `isoflux/prototipo-<nome-curto>`. Não faça merge, não faça push, não instale nada e não mexa em `.claude/` nem em `.isoflux.json`. Nenhum arquivo do protótipo fica na main nem na branch da entrega.

Roteiro adaptado da skill `prototype` (arquivo `UI.md`) de mattpocock/skills, revisão `e4d08bb`, licença MIT.
