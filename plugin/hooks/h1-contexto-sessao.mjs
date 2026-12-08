#!/usr/bin/env bun
// H1 SessionStart: entrega o contexto do projeto no início da sessão. Falhou em qualquer ponto: sai 0 em silêncio.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import path from "node:path";
// D90: verificação rápida, só presença no PATH (nada roda). A checagem completa é o /isoflux:requisitos.
// O bun não entra na lista: quem confere é o invólucro do hooks.json, que avisa no lugar deste script (D93).
const noPath = (nome) => (process.env.PATH ?? "").split(path.delimiter).some(d => d && existsSync(path.join(d, nome)));
const requisitosFaltando = () => ["git", "uv", "python3", "graphify"].filter(n => !noPath(n));
try {
  let evento = null;
  try { if (!process.stdin.isTTY) evento = JSON.parse(readFileSync(0, "utf8") || "null"); } catch {}
  // A pasta da sessão vem do evento; sem ele, a do projeto ou a atual.
  const dir = (evento && typeof evento.cwd === "string" && evento.cwd) || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const em = (...p) => path.join(dir, ...p);
  const linha = (f, re) => {
    try { const m = readFileSync(em(f), "utf8").match(re); return m ? m[0].trim() : null; } catch { return null; }
  };
  const partes = [];
  partes.push("## Contexto do projeto (ISOFLUX)");
  if (existsSync(em(".isoflux.json"))) {
    try { const j = JSON.parse(readFileSync(em(".isoflux.json"), "utf8"));
      partes.push(`- Projeto ISOFLUX ${j.isoflux ?? "?"}, perfil ${j.perfil ?? "?"}.`); } catch {}
  }
  const produto = linha("PRODUCT.md", /- Situação: *.+/);
  if (produto) partes.push(`- PRODUCT: ${produto.replace("- Situação: ", "")}`);
  try {
    // Entrega ativa (D57): linha da tabela "## Entregas" do índice com situação diferente de publicada e cancelada.
    const indice = readFileSync(em("docs", "entregas", "README.md"), "utf8");
    const secao = indice.split(/^## /m).find(s => /^Entregas\s*$/.test(s.split("\n")[0])) ?? "";
    const ativas = secao.split("\n")
      .filter(l => l.trim().startsWith("|"))
      .map(l => l.split("|").slice(1, -1).map(c => c.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "").trim()))
      .filter(c => c.length >= 3 && c[0] && c[0].toLowerCase() !== "pasta" && !/^:?-+:?$/.test(c[0]))
      .filter(c => !/^(publicada|cancelada)$/i.test(c[2]))
      .map(c => `${c[0]} (${c[2] || "?"})`);
    partes.push(`- Entregas ativas (docs/entregas/): ${ativas.length ? ativas.join(", ") : "nenhuma"}`);
  } catch {}
  if (existsSync(em("docs"))) {
    try { const notas = readdirSync(em("docs")).filter(n => n.endsWith(".md")).slice(0, 15);
      if (notas.length) partes.push(`- Vault (docs/): ${notas.join(", ")}`); } catch {}
  }
  partes.push(existsSync(em("graphify-out"))
    ? "- Grafo: graphify-out/ presente. Consulte-o ao estudar impacto."
    : "- Grafo: ausente. Para estudo de impacto: GRAPHIFY_NO_AUTO_REFRESH=1 graphify extract . --code-only --no-cluster");
  partes.push("- Regras: nada toca a main; o harness do projeto (.claude/ e .isoflux.json) não se altera; o comando check é a verdade.");
  const faltas = requisitosFaltando();
  if (faltas.length) partes.push(`- Requisitos: falta ${faltas.join(", ")}. Veja como instalar com /isoflux:requisitos.`);
  // D94: o vault é a pasta vault/ do projeto, a mesma que o servidor MCP recebe (${CLAUDE_PROJECT_DIR}/vault).
  const vault = path.join(process.env.CLAUDE_PROJECT_DIR || dir, "vault");
  let vaultOk = false;
  try { vaultOk = statSync(vault).isDirectory(); } catch {}
  if (!vaultOk) partes.push(`- Vault: falta a pasta ${vault}, e sem ela o servidor MCP do Obsidian não sobe. Sessão aberta numa subpasta: abra o Claude Code na raiz do projeto. Projeto novo: a base cria (/isoflux:base). Outro projeto: na raiz, mkdir vault && touch vault/.gitkeep, commite e reconecte o servidor obsidian em /mcp.`);
  process.stdout.write(partes.join("\n") + "\n");
} catch {}
process.exit(0);
