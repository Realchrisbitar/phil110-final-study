# Translation drills (SL and PL)

Skills: K03 SL symbolization · K09 one-quantifier PL · K10 multiple generality.
Exam link: Mock Final Q8-12 (translation into and out of PL).

How to use: show the student only the **Problem** block. Everything under the TUTOR ONLY line is for you. Walk the steps in order. Ask one question at a time. Accept any answer that is equivalent to the given one, and check equivalence yourself before you accept it.

Course conventions (H5 translation guide; Pitt chs. 5, 22-23):

- "A unless B" is A ∨ B. "Neither A nor B" is ¬(A ∨ B).
- "A only if B" is A → B. "B if A" is A → B.
- "All Fs are G" is ∀x(Fx → Gx). "Some F is G" is ∃x(Fx ∧ Gx). "No F is G" is ∀x(Fx → ¬Gx).
- In Rxy, the first term does the relating. Read Rxy as "x R's y" from the key, word for word.

---

## D-TR-01 · "unless" in SL

- Skill: K03 · Difficulty: 1 · Source: Additional Exercises, 2 practices + solutions, PS2 Part 3, 6(a)

**Problem.** Key: B: Bob swims. L: Bob is lazy. Translate: "Bob swims, unless he's lazy."

> **TUTOR ONLY: do not show the student**

**Answer.** B ∨ L. Also accepted: ¬L → B (equivalent).

**Tutor steps**

1. Find the two atomic sentences: B and L.
   - Why: each simple claim gets its own letter from the key.
   - Watch for: writing L for "he's lazy" but forgetting the second clause is about Bob.
   - Ask: "Which two simple claims is this sentence built from?"
2. Translate "unless" as ∨: B ∨ L.
   - Why: H5 guide, "A unless B" is (A ∨ B).
   - Watch for: B ∧ ¬L, or L → ¬B. Both claim more than the English does.
   - Ask: "If Bob is lazy and swims anyway, is the sentence false?"
3. Check the equivalent form ¬L → B if the student offers it.
   - Why: ¬L → B is true on exactly the rows where B ∨ L is true.
   - Watch for: ¬B → ¬L (that reverses it).
   - Ask: "On which row is your sentence false? Is that the only way the English could be false?"

---

## D-TR-02 · "only if" in SL

- Skill: K03 · Difficulty: 2 · Source: 2 practices + solutions, PS2 Part 3, 6(g)

**Problem.** Key: M: Carol is a marathon runner. A: Albert jogs. C: Carol jogs. Translate: "Carol is a marathon runner only if Albert and her both jog."

> **TUTOR ONLY: do not show the student**

**Answer.** M → (A ∧ C).

**Tutor steps**

1. Name the parts: M; and "Albert and her both jog" is A ∧ C.
   - Why: "both" joins two claims with ∧.
   - Watch for: using one letter for "they both jog". The key has no such letter.
   - Ask: "How many jogging claims are in 'Albert and her both jog'?"
2. Place "only if": what follows "only if" is the consequent. M → (A ∧ C).
   - Why: H5 guide, "A only if B" is A → B.
   - Watch for: (A ∧ C) → M. That is "if", not "only if".
   - Ask: "Suppose Carol is a marathon runner but Albert does not jog. Does the English sentence come out false? Does your sentence?"
3. Check brackets.
   - Why: M → A ∧ C without brackets has no main connective.
   - Ask: "What is the main connective of your sentence?"

---

## D-TR-03 · SL into English, "not both" vs "neither"

- Skill: K03 · Difficulty: 2 · Source: 2 practices + solutions, sentence logic exercises c.3

**Problem.** Key: B: Bob is hungry. L: Lucy is impatient. C: Carl wears purple. Translate into English: ¬L → ¬(B ∧ C).

> **TUTOR ONLY: do not show the student**

**Answer.** "If Lucy isn't impatient, then Bob isn't hungry or Carl doesn't wear purple." Also good: "If Lucy isn't impatient, then it's not the case that both Bob is hungry and Carl wears purple."

**Tutor steps**

1. Find the main connective: the → between ¬L and ¬(B ∧ C).
   - Why: the ¬ on the right governs only the bracket.
   - Ask: "Which connective would you add last if you built this sentence up?"
