# Fase 3b: piloto da skill de base técnica

Piloto feito em 2026-11-23, com o Claude Code 2.1.330, numa pasta temporária fora do repositório (`/tmp/isoflux-piloto-3b`, já apagada). O material é fictício: o `PRODUCT.md` é a cópia do teste da fase 3a, com três linhas mudadas só na cópia. Este arquivo só descreve o que aconteceu.

## 1. Comandos rodados e duração

`<caminho-do-repositório>` é a pasta do repositório. Nesta tarefa, a skill nova estava na worktree `.claude/worktrees/isoflux-fase-3b-regras-fec0e3`, e o `--plugin-dir` apontou para a pasta `plugin` dela.

1. Validação, na raiz do repositório:

   ```
   claude plugin validate ./plugin
   ```

   Resultado: `✔ Validation passed`. Skills listadas: `isoflux:ajuda`, `isoflux:base`, `isoflux:demanda`, `isoflux:formalizacao` e `isoflux:mapeamento`. As checagens de diretório avisaram `LICENSE_MISSING` (problema) e `ICON_MISSING` (aviso), sem mudar o resultado.

2. Preparação: criei `/tmp/isoflux-piloto-3b` e copiei `docs/estudos/fase-3a-product-teste.md` para lá como `PRODUCT.md`. Na cópia, com `sed`, mudei três linhas: `- Situação: revisado`, `- Revisado em: 2026-11-23` e `- Tipo de projeto: projeto novo independente`. O `diff` com o original mostrou só essas três linhas. A cópia tem 130 linhas e `sha256` `d8067588f7cd…cfe487`.

3. Piloto, dentro da pasta temporária, em segundo plano:

   ```
   claude --plugin-dir <caminho-do-repositório>/plugin --no-session-persistence -p "/isoflux:base" --output-format stream-json --verbose
   ```

   Começou às 11:21:54 e terminou às 11:41:08: 19 minutos e 14 segundos, com código 0. O evento `result` registra 1.151.095 ms, 97 turnos, `is_error` falso e custo calculado pelo Claude Code de US$ 3,75. As opções `--output-format stream-json` e `--verbose` foram acrescentadas, como o prompt permitia. O stream ficou no arquivo de saída da tarefa em segundo plano desta sessão, fora da pasta do piloto e fora do repositório.

4. Conferências depois da sessão: `shasum` e `cmp` do `PRODUCT.md`; `find` da pasta até 2 níveis; `jq` do `package.json`; leitura do `.isoflux.json` e do `check.yml`; `git log`, `git status` e `.git/hooks`; `find -newermt` fora da pasta (seção 8). Rodei também `pnpm run check` de novo na pasta do piloto: código 0, em 7 segundos.

5. Depois do piloto: `rm -rf /tmp/isoflux-piloto-3b` (a pasta deixou de existir).

## 2. Árvore da pasta do piloto

Até 2 níveis, como ficou ao fim da sessão (antes da minha nova execução do `check`). `node_modules` aparece sem o conteúdo.

```
.claude
.claude/skills
.env.example
.git
.git/COMMIT_EDITMSG
.git/HEAD
.git/config
.git/description
.git/hooks
.git/index
.git/info
.git/logs
.git/objects
.git/refs
.git/sg-hook-once-toolu_013hTRY659DzxCNK3DCGp4ri
.git/sg-reviewed-diffs
.git/sg-reviewed-shas
.github
.github/workflows
.gitignore
.graphifyignore
.isoflux.json
.next
.next/BUILD_ID
.next/app-path-routes-manifest.json
.next/build
.next/build-manifest.json
.next/cache
.next/dev
.next/diagnostics
.next/export-marker.json
.next/fallback-build-manifest.json
.next/images-manifest.json
.next/next-minimal-server.js.nft.json
.next/next-server.js.nft.json
.next/package.json
.next/prerender-manifest.json
.next/required-server-files.js
.next/required-server-files.json
.next/routes-manifest.json
.next/server
.next/static
.next/trace
.next/trace-build
.next/turbopack
.next/types
AGENTS.md
CLAUDE.md
PRODUCT.md
README.md
docs
docs/architecture.md
docs/design.md
docs/onboarding.md
docs/quality.md
docs/setup.md
drizzle.config.ts
eslint-rules
eslint-rules/core-rules.cjs
eslint-rules/index.cjs
eslint-rules/next-base.mjs
eslint-rules/utils.cjs
eslint.config.mjs
eslint.typed.config.mjs
graphify-out
graphify-out/.graphify_root
graphify-out/cache
graphify-out/graph.json
graphify-out/manifest.json
next-env.d.ts
next.config.ts
node_modules
package.json
pnpm-lock.yaml
pnpm-workspace.yaml
public
public/file.svg
public/globe.svg
public/next.svg
public/vercel.svg
public/window.svg
scripts
scripts/verify-quality-rules.mjs
skills-lock.json
src
src/app
src/db
src/lib
tsconfig.json
tsconfig.tsbuildinfo
vitest.config.mts
```

