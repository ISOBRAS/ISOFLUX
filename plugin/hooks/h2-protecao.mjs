#!/usr/bin/env node
// H2 PreToolUse (Bash e Edit|Write|MultiEdit): bloqueia push para main/master e alteração do harness do projeto.
// Bloqueio (exit 2) só em acerto positivo; qualquer dúvida ou erro de leitura: libera (exit 0).
import { readFileSync, existsSync } from "node:fs";
let ev = null;
try { ev = JSON.parse(readFileSync(0, "utf8") || "null"); } catch {}
if (!ev || typeof ev !== "object") process.exit(0);
const tool = ev.tool_name ?? "";
const inp = ev.tool_input ?? {};
const barra = (msg) => { process.stderr.write(`[isoflux] bloqueado: ${msg}\n`); process.exit(2); };
try {
  if (tool === "Bash") {
    const c = String(inp.command ?? "");
    if (/git\s+[^\n]*push/.test(c) && /\b(main|master)\b/.test(c))
      barra("push para a main/master. O merge é do Gabriel, na fase 7 (D40/P7).");
    if (/git\s+[^\n]*push\s+[^\n]*--force/.test(c))
      barra("push --force. Não é permitido em projetos ISOFLUX.");
    if (/\brm\b[^\n]*(\.claude|\.isoflux\.json)/.test(c))
      barra("remoção de arquivos do harness (.claude/ ou .isoflux.json).");
  }
  if (tool === "Edit" || tool === "Write" || tool === "MultiEdit") {
    const f = String(inp.file_path ?? "");
    // Criar o .isoflux.json que ainda não existe é passo da base (o hook roda desde a fase 1, D89), não alteração.
    const criaIsoflux = tool === "Write" && /(^|\/)\.isoflux\.json$/.test(f) && !existsSync(f);
    if (!criaIsoflux && (/(^|\/)\.claude(\/|$)/.test(f) || /\.isoflux\.json$/.test(f)))
      barra(`edição de ${f}: o harness do projeto não se altera pela sessão.`);
  }
} catch {}
process.exit(0);