2. Antecedent: "Lucy isn't impatient."
3. Consequent: ¬(B ∧ C) is "not both". Say "Bob isn't hungry or Carl doesn't wear purple" (De Morgan).
   - Watch for: "Bob isn't hungry and Carl doesn't wear purple". That is ¬B ∧ ¬C, which is "neither".
   - Ask: "If Bob is hungry but Carl isn't in purple, is ¬(B ∧ C) true? Is your English sentence true then?"

---

## D-TR-04 · "only" in PL

- Skill: K09 · Difficulty: 1 · Source: PS5 1-2 (instructor problem set); same shape as Mock Q8

**Problem.** Domain: people involved in the campaign. Sx: x is a senator. Fx: x is a funder. Txy: x trusts y. j: J.D. Translate: "J.D. trusts only senators or funders."

> **TUTOR ONLY: do not show the student**

**Answer.** ∀x[Tjx → (Sx ∨ Fx)]. Also correct: ¬∃x[Tjx ∧ ¬(Sx ∨ Fx)].

**Tutor steps**

1. Restate in "if" form: "If J.D. trusts someone, that person is a senator or a funder."
   - Why: "only Fs are G" means being F is necessary for being G (Mock key Q8).
   - Watch for: "Everyone who is a senator or a funder is trusted by J.D." That reverses it.
   - Ask: "Does this sentence say J.D. trusts every senator?"
2. Write the trust part with the right order: Tjx (J.D. trusts x).
   - Watch for: Txj (x trusts J.D.).
   - Ask: "In the key, who comes first in Txy, the truster or the trusted?"
3. Put it together: ∀x[Tjx → (Sx ∨ Fx)].
   - Watch for: (Sx ∧ Fx). The person need only be one of the two.
   - Ask: "Must a trusted person be both a senator and a funder?"
4. If the student writes the ¬∃ version, check it: "no one J.D. trusts is outside the senators and funders". Same truth conditions.

---

## D-TR-05 · "if anyone is"

- Skill: K09 · Difficulty: 2 · Source: Additional Exercises PL1, Part D.9

**Problem.** Domain: all people. Hx: x is honest. h: Harrington. Translate: "Harrington's dishonest if anyone is."

> **TUTOR ONLY: do not show the student**

**Answer.** ∃x¬Hx → ¬Hh. Also correct: ∀x(¬Hx → ¬Hh).

**Tutor steps**

1. Split on "if": the "if" part is "anyone is dishonest". The main part is "Harrington is dishonest".
   - Why: "B if A" is A → B.
   - Watch for: ¬Hh → ∃x¬Hx (reversed).
   - Ask: "Which part is the condition here?"
2. "anyone is dishonest" in an if-clause means "someone is dishonest": ∃x¬Hx.
   - Watch for: ∀x¬Hx ("everyone is dishonest").
   - Ask: "If exactly one person is dishonest, is the condition met?"
3. Assemble: ∃x¬Hx → ¬Hh.
4. If the student writes ∀x(¬Hx → ¬Hh), accept it. Because ¬Hh has no x, the two are equivalent.
   - Watch for: ∃x(¬Hx → ¬Hh). Not equivalent. It is made true by any honest person x.
   - Ask: "Take a domain where Harrington is honest and someone else is dishonest. Is the English true there? Now let x be Harrington in ∃x(¬Hx → ¬Hh). What happens?" (Tutor note: the English is false there, but ∃x(¬Hx → ¬Hh) is true, because letting x be Harrington makes ¬Hx false and the conditional true. Checked: domain 1, 2; H: 1; h: 1.)

---

## D-TR-06 · "No F that is G is H"

- Skill: K09 · Difficulty: 1 · Source: Additional Exercises PL2, Part E.5

**Problem.** Domain: all people. Rx: x is rich. Lx: x is a lawyer. Nx: x lives next door. Translate: "No rich lawyer lives next door."

> **TUTOR ONLY: do not show the student**

**Answer.** ∀x[(Rx ∧ Lx) → ¬Nx]. Also correct: ¬∃x[(Rx ∧ Lx) ∧ Nx].

**Tutor steps**

