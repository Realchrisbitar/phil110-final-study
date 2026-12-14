// Removes student-identifying fields from the raw Canvas API JSON in canvas/api.
// Usage: bun tools/scrub-json.ts
import { readdirSync } from "fs";
const dir = new URL("../canvas/api/", import.meta.url).pathname;
const DROP = new Set(["user_id", "grader_id", "enrollments", "submission", "permissions", "preview_url", "url", "user", "author"]);
const KEEP_AUTHOR_NAME = true;
function clean(v: any): any {
  if (Array.isArray(v)) return v.map(clean);
  if (v && typeof v === "object") {
    const o: any = {};
    for (const [k, x] of Object.entries(v)) {
      if (k === "author" && KEEP_AUTHOR_NAME && x && typeof x === "object") { o.author = { display_name: (x as any).display_name }; continue; }
      if (DROP.has(k)) continue;
      o[k] = clean(x);
    }
    return o;
  }
  return v;
}
for (const f of readdirSync(dir)) {
  if (!f.endsWith(".json")) continue;
  const p = dir + f;
  const j = await Bun.file(p).json();
  await Bun.write(p, JSON.stringify(clean(j), null, 1));
}
console.log("scrubbed", dir);
