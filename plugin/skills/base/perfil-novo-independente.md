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
9. Import circular proibido (D75): depois da receita, acrescente a regra `import/no-cycle` como erro (`"import/no-cycle": ["error", { ignoreExternal: true }]`) ao bloco `files: ["src/**/*.{ts,tsx}"]` que a receita cria no `eslint.config.mjs`. O plugin `import` (eslint-plugin-import) e o resolvedor de TypeScript já vêm registrados pelo `eslint-config-next`, que a receita instala: não instale nada para isso (nem madge, nem eslint-plugin-import-x). `ignoreExternal: true` deixa de fora os ciclos que só passam por pacotes do `node_modules`.
10. Fronteira de integração (D75): cada sistema externo mora numa pasta `src/integracao/<nome>/` (por exemplo, `src/integracao/sankhya/`). Só os arquivos dessa pasta importam o cliente do sistema: o módulo que fala com ele (por exemplo, `src/integracao/sankhya/cliente.ts`) e o pacote do fornecedor, se houver. O resto do projeto importa só a porta que a pasta exporta (`@/integracao/sankhya`, o `index.ts` dela, que não reexporta o cliente). A regra é a `no-direct-data-access` do toolkit, a mesma que a receita usa para o banco, registrada de novo sob uma chave própria por integração (`integracao-<nome>`): a mesma regra com duas configurações no mesmo arquivo exige chaves diferentes, senão um bloco substitui o outro e a proteção do banco some (o toolkit usa o mesmo truque com a chave `import-x-debt`). Faça um bloco para cada sistema externo que a seção 8 do `PRODUCT.md` ("Dados e sistemas") diz que o projeto chama; sem nenhum, não crie bloco agora. Registre as duas regras e a convenção da pasta em `docs/quality.md` (seção "Baseline rules"), para que a tarefa que criar uma pasta de integração depois acrescente o bloco dela pelo mesmo modelo. Cuidados:
   - Em `bindings`, liste os nomes que o cliente exporta. Import default e `* as` do módulo são barrados sempre; import nomeado, só dos nomes listados.
   - Importe o cliente sempre pelo apelido `@/`. A regra compara o texto exato do import, e um caminho relativo (`../`) não é pego: é o mesmo limite da regra do banco.
   - Arquivos de teste ficam fora da regra, como no banco.

Exemplo do `eslint.config.mjs` depois da receita (as linhas marcadas com `// D75` são as novas; o resto é o que a receita já escreve, encurtado):

```js
import { defineConfig } from "eslint/config";
import drizzle from "eslint-plugin-drizzle";
import base from "./eslint-rules/next-base.mjs";
import quality from "./eslint-rules/index.cjs"; // D75

export default defineConfig([
  ...base,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { drizzle },
    rules: {
      // ... regras da receita (no-direct-console, drizzle) ...
      "quality/no-direct-data-access": ["error", {
        modules: ["@/db", "@/db/index"], bindings: ["db", "getDb"],
        layers: ["/src/app/", "/src/components/"], extensions: [".tsx"],
      }],
      "import/no-cycle": ["error", { ignoreExternal: true }], // D75
    },
  },
  // D75: fronteira de integração do Sankhya. Um bloco destes por sistema externo.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/integracao/sankhya/**"],
    plugins: { "integracao-sankhya": quality },
    rules: {
      "integracao-sankhya/no-direct-data-access": ["error", {
        modules: ["@/integracao/sankhya/cliente"], bindings: ["clienteSankhya"],
        layers: ["/src/"],
      }],
    },
  },
]);
```

A mensagem de erro é a da regra do toolkit ("go through a repository or service instead"): aqui, o caminho certo é a porta da integração.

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