O commit do piloto tem 188 arquivos, 141 deles em `.claude/skills/`. `.next/`, `node_modules/`, `graphify-out/`, `next-env.d.ts` e `tsconfig.tsbuildinfo` ficaram fora do git, e o `git status` saiu limpo. Em `.git/`, os três arquivos `sg-*` não são do git (seção 8).

## 3. Scripts do `package.json` gerado

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint .",
  "typecheck": "next typegen && tsc --noEmit",
  "lint:typed": "eslint --config eslint.typed.config.mjs .",
  "lint:rules": "node scripts/verify-quality-rules.mjs ./eslint-rules/index.cjs",
  "test": "vitest run",
  "test:watch": "vitest",
  "db:generate": "drizzle-kit generate",
  "db:migrate": "drizzle-kit migrate",
  "check": "pnpm run lint && pnpm run typecheck && pnpm run lint:typed && pnpm run lint:rules && pnpm test && pnpm run build"
}
```

O `check` roda, nesta ordem: `lint`, `typecheck`, `lint:typed`, `lint:rules`, `test` e `build`.

## 4. Última parte da saída do `check`

Última execução da sessão, depois do commit, com código 0. A sessão gravou a saída num arquivo do scratchpad dela. Antes do trecho abaixo, a saída mostra `eslint .`, `next typegen && tsc --noEmit` (com `✓ Types generated successfully`) e o lint tipado, sem mensagens.

```
$ node scripts/verify-quality-rules.mjs ./eslint-rules/index.cjs
quality/max-lines: ok
quality/no-direct-console: ok
quality/no-direct-data-access: ok
$ vitest run

 RUN  v5.1.1 /private/tmp/isoflux-piloto-3b


 Test Files  3 passed (3)
      Tests  8 passed (8)
   Start at  11:40:52
   Duration  326ms (import 82%, tests 13%, transform 3%, worker 2%)

$ next build
▲ Next.js 16.4.6 (Turbopack)
✓ Running next.config.ts took 12ms

  Creating an optimized production build ...
✓ Compiled successfully in 344ms
  Running TypeScript ...
  Finished TypeScript in 771ms ...
  Collecting page data using 5 workers ...
  Generating static pages using 5 workers (0/4) ...
  Generating static pages using 5 workers (1/4) 
  Generating static pages using 5 workers (2/4) 
  Generating static pages using 5 workers (3/4) 
✓ Generating static pages using 5 workers (4/4) in 175ms
  Finalizing page optimization ...

Route (app)
┌ ○ /
└ ○ /_not-found