1. The subject class is "rich lawyer": Rx ∧ Lx.
   - Watch for: a single letter for "rich lawyer".
   - Ask: "What two things must be true of someone for them to be a rich lawyer?"
2. Use the "No F is G" form: ∀x(F → ¬G).
   - Why: H21 §3; ∀x(Fx → ¬Gx) is false only if something is F and G.
   - Watch for: ∀x[(Rx ∧ Lx) ∧ ¬Nx] (says everyone is a rich lawyer).
   - Ask: "What does your sentence say about someone who is not a lawyer at all?"
3. Check the alternative ¬∃ form if offered.
   - Watch for: ∃x[(Rx ∧ Lx) ∧ ¬Nx] ("some rich lawyer doesn't live next door", much weaker).

---

## D-TR-07 · "No one ... unless"

- Skill: K09 · Difficulty: 2 · Source: Additional Exercises PL2, Part B.3

**Problem.** Domain: people. Kx: x knows the combination to the safe. i: Ingmar. Translate: "No one knows the combination to the safe unless Ingmar does."

> **TUTOR ONLY: do not show the student**

**Answer.** ∀x¬Kx ∨ Ki. Also correct: ∃xKx → Ki, and ∀x(Kx → Ki).

**Tutor steps**

1. Find the two halves around "unless": "No one knows the combination" and "Ingmar knows it".
2. "No one knows the combination": ∀x¬Kx (or ¬∃xKx).
   - Ask: "How do you say 'no one is K' with a quantifier?"
3. "unless" is ∨: ∀x¬Kx ∨ Ki.
   - Watch for: ∀x¬Kx ∧ ¬Ki, or Ki → ∃xKx.
   - Ask: "If Ingmar knows it and so does his partner, is the English sentence false?"
4. If the student offers ∃xKx → Ki, accept: ¬A ∨ B is equivalent to A → B, and ¬∀x¬Kx is ∃xKx.

---

## D-TR-08 · "unless" inside a universal, argument order

- Skill: K10 · Difficulty: 2 · Source: PS5 1-5

**Problem.** Domain: people involved in the campaign. Fx: x is a funder. Rxy: x threatens y. Txy: x trusts y. j: J.D. m: Marco. Translate: "Every funder trusts Marco unless J.D. threatens them."

> **TUTOR ONLY: do not show the student**

**Answer.** ∀x[(Fx ∧ ¬Rjx) → Txm]. Also correct: ∀x[Fx → (Txm ∨ Rjx)].

**Tutor steps**

1. Work on one funder x: "x trusts Marco unless J.D. threatens x".
   - Ask: "Pick one funder. What does the sentence say about that funder?"
2. "x trusts Marco": Txm.
   - Watch for: Tmx (Marco trusts x).
   - Ask: "Who is doing the trusting here?"
3. "J.D. threatens x": Rjx.
   - Watch for: Rxj (x threatens J.D.). This was the trap answer (b) on PS5.
   - Ask: "In Rxy the first term threatens the second. So who goes first?"
4. "A unless B" is A ∨ B: Txm ∨ Rjx. Inside "every funder": ∀x[Fx → (Txm ∨ Rjx)].
5. Accept the equivalent ∀x[(Fx ∧ ¬Rjx) → Txm].
   - Ask: "If J.D. does not threaten a funder, what must be true of that funder?"

---

## D-TR-09 · Nested quantifiers: the second quantifier goes inside

- Skill: K10 · Difficulty: 2 · Source: PS5 3-1(b)

**Problem.** Domain: people at a hearing. Lx: x is a lawyer. Txy: x trusts y. Translate: "Every lawyer trusts at least one lawyer."

> **TUTOR ONLY: do not show the student**

**Answer.** ∀x[Lx → ∃y(Ly ∧ Txy)].

**Tutor steps**

1. Outer form: "Every lawyer ...": ∀x[Lx → ...].
2. Inside, for that lawyer x: "x trusts at least one lawyer": ∃y(Ly ∧ Txy).
   - Watch for: ∃y(Ly → Txy). An arrow under ∃ is made true by any non-lawyer.
   - Ask: "Under ∃, do we join with ∧ or →? What happens to ∃y(Ly → Txy) if there is a non-lawyer in the room?"
