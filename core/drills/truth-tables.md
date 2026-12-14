# Truth-table drills

Skill: K05 truth tables (complete and partial).
Exam link: Mock Final Q1, Q2, Q16 (validity, tautology, entailment and joint satisfiability as concepts).

How to use: show only the **Problem** block. Everything under the TUTOR ONLY line is for you. Every table below was recomputed by script before it was written here.

Course definitions (Pitt chs. 11-13):

- Valid: no row makes every premise true and the conclusion false.
- Tautology: true on every row. Contradiction: false on every row. Contingent: neither.
- Equivalent: same value on every row.
- Jointly satisfiable: some row makes all of them true.
- A partial table (one row) is enough to show: invalid, not a tautology, not a contradiction, not equivalent, jointly satisfiable. A complete table is needed to show: valid, tautology, contradiction, equivalent, not jointly satisfiable.

Row order used here: T first, then F, as in the course handouts.

---

## D-TT-01 · Complete table, tautology

- Skill: K05 · Difficulty: 1 · Source: 2 practices + solutions, sentence logic exercises b.1

**Problem.** Write the complete truth table for (A → Z) ∨ (Z → A). Is it a tautology, a contradiction, or contingent?

> **TUTOR ONLY: do not show the student**

**Answer.**

| A | Z | A → Z | Z → A | (A → Z) ∨ (Z → A) |
|---|---|---|---|---|
| T | T | T | T | **T** |
| T | F | F | T | **T** |
| F | T | T | F | **T** |
| F | F | T | T | **T** |

Tautology.

**Tutor steps**

1. Count rows: 2 letters, so 4 rows.
   - Ask: "How many rows do you need for two sentence letters?"
2. Fill A → Z column. False only when A is T and Z is F.
   - Watch for: marking F→T as false.
   - Ask: "When is a conditional false? Only then?"
3. Fill Z → A column. False only when Z is T and A is F.
4. Main connective ∨: true if either column is T.
   - Ask: "Is there any row where both disjuncts are false?"
5. Conclude: T on every row, so a tautology.
   - Watch for: "contingent" because one disjunct is sometimes false. Ask: "Which column decides the whole sentence's value?"

---

## D-TT-02 · Complete table, contingent

- Skill: K05 · Difficulty: 2 · Source: 2 practices + solutions, sentence logic exercises b.2

**Problem.** Write the complete truth table for (¬P ∧ (Q → P)) → Q. Classify it.

> **TUTOR ONLY: do not show the student**

**Answer.**

| P | Q | ¬P | Q → P | ¬P ∧ (Q → P) | whole |
|---|---|---|---|---|---|
| T | T | F | T | F | **T** |
| T | F | F | T | F | **T** |
| F | T | T | F | F | **T** |
| F | F | T | T | T | **F** |

Contingent: false only when P and Q are both false.

**Tutor steps**

1. Find the main connective: the last →.
   - Ask: "What is the main connective? What is its antecedent?"
2. Fill ¬P, then Q → P, then the ∧.
   - Watch for: Q → P read as P → Q. On row 3 (P F, Q T) Q → P is F.
   - Ask: "On row 3, Q is true and P is false. What is Q → P?"
3. Whole sentence: false only where the antecedent is T and Q is F. That is row 4.
4. Classify: one F and some T, so contingent.
   - Ask: "One false row. What does that rule out? What does one true row rule out?"

---

## D-TT-03 · Validity, find the bad row

- Skill: K05 · Difficulty: 2 · Source: modelled on 2 practices + solutions, PS2 Part 1, item 2 (Either A or B; If B, then C; ∴ C)

**Problem.** Use a truth table to test: A ∨ B, B → C ∴ C. Valid or invalid?

> **TUTOR ONLY: do not show the student**

**Answer.** Invalid. Counterexample row: A T, B F, C F.

| A | B | C | A ∨ B | B → C | C |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | T | F | T | F | F |
| T | F | T | T | T | T |
| **T** | **F** | **F** | **T** | **T** | **F** |
| F | T | T | T | T | T |
| F | T | F | T | F | F |
| F | F | T | F | T | T |
| F | F | F | F | T | F |

**Tutor steps**

1. Rows: 3 letters, 8 rows.
2. Fill each premise column and the conclusion column.
3. Look only at rows where the conclusion is F: rows 2, 4, 6, 8.
   - Why: a counterexample needs a false conclusion.
   - Ask: "Which rows could possibly be counterexamples?"
4. Check premises on those rows. Row 4 has both premises T.
   - Watch for: calling it valid because "most rows are fine".
   - Ask: "How many counterexample rows does it take to make an argument invalid?"
5. State it: on the valuation A T, B F, C F the premises are true and the conclusion false. So invalid.
6. Shortcut for later: a partial table with just row 4 already proves invalidity.

---

## D-TT-04 · Equivalence (De Morgan)

- Skill: K05 · Difficulty: 2 · Source: modelled on rule sheet DeM rules (canvas/text/root/17156731_ND_rules.txt) and Pitt ch. 12

**Problem.** (a) Show with a complete table that ¬(P ∧ Q) and ¬P ∨ ¬Q are equivalent. (b) Show with a partial table that ¬(P ∧ Q) and ¬P ∧ ¬Q are not equivalent.

> **TUTOR ONLY: do not show the student**

**Answer.**

