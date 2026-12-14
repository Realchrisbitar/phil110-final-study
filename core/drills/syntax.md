# Syntax drills (SL and PL)

Skill: K11 PL syntax (free and bound variables, sentence vs formula, arity, main connective and scope).
Exam link: Mock Final Q3-4.

How to use: show only the **Problem** block. Everything under the TUTOR ONLY line is for you.

## Facts to have ready (H19; Pitt ch. 24)

- Names: lowercase a to v. Variables: lowercase w to z. So ∀v is not a quantifier: v is a name.
- An n-place predicate takes exactly n terms. Terms are names and variables.
- A quantifier is one quantifier symbol plus one variable. ∀xy is not allowed.
- A variable occurrence is bound if it sits inside the scope of ∀ or ∃ with that same variable. Otherwise it is free.
- If a variable is already bound by an inner quantifier, an outer quantifier with the same variable does not bind it (H19 §5).
- Main operator: the operator added last when building the sentence. Scope of a quantifier: the subsentence it is the main operator of.

## One naming clash to flag to the student

H19 and Pitt ch. 24 call any well-formed string a "sentence", and split them into **open** (has a free variable) and **closed** (no free variables). The mock final uses "sentence" to mean **closed**: Mock Q4 marks ∀x(Rxy → Fx) wrong only because y is free (Mock key Q4). On the exam: if a question asks which is "a sentence of PL", pick the well-formed one with no free variables. If the student says "formula" for an open one, that matches the mock's usage.

---

## S-SYN-01 · Which are sentences? (mock style)

- Skill: K11 · Difficulty: 1 · Source: modelled on Mock Final Q4

**Problem.** R is a two-place predicate, F is a one-place predicate, a is a name. Which is a sentence of PL (no free variables)?
(A) ∀x(Rax → Fax) (B) ∃x Rxy (C) Ra ∧ Fa (D) ∀x(Rxa → ¬Fx)

> **TUTOR ONLY: do not show the student**

**Answer.** (D).

- (A) Fax gives F two terms. F is one-place. Not well formed.
- (B) Well formed, but y is free. Open, so not a sentence in the mock's sense.
- (C) Ra gives R one term. R is two-place. Not well formed.
- (D) R has two terms (x, a), F has one (x), and x is bound by ∀x. Closed sentence.

**Tutor steps**

1. Check arity first, option by option. Ask: "How many terms does R need? Count them in each option."
2. Then check free variables. Ask: "In (B), which quantifier could bind y?"
3. Ask the student to say why (D) passes both tests.

---

## S-SYN-02 · Which are sentences? (course sheet)

- Skill: K11 · Difficulty: 2 · Source: Additional Exercises PL3 Syntax, part a

**Problem.** G is one-place; L and F are two-place. Which are sentences of PL?
1. (∀xy Fxy ∨ ∃z Gz) 2. ∀v Gv 3. Labx 4. ∃x∀y Fxy 5. ∀x∃x∀x Fax 6. (∀x∃y Lxy → ∃x∀y Lyx)

> **TUTOR ONLY: do not show the student**

**Answer.** 4, 5 and 6 are sentences. 1, 2 and 3 are not.

- 1: "∀xy" is not a quantifier. Each quantifier takes one variable.
- 2: v is a name (names run a to v). ∀v is not a quantifier.
- 3: L is two-place but has three terms.
- 4: fine.
- 5: fine by H19's rules. ∀x then ∃x then ∀x Fax. Only the innermost ∀x binds the x in Fax. The outer two bind nothing (vacuous), which the rules allow.
- 6: fine. Each half is closed.

**Tutor steps**

1. Item 1. Ask: "In the rule for ∀, how many variables follow the ∀?"
2. Item 2. Ask: "Which letters are variables in PL? Is v one of them?" (Watch for: "yes, it looks like a variable".)
3. Item 3. Ask: "How many places does L have? How many terms follow it here?"
4. Item 5. Watch for: "not a sentence because x is quantified three times". Ask: "Does any rule forbid putting ∀x in front of a sentence that already has no free x?"
5. Item 6. Ask: "Is the x in Lyx bound? By which quantifier?"

---

## S-SYN-03 · Main operator, scope, free and bound (1)

- Skill: K11 · Difficulty: 2 · Source: Additional Exercises PL3 Syntax, part c.1

**Problem.** For ∀x∃x Fxx → ∀y Gy: give the main operator; the scope of ∀x, ∃x, ∀y; and for each variable occurrence, free or bound, and by which quantifier.

> **TUTOR ONLY: do not show the student**

**Answer.**