3. Keep the ∃ inside the scope of ∀.
   - Watch for: ∃y[Ly ∧ ∀x(Lx → Txy)]. That says one lawyer is trusted by every lawyer.
   - Ask: "Can different lawyers trust different lawyers in the English sentence? Can they in yours?"
4. Variant for the domain "lawyers" (PS5 3-1(a)): ∀x∃y Txy. No L needed.

---

## D-TR-10 · Argument order with two variables

- Skill: K10 · Difficulty: 3 · Source: PS5 2-14

**Problem.** Domain: people in the conflict. Sx: x is a Scout. Kxy: x took y captive. Vxy: x spoke up for y. Translate: "A Scout spoke up for someone who had once taken that Scout captive."

> **TUTOR ONLY: do not show the student**

**Answer.** ∃x∃y[Sx ∧ Kyx ∧ Vxy]. (Grouping inside the brackets may vary.)

**Tutor steps**

1. Count the people: a Scout (x) and someone else (y). Both are "some", so ∃x∃y.
   - Ask: "How many people does this sentence talk about? Is each one 'some' or 'every'?"
2. "x is a Scout": Sx.
3. "x spoke up for y": Vxy.
   - Watch for: Vyx.
   - Ask: "Who did the speaking up?"
4. "y had taken x captive": Kyx.
   - Watch for: Kxy (the Scout took y captive). This is the trap.
   - Ask: "Who took whom? Read Kxy out loud from the key, then plug in."
5. Join all with ∧ under the ∃s.
   - Watch for: an arrow inside, as in Mock Q9 option A.
   - Ask: "Under ∃, what happens if you use →?"

---

## D-TR-11 · PL into English: quantifier order

- Skill: K10 · Difficulty: 3 · Source: H21 §6-10 (modelled on the Lxy table, using the Mock Q8-12 key)

**Problem.** Domain: people. Rxy: x recommends y. Translate each into English:
(a) ∃y∀x Ryx  (b) ∀x∃y Ryx  (c) ∃y∀x Rxy  (d) ∀x∃y Rxy

> **TUTOR ONLY: do not show the student**

**Answer.**
(a) Someone recommends everyone. (b) Everyone is recommended by someone. (c) Someone is recommended by everyone. (d) Everyone recommends someone.

**Tutor steps**

1. Read the outer quantifier first and fix its variable to one person (H21 §7: "Let x refer to Abelard").
   - Ask: "In (a), the outer quantifier is ∃y. Pick y to be one person, Abelard. What does ∀x Ryx say about Abelard?"
2. (a): ∀x Ryx with y = Abelard says "Abelard recommends everyone". ∃y: someone does. "Someone recommends everyone."
   - Watch for: reading Ryx as "x recommends y". The first slot is y.
3. (b): Let x be Abelard. ∃y Ryx: "someone recommends Abelard". For every x: "Everyone is recommended by someone."
   - Watch for: "Someone recommends everyone" (that is (a)). Ask: "In (b), can the recommender change from person to person?"
4. (c): Let y be Abelard. ∀x Rxy: everyone recommends Abelard. "Someone is recommended by everyone."
5. (d): Let x be Abelard. ∃y Rxy: Abelard recommends someone. "Everyone recommends someone."
6. Check: which of these entails which? (a) entails (b). (c) entails (d). Not the reverse.
   - Ask: "If one person recommends everyone, must everyone be recommended by someone?"

---

## D-TR-12 · "If any ..., at least one of them ..."

- Skill: K10 · Difficulty: 3 · Source: PS5 1-6

**Problem.** Domain: people involved in the campaign. Fx: x is a funder. Txy: x trusts y. j: J.D. m: Marco. Translate: "If any funders trust J.D., at least one of them also trusts Marco."

> **TUTOR ONLY: do not show the student**

**Answer.** ∃x(Fx ∧ Txj) → ∃y[(Fy ∧ Tyj) ∧ Tym].

**Tutor steps**

1. Main connective: "If ..., ..." gives →. Antecedent: "some funder trusts J.D.": ∃x(Fx ∧ Txj).
   - Ask: "What is the main connective of the English sentence?"
