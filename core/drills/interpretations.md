# Interpretation drills

Skills: K12 truth on an interpretation · K13 quantifier negation and order · K14 using interpretations (counterexamples, joint satisfiability, non-equivalence, contingency).
Exam link: Mock Final Q13-24. The Dec 14 announcement singles out constructing and writing out an interpretation, in the PS6 Key style.

How to use: show only the **Problem** block. Everything under the TUTOR ONLY line is for you. Every truth value below was recomputed by script before it was written here.

Format to expect from the student (PS6 Key, H20):

```
domain : 1, 2
F : 1
R : ⟨1, 2⟩, ⟨2, 2⟩
a : 1
```

A blank after a predicate means it is true of nothing (Mock Q21 note).

Semantics to quote (H20 §9, H21 §1):

- ∃x A is true on I iff A is true on I[x : d] for **some** d in the domain.
- ∀x A is true on I iff A is true on I[x : d] for **every** d in the domain.
- I[x : d] is I, except that x refers to d. The instructor also says: "let x refer to d".

---

## D-INT-01 · Atomic and one-quantifier sentences

- Skill: K12 · Difficulty: 1 · Source: modelled on Mock Q17-18 and H20 §6-9

**Problem.** Interpretation I:

```
domain : 1, 2, 3
F : 1, 2
G : 2
R : ⟨1, 2⟩, ⟨2, 2⟩, ⟨3, 1⟩
a : 1
b : 2
```

True or false on I? (a) Fa ∧ ¬Ga (b) Rab → Rba (c) ∃x(Fx ∧ Gx) (d) ∀x(Gx → Fx)

> **TUTOR ONLY: do not show the student**

**Answer.** (a) T (b) F (c) T (d) T

**Worked evaluation**

- (a) a refers to 1. 1 is in F, so Fa is T. 1 is not in G, so Ga is F and ¬Ga is T. T ∧ T = **T**.
- (b) Rab asks for ⟨1, 2⟩. It is listed, so Rab is T. Rba asks for ⟨2, 1⟩. Not listed, so F. T → F = **F**.
- (c) On I[x : 2], Fx is T (2 in F) and Gx is T (2 in G). So Fx ∧ Gx is T on some I[x : d]. **T**.
- (d) I[x : 1]: Gx F, so Gx → Fx is T. I[x : 2]: Gx T, Fx T, so T. I[x : 3]: Gx F, so T. True on every I[x : d]. **T**.

**Tutor steps**

1. Look up what each name refers to before anything else.
   - Ask: "What does a refer to? So what pair does Rab ask about?"
2. For (b), the order of the pair matters.
   - Watch for: treating ⟨1, 2⟩ as also giving Rba.
   - Ask: "Is ⟨2, 1⟩ in the list?"
3. For (c), find one witness.
   - Ask: "Which object can you let x refer to so that Fx ∧ Gx comes out true?"
4. For (d), check every object.
   - Watch for: checking only 2 and stopping. Ask: "What about I[x : 1] and I[x : 3]? Why is the conditional true there?"

---

## D-INT-02 · Two quantifiers on the same interpretation

- Skill: K12, K13 · Difficulty: 2 · Source: modelled on Mock Q19-22 and H21 §7-10

**Problem.** Same interpretation I as D-INT-01. True or false? (a) ∀x∃y Rxy (b) ∃y∀x Rxy (c) ∀x∃y Ryx (d) ∃x Rxx

> **TUTOR ONLY: do not show the student**

**Answer.** (a) T (b) F (c) F (d) T

**Worked evaluation**

- (a) Let x refer to 1: let y refer to 2, ⟨1, 2⟩ is in R. Let x refer to 2: y refers to 2, ⟨2, 2⟩ is in R. Let x refer to 3: y refers to 1, ⟨3, 1⟩ is in R. ∃y Rxy is true whatever x refers to. **T**.
- (b) Choose y first and keep it fixed. y = 1: need ⟨1,1⟩, ⟨2,1⟩, ⟨3,1⟩; ⟨1,1⟩ is missing. y = 2: need ⟨1,2⟩, ⟨2,2⟩, ⟨3,2⟩; ⟨3,2⟩ is missing. y = 3: ⟨1,3⟩ is missing. No choice of y works. **F**.
- (c) ∀x∃y Ryx: every object must be the second member of some pair. 3 is never second. So on I[x : 3], ∃y Ryx is false. **F**.
- (d) I[x : 2]: ⟨2, 2⟩ is in R. **T**.

**Tutor steps**

1. Read the outer quantifier first. Ask: "In (a), which variable do you fix first?"
2. In (a), y may change with x.
   - Ask: "For x = 3, which y works?"
