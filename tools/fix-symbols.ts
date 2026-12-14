// The course PDFs draw the biconditional as two glyphs, "←" then "→".
// Files with that glyph get a -raw text copy (<name>.txt, glyphs adjacent, fixed here to "↔")
// plus a -layout copy (<name>.layout.txt, keeps table columns; there the two glyphs can sit on
// different lines, so read "←" as "↔"). Usage: bun tools/fix-symbols.ts
import { readdirSync, statSync } from "fs";
const root = new URL("../canvas/text/", import.meta.url).pathname;
function walk(d: string): string[] { return readdirSync(d).flatMap(f => { const p = d + "/" + f; return statSync(p).isDirectory() ? walk(p) : [p]; }); }
let fixed = 0, left: string[] = [];
for (const p of walk(root).filter(p => p.endsWith(".txt") && !p.endsWith(".layout.txt"))) {
  let t = await Bun.file(p).text();
  const b = t;
  t = t.replace(/←\s*→/g, "↔");
  if (t !== b) { fixed++; await Bun.write(p, t); }
  const n = (t.match(/←/g) || []).length; if (n) left.push(`${p.replace(root, "")}: ${n}`);
}
console.log({ filesFixed: fixed, filesWithLoneLeftArrow: left });