- Main operator: →.
- Scope of ∀x: ∀x∃x Fxx. Scope of ∃x: ∃x Fxx. Scope of ∀y: ∀y Gy.
- First x in Fxx: bound by ∃x. Second x in Fxx: bound by ∃x. (∀x binds nothing: the x's are already bound by ∃x, H19 §5.)
- y in Gy: bound by ∀y.

**Tutor steps**

1. Main operator. Ask: "If you built this up, what is the last thing you would add?" (Watch for: ∀x. The ∀x covers only the left side.)
2. Scopes. Ask: "Where does the scope of ∀x stop?"
3. Binding. Ask: "Which quantifier is closest to Fxx with the variable x?"
   - Watch for: "bound by ∀x". Ask: "H19 says a quantifier does not bind an occurrence that is already bound. Is x already bound when ∀x is added?"

---

## S-SYN-04 · Main operator, scope, free and bound (2)

- Skill: K11 · Difficulty: 3 · Source: Additional Exercises PL3 Syntax, part c.2

**Problem.** For ∀x(∀y Fxz → ¬∃z ¬Gxz): give the main operator; the scope of ∀x, ∀y, ∃z; and say free or bound for x in Fxz, z in Fxz, x in Gxz, z in Gxz.

> **TUTOR ONLY: do not show the student**

**Answer.**

- Main operator: ∀x.
- Scope of ∀x: the whole sentence. Scope of ∀y: ∀y Fxz. Scope of ∃z: ∃z ¬Gxz.
- x in Fxz: bound by ∀x. z in Fxz: **free**. x in Gxz: bound by ∀x. z in Gxz: bound by ∃z.
- So the whole thing is open (not a sentence in the mock's sense).

**Tutor steps**

1. Main operator. Ask: "Does the bracket after ∀x run to the end?"
2. ∀y. Ask: "Does any y appear in the scope of ∀y?" (No. It is vacuous.)
3. z in Fxz. Ask: "Is Fxz inside the scope of ∃z?" (No. ∃z starts after the arrow. Same idea as Mock Q3.)
   - Watch for: "bound by ∃z because there is a ∃z in the sentence".
4. z in Gxz. Ask: "Now is it inside ∃z's scope?"

---

## S-SYN-05 · Fix the brackets

- Skill: K11 · Difficulty: 1 · Source: PS5 3-3

**Problem.** The string ¬∃x Lx ∧ Qxb is meant to say "No lawyer questioned Blake." (Lx: x is a lawyer. Qxy: x questioned y. b: Blake.) Fix it by adding one pair of brackets.

> **TUTOR ONLY: do not show the student**

**Answer.** ¬∃x(Lx ∧ Qxb).

**Tutor steps**

1. Ask: "As written, what is the scope of ∃x? Is the x in Qxb bound?"
   - As written the main operator is ∧, the scope of ∃x is just ∃x Lx, and x in Qxb is free.
2. Ask: "What should the ∃x range over to say 'some lawyer questioned Blake'?"
3. Add the brackets, then put ¬ in front of the whole existential.
   - Watch for: ¬(∃x Lx ∧ Qxb). Still leaves x free.

---

## S-SYN-06 · Rename a bound variable, then translate

- Skill: K11 (with K10) · Difficulty: 2 · Source: PS5 3-4

**Problem.** Domain: people at a hearing. Lx: x is a lawyer. Txy: x trusts y. Qxy: x questioned y. n: Nora. Rewrite ∀x[Lx → (Txn ∧ ∃x Qnx)] using y for the variable bound by the inner quantifier. Then choose the English:
(a) Every lawyer trusts Nora and was questioned by her. (b) Every lawyer trusts Nora, and Nora questioned every person that lawyer trusts. (c) For each lawyer, that lawyer trusts Nora and Nora questioned someone.

> **TUTOR ONLY: do not show the student**

**Answer.** ∀x[Lx → (Txn ∧ ∃y Qny)]. English: (c).

**Tutor steps**

1. Ask: "Which quantifier binds the x in Qnx?" (The inner ∃x, by H19 §5.)
   - Watch for: "the outer ∀x". Then the student will pick (a).
2. Rename only the inner ∃x and its bound x: ∃y Qny. The x in Txn stays.
3. Read it: "for each lawyer, that lawyer trusts Nora and Nora questioned someone".
   - Ask: "After renaming, does ∃y Qny mention the lawyer at all?"

---

## S-SYN-07 · SL main connectives

- Skill: K11 (SL syntax, K03) · Difficulty: 1 · Source: 2 practices + solutions, sentence logic syntax exercises b

**Problem.** Give the main connective and the immediate subsentences:
1. ¬A ↔ (B → C) 2. (C ↔ A) ∨ B 3. A → (B → C) 4. (A ∧ B) ∨ C

> **TUTOR ONLY: do not show the student**

**Answer.**

1. ↔; ¬A and (B → C).
2. ∨; (C ↔ A) and B.
3. The first →; A and (B → C).
4. ∨; (A ∧ B) and C.

**Tutor steps**

1. Ask: "Which connective is outside every bracket?"
2. Item 1. Watch for: ¬ as main connective. Ask: "Does the ¬ apply to the whole sentence or only to A?"
3. Item 3. Ask: "There are two arrows. Which one is not inside brackets?"

---

## S-SYN-08 · Edit an open formula

- Skill: K11 (with K10) · Difficulty: 2 · Source: PS5 3-6

**Problem.** Domain: people at a hearing. Lx: x is a lawyer. Wx: x is a witness. Txy: x trusts y. n: Nora. Start from the open formula ∃y(Wy ∧ Txy). Which variable is free? Then modify it to say: (i) Nora trusts a witness. (ii) Every lawyer trusts a witness. (iii) A witness trusts Nora.

> **TUTOR ONLY: do not show the student**

**Answer.** x is free.

- (i) ∃y(Wy ∧ Tny). Replace the free x with n.
- (ii) ∀x[Lx → ∃y(Wy ∧ Txy)]. Bind x with a universal over lawyers.
- (iii) ∃y(Wy ∧ Tyn). Swap the argument order and put n in the second place.

**Tutor steps**

1. Ask: "Which variable has no quantifier of its own?"
2. (i) Ask: "Who does the trusting? Put that name where the free variable is."
3. (ii) Ask: "How do you say 'every lawyer' about the free x?"
   - Watch for: ∀x(Lx ∧ ∃y(...)). Ask: "Under ∀, ∧ or →?"
4. (iii) Ask: "Now who trusts whom? Which slot of Txy is the truster?"
   - Watch for: ∃y(Wy ∧ Tny). That is (i) again.
