// Recomputes the keyed answer of every item in core/items.json that carries a `check`.
// Usage: bun tools/verify-items.ts [--verbose]
//
// Notation: course symbols ¬ ∧ ∨ → ↔ ⊥ ∀ ∃, brackets ( ) [ ] { }.
// Names are lowercase a–v, variables w–z (Pitt ch. 21, H19). A capital letter followed by
// lowercase letters is an atomic sentence (P alone is a 0-place predicate, i.e. an SL letter).
//
// check = { kind: "sl" | "pl",
//           interps?: { NAME: Interp },          // named interpretations
//           domain?, ext?, names?,               // shorthand for interps.I
//           options: { A: Spec, B: Spec, C: Spec, D: Spec } }
// The item passes when the answer's Spec is true and the other three are false.
// Interp = { domain: number[], ext: { F: [1,3], R: [[1,2]], P: true }, names: { a: 1 } }
// Spec:
//   { true: f, in?: NAME|Interp }  { false: f, in? }   truth on one interpretation (default "I")
//   { counter: [premises[], conclusion], in? }         premises true and conclusion false there
//   { sat: f[] }  { entails: [premises[], conclusion] }  { equiv: [f, g] }
//   { taut: f }  { contra: f }  { contingent: f }      searched over every interpretation with
//                                                      domain size 1–3 (SL: every valuation)
//   { wff: f, arity?: {R:2} }  { closed: f, arity? }  { open: f, arity? }   syntax
//   { all: Spec[] }  { any: Spec[] }  { not: Spec }
// PL model searches are bounded (domains of size 1–3). A "not entailed / not equivalent /
// satisfiable" verdict comes with a witness and is exact; an "entailed / equivalent /
// unsatisfiable" verdict means no counterexample exists up to size 3.

type F =
  | { t: "atom"; p: string; terms: string[] }
  | { t: "bot" }
  | { t: "not"; a: F }
  | { t: "bin"; op: string; a: F; b: F }
  | { t: "q"; q: "∀" | "∃"; v: string; a: F };
type Interp = { domain: number[]; ext: Record<string, any>; names: Record<string, number> };

const isVar = (s: string) => /^[w-z][0-9]*$/.test(s);
const isName = (s: string) => /^[a-v][0-9]*$/.test(s);

type Tok = { k: "op"; v: string } | { k: "atom"; p: string; terms: string[] } | { k: "low"; v: string };
function tokenize(s: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if ("¬∧∨→↔∀∃⊥()[]{}".includes(ch)) { out.push({ k: "op", v: ch }); i++; continue; }
    if (/[A-Z]/.test(ch)) {
      let j = i + 1;
      while (j < s.length && /[0-9]/.test(s[j])) j++;
      const p = s.slice(i, j);
      const terms: string[] = [];
      while (j < s.length && /[a-z]/.test(s[j])) {
        let k = j + 1;
        while (k < s.length && /[0-9]/.test(s[k])) k++;
        terms.push(s.slice(j, k)); j = k;
      }
      out.push({ k: "atom", p, terms }); i = j; continue;
    }
    if (/[a-z]/.test(ch)) {
      let j = i + 1;
      while (j < s.length && /[0-9]/.test(s[j])) j++;
      out.push({ k: "low", v: s.slice(i, j) }); i = j; continue;
    }
    throw new Error(`unknown symbol '${ch}'`);
  }
  return out;
}
const CLOSE: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const BIN = ["∧", "∨", "→", "↔"];
export function parse(s: string): F {
  const toks = tokenize(s);
  let i = 0;
  const peek = () => toks[i];
  const isOp = (v: string) => { const t = peek(); return t && t.k === "op" && t.v === v; };
  function formula(): F {
    let left = unary();
    const t = peek();
    if (t && t.k === "op" && BIN.includes(t.v)) {
      const op = t.v; i++;
      left = { t: "bin", op, a: left, b: unary() };
      while (isOp(op) && (op === "∧" || op === "∨")) { i++; left = { t: "bin", op, a: left, b: unary() }; }
      const n = peek();
      if (n && n.k === "op" && BIN.includes(n.v)) throw new Error(`missing brackets around '${op}' and '${n.v}'`);
    }
    return left;
  }
  function unary(): F {
    const t = peek();
    if (!t) throw new Error("unexpected end");
    if (t.k === "op" && t.v === "¬") { i++; return { t: "not", a: unary() }; }
    if (t.k === "op" && t.v === "⊥") { i++; return { t: "bot" }; }
    if (t.k === "op" && (t.v === "∀" || t.v === "∃")) {
      i++;
      const v = peek();
      if (!v || v.k !== "low") throw new Error("quantifier without a variable");
      if (!isVar(v.v)) throw new Error(`'${v.v}' is a name, not a variable, so it cannot follow a quantifier`);
      i++;
      return { t: "q", q: t.v as "∀" | "∃", v: v.v, a: unary() };
    }
    if (t.k === "op" && CLOSE[t.v]) {
      i++;
      const f = formula();
      const c = peek();
      if (!c || c.k !== "op" || c.v !== CLOSE[t.v]) throw new Error(`expected '${CLOSE[t.v]}'`);
      i++; return f;
    }
    if (t.k === "atom") { i++; return { t: "atom", p: t.p, terms: t.terms }; }
    throw new Error(`unexpected '${t.k === "low" ? t.v : (t as any).v}'`);
  }
  const f = formula();
  if (i !== toks.length) throw new Error("extra symbols after the formula");
  return f;
}