3. In (b), y is chosen once for all x.
   - Watch for: "true, because each x relates to something". That is (a), not (b).
   - Ask: "Pick y = 2. Does every x bear R to 2?"
4. In (c), say it in words: "everything is R'd by something". Look down the second column of the pairs.
   - Ask: "Which objects ever appear second in a pair?"
5. In (d), Rxx needs a pair with the same object twice.

---

## D-INT-03 · Mock-final interpretation, new sentences

- Skill: K12 · Difficulty: 2 · Source: interpretation from Mock Final Q17-20 (new sentences)

**Problem.**

```
domain : 1, 2, 3
F : 1, 3
G : 2, 3
R : ⟨1, 2⟩, ⟨2, 3⟩, ⟨3, 2⟩
a : 1
b : 2
```

True or false? (a) ∀x(Gx → ∃y Ryx) (b) ∃x(Fx ∧ ∀y ¬Ryx) (c) ¬∃x Rxa (d) ∀x∀y(Rxy → Ryx)

> **TUTOR ONLY: do not show the student**

**Answer.** (a) T (b) T (c) T (d) F

**Worked evaluation**

- (a) I[x : 1]: Gx is F, so the conditional is T. I[x : 2]: Gx T; ∃y Ryx asks if something bears R to 2: ⟨1, 2⟩, yes. T. I[x : 3]: Gx T; ⟨2, 3⟩ is in R. T. **T**.
- (b) Let x refer to 1. Fx is T. ∀y ¬Ryx: is anything R to 1? No pair ends in 1. So ¬Ryx is T for every y. Fx ∧ ∀y ¬Ryx is T on I[x : 1]. **T**.
- (c) a refers to 1. ∃x Rxa asks for a pair ending in 1. None. So ∃x Rxa is F and ¬∃x Rxa is **T**.
- (d) Let x refer to 1 and y refer to 2. R12 is T, R21 is F. The conditional is F on I[x : 1][y : 2]. So **F**.

**Tutor steps**

1. (a) Ask: "For x = 1, do you even need to look at R? Why not?"
2. (b) Watch for: reading ∀y ¬Ryx as "1 relates to nothing". 1 does relate to 2. The formula asks about things relating **to** 1.
   - Ask: "In Ryx, which slot holds x?"
3. (c) Ask: "What would make ∃x Rxa true? Is there such a pair?"
4. (d) Symmetry fails with one bad pair. Ask: "Find one pair whose reverse is missing."

---

## D-INT-04 · Build a counterexample (two-place, names)

- Skill: K14 · Difficulty: 2 · Source: PS6 Key, Part A.4

**Problem.** Show that Zab, ∃y Zya ⊭ Zba.

> **TUTOR ONLY: do not show the student**

**Answer.** (PS6 Key)

```
domain : 1, 2
Z : ⟨1, 2⟩, ⟨1, 1⟩
a : 1
b : 2
```

- Zab: ⟨1, 2⟩ is in Z. T.
- ∃y Zya: on I[y : 1], ⟨1, 1⟩ is in Z. T.
- Zba: ⟨2, 1⟩ is not in Z. **F**.

**Tutor steps**

1. Goal: premises true, conclusion false. Ask: "What must the interpretation do to each sentence?"
2. Start with the conclusion: make Zba false. Give a and b different objects.
   - Watch for: a and b both 1. Then Zab and Zba are the same pair (Mock Q13 idea).
   - Ask: "If a and b refer to the same object, can Zab be true and Zba false?"
3. Make Zab true: add ⟨1, 2⟩.
4. Make ∃y Zya true without adding ⟨2, 1⟩: add ⟨1, 1⟩.
   - Ask: "Which y could you use, other than b?"
5. Write it out in the PS6 format and check each sentence aloud.

---

## D-INT-05 · Counterexample with an existential conditional premise

- Skill: K14 · Difficulty: 2 · Source: PS6 Key, Part A.5

**Problem.** Show that ∃z(Fz ∧ Gz), ∃x Gx → ∃y Hy ⊭ ∃w(Fw ∧ Hw).

> **TUTOR ONLY: do not show the student**

**Answer.** (PS6 Key)

```
domain : 1, 2
F : 1
G : 1
H : 2
```

- ∃z(Fz ∧ Gz): I[z : 1], F and G both hold. T.
- ∃x Gx → ∃y Hy: ∃x Gx is T (1). ∃y Hy is T (2). T → T = T.
- ∃w(Fw ∧ Hw): I[w : 1]: Hw F. I[w : 2]: Fw F. **F**.

**Tutor steps**

