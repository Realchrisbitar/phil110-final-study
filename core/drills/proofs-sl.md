# Natural deduction drills: SL

Skills: K06 SL ND basic rules · K07 SL proof strategy and derived rules.
Exam link: Mock Final Q5-7 (fill in a proof's missing lines and justifications).

How to use: show only the **Problem** block. Everything under the TUTOR ONLY line is for you. Ask for one line at a time. After each line the student writes, check three things: the formula, the rule, and that every cited line is accessible (not inside a subproof that has already closed).

## Rules allowed (rule sheet, canvas/text/root/17156731_ND_rules.txt)

Basic: ∧I m, n · ∧E m · →I i–j · →E m, n (m is the conditional, n its antecedent) · ∨I m · ∨E m, i–j, k–l · ¬I i–j (assume A, reach ⊥, conclude ¬A) · ¬E i–j (assume ¬A, reach ⊥, conclude A) · ⊥I m, n (a sentence and its negation) · ⊥E m (from ⊥, anything) · ↔I i–j, k–l · ↔E m, n (either direction).

Derived: DS m, n · MT m, n · DNE m · LEM i–j, k–l · DeM m · R m.

Watch the Pitt names. ¬E is **not** "remove a negation". It is indirect proof: assume ¬A, derive ⊥, conclude A.

## Proof format used here

- Column 1: line number. Column 2: formula. A "|" bar marks each open subproof, one bar per level. Column 3: justification.
- Premises: "Premise". Assumptions: "A (rule)", naming the rule the subproof is for, as in the ND1 solutions. The mock writes "Assumption (→I)". Both are fine.
- A cited line must be in the main proof or in a subproof that is still open at the line being justified. A subproof that has closed can only be cited as a whole range (i–j) by →I, ¬I, ¬E, ∨E, ↔I, LEM.

Every proof below was checked line by line against that rule sheet.

---

## P-SL-01 · Fill in justifications (warm-up)

- Skill: K06 · Difficulty: 1 · Source: Additional Exercises ND1, Part B.1 (solution in ND1)

**Problem.** Add the rule and line numbers to each line.

```
 1  P ∧ S          Premise
 2  S → R          Premise
 3  P              ______
 4  S              ______
 5  R              ______
 6  R ∨ E          ______
```

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  P ∧ S          Premise
 2  S → R          Premise
 3  P              ∧E 1
 4  S              ∧E 1
 5  R              →E 2, 4
 6  R ∨ E          ∨I 5
```

**Tutor steps**

1. Line 3: ∧E 1.
   - Watch for: "∧E 2". Ask: "Which line is a conjunction with P as a conjunct?"
2. Line 4: ∧E 1. Same reason.
3. Line 5: →E 2, 4.
   - Watch for: citing only line 2. Ask: "→E needs two lines. What are they?"
4. Line 6: ∨I 5.
   - Watch for: worry that E "comes from nowhere". Ask: "What does ∨I let you add?"
5. Note: line 3 is never used. A proof may contain unused lines.

---

## P-SL-02 · Fill in justifications with ∨E

- Skill: K06 · Difficulty: 2 · Source: Additional Exercises ND1, Part B.3 (solution in ND1)

**Problem.** Add the rule and line numbers. Lines 4 and 7 start subproofs.

```
 1  ¬L → (J ∨ L)       Premise
 2  ¬L                 Premise
 3  J ∨ L              ______
 4  | J                ______
 5  | J ∧ J            ______
 6  | J                ______
 7  | L                ______
 8  | ⊥                ______
 9  | J                ______
10  J                  ______
```

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  ¬L → (J ∨ L)       Premise
 2  ¬L                 Premise
 3  J ∨ L              →E 1, 2
 4  | J                A (∨E)
 5  | J ∧ J            ∧I 4, 4
 6  | J                ∧E 5
 7  | L                A (∨E)
 8  | ⊥                ⊥I 2, 7
 9  | J                ⊥E 8
10  J                  ∨E 3, 4–6, 7–9
```

**Tutor steps**

1. Line 3: →E 1, 2. Ask: "Line 2 is the antecedent of which line?"
2. Lines 4 and 7: assumptions for ∨E, one per disjunct of line 3.
   - Ask: "Why does the proof assume J and then, separately, L?"
3. Lines 5-6: ∧I 4, 4 then ∧E 5. Legal but roundabout.
   - Ask: "Is there a one-step rule that just repeats J?" (R 4.)
4. Line 8: ⊥I 2, 7. Line 2 is in the main proof, so it is accessible inside the subproof.
   - Watch for: "⊥E". Ask: "Are we introducing ⊥ or using it?"
5. Line 9: ⊥E 8.
6. Line 10: ∨E 3, 4–6, 7–9.
   - Watch for: citing 4–9 as one range. Ask: "How many subproofs does ∨E cite, and where does each one end?"

---

## P-SL-03 · ¬I, short

- Skill: K06 · Difficulty: 1 · Source: Additional Exercises ND1, Part C.1 (solution in ND1)

**Problem.** Prove: J → ¬J ∴ ¬J

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  J → ¬J         Premise
 2  | J            A (¬I)
 3  | ¬J           →E 1, 2
 4  | ⊥            ⊥I 2, 3
 5  ¬J             ¬I 2–4
```

**Tutor steps**

1. Work backward: the goal ¬J is a negation. Ask: "Which rule ends in a negation?" (¬I.)
2. So assume J and aim for ⊥.
   - Watch for: assuming ¬J. Ask: "For ¬I, do you assume the sentence or its negation?"
3. Line 3: →E 1, 2.
4. Line 4: ⊥I 2, 3. J and ¬J.
5. Line 5: ¬I 2–4. Close the subproof.
   - Watch for: writing ¬J still inside the bar. Ask: "Is ¬J still depending on the assumption J?"

---

## P-SL-04 · →I with ∧ in the antecedent

- Skill: K06 · Difficulty: 1 · Source: Additional Exercises ND1, Part C.3 (solution in ND1)

**Problem.** Prove: A → (B → C) ∴ (A ∧ B) → C

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  A → (B → C)    Premise
 2  | A ∧ B        A (→I)
 3  | A            ∧E 2
 4  | B → C        →E 1, 3
 5  | B            ∧E 2
 6  | C            →E 4, 5
 7  (A ∧ B) → C    →I 2–6
```

**Tutor steps**

1. Goal is a conditional. Ask: "What do you assume to prove a conditional?"
2. Line 2: assume A ∧ B.
   - Watch for: assuming A and B on two lines. Ask: "→I needs one assumption. What is the antecedent of the goal?"
3. Lines 3-6: break the conjunction, then two →E steps.
   - Watch for: →E 1, 2. Ask: "Is A ∧ B the antecedent of line 1?"
4. Line 7: →I 2–6.

---

## P-SL-05 · ∨E basic

- Skill: K06 · Difficulty: 2 · Source: Additional Exercises ND1, Part C.5 (solution in ND1)

**Problem.** Prove: (C ∧ D) ∨ E ∴ E ∨ D

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  (C ∧ D) ∨ E    Premise
 2  | C ∧ D        A (∨E)
 3  | D            ∧E 2
 4  | E ∨ D        ∨I 3
 5  | E            A (∨E)
 6  | E ∨ D        ∨I 5
 7  E ∨ D          ∨E 1, 2–4, 5–6
```

**Tutor steps**

1. The premise is a disjunction. Ask: "What can you do with a disjunction you already have?" (∨E: cases.)
2. Case 1: assume C ∧ D, reach E ∨ D.
   - Watch for: trying ∧E on line 1. Ask: "What is the main connective of line 1?"
3. Case 2: assume E, reach E ∨ D.
4. Both cases end in the same sentence. Line 7: ∨E 1, 2–4, 5–6.
   - Ask: "Why must both subproofs end in exactly the same sentence?"

---

## P-SL-06 · ↔I

- Skill: K06 · Difficulty: 2 · Source: Additional Exercises ND1, Part C.6 (solution in ND1)

**Problem.** Prove: A ↔ B, B ↔ C ∴ A ↔ C

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  A ↔ B          Premise
 2  B ↔ C          Premise
 3  | A            A (↔I)
 4  | B            ↔E 1, 3
 5  | C            ↔E 2, 4
 6  | C            A (↔I)
 7  | B            ↔E 2, 6
 8  | A            ↔E 1, 7
 9  A ↔ C          ↔I 3–5, 6–8
```

(The ND1 solution labels line 6 "A (↔E)". It is an assumption for ↔I.)

**Tutor steps**

1. Goal is a biconditional. Ask: "How many subproofs does ↔I need, and what does each assume?"
2. First subproof: assume A, reach C. Two ↔E steps.
   - Ask: "↔E works in both directions. From A ↔ B and A, what do you get?"
3. Second subproof: assume C, reach A.
   - Watch for: citing line 4 (B) inside the second subproof. Line 4 sits in a closed subproof. Ask: "Is line 4 still accessible at line 7?"
4. Line 9: ↔I 3–5, 6–8.

---

## P-SL-07 · ¬E (indirect proof) with a nested →I

- Skill: K07 · Difficulty: 3 · Source: Additional Exercises ND1, Part C.12 (solution in ND1)

**Problem.** Prove: ¬(P → Q) ∴ P

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  ¬(P → Q)       Premise
 2  | ¬P           A (¬E)
 3  | | P          A (→I)
 4  | | ⊥          ⊥I 2, 3
 5  | | Q          ⊥E 4
 6  | P → Q        →I 3–5
 7  | ⊥            ⊥I 1, 6
 8  P              ¬E 2–7
```

**Tutor steps**

1. Goal P is atomic and no rule gives it directly. Ask: "When nothing else works, what does ¬E let you assume?"
2. Line 2: assume ¬P. Aim: ⊥.
3. The only way to clash with line 1 is to build P → Q. Ask: "What sentence would contradict line 1?"
4. Lines 3-6: assume P, clash with ¬P to get ⊥, explode to Q, close with →I.
   - Ask: "Line 2 is outside the new subproof. Can line 4 cite it?" (Yes: it is still open.)
   - Watch for: trying to write Q without ⊥E. Ask: "Where does Q come from?"
5. Line 7: ⊥I 1, 6. Line 8: ¬E 2–7.
   - Watch for: "¬I 2–7". Ask: "¬I would give ¬¬P. Which rule takes you from ¬P...⊥ to P?"

---

## P-SL-08 · Double indirect proof (hard)

- Skill: K07 · Difficulty: 3 · Source: Additional Exercises ND1, Part C.7 (solution in ND1)

**Problem.** Prove: ¬F → G, F → H ∴ G ∨ H

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  ¬F → G         Premise
 2  F → H          Premise
 3  | ¬(G ∨ H)     A (¬E)
 4  | | F          A (¬I)
 5  | | H          →E 2, 4
 6  | | G ∨ H      ∨I 5
 7  | | ⊥          ⊥I 3, 6
 8  | ¬F           ¬I 4–7
 9  | G            →E 1, 8
10  | G ∨ H        ∨I 9
11  | ⊥            ⊥I 3, 10
12  G ∨ H          ¬E 3–11
```

(Faster with LEM if derived rules are allowed: cases F and ¬F. Case F: H by →E, then G ∨ H. Case ¬F: G by →E, then G ∨ H. Conclude by LEM.)

**Tutor steps**

1. Goal is a disjunction, but neither disjunct follows alone. Ask: "Can you prove G by itself? H by itself?"
2. So assume ¬(G ∨ H) for ¬E. Aim: ⊥.
3. Inner subproof: assume F, get H, then G ∨ H, clash with line 3.
   - Ask: "What happens if F is true?"
4. Line 8: ¬F by ¬I 4–7. Then G by →E 1, 8.
5. G ∨ H again, clash, close: ¬E 3–11.
   - Watch for: ending at line 10 with G ∨ H still inside the bar. Ask: "Does line 10 still depend on an assumption?"

---

## P-SL-09 · MT and DS (derived rules), then without them

- Skill: K07 · Difficulty: 1 (derived) / 2 (basic) · Source: modelled on rule sheet derived rules (MT, DS)

**Problem.** Prove: P → Q, ¬Q, P ∨ R ∴ R. (a) Use derived rules. (b) Use basic rules only.

> **TUTOR ONLY: do not show the student**

**Solution (a).**

```
 1  P → Q          Premise
 2  ¬Q             Premise
 3  P ∨ R          Premise
 4  ¬P             MT 1, 2
 5  R              DS 3, 4
```

**Solution (b).**

```
 1  P → Q          Premise
 2  ¬Q             Premise
 3  P ∨ R          Premise
 4  | P            A (¬I)
 5  | Q            →E 1, 4
 6  | ⊥            ⊥I 2, 5
 7  ¬P             ¬I 4–6
 8  | P            A (∨E)
 9  | ⊥            ⊥I 7, 8
10  | R            ⊥E 9
11  | R            A (∨E)
12  | R            R 11
13  R              ∨E 3, 8–10, 11–12
```

**Tutor steps**

1. (a) Ask: "From P → Q and ¬Q, what does MT give?" Then: "From P ∨ R and ¬P, what does DS give?"
   - Watch for: "MT 2, 1". The sheet cites the conditional first. Not wrong, but match the sheet.
   - Watch for: DS 3, 2. Ask: "Is ¬Q the negation of a disjunct of line 3?"
2. (b) MT by hand is ¬I: assume P, reach ⊥, conclude ¬P (lines 4-7).
3. DS by hand is ∨E. In the P case, clash with ¬P and use ⊥E.
   - Ask: "Line 7 is in the main proof. Can line 9 cite it?" (Yes.)
   - Watch for: citing line 4 at line 9. Line 4 is in the closed subproof 4–6.
4. Line 12 uses R (reiteration). Legal on the rule sheet.

---

## P-SL-10 · ∨E where one case explodes

- Skill: K07 · Difficulty: 2 · Source: Additional Exercises ND1, Part C.9 (solution in ND1)

**Problem.** Prove: P ∧ (Q ∨ R), P → ¬R ∴ Q ∨ E

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  P ∧ (Q ∨ R)    Premise
 2  P → ¬R         Premise
 3  P              ∧E 1
 4  ¬R             →E 2, 3
 5  Q ∨ R          ∧E 1
 6  | Q            A (∨E)
 7  | Q ∨ E        ∨I 6
 8  | R            A (∨E)
 9  | ⊥            ⊥I 4, 8
10  | Q ∨ E        ⊥E 9
11  Q ∨ E          ∨E 5, 6–7, 8–10
```

**Tutor steps**

1. Pull out what you can: P, then ¬R, then Q ∨ R.
   - Ask: "What does line 1 give you by ∧E? Twice?"
2. Q ∨ R needs cases.
3. Case Q: ∨I. Case R: clashes with ¬R, so ⊥, then ⊥E gives Q ∨ E.
   - Watch for: trying to derive E. Ask: "In the R case, what does ⊥E let you write?"
4. Line 11: ∨E 5, 6–7, 8–10.
   - Watch for: citing line 1 instead of 5. Ask: "Which line is the disjunction you split into cases?"

---

## P-SL-11 · ↔I with ∨E inside

- Skill: K07 · Difficulty: 3 · Source: Additional Exercises ND1, Part C.10 (solution in ND1)

**Problem.** Prove: S ↔ T ∴ S ↔ (T ∨ S)

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  S ↔ T              Premise
 2  | S                A (↔I)
 3  | T ∨ S            ∨I 2
 4  | T ∨ S            A (↔I)
 5  | | T              A (∨E)
 6  | | S              ↔E 1, 5
 7  | | S              A (∨E)
 8  | | S              R 7
 9  | S                ∨E 4, 5–6, 7–8
10  S ↔ (T ∨ S)        ↔I 2–3, 4–9
```

**Tutor steps**

1. Ask: "What are the two subproofs ↔I needs here?" (S to T ∨ S; T ∨ S to S.)
2. First direction is one ∨I.
3. Second direction: you assume a disjunction, so split it with ∨E inside.
   - Ask: "In the case T, how do you get S?" (↔E with line 1.)
   - Ask: "In the case S, what one rule finishes?" (R.)
4. Line 9 closes the ∨E. Line 10 closes the ↔I.
   - Watch for: "↔I 2–3, 4–8". Ask: "Where does the second ↔I subproof actually end?"

---

## P-SL-12 · Find the mistakes

- Skill: K06 · Difficulty: 2 · Source: Additional Exercises ND1, Part A (solution in ND1)

**Problem.** Each "proof" has mistakes. Find every bad line and say why.

Proof 1:
```
 1  (¬L ∧ A) ∨ L       Premise
 2  | ¬L ∧ A           A (∨E)
 3  | ¬L               ∧E 3
 4  | A                ∧E 1
 5  | L                A (∨E)
 6  | ⊥                ⊥I 3, 5
 7  | A                ⊥E 6
 8  A                  ∨E 1, 2–4, 5–7
```

Proof 2:
```
 1  A ∧ (B ∧ C)        Premise
 2  (B ∨ C) → D        Premise
 3  B                  ∧E 1
 4  B ∨ C              ∨I 3
 5  D                  →E 4, 2
```

> **TUTOR ONLY: do not show the student**

**Solution.**

Proof 1 (ND1 solution):
- Line 3 cites itself. Should be ∧E 2.
- Line 4 cites line 1, which is a disjunction. Should be ∧E 2.
- Line 6 cites line 3, which is inside the closed subproof 2–4. Not accessible.
- Extra for you: the second case cannot be repaired. The argument is invalid: L true, A false makes the premise true and A false. So no correct proof exists.

Proof 2 (ND1 solution):
- Line 3: B is not a conjunct of A ∧ (B ∧ C). Fix: B ∧ C by ∧E 1, then B by ∧E on that line.
- Line 5 is fine as a rule use. The sheet's order is →E 2, 4 (conditional first); the ND1 solution does not count the order as an error.

**Tutor steps**

1. Ask the student to check each line with three questions: right rule? right lines cited? cited lines accessible?
2. Proof 1 line 3. Ask: "Can a line cite itself?"
3. Proof 1 line 4. Ask: "What is the main connective of line 1? Can ∧E apply to it?"
4. Proof 1 line 6. Ask: "When line 6 is written, which subproof is open? Is line 3 inside it?"
5. Proof 1, stretch: Ask: "Could any fix give ⊥ in the L case? Try a valuation." (L T, A F.)
6. Proof 2 line 3. Ask: "What are the two conjuncts of line 1, exactly?"

---

## P-SL-13 · Mock-style: fill in formulas and justifications

- Skill: K06 · Difficulty: 2 · Source: modelled on Mock Final Q5-7

**Problem.** Fill each blank. Then say which argument the completed proof establishes.

```
 1  P → (Q ∧ R)        Premise
 2  | ¬R               A (→I)
 3  | | P              A (¬I)
 4  | | ________       →E 1, 3
 5  | | R              ∧E 4
 6  | | ⊥              ________
 7  | ¬P               ________
 8  ________           →I 2–7
```

> **TUTOR ONLY: do not show the student**

**Solution.**

```
 1  P → (Q ∧ R)        Premise
 2  | ¬R               A (→I)
 3  | | P              A (¬I)
 4  | | Q ∧ R          →E 1, 3
 5  | | R              ∧E 4
 6  | | ⊥              ⊥I 2, 5
 7  | ¬P               ¬I 3–6
 8  ¬R → ¬P            →I 2–7
```

Argument established: P → (Q ∧ R) ∴ ¬R → ¬P.

**Tutor steps**

1. Line 4. Ask: "→E on lines 1 and 3 gives what? The whole consequent or part of it?"
   - Watch for: R or Q. That is the Mock Q5 trap.
2. Line 6. Ask: "Which two accessible lines clash?" (¬R at 2 and R at 5.)
   - Watch for: ⊥E. Ask: "Are we making ⊥ or using it?"
3. Line 7. Ask: "The subproof assumed P and ended in ⊥. What rule, and which range?" (¬I 3–6.)
   - Watch for: ¬E. Ask: "Did the subproof assume a negation or a plain sentence?"
4. Line 8. Ask: "→I discharges the assumption on line 2. What conditional results?"
   - Watch for: ¬P alone (Mock Q7 trap). Ask: "Does ¬P still depend on ¬R?"
5. Argument: only line 1 is a premise. Ask: "Which lines are premises, and what is the last line?"

---

## P-SL-14 · De Morgan by hand

- Skill: K07 · Difficulty: 2 · Source: modelled on rule sheet DeM rule (proved here from basic rules)

**Problem.** Prove ¬(P ∨ Q) ∴ ¬P ∧ ¬Q using basic rules only. Then give the one-line derived-rule proof.

> **TUTOR ONLY: do not show the student**

**Solution (basic rules).**

```
 1  ¬(P ∨ Q)       Premise
 2  | P            A (¬I)
 3  | P ∨ Q        ∨I 2
 4  | ⊥            ⊥I 1, 3
 5  ¬P             ¬I 2–4
 6  | Q            A (¬I)
 7  | P ∨ Q        ∨I 6
 8  | ⊥            ⊥I 1, 7
 9  ¬Q             ¬I 6–8
10  ¬P ∧ ¬Q        ∧I 5, 9
```

**Solution (derived).**

```
 1  ¬(P ∨ Q)       Premise
 2  ¬P ∧ ¬Q        DeM 1
```

**Tutor steps**

1. Goal is a conjunction. Ask: "What two things do you need for ∧I?"
2. Each conjunct is a negation. Ask: "Which rule proves a negation?"
3. Subproof for ¬P: assume P, ∨I to P ∨ Q, clash with line 1.
   - Watch for: assuming ¬P. Ask: "For ¬I, what do you assume?"
4. Same pattern for ¬Q.
5. Line 10: ∧I 5, 9. Both lines are in the main proof.
   - Watch for: trying ∧I inside a subproof with lines from two closed subproofs.