| P | Q | ¬(P ∧ Q) | ¬P ∨ ¬Q | ¬P ∧ ¬Q |
|---|---|---|---|---|
| T | T | F | F | F |
| T | F | T | T | **F** |
| F | T | T | T | **F** |
| F | F | T | T | T |

(a) The first two columns match on all 4 rows, so equivalent. (b) Row P T, Q F: ¬(P ∧ Q) is T and ¬P ∧ ¬Q is F. One such row is enough.

**Tutor steps**

1. (a) needs all 4 rows. Ask: "To show two sentences always agree, how many rows must you check?"
2. Compute ¬(P ∧ Q): F only on row 1.
3. Compute ¬P ∨ ¬Q: F only on row 1. Same column, so equivalent.
4. (b) needs one row where they differ. Row 2 works (row 3 too).
   - Watch for: the student writing out all 4 rows and calling that "the proof" without naming the row. Ask: "Which single row does the work?"
5. Link to translation: ¬(P ∧ Q) is "not both", ¬P ∧ ¬Q is "neither". See D-TR-03.

---

## D-TT-05 · Partial table, not equivalent

- Skill: K05 · Difficulty: 3 · Source: 2 practices + solutions, sentence logic exercises a.5 and a.6 (valuation A F, B T, C F)

**Problem.** Show that A → (B → C) and (A → B) → C are not equivalent. Use one row.

> **TUTOR ONLY: do not show the student**

**Answer.** Row A F, B T, C F:

- A → (B → C): A is F, so the conditional is **T**.
- (A → B) → C: A → B is T (false antecedent), C is F, so **F**.

They differ, so not equivalent. (Row A F, B F, C F also works.)

**Tutor steps**

1. Strategy: make one sentence F and the other T. The easiest to make false is (A → B) → C: need A → B true and C false.
   - Ask: "What must be true for (A → B) → C to be false?"
2. Pick C F. Make A → B true cheaply: A F.
3. Check A → (B → C) on that row: A is F, so it is T.
   - Watch for: assuming bracketing does not matter for →. Ask: "Is → associative like ∧?"
4. Name the row and the two values. Done.

---

## D-TT-06 · Joint satisfiability, partial table

- Skill: K05 · Difficulty: 2 · Source: modelled on Pitt ch. 11-13 (joint satisfiability) and Mock Q16 concept

**Problem.** Are P ∨ Q, ¬P ∨ ¬Q, P → Q jointly satisfiable? Show it.

> **TUTOR ONLY: do not show the student**

**Answer.** Yes. Row P F, Q T: P ∨ Q is T, ¬P ∨ ¬Q is T, P → Q is T.

Full table, for your check:

| P | Q | P ∨ Q | ¬P ∨ ¬Q | P → Q |
|---|---|---|---|---|
| T | T | T | F | T |
| T | F | T | T | F |
| **F** | **T** | **T** | **T** | **T** |
| F | F | F | T | T |

**Tutor steps**

1. Definition first. Ask: "What does it take for a set to be jointly satisfiable? One row or all rows?"
2. Use the sentences to narrow: P ∨ Q and ¬P ∨ ¬Q together mean exactly one of P, Q is true.
3. P → Q rules out P T, Q F. So try P F, Q T.
4. Check each sentence on that row. All T.
   - Watch for: writing the whole table and not pointing to the row. Ask: "Which row is your witness?"

---

## D-TT-07 · Not jointly satisfiable, complete table

- Skill: K05 · Difficulty: 2 · Source: modelled on Pitt ch. 11-13

**Problem.** Show that P ↔ Q, P ∨ Q, ¬(P ∧ Q) are not jointly satisfiable.

> **TUTOR ONLY: do not show the student**

**Answer.**

| P | Q | P ↔ Q | P ∨ Q | ¬(P ∧ Q) |
|---|---|---|---|---|
| T | T | T | T | **F** |
| T | F | **F** | T | T |
| F | T | **F** | T | T |
| F | F | T | **F** | T |

Every row has at least one F, so no row makes all three true.

**Tutor steps**

1. Ask: "To show no row works, can you check just one row?" (No: complete table.)
2. Fill all 4 rows.
3. On each row, point to a false sentence.
   - Watch for: stopping after finding one bad row.
4. Plain-words check: P ↔ Q says same value; P ∨ Q says at least one T; so both T; but ¬(P ∧ Q) says not both. Clash.

---

## D-TT-08 · Contradictory premises

- Skill: K05 · Difficulty: 1 · Source: Mock Final Q1 concept; Pitt ch. 11

**Problem.** Is the argument P ∧ ¬P ∴ Q valid? Explain with a truth table.

> **TUTOR ONLY: do not show the student**

**Answer.** Valid.

| P | Q | P ∧ ¬P | Q |
|---|---|---|---|
| T | T | F | T |
| T | F | F | F |
| F | T | F | T |
| F | F | F | F |

The premise is false on every row. So no row has a true premise and a false conclusion. Valid, whatever the conclusion.

**Tutor steps**

1. Ask: "What would a counterexample row need?" (premise T, conclusion F)
2. Compute P ∧ ¬P: F everywhere.
3. Conclude: no counterexample can exist, so valid.
   - Watch for: "invalid because Q can be false". Ask: "On the rows where Q is false, is the premise true?"
   - Watch for: "sound". Ask: "Can an argument with an always-false premise be sound?" (No: sound needs true premises.)
4. Link: this is why ⊥E (explosion) is a legal rule.