1. Premise 1 forces something F and G. Call it 1.
2. Then ∃x Gx is true, so premise 2 forces something H.
   - Ask: "Once ∃x Gx is true, what does premise 2 demand?"
3. Make the H-thing a different object so nothing is F and H.
   - Watch for: H : 1. Then the conclusion is true.
   - Ask: "If the H-thing is also F, what happens to the conclusion?"
4. Check the conclusion on every I[w : d].

---

## D-INT-06 · Counterexample with two relations

- Skill: K14 · Difficulty: 3 · Source: PS6 Key, Part A.6

**Problem.** Show that ∀x Uxa, ∀y Oay ⊭ ∀x Oxx.

> **TUTOR ONLY: do not show the student**

**Answer.** (PS6 Key)

```
domain : 1, 2
U : ⟨1, 1⟩, ⟨2, 1⟩
O : ⟨1, 1⟩, ⟨1, 2⟩
a : 1
```

- ∀x Uxa: I[x : 1] needs ⟨1, 1⟩, yes. I[x : 2] needs ⟨2, 1⟩, yes. T.
- ∀y Oay: I[y : 1] needs ⟨1, 1⟩, yes. I[y : 2] needs ⟨1, 2⟩, yes. T.
- ∀x Oxx: I[x : 2] needs ⟨2, 2⟩. Missing. **F**.

**Tutor steps**

1. Ask: "Why can't the domain have just one object here?" (Then ∀y Oay gives ⟨1, 1⟩, which makes ∀x Oxx true.)
2. Fix a : 1 and add a second object, 2.
3. Premise 1: every x bears U to 1. List ⟨1, 1⟩ and ⟨2, 1⟩.
4. Premise 2: 1 bears O to everything. List ⟨1, 1⟩ and ⟨1, 2⟩.
   - Watch for: ⟨2, 1⟩ in O (argument order). Ask: "In Oay, who is first?"
5. Conclusion fails at 2 because ⟨2, 2⟩ is not in O.

---

## D-INT-07 · Counterexample where the conditional premise is true vacuously

- Skill: K14 · Difficulty: 2 · Source: PS6 Key, Part A.8

**Problem.** Show that Lab → ∀x Lxb, ∃x Lxb ⊭ Lbb.

> **TUTOR ONLY: do not show the student**

**Answer.** (PS6 Key)

```
domain : 1, 2, 3
L : ⟨3, 2⟩
a : 1
b : 2
```

- Lab: ⟨1, 2⟩ not in L, so F. So Lab → ∀x Lxb is T.
- ∃x Lxb: I[x : 3] gives ⟨3, 2⟩. T.
- Lbb: ⟨2, 2⟩ not in L. **F**.

A smaller one also works: domain 1, 2; L : ⟨1, 2⟩; a : 2; b : 2. (Checked: premises T, conclusion F.)

**Tutor steps**

1. Ask: "Premise 1 is a conditional. What is the cheapest way to make it true?" (False antecedent.)
2. Make Lab false.
   - Watch for: making Lab true. Then ∀x Lxb must hold, which gives Lbb.
   - Ask: "If Lab were true, what would premise 1 force about Lbb?"
3. Make ∃x Lxb true with some object other than b.
4. Check Lbb is false.

---

## D-INT-08 · Joint satisfiability

- Skill: K14 · Difficulty: 2 · Source: PS6 Key, Part C.2

**Problem.** Domain: people. Px: x is a philosopher. Fxy: x is friends with y. k: Kanye. Translate and show jointly satisfiable: "Kanye is a philosopher. No philosopher is friends with Kanye. Some philosopher is friends with themselves."

> **TUTOR ONLY: do not show the student**

**Answer.** Pk, ∀x(Px → ¬Fxk), ∃y(Py ∧ Fyy). (PS6 Key)

```
domain : 1, 2
P : 1, 2
F : ⟨2, 2⟩
k : 1
```

- Pk: 1 is in P. T.
- ∀x(Px → ¬Fxk): I[x : 1]: ⟨1, 1⟩ not in F, so ¬Fxk T. I[x : 2]: ⟨2, 1⟩ not in F, so T. T.
- ∃y(Py ∧ Fyy): I[y : 2]: P and ⟨2, 2⟩. T.

**Tutor steps**

1. Ask: "What does joint satisfiability need? How many interpretations?"
2. Notice the trap: Kanye is a philosopher, so Kanye cannot be friends with himself (premise 2 with x = Kanye).
   - Ask: "Can the self-friend in sentence 3 be Kanye?"
3. So add a second philosopher, 2, with ⟨2, 2⟩.
4. Check premise 2 for every x, including 2: is ⟨2, 1⟩ in F? No. Good.