function sig(f: F, preds: Map<string, number>, names: Set<string>) {
  switch (f.t) {
    case "atom": {
      const prev = preds.get(f.p);
      if (prev !== undefined && prev !== f.terms.length) throw new Error(`${f.p} used with ${prev} and ${f.terms.length} terms`);
      preds.set(f.p, f.terms.length);
      for (const x of f.terms) if (isName(x)) names.add(x);
      return;
    }
    case "bot": return;
    case "not": return sig(f.a, preds, names);
    case "bin": sig(f.a, preds, names); return sig(f.b, preds, names);
    case "q": return sig(f.a, preds, names);
  }
}
function freeVars(f: F, bound: Set<string> = new Set(), out: Set<string> = new Set()): Set<string> {
  switch (f.t) {
    case "atom": for (const x of f.terms) if (isVar(x) && !bound.has(x)) out.add(x); break;
    case "not": freeVars(f.a, bound, out); break;
    case "bin": freeVars(f.a, bound, out); freeVars(f.b, bound, out); break;
    case "q": freeVars(f.a, new Set([...bound, f.v]), out); break;
  }
  return out;
}

function holds(I: Interp, p: string, vals: number[]): boolean {
  const e = I.ext[p];
  if (vals.length === 0) return e === true;
  if (!Array.isArray(e)) return false;
  if (vals.length === 1) return e.some((x: any) => (Array.isArray(x) ? x[0] : x) === vals[0]);
  return e.some((tup: any) => Array.isArray(tup) && tup.length === vals.length && tup.every((x: number, k: number) => x === vals[k]));
}
function ev(f: F, I: Interp, env: Record<string, number> = {}): boolean {
  switch (f.t) {
    case "bot": return false;
    case "atom": {
      const vals = f.terms.map(x => {
        if (isVar(x)) { if (!(x in env)) throw new Error(`free variable ${x}`); return env[x]; }
        if (!(x in I.names)) throw new Error(`name ${x} has no referent`);
        return I.names[x];
      });
      return holds(I, f.p, vals);
    }
    case "not": return !ev(f.a, I, env);
    case "bin": {
      const a = ev(f.a, I, env), b = ev(f.b, I, env);
      return f.op === "∧" ? a && b : f.op === "∨" ? a || b : f.op === "→" ? !a || b : a === b;
    }
    case "q": {
      const test = (d: number) => ev(f.a, I, { ...env, [f.v]: d });
      return f.q === "∀" ? I.domain.every(test) : I.domain.some(test);
    }
  }
}

const MAX_MODELS = 3_000_000;
function* models(fs: F[], sl: boolean): Generator<Interp> {
  const preds = new Map<string, number>(); const names = new Set<string>();
  for (const f of fs) sig(f, preds, names);
  const P = [...preds.entries()], N = [...names];
  for (const n of sl ? [1] : [1, 2, 3]) {
    const domain = Array.from({ length: n }, (_, k) => k + 1);
    const tuplesFor = (ar: number): number[][] => ar === 0 ? [[]] : tuplesFor(ar - 1).flatMap(t => domain.map(d => [...t, d]));
    const choices = P.map(([, ar]) => { const tu = tuplesFor(ar); return 2 ** tu.length; });
    const total = choices.reduce((a, b) => a * b, 1) * n ** N.length;
    if (total > MAX_MODELS) continue;
    const tupleLists = P.map(([, ar]) => tuplesFor(ar));
    const idx = new Array(P.length).fill(0); const nm = new Array(N.length).fill(0);
    while (true) {
      const ext: Record<string, any> = {};
      P.forEach(([p, ar], k) => {
        if (ar === 0) { ext[p] = idx[k] === 1; return; }
        const sel = tupleLists[k].filter((_, b) => (idx[k] >> b) & 1);
        ext[p] = ar === 1 ? sel.map(t => t[0]) : sel;
      });
      const nmap: Record<string, number> = {}; N.forEach((x, k) => (nmap[x] = nm[k] + 1));
      yield { domain, ext, names: nmap };
      let k = 0;
      for (; k < P.length; k++) { idx[k]++; if (idx[k] < choices[k]) break; idx[k] = 0; }
      if (k < P.length) continue;
      let j = 0;
      for (; j < N.length; j++) { nm[j]++; if (nm[j] < n) break; nm[j] = 0; }
      if (j === N.length) break;
    }
  }
}

