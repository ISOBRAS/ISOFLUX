#!/usr/bin/env node
// H1 SessionStart: entrega o contexto do projeto no início da sessão. Falhou em qualquer ponto: sai 0 em silêncio.
import { readFileSync, readdirSync, existsSync } from "node:fs";
try {
  const linha = (f, re) => {
    try { const m = readFileSync(f, "utf8").match(re); return m ? m[0].trim() : null; } catch { return null; }
  };
  const partes = [];
  partes.push("## Contexto do projeto (ISOFLUX)");
  if (existsSync(".isoflux.json")) {
    try { const j = JSON.parse(readFileSync(".isoflux.json", "utf8"));
      partes.push(`- Projeto ISOFLUX ${j.isoflux ?? "?"}, perfil ${j.perfil ?? "?"}.`); } catch {}
  }
  for (const [f, rot] of [["PRODUCT.md","PRODUCT"],["SPEC.md","SPEC"],["PLANO.md","PLANO"]]) {
    const s = linha(f, /- Situação: *.+/);
    if (s) partes.push(`- ${rot}: ${s.replace("- Situação: ", "")}`);
  }
  if (existsSync("docs")) {
    try { const notas = readdirSync("docs").filter(n => n.endsWith(".md")).slice(0, 15);
      if (notas.length) partes.push(`- Vault (docs/): ${notas.join(", ")}`); } catch {}
  }
  partes.push(existsSync("graphify-out")
    ? "- Grafo: graphify-out/ presente. Consulte-o ao estudar impacto."
    : "- Grafo: ausente. Para estudo de impacto: npx graphify extract . --code-only --no-cluster");
  partes.push("- Regras: nada toca a main; o harness do projeto (.claude/ e .isoflux.json) não se altera; o comando check é a verdade.");
  process.stdout.write(partes.join("\n") + "\n");
} catch {}
process.exit(0);