---

## D-INT-09 · Satisfiability with a nested quantifier, one-object domain

- Skill: K14 · Difficulty: 3 · Source: PS6 Key, Part C.6

**Problem.** Show ∀x[Qx → ∃y(Qy ∧ Fxy)], Qk, Fkl jointly satisfiable.

> **TUTOR ONLY: do not show the student**

**Answer.** (PS6 Key)

```
domain : 1
Q : 1
F : ⟨1, 1⟩
k : 1
l : 1
```

- Sentence 1: I[x : 1]: Qx T. ∃y(Qy ∧ Fxy): I[x : 1][y : 1]: Q1 and ⟨1, 1⟩. T. So the conditional is T. Only one object, so the ∀ is T.
- Qk: T. Fkl: ⟨1, 1⟩. T.

**Tutor steps**

1. Ask: "Do k and l have to name different objects?" (No. Two names can co-refer.)
2. With one object, every quantifier just checks object 1.
3. Walk through I[x : 1] then I[x : 1][y : 1] explicitly.
   - Watch for: skipping the inner ∃. Ask: "With x fixed at 1, which y makes Qy ∧ Fxy true?"

---

## D-INT-10 · Neither tautology nor contradiction

- Skill: K14 · Difficulty: 2 · Source: PS6 Key, Part B.2

**Problem.** Domain: people. Dx: x is a Democrat. Ix: x has done something illegal. d: Donald Trump. Translate "If some Democrat has done something illegal, then Trump hasn't done something illegal." Show it is neither a tautology nor a contradiction.

> **TUTOR ONLY: do not show the student**

**Answer.** ∃x(Dx ∧ Ix) → ¬Id. (PS6 Key)

True:
```
domain : 1
D :
I :
d : 1
```
∃x(Dx ∧ Ix) is F (nothing is D), so the conditional is **T**.

False:
```
domain : 1
D : 1
I : 1
d : 1
```
∃x(Dx ∧ Ix) is T (I[x : 1]). Id is T, so ¬Id is F. T → F = **F**.

**Tutor steps**

1. Ask: "How many interpretations do you need, and what must each do?"
2. True one: easiest is to make the antecedent false. Empty extensions are allowed.
3. False one: antecedent T and consequent F. So someone is D and I, and Trump is I.
   - Watch for: making Trump a different object who is not I. Then the consequent is T.
   - Ask: "To make ¬Id false, what must be true of Trump?"
4. Note: Trump himself can be the Democrat witness. One object is enough.

---

## D-INT-11 · Not equivalent

- Skill: K14, K13 · Difficulty: 2 · Source: modelled on Pitt ch. 28 and Mock Q23(D) pattern

**Problem.** Show that ∀x(Fx ∨ Gx) and ∀x Fx ∨ ∀x Gx are not equivalent.

> **TUTOR ONLY: do not show the student**

**Answer.**

```
domain : 1, 2
F : 1
G : 2
```

- ∀x(Fx ∨ Gx): I[x : 1]: Fx T. I[x : 2]: Gx T. **T**.
- ∀x Fx: I[x : 2] Fx F, so F. ∀x Gx: I[x : 1] Gx F, so F. F ∨ F = **F**.

They differ on this interpretation, so not equivalent.

**Tutor steps**

1. Ask: "What does it take to show two sentences are not equivalent?" (One interpretation where they differ.)
2. Ask: "Which of the two is stronger?" (∀x Fx ∨ ∀x Gx entails ∀x(Fx ∨ Gx), not the reverse.)
3. So make the weaker one true and the stronger one false: split the domain, some F and the rest G.
   - Watch for: a one-object domain. Then they always agree.
4. Write it out and check both sentences on each I[x : d].

---

## D-INT-12 · Quantifier order: entailment one way only

- Skill: K13, K14 · Difficulty: 3 · Source: modelled on Mock Q22 and H21 §6-10

**Problem.** (a) Explain why ∃x∀y Rxy entails ∀y∃x Rxy. (b) Show that ∀y∃x Rxy does not entail ∃x∀y Rxy.

> **TUTOR ONLY: do not show the student**

**Answer.**

(a) Suppose ∃x∀y Rxy is true on I. Then some object, call it Bob, bears R to everything. Now let y refer to any object d. Let x refer to Bob. Rxy is true. So ∃x Rxy is true whatever y refers to. So ∀y∃x Rxy is true.

