# Natural deduction drills: PL (LOW PRIORITY)

> **Low priority.** The mock final has no PL proof questions (its six parts are listed in canvas/text/Exams/17640045_Mock_Final.txt). Do these only after the translation, interpretation and SL proof drills are solid.

Skill: K15 PL ND (light).

How to use: show only the **Problem** block. Everything under the TUTOR ONLY line is for you. Same proof format and SL rules as proofs-sl.md.

## Quantifier rules (Pitt edition ch. 30, canvas/text/root/16847634_ForAll_X_Pitt_edition.txt)

- **∀E m**: from ∀x A(...x...), write A(...c...) for any name c. The ∀ must be the main operator.
- **∃I m**: from A(...c...), write ∃x A(...x...). You may replace some or all occurrences of c.
- **∀I m**: from A(...c...), write ∀x A(...x...). Constraints: c must not occur in any undischarged assumption (premises count); x must not already occur in A(...c...).
- **∃E m, i–j**: from ∃x A(...x...) at m, assume A(...c...) at i, reach B at j, then write B. Constraints: c must not occur in any assumption undischarged before line i; c must not occur in ∃x A(...x...); c must not occur in B.

Every proof below was checked line by line against those rules, including each constraint.

---

## P-PL-01 · ∀E then →E

- Skill: K15 · Difficulty: 1 · Source: modelled on Pitt ch. 30 (∀E examples)

**Problem.** Prove: ∀x(Fx → Gx), Fa ∴ Ga

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  ∀x(Fx → Gx)    Premise
 2  Fa             Premise
 3  Fa → Ga        ∀E 1
 4  Ga             →E 3, 2
```

**Tutor steps**

1. Ask: "Which name do you want to instantiate line 1 with? Why that one?"
2. Line 3: ∀E 1, replacing every x with a.
   - Watch for: Fa → Gx. Ask: "Does ∀E let you replace only some of the x's?"
3. Line 4: →E 3, 2.
   - Watch for: →E 1, 2. Ask: "Is line 1 a conditional? What is its main operator?"

---

## P-PL-02 · ∀I

- Skill: K15 · Difficulty: 2 · Source: modelled on Pitt ch. 30 (∀I section)

**Problem.** Prove: ∀x(Fx → Gx), ∀x Fx ∴ ∀x Gx

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  ∀x(Fx → Gx)    Premise
 2  ∀x Fx          Premise
 3  Fa → Ga        ∀E 1
 4  Fa             ∀E 2
 5  Ga             →E 3, 4
 6  ∀x Gx          ∀I 5
```

Constraint check for line 6: a does not occur in line 1 or line 2 (the only undischarged assumptions). x does not occur in Ga. Legal.

**Tutor steps**

1. Goal is universal. Ask: "To prove something holds of everything, what kind of name must you reason about?"
2. Pick a fresh name a. Instantiate both premises with it.
3. Get Ga.
4. Line 6: ∀I 5. Ask: "Does a appear in any premise? Why does that matter?"
   - Watch for: using a name from a premise (e.g., if a premise were Fa). Then ∀I on a is banned.

---

## P-PL-03 · ∃E

- Skill: K15 · Difficulty: 2 · Source: Pitt edition ch. 30, ∃E example (∃x Fx, ∀x(Fx → Gx) ∴ ∃x Gx)

**Problem.** Prove: ∃x Fx, ∀x(Fx → Gx) ∴ ∃x Gx

> **TUTOR ONLY: do not show the student**

**Solution.** (Pitt ch. 30)

```
 1  ∃x Fx              Premise
 2  ∀x(Fx → Gx)        Premise
 3  | Fo               A (∃E)
 4  | Fo → Go          ∀E 2
 5  | Go               →E 4, 3
 6  | ∃x Gx            ∃I 5
 7  ∃x Gx              ∃E 1, 3–6
```

Constraint check for line 7: o does not occur in lines 1-2 (assumptions undischarged before line 3); o does not occur in ∃x Fx; o does not occur in ∃x Gx. Legal.

**Tutor steps**

1. Ask: "Line 1 says something is F. You don't know which. How do you reason about it?" (Give it a new name and assume.)
2. Line 3: assume Fo with a fresh name.
   - Watch for: writing Fo with justification ∃E 1 and no subproof. Ask: "Does ∃x Fx tell you that o in particular is F?"
3. Lines 4-6 inside the subproof.
4. Line 7: the last line of the subproof must not mention o.
   - Watch for: trying to close with Go. Ask: "Which ∃E constraint does Go break?"

---

## P-PL-04 · ∃E inside ¬I (quantifier negation)

- Skill: K15 (with K13) · Difficulty: 3 · Source: modelled on Pitt ch. 30 rules and ch. 32 (conversion of quantifiers: ∀x Fx ⊢ ¬∃x¬Fx)

**Problem.** Prove: ∀x Fx ∴ ¬∃x ¬Fx

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  ∀x Fx              Premise
 2  | ∃x ¬Fx           A (¬I)
 3  | | ¬Fa            A (∃E)
 4  | | Fa             ∀E 1
 5  | | ⊥              ⊥I 3, 4
 6  | ⊥                ∃E 2, 3–5
 7  ¬∃x ¬Fx            ¬I 2–6
```

Constraint check for line 6: a does not occur in lines 1-2 (assumptions undischarged before line 3); a does not occur in ∃x ¬Fx; a does not occur in ⊥. Legal.

**Tutor steps**

1. Goal is a negation. Ask: "Which rule? What do you assume?"
2. Line 2: assume ∃x ¬Fx. Aim: ⊥.
3. Use it by ∃E: assume ¬Fa with a fresh name.
4. ∀E on line 1 with the same name gives Fa. Clash.
   - Ask: "Can ∀E use the name you just made up?" (Yes, ∀E works with any name.)
5. Line 6: ⊥ by ∃E 2, 3–5. ⊥ has no name in it, so the constraint holds.
   - Watch for: "⊥I" at line 6. Ask: "Line 5 is inside the ∃E subproof. How do you get ⊥ out of it?"
6. Line 7: ¬I 2–6.
7. Link to K13: this is one half of "∀x Fx is equivalent to ¬∃x¬Fx" (Mock Q15 idea).