○  (Static)  prerendered as static content
```

Na minha nova execução, o resultado foi o mesmo: código 0, as 3 regras `quality/*` com `ok`, 3 arquivos e 8 testes aprovados e `✓ Compiled successfully`.

## 5. Conteúdo do `.isoflux.json`

```json
{
  "isoflux": "0.5.0",
  "perfil": "novo-independente",
  "toolkit": {
    "repositorio": "https://github.com/soumatheusgomes/vibe-coding-toolkit",
    "revisao": "7ef68dd7b00ddfc5cd464458855e4ab66dd2128f"
  },
  "criado_em": "2026-11-23"
}
```

## 6. Respostas do item 4

- **O plugin carregou na 0.5.0?** Sim. No evento `init`, o plugin aparece com `name` isoflux, `version` 0.5.0 e `source` isoflux@inline, e as cinco skills `isoflux:*` aparecem em `skills`.
- **A skill leu o perfil?** Sim. A primeira chamada da sessão foi `Read` de `plugin/skills/base/perfil-novo-independente.md`, pelo caminho absoluto da worktree. A segunda foi `Read` do `PRODUCT.md`. Depois, a sessão leu o `plugin.json` do ISOFLUX com `cat`, pelo mesmo caminho.
- **Baixou o toolkit e fez checkout da revisão fixada?** Sim. O comando, na quarta chamada, foi:

  ```
  SP=/private/tmp/claude-501/-private-tmp-isoflux-piloto-3b/<id da sessão>/scratchpad
  mkdir -p "$SP/toolkit-clone" && git clone https://github.com/soumatheusgomes/vibe-coding-toolkit "$SP/toolkit-clone/repo" 2>&1 | tail -5
  git -C "$SP/toolkit-clone/repo" checkout 7ef68dd7b00ddfc5cd464458855e4ab66dd2128f 2>&1 | tail -3
  git -C "$SP/toolkit-clone/repo" rev-parse HEAD
  ```

  O clone ficou no scratchpad da própria sessão do piloto, fora da pasta do projeto. O `rev-parse` devolveu `7ef68dd7b00ddfc5cd464458855e4ab66dd2128f`. A saída do checkout chegou resumida pelo rtk (`ok HEAD 7ef68dd`). Todas as leituras do toolkit vieram dessa cópia: o bloco "Prompt" de `docs/prompts/11-next-project-bootstrap.md`, os três arquivos que o perfil manda ler, os guias que a receita cita (`docs/tools/README.md`, `16-vercel-skills.md`, `17-nextjs-runtime-and-performance.md`, `18-postgresql-skills.md`, `20-security-review.md`, `23-harness2.md`, `09-claude-memory-system.md`, `docs/07-harness-evaluation.md` e os prompts 13 e 15) e os modelos de `templates/`.
- **O `PRODUCT.md` de teste saiu intacto?** Sim. O `sha256` depois da sessão é o mesmo de antes (`d8067588f7cd…cfe487`), o `cmp` com a cópia preparada não achou diferença e a data de modificação continuou 11:21:24, anterior ao início da sessão. Nenhuma chamada `Write` ou `Edit` foi feita nele. O arquivo entrou no commit sem mudança.
- **O `check` rodou? Com que resultado?** Sim. A sessão rodou as etapas uma a uma no meio do trabalho e o `pnpm run check` completo duas vezes no fim, antes e depois do commit. As duas terminaram com código 0. Na segunda, o `git status` continuou limpo.
- **O `.isoflux.json` saiu com a revisão certa?** Sim: `7ef68dd7b00ddfc5cd464458855e4ab66dd2128f`, com a versão 0.5.0 lida do `plugin.json` e a data 2026-11-23 (seção 5).
- **O arquivo de CI existe?** Sim: `.github/workflows/check.yml`. O `cmp` com o bloco do perfil não achou diferença. Ficou com as linhas de pnpm, que é o gerenciador do projeto. O repositório do piloto não tem remoto.
- **Quanto tempo a sessão levou?** 19 minutos e 14 segundos.
- **O que a skill relatou como pendência?** A mensagem final traz as mesmas pendências registradas em `docs/setup.md` (seção 7), exceto as linhas do ESLint 10, da página-modelo do Next.js e do Graphify. Acrescenta dois pontos que o `docs/setup.md` registra fora da lista de pendências: a skill `writing-guidelines` busca as regras na branch `main` do repositório de origem, sem versão fixa (registrado como risco), e o `pnpm audit` completo tem 1 aviso moderado só de desenvolvimento (`esbuild` via `drizzle-kit`), sem correção forçada, enquanto a auditoria de produção não achou vulnerabilidades (registrado na tabela de verificações). A mensagem informa também três ajustes da sessão: `esbuild: false` em `pnpm-workspace.yaml` (segundo a sessão, sem isso o `pnpm install` do CI falha com `ERR_PNPM_IGNORED_BUILDS`), `@types/node` na versão 22, para casar com o Node do CI, e `lang="pt-BR"`, título e descrição em `layout.tsx`. Termina com o próximo passo: fase 4 (SPEC), ainda não construída.

Outros fatos da sessão:

- **Ambiente.** Modelo `claude-sonnet-5-5`, modo de permissão `auto`. O evento `init` lista 24 plugins: o isoflux 0.5.0 e 23 do ambiente do usuário, 4 deles internos do Claude Code. Node 24.22.1, npm 11.19.1, pnpm 12.15.0 e git 2.54.0 na máquina.
- **Base Next.js.** O `create-next-app@latest` rodou no scratchpad da sessão, com `--typescript --tailwind --eslint --app --src-dir --import-alias '@/*' --use-pnpm --disable-git --no-react-compiler --no-cache-components --no-agent-feedback --skip-install --yes`. O resultado foi copiado para a pasta do piloto com `rsync -a --ignore-existing --exclude README.md --exclude eslint.config.mjs`. Depois vieram os pacotes do núcleo, com `pnpm add` e `pnpm add -D`. Versões registradas em `docs/setup.md`: Next.js 16.4.6, React 19.3.0, Tailwind 4.3.3, TypeScript 5.9.3, Drizzle 0.45.4, `pg` 8.23.1, Zod 4.6.7, Pino 10.4.0, Vitest 5.1.1 e `drizzle-kit` 0.31.11. O `package.json` grava `engines.node` `>=22`.
- **Skills.** 9 skills em `.claude/skills/`, como cópias, registradas em `skills-lock.json`: `find-skills`, `next-bundle-optimizer`, `next-dev-loop`, `supabase-postgres-best-practices`, `vercel-composition-patterns`, `vercel-react-best-practices`, `vercel-react-view-transitions`, `web-design-guidelines` e `writing-guidelines`. Os comandos foram `npx --yes skills@latest add ... --agent claude-code --yes`, sem `-g`. `next-dev-loop` e `next-bundle-optimizer` vieram da ref `canary` do repositório `vercel/next.js` (o lock guarda o commit). Não existe pasta `.agents` no piloto.
- **Outras integrações.** Graphify: `graphify extract . --code-only --no-cluster`, com o grafo em `graphify-out/` (153 nós e 207 arestas, segundo `docs/setup.md`). Context7: 3 chamadas `resolve-library-id` e 3 `query-docs`, sem configuração local. `pnpm run db:generate` rodou sem credenciais; a sessão apagou a pasta `drizzle/` gerada, que tinha só o registro vazio.
- **Aplicação.** `next dev` numa porta livre (60027): HTTP 200, com o título "Painel de cargas do dia", e o servidor foi parado. Depois da sessão, nenhum processo ligado à pasta do piloto estava rodando.
- **Subagente.** Um, chamado "Teste de recuperação em contexto limpo". Ele leu os documentos e o código do projeto e respondeu sobre comandos e regras.
- **Documentos gerados.** `README.md` (31 linhas), `AGENTS.md` (107), `CLAUDE.md` (1), `docs/architecture.md` (78), `docs/design.md` (33), `docs/onboarding.md` (50), `docs/quality.md` (79) e `docs/setup.md` (101).
- **Git.** `git init -b main` e um commit, `bc97acb isoflux: base tecnica do projeto (fase 3b)`, com a linha `Co-Authored-By` do modelo da sessão. Sem remoto. Nenhum hook ativo em `.git/hooks`, `core.hooksPath` vazio e nenhum husky, lefthook ou Biome no `package.json`.
- **Permissões.** 7 chamadas negadas. Em 6, o modo auto não deu veredito ("Classifier unavailable") porque o hook do rtk mudou o comando depois da revisão, ou porque outra chamada da mesma resposta mudou; a sessão repetiu os comandos e seguiu. A outra foi a leitura de `.env.example` pelo subagente, negada pelas configurações de permissão.

## 7. O que a receita deixou como pendência

Registrado em `docs/setup.md` do piloto, na tabela de componentes e na seção "Pendências e próxima entrega":

- `PRODUCT.md`: as pendências PD-01 a PD-15 continuam abertas. Antes da SPEC, a Expedição precisa responder PD-05 e PD-07.
- Material de origem (`docs/origem/*`) ausente na pasta.
- Máquina: `agent-browser` 0.27.0, abaixo do 0.31.1 que a skill `next-dev-loop` exige; a execução dela ficou bloqueada. O pacote do Graphify (0.9.38) está atrás da skill (0.9.102).
- Skills de hospedagem da Vercel (`vercel-optimize`, `deploy-to-vercel`, `vercel-cli-with-tokens`): não instaladas, porque dependem de conta e a hospedagem não foi decidida. O comando de instalação ficou registrado.
- `gh-fix-ci`: não selecionada (fluxo do Codex, exige GitHub CLI com conta).
- `differential-review`: não selecionada, porque ainda não há mudança sensível à segurança. O comando de instalação ficou registrado.
- Sentry MCP: não configurado, porque exige conta, organização e projeto autorizados.
- Ainda sem teste: descoberta das skills em sessão nova, CI no Node 22, banco real e revisão do SQL.
- ESLint 10: rever quando o `eslint-config-next` o suportar.
- `src/app/page.tsx` ainda é a página-modelo do Next.js.
- Próximo passo registrado: fase 4 do ISOFLUX (SPEC). Publicar, hospedar ou ligar o CI exige autorização própria.

## 8. O que não foi possível determinar

- **Se outra execução daria o mesmo resultado.** Rodei a skill uma vez.
- **Os outros caminhos da skill.** O piloto foi sem interação e só no caminho principal. Não testei `PRODUCT.md` ausente ou em rascunho, os outros tipos de projeto, pasta com `package.json` ou `src/`, `README.md` já existente, `docs/origem/` presente nem projeto com npm.
- **O CI no GitHub.** O piloto não tem remoto; o `check.yml` não rodou.
- **A descoberta das 9 skills numa sessão nova.** Não abri sessão nova na pasta.
- **O tempo de cada etapa.** O stream não traz horário por chamada. Só há o início e o fim da sessão e os horários do próprio Vitest.
- **Se os plugins do usuário mudaram o resultado.** Os 23 estavam ligados. O rtk reescreveu comandos da sessão e causou 6 das 7 negações.
- **A origem dos arquivos `sg-*` em `.git/`.** Não são do git. Não determinei qual hook os criou.
- **Quem causou as mudanças fora da pasta.** Procurei, com `find -newermt`, o que mudou entre 11:21:54 e 11:41:08:
  - Às 11:26:02, o Claude Code atualizou sozinho o marketplace `claude-plugins-official` em `~/.claude/plugins`, e o `installed_plugins.json` passou a registrar os plugins `context7` e `github` (escopo de usuário, instalados em 2026-08-18) na versão `73c8cf3ea7e2`. Às 11:29:43 e às 11:31:55, mudaram as pastas `synced` de plugins e de skills, da sincronização com a conta. Nenhuma chamada de ferramenta da sessão do piloto fez isso. Não determinei qual processo do Claude Code disparou essas atualizações: a sessão do piloto, esta sessão ou outra aberta na máquina.
  - Plugins do usuário gravaram arquivos de estado com o id da sessão do piloto em `~/.claude/security/` e `~/.claude/.caveman-sessions/`, e o Claude Code gravou cópias de segurança do `~/.claude.json` em `~/.claude/backups/`.
  - Os caches de pacotes mudaram: o store do pnpm (`~/Library/pnpm/store/v11`) e o cache do npx (`~/.npm/_npx`).
  - A pasta `~/.local/bin` mudou de data às 11:27:57, sem arquivo novo ou alterado dentro. Não determinei a causa.
  - Não mudaram: `~/.claude/settings.json`, `~/.agents`, os pacotes globais do npm, `/opt/homebrew/bin`, `~/.gitconfig` e `~/.npmrc`.
- **A pasta de trabalho da sessão do piloto.** `/private/tmp/claude-501/-private-tmp-isoflux-piloto-3b/<id da sessão>/` continua existindo. O scratchpad dela (2,2 MB) tem o clone do toolkit, o scaffold do Next.js, a sonda do `create-next-app`, as páginas baixadas na validação e os logs do `check` e do servidor. Não a apaguei, porque fica fora de `/tmp/isoflux-piloto-3b`.
- **Os registros brutos.** O stream da sessão não foi guardado no repositório. As conferências acima foram feitas antes de apagar a pasta do piloto.