(b)
```
domain : 1, 2
R : ⟨1, 1⟩, ⟨2, 2⟩
```
- ∀y∃x Rxy: let y refer to 1: let x refer to 1, ⟨1, 1⟩. Let y refer to 2: x refers to 2, ⟨2, 2⟩. **T**.
- ∃x∀y Rxy: x = 1: ⟨1, 2⟩ missing. x = 2: ⟨2, 1⟩ missing. **F**.

**Tutor steps**

1. Translate both with a key in mind (Lxy: x loves y): (a) "Someone loves everyone". Then "Everyone is loved by someone."
   - Ask: "If one person loves everyone, is everyone loved by someone?"
2. For (b) you need the ∀∃ sentence true and the ∃∀ false.
   - Ask: "Can each object get its own x?"
3. Let each object relate only to itself.
   - Watch for: a one-object domain with ⟨1, 1⟩. Both come out true.
4. Check ∃x∀y Rxy by fixing x first, then running through all y.

---

## D-INT-13 · Single change to make a sentence true

- Skill: K12 · Difficulty: 2 · Source: modelled on Mock Q20

**Problem.** Same interpretation I as D-INT-01 (R : ⟨1, 2⟩, ⟨2, 2⟩, ⟨3, 1⟩). Which single pair, added to R, makes ∃y∀x Rxy true? (A) ⟨1, 1⟩ (B) ⟨2, 1⟩ (C) ⟨3, 2⟩ (D) ⟨1, 3⟩

> **TUTOR ONLY: do not show the student**

**Answer.** (C) ⟨3, 2⟩.

With ⟨3, 2⟩ added, let y refer to 2: ⟨1, 2⟩, ⟨2, 2⟩, ⟨3, 2⟩ are all in R. So ∀x Rxy is true on I[y : 2]. The other options leave every y missing at least one pair. (Checked all four by script.)

**Tutor steps**

1. Say it in words: "some object is R'd by everything."
2. For each candidate y, list which pairs ⟨x, y⟩ are present and which are missing.
   - Ask: "For y = 2, which x is missing?"
3. y = 2 is missing only ⟨3, 2⟩. y = 1 is missing two pairs. y = 3 is missing three.
   - Watch for: (B) ⟨2, 1⟩. Then y = 1 still lacks ⟨1, 1⟩.
4. One added pair can only fix a y that is missing one pair.

---

## D-INT-14 · Nested evaluation, full write-up

- Skill: K12 · Difficulty: 3 · Source: modelled on H21 §2-4 write-up style and PS6 Part C.4 sentence shape

**Problem.**

```
domain : 1, 2, 3
F : 1, 3
G : 2
R : ⟨1, 2⟩, ⟨3, 3⟩
```

Is ∀x(Fx → ∃y(Gy ∧ Rxy)) true or false? Write out the reasoning with modified interpretations.

> **TUTOR ONLY: do not show the student**

**Answer.** False.

- I[x : 1]: Fx T. ∃y(Gy ∧ Rxy): I[x : 1][y : 2]: G2 T, ⟨1, 2⟩ T. So T. Conditional T.
- I[x : 2]: Fx F. Conditional T.
- I[x : 3]: Fx T. ∃y(Gy ∧ Rxy): only 2 is G, and ⟨3, 2⟩ is not in R. y = 1 and y = 3 fail Gy. So F. Conditional **F**.

Fx → ∃y(Gy ∧ Rxy) is false on I[x : 3], so the universal is **false**.

**Tutor steps**

1. Ask: "Read it in words." (Every F bears R to some G.)
2. Go object by object. For objects that are not F, stop early.
3. For x = 3, check every y.
   - Watch for: counting ⟨3, 3⟩ as a witness. 3 is not G.
   - Ask: "Is the object 3 relates to a G?"
4. One failing x is enough to make ∀ false. Ask: "Do you need to check anything after x = 3?"

---

## D-INT-15 · Contingent quantified sentence

- Skill: K14 · Difficulty: 2 · Source: modelled on Mock Q24 and Pitt ch. 28 Practice A.3

**Problem.** Show that ∃x Fx → ∀x Fx is neither a tautology nor a contradiction.

> **TUTOR ONLY: do not show the student**

**Answer.**

True:
```
domain : 1
F : 1
```
∃x Fx T, ∀x Fx T. T → T = **T**.

False:
```
domain : 1, 2
F : 1
```
∃x Fx T (1). ∀x Fx F (2 is not F). T → F = **F**.

**Tutor steps**

1. Ask: "Which interpretations make a conditional false?" (antecedent T, consequent F)
2. For the false one, something must be F and something not F. So at least two objects.
   - Watch for: a one-object domain for the false interpretation. Then "some F" and "all F" agree.
3. For the true one, any one-object domain works (even F blank: the antecedent is false).
4. Name both interpretations and give the value of each part.