2. Consequent: "at least one of them also trusts Marco". "Them" means funders who trust J.D. So: ∃y[(Fy ∧ Tyj) ∧ Tym].
   - Watch for: ∃y(Fy ∧ Tym). It drops "of them", so the Marco-truster need not trust J.D.
   - Ask: "Who are 'them'? Does your consequent say this person trusts J.D.?"
3. Reject the universal reading.
   - Watch for: ∀x[(Fx ∧ Txj) → Txm]. That says all of them trust Marco.
   - Ask: "If three funders trust J.D. and only one trusts Marco, is the English true? Is ∀x[...] true?"
4. Why a new variable y: the antecedent's x is out of scope after the →. Reusing x with a new ∃x is also legal but y is clearer.

---

## D-TR-13 · PL into English: negated universal

- Skill: K09 · Difficulty: 2 · Source: PS5 1-7; same shape as Mock Q11

**Problem.** Same key as D-TR-12. Which English sentence translates ¬∀x[(Fx ∧ Txm) → Txj]?
(a) No funder who trusts Marco trusts J.D. (b) Some funder trusts J.D. but doesn't trust Marco. (c) Some funder trusts Marco but doesn't trust J.D. (d) Some funder whom Marco trusts isn't trusted by J.D.

> **TUTOR ONLY: do not show the student**

**Answer.** (c).

**Tutor steps**

1. Read the inside first: ∀x[(Fx ∧ Txm) → Txj] is "every funder who trusts Marco trusts J.D."
   - Ask: "Ignore the ¬ for a moment. What does the universal say?"
2. Negate it: a universal is false when there is a counterexample. Here: a funder who trusts Marco and does not trust J.D.
   - Why: H21 §2; ∀x(F → G) is false iff something is F and not G. Equivalently ∃x[(Fx ∧ Txm) ∧ ¬Txj].
   - Watch for: (a). That would be ∀x[(Fx ∧ Txm) → ¬Txj]; the ¬ moved to the wrong place.
   - Ask: "What would a counterexample to 'every funder who trusts Marco trusts J.D.' look like?"
3. Rule out (b) and (d).
   - (b) swaps which person is trusted. (d) reverses argument order: "Marco trusts x" would be Tmx.
   - Ask: "In Txm, who trusts whom?"

---

## D-TR-14 · Quantifier order, then truth values

- Skill: K10 (with K12) · Difficulty: 3 · Source: PS5 3-2

**Problem.** Domain: people at a hearing. Lx: x is a lawyer. Wx: x is a witness. Qxy: x questioned y. Translate each claim. Then mark it true or false given the facts.
Facts: Nora and Blake are the only lawyers. Nora questioned Chen and no one else. Blake questioned Diaz and no one else. Chen and Diaz are two different witnesses.
(i) Each lawyer questioned at least one witness. (ii) There is a witness whom every lawyer questioned.

> **TUTOR ONLY: do not show the student**

**Answer.**
(i) ∀x[Lx → ∃y(Wy ∧ Qxy)]. True.
(ii) ∃y[Wy ∧ ∀x(Lx → Qxy)]. False.

**Tutor steps**

1. (i) Outer quantifier is over lawyers: ∀x[Lx → ...]. Inside: ∃y(Wy ∧ Qxy).
   - Ask: "Which person do we pick first in (i), the lawyer or the witness?"
2. (i) truth value: let x be Nora: y = Chen works. Let x be Blake: y = Diaz works. Non-lawyers make Lx false, so the conditional is true. True.
   - Ask: "For Blake, which witness makes ∃y(Wy ∧ Qxy) true?"
3. (ii) Outer quantifier is over the witness: ∃y[Wy ∧ ∀x(Lx → Qxy)].
   - Watch for: writing the same formula as (i). Ask: "In (ii), is the witness chosen once for all lawyers, or once per lawyer?"
4. (ii) truth value: let y be Chen: Blake did not question Chen, so false. Let y be Diaz: Nora did not question Diaz, so false. No other witness was questioned at all. False.
   - Ask: "Try y = Chen. Is there a lawyer who did not question Chen?"
5. Lesson: same words, different order of picking. This is Mock Q22.
