# Perfil: projeto novo independente

## Stack (decisão D2)

Next.js (App Router), TypeScript, Tailwind, ESLint, Vitest, Drizzle com PostgreSQL, Zod, Pino. Sem Biome. Sem meta de cobertura de testes.

## Fonte da base, com revisão fixada (decisão D27)

- Repositório: https://github.com/soumatheusgomes/vibe-coding-toolkit
- Revisão: 7ef68dd7b00ddfc5cd464458855e4ab66dd2128f (2026-11-08)

Obtenha assim: clone em pasta temporária FORA do projeto e rode `git checkout 7ef68dd7b00ddfc5cd464458855e4ab66dd2128f`. Nunca use a main do dia. Todos os arquivos lidos vêm dessa revisão.

## Receita

Siga o bloco "Prompt" de `docs/prompts/11-next-project-bootstrap.md` do toolkit, lendo também `docs/04-project-bootstrap.md`, `docs/06-project-defaults.md` e `templates/README.md` da mesma revisão.

## Adaptações do ISOFLUX (valem sobre a receita)

1. O `PRODUCT.md` do ISOFLUX já existe, está revisado e é a fonte da descrição do produto. Não gere outro a partir do template do toolkit, não o reformate e não o sobrescreva. Onde a receita usar o PRODUCT.md, use o nosso.
2. Não instale Biome e não adote meta de cobertura de testes.
3. Não instale hooks de git nem travas automáticas. Essa decisão é da fase 6.
4. O passo de skills externas (vercel-labs) e integrações opcionais (Sentry, Context7, Graphify): instale só o que não exige conta, serviço pago ou autorização que o usuário não deu. O que ficar de fora entra no relatório como pendência, não como falha.
5. Crie `.github/workflows/check.yml` com o conteúdo abaixo, trocando as linhas de pnpm por `npm ci` e `npm run check` se o projeto usar npm. Ele fica inativo até o projeto ter hospedagem.
6. Grave `.isoflux.json` na raiz conforme o modelo abaixo, preenchendo a versão do ISOFLUX a partir de `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json`.
7. Copie os três hooks de `${CLAUDE_PLUGIN_ROOT}/skills/base/hooks/` para `.claude/hooks/` do projeto e crie `.claude/settings.json` com o conteúdo de `settings-hooks.json` (se já existir um settings.json no projeto, mescle a chave "hooks" sem apagar o resto). Os hooks H1 e H3 liberam em qualquer erro; o H2 bloqueia push para a main e alteração do harness.
8. Crie `src/lib/env.ts` validando as variáveis de ambiente com Zod na partida (NODE_ENV, PORT, DATABASE_URL e as demais que a receita usar; config errada derruba na partida com mensagem clara) e um `.env.example` documentando cada variável, sem valores reais. Todo acesso a variável de ambiente no código passa pelo `env` validado, nunca por process.env direto.

## Arquivo de CI

```yaml
name: check
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: corepack enable
      - run: pnpm install --frozen-lockfile
      - run: pnpm run check
```

## Modelo do .isoflux.json

```json
{
  "isoflux": "<versão do plugin>",
  "perfil": "novo-independente",
  "toolkit": {
    "repositorio": "https://github.com/soumatheusgomes/vibe-coding-toolkit",
    "revisao": "7ef68dd7b00ddfc5cd464458855e4ab66dd2128f"
  },
  "criado_em": "<AAAA-MM-DD>"
}
```
