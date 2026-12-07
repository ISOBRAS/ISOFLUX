#!/usr/bin/env bun
// H3 PostToolUse (Edit|Write|MultiEdit): formata o arquivo editado e roda o lint rápido só nele.
// Conveniência: qualquer falha sai 0 em silêncio. O check por tarefa continua sendo o gate.
// Usa só o prettier e o eslint instalados no projeto, pelo arquivo JS do pacote, sem npx (D85).
// Sem eles (fases 1 a 3b, antes da base), não faz nada.
// Roda em bun (D93), pelo invólucro do hooks.json. Os dois rodam no mesmo bun, sem o bunfig.toml e o .env
// do projeto, que o bun leria sozinho e o node não: assim o resultado é o mesmo de quando rodavam em node.
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
let ev = null;
try { ev = JSON.parse(readFileSync(0, "utf8") || "null"); } catch {}
if (!ev || typeof ev !== "object") process.exit(0);
const f = String(ev.tool_input?.file_path ?? "");
const ext = f.split(".").pop()?.toLowerCase() ?? "";
if (!existsSync(f)) process.exit(0);
// Onde a sessão está (worktree incluída) e a raiz do projeto, onde fica o node_modules que o worktree não tem.
const dirSessao = (typeof ev.cwd === "string" && ev.cwd) || process.env.CLAUDE_PROJECT_DIR || process.cwd();
const raizProjeto = process.env.CLAUDE_PROJECT_DIR || dirSessao;
const entradaDoPacote = (pacote) => {
  for (const d of [dirSessao, raizProjeto]) {
    try {
      const dir = path.join(d, "node_modules", pacote);
      const pj = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
      const rel = typeof pj.bin === "string" ? pj.bin : pj.bin?.[pacote];
      if (rel) return path.join(dir, rel);
    } catch {}
  }
  return null;
};
const opcoes = { cwd: dirSessao, windowsHide: true };
const isolado = process.versions.bun ? ["--no-env-file", "--config=/dev/null"] : [];
try {
  const prettier = entradaDoPacote("prettier");
  if (prettier && ["js","jsx","ts","tsx","json","css","md"].includes(ext))
    execFileSync(process.execPath, [...isolado, prettier, "--write", f], { ...opcoes, timeout: 15000, stdio: "ignore" });
} catch {}
try {
  const eslint = entradaDoPacote("eslint");
  if (eslint && ["js","jsx","ts","tsx"].includes(ext)) {
    const out = execFileSync(process.execPath, [...isolado, eslint, "--no-color", f], { ...opcoes, timeout: 30000 }).toString();
    if (out.trim()) process.stderr.write(out.split("\n").slice(0, 20).join("\n") + "\n");
  }
} catch (e) {
  const out = (e.stdout ?? "").toString();
  if (out.trim()) process.stderr.write(out.split("\n").slice(0, 20).join("\n") + "\n");
}
process.exit(0);
