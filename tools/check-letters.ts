// Checks core/items.json: required fields, unique ids, answer among choices, and the spread of
// correct letters. Usage: bun tools/check-letters.ts
// Exits 1 if any non-MF letter is outside 20–30%, a field is missing, an id repeats,
// or an answer is not one of the item's choices.
const path = new URL("../core/items.json", import.meta.url).pathname;
const items: any[] = JSON.parse(await Bun.file(path).text());
const FIELDS = ["id", "skill", "section", "stem", "choices", "answer", "why", "source", "origin"];
const L = ["A", "B", "C", "D"];
const errors: string[] = [];
const seen = new Set<string>();
for (const it of items) {
  for (const f of FIELDS) if (it[f] === undefined || it[f] === null || it[f] === "") errors.push(`${it.id ?? "?"}: missing ${f}`);
  if (seen.has(it.id)) errors.push(`duplicate id ${it.id}`);
  seen.add(it.id);
  const ch = it.choices ?? {};
  for (const l of L) if (typeof ch[l] !== "string" || !ch[l].trim()) errors.push(`${it.id}: choice ${l} missing`);
  if (Object.keys(ch).some(k => !L.includes(k))) errors.push(`${it.id}: extra choice keys`);
  if (!L.includes(it.answer) || !(it.answer in ch)) errors.push(`${it.id}: answer ${it.answer} not among choices`);
  if (new Set(Object.values(ch)).size !== Object.keys(ch).length) errors.push(`${it.id}: two choices are identical`);
}
function dist(group: any[]) {
  const n = group.length;
  const c: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const it of group) if (it.answer in c) c[it.answer]++;
  return { n, c, pct: Object.fromEntries(L.map(l => [l, n ? (100 * c[l]) / n : 0])) as Record<string, number> };
}
const show = (name: string, d: ReturnType<typeof dist>) =>
  console.log(`${name.padEnd(8)} n=${String(d.n).padStart(3)}  ` + L.map(l => `${l} ${String(d.c[l]).padStart(3)} (${d.pct[l].toFixed(1)}%)`).join("  "));
const all = dist(items), mf = dist(items.filter(i => i.origin === "mock-final")), non = dist(items.filter(i => i.origin !== "mock-final"));
show("overall", all); show("MF", mf); show("non-MF", non);
for (const l of L) if (non.pct[l] < 20 || non.pct[l] > 30) errors.push(`non-MF letter ${l} at ${non.pct[l].toFixed(1)}% (allowed 20–30%)`);
const bySkill: Record<string, Record<string, number>> = {};
for (const it of items) { const s = (bySkill[it.skill] ??= { total: 0 }); s.total++; s[it.origin] = (s[it.origin] ?? 0) + 1; }
console.log("\nper skill:");
for (const k of Object.keys(bySkill).sort()) {
  const s = bySkill[k];
  console.log(`  ${k}  ${String(s.total).padStart(3)}   mock-final ${s["mock-final"] ?? 0}, course ${s.course ?? 0}, generated ${s.generated ?? 0}`);
}
const byOrigin: Record<string, number> = {};
for (const it of items) byOrigin[it.origin] = (byOrigin[it.origin] ?? 0) + 1;
console.log("per origin:", JSON.stringify(byOrigin), " total", items.length);
if (errors.length) { console.log("\nERRORS:\n" + errors.join("\n")); process.exit(1); }
console.log("\nOK: all fields present, ids unique, answers valid, non-MF letters within 20–30%.");
