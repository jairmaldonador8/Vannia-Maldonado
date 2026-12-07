// Resolve hook para correr .ts con node --experimental-strip-types (alias @/ y sin extension).
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
function tryTs(base) {
  for (const c of [base + ".ts", path.join(base, "index.ts")]) if (existsSync(c)) return pathToFileURL(c).href;
  return null;
}
export async function resolve(spec, ctx, next) {
  if (spec.startsWith("@/")) {
    const u = tryTs(path.join(SRC, spec.slice(2)));
    if (u) return { url: u, shortCircuit: true };
  } else if (spec.startsWith(".") && ctx.parentURL?.startsWith("file:") && !path.extname(spec)) {
    const u = tryTs(path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec));
    if (u) return { url: u, shortCircuit: true };
  }
  return next(spec, ctx);
}