type Ctx = { sl: boolean; interps: Record<string, Interp> };
function interpOf(x: any, ctx: Ctx): Interp {
  const r = x === undefined ? "I" : x;
  const I = typeof r === "string" ? ctx.interps[r] : r;
  if (!I) throw new Error(`no interpretation '${r}'`);
  return { domain: I.domain ?? [1], ext: I.ext ?? {}, names: I.names ?? {} };
}
function arityOk(f: F, ar?: Record<string, number>) {
  const preds = new Map<string, number>(); sig(f, preds, new Set());
  if (ar) for (const [p, n] of preds) if (p in ar && ar[p] !== n) throw new Error(`${p} takes ${ar[p]} terms, not ${n}`);
}
function spec(s: any, ctx: Ctx): boolean {
  if (s.all) return s.all.every((x: any) => spec(x, ctx));
  if (s.any) return s.any.some((x: any) => spec(x, ctx));
  if (s.not) return !spec(s.not, ctx);
  if ("true" in s) return ev(parse(s.true), interpOf(s.in, ctx));
  if ("false" in s) return !ev(parse(s.false), interpOf(s.in, ctx));
  if (s.counter) { const I = interpOf(s.in, ctx); return s.counter[0].every((p: string) => ev(parse(p), I)) && !ev(parse(s.counter[1]), I); }
  if (s.sat) { const fs = s.sat.map(parse); for (const M of models(fs, ctx.sl)) if (fs.every((f: F) => ev(f, M))) return true; return false; }
  if (s.entails) {
    const ps = s.entails[0].map(parse), c = parse(s.entails[1]);
    for (const M of models([...ps, c], ctx.sl)) if (ps.every((f: F) => ev(f, M)) && !ev(c, M)) return false;
    return true;
  }
  if (s.equiv) { const a = parse(s.equiv[0]), b = parse(s.equiv[1]); for (const M of models([a, b], ctx.sl)) if (ev(a, M) !== ev(b, M)) return false; return true; }
  if ("taut" in s) { const a = parse(s.taut); for (const M of models([a], ctx.sl)) if (!ev(a, M)) return false; return true; }
  if ("contra" in s) { const a = parse(s.contra); for (const M of models([a], ctx.sl)) if (ev(a, M)) return false; return true; }
  if ("contingent" in s) { const a = parse(s.contingent); let t = false, f = false; for (const M of models([a], ctx.sl)) { if (ev(a, M)) t = true; else f = true; if (t && f) return true; } return false; }
  for (const key of ["wff", "closed", "open"]) if (key in s) {
    let f: F;
    try { f = parse(s[key]); arityOk(f, s.arity); } catch { return false; }
    const fv = freeVars(f).size;
    return key === "wff" ? true : key === "closed" ? fv === 0 : fv > 0;
  }
  throw new Error(`unknown spec ${JSON.stringify(s)}`);
}

const verbose = process.argv.includes("--verbose");
const path = new URL("../core/items.json", import.meta.url).pathname;
const items: any[] = JSON.parse(await Bun.file(path).text());
let pass = 0, fail = 0;
const unchecked: string[] = [];
const bySkill: Record<string, [number, number]> = {};
for (const it of items) {
  if (!it.check) { unchecked.push(it.id); continue; }
  const c = it.check;
  const interps: Record<string, Interp> = { ...(c.interps ?? {}) };
  if (c.domain || c.ext || c.names) interps.I = { domain: c.domain, ext: c.ext ?? {}, names: c.names ?? {} };
  const ctx: Ctx = { sl: c.kind === "sl", interps };
  const res: Record<string, boolean | string> = {};
  for (const L of ["A", "B", "C", "D"]) {
    try { res[L] = spec(c.options[L], ctx); } catch (e: any) { res[L] = "error: " + e.message; }
  }
  const ok = ["A", "B", "C", "D"].every(L => res[L] === (L === it.answer));
  const sk = (bySkill[it.skill] ??= [0, 0]);
  if (ok) { pass++; sk[0]++; if (verbose) console.log(`PASS ${it.id}`); }
  else { fail++; sk[1]++; console.log(`FAIL ${it.id} keyed ${it.answer}; computed ${JSON.stringify(res)}`); }
}
console.log(`\nchecked ${pass + fail} items: ${pass} pass, ${fail} fail`);
console.log("by skill (pass/fail):", Object.entries(bySkill).sort().map(([k, [p, f]]) => `${k} ${p}/${f}`).join(", "));
console.log(`unchecked (${unchecked.length}): ${unchecked.join(", ")}`);
process.exit(fail ? 1 : 0);
