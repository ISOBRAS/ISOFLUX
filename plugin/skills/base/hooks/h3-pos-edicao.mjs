#!/usr/bin/env node
// H3 PostToolUse (Edit|Write|MultiEdit): formata o arquivo editado e roda o lint rápido só nele.
// Conveniência: qualquer falha sai 0 em silêncio. O check por tarefa continua sendo o gate.
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
let ev = null;
try { ev = JSON.parse(readFileSync(0, "utf8") || "null"); } catch {}
if (!ev || typeof ev !== "object") process.exit(0);
const f = String(ev.tool_input?.file_path ?? "");
const ext = f.split(".").pop()?.toLowerCase() ?? "";
if (!existsSync(f)) process.exit(0);
try {
  if (["js","jsx","ts","tsx","json","css","md"].includes(ext))
    execFileSync("npx", ["--no-install", "prettier", "--write", f], { timeout: 15000, stdio: "ignore" });
} catch {}
try {
  if (["js","jsx","ts","tsx"].includes(ext)) {
    const out = execFileSync("npx", ["--no-install", "eslint", "--no-color", f], { timeout: 30000 }).toString();
    if (out.trim()) process.stderr.write(out.split("\n").slice(0, 20).join("\n") + "\n");
  }
} catch (e) {
  const out = (e.stdout ?? "").toString();
  if (out.trim()) process.stderr.write(out.split("\n").slice(0, 20).join("\n") + "\n");
}
process.exit(0);
