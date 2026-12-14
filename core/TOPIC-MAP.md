# PHIL 110 final: topic map

Every skill the final can test, in the course's notation (forall x, Pitt edition, and handouts H1-H21). Priority comes from the mock final and its key (`EXAM-CUES.md`): **A** = several mock questions, **B** = one or two, **C** = background or light.

Paths: handouts are in `canvas/text/Handouts/` (file names start with a Canvas id, e.g. `17535966_H21.txt`); slides in `canvas/text/Slides/`; the Pitt text is `canvas/text/root/16847634_ForAll_X_Pitt_edition.txt`. Items for each skill: `core/items.json` (field `skill`). Drills: `core/drills/`.

| Id | Skill | Priority | Mock Qs |
|---|---|---|---|
| K01 | Arguments, validity, soundness, form | C | (1 indirectly) |
| K02 | SL logical notions: tautology, contradiction, contingency, equivalence, satisfiability, entailment | B | 1, 2 |
| K03 | SL symbolization | C | none (midterm topic) |
| K04 | SL syntax, main operator, scope, use and mention | C | none |
| K05 | Truth tables, complete and partial | B | 2 (reasoning) |
| K06 | SL natural deduction: basic rules | A | 5, 6, 7 |
| K07 | SL proof strategy and derived rules | B | 5-7 (reading a proof) |
| K08 | Proof-theoretic concepts, soundness and completeness | C | none |
| K09 | PL basics and one-quantifier translation | A | 8, 11 |
| K10 | Multiple generality: relations, nested quantifiers, quantifier order | A | 9, 10, 12 |
| K11 | PL syntax: free and bound variables, scope, sentence vs formula, arity | A | 3, 4 |
| K12 | Interpretations and truth on an interpretation | A | 13, 17, 18, 19, 20 |
| K13 | Quantifier negation and equivalence | A | 14, 15 |
| K14 | Using interpretations: counterexamples, satisfiability, non-entailment, neither tautology nor contradiction | A | 16, 21, 22, 23, 24 |
| K15 | PL natural deduction | C | none |

Teaching order for the night before: K12 → K14 → K13 → K10 → K09 → K11 → K06 → K02, then the C skills if time remains.

---

## K01 Arguments, validity, soundness, form

- **Valid:** "An argument is valid if and only if it is impossible for its premises to all be true while its conclusion is simultaneously false." (H2)
- **Sound:** "An argument is sound if and only if it is valid and it has all true premises." (H2)
- Valid also means: the premises plus the negation of the conclusion are jointly impossible (H3). So an argument with jointly impossible premises, or with a necessary conclusion, is valid.
- Form vs content: validity due to form is what SL and PL capture (H4, Pitt ch. 4). Instructor's comment on PS3: "the scope of necessity in english is bigger than the scope of tautology in SL" (comment on a PS3 submission; not in this public repo).
- **Trap:** thinking a valid argument needs true premises or a true conclusion.
- Sources: H1, H2, H3, H4; Pitt ch. 1-4; Slides 2, 3_revised, 4.

## K02 SL logical notions

- Tautology: true on every valuation. Contradiction: false on every valuation. Contingent: neither. (H11)
- Entailment: "A1, ..., AN entail C iff there is no valuation on which A1, ..., AN are all true and C is false." Written `A1, ..., AN ⊨ C`. (H11)
- Satisfiable: some valuation makes them all true (H11). Equivalent: same truth value on every valuation (Pitt ch. 11).
- Course results the mock uses: premises that include a contradiction entail anything, so the argument is valid whatever its conclusion (mock Q1, key: "No valuation makes all the premises true, so none is a counterexample"). If A and B agree on every valuation, A ↔ B is a tautology (mock Q2).
- **Trap:** mock Q2 distractor A∨B. Agreeing on every row includes rows where both are false, which make A∨B false.
- **Trap (H11):** "just because a sentence is neither a tautology nor a contradiction, this doesn't mean that it's not a necessary truth."
- Sources: H3, H11; Pitt ch. 3, 11.

## K03 SL symbolization

- Course guide (H5): "Either A or B" and "A unless B" → (A ∨ B). "Neither A nor B" → ¬(A ∨ B). "If A, then B", "A only if B", "B if A" → (A → B). "A if and only if B" → (A ↔ B).
- **Trap:** "A only if B" is A → B, not B → A (midterm practice Q2). One letter per sentence: the PS2 feedback flagged using one letter for two different sentences.
- Sources: H5; Pitt ch. 4-5; Slides 5; `core/past-exams/MIDTERM-PRACTICE.md` Q1-3.

## K04 SL syntax, main operator, scope, use and mention

- The main operator is the operator of the last rule used to build the sentence (H6; same idea for PL in H19). Scope of an operator = the subsentence it is the main operator of.
- Use vs mention: quotation marks name an expression (H7).
- Sources: H6, H7; Pitt ch. 6-7; Slides 6.

## K05 Truth tables

- Characteristic tables for ¬ ∧ ∨ → ↔ (H10). A → B is false only when A is true and B is false. A ↔ B is true when A and B match.
- A complete table has 2ⁿ rows for n sentence letters. Write each value under the main operator of its subsentence and box the main operator column (H10).
- Tests: valid iff no row makes all premises true and the conclusion false; tautology iff the main column is all T; equivalent iff the two main columns match on every row (Pitt ch. 10-11). Partial tables: assume the case you want (for example premises T and conclusion F) and work backward (Pitt ch. 13).
- Sources: H8, H9, H10, H11; Pitt ch. 8-13; Slides S8, S10, S11; `canvas/text/Additional-Exercises/` (2 and 3 practices + solutions).

## K06 SL natural deduction: basic rules

- Rule sheet: `core/RULES.md`. Basic rules: ∧I, ∧E, →I, →E, ∨I, ∨E, ¬I, ¬E, ⊥I, ⊥E, ↔I, ↔E, plus R.
- Pitt's ¬E: assume ¬A, derive ⊥, conclude A. ¬I: assume A, derive ⊥, conclude ¬A. ⊥I: from A and ¬A, get ⊥. ⊥E: from ⊥, get anything.
- →I discharges an assumption: the result A → B depends on the premises only, not on A (mock Q7 key: "Discharging the assumption P gives P → S. S by itself still depends on P.").
- →E needs the whole conditional and its whole antecedent, and yields the whole consequent (mock Q5-6 key: "Conditional elimination gives the entire consequent of line 1").
- A line inside a closed subproof cannot be cited later.
- **Trap:** citing ∧E on line 1 when line 1 is a conditional (mock Q6 distractor B). Writing S as the →E result instead of R ∧ S.
- Sources: H12, H13; Pitt ch. 14-15, 17; Slides S12, S13; `canvas/text/Additional-Exercises/17105337_ND1.txt`, `17126801_ND2.txt`.

## K07 SL proof strategy and derived rules

- Work backward from the conclusion: a conditional goal → open a subproof for →I; a negation goal → ¬I; a disjunction premise → ∨E with two subproofs (H14).
- Derived rules (H15, `core/RULES.md`): DS, MT, DNE, LEM, DeM, R.
- Sources: H14, H15; Pitt ch. 16, 18-19; Slides S14, S15.

## K08 Proof-theoretic concepts, soundness and completeness

- A ⊢ B: B is provable from A. A theorem is provable from no premises. Soundness: whatever is provable is entailed. Completeness: whatever is entailed is provable. So ⊢ and ⊨ match in SL (Pitt ch. 18, 20).
- Sources: Pitt ch. 18, 20.

## K09 PL basics and one-quantifier translation

- Names a-v, variables w-z, predicates are capital letters (H19). Every quantified claim is relative to a domain (H17).
- The four forms (H17): All Fs are Gs `∀x(Fx → Gx)`; No Fs are Gs `∀x(Fx → ¬Gx)`; Some Fs are Gs `∃x(Fx ∧ Gx)`; Some Fs are not Gs `∃x(Fx ∧ ¬Gx)`.
- "Only Fs are Gs" puts F in the consequent: "Only editors recommend Ari" = `∀x(Rxa → Ex)`; being an editor is a necessary condition (mock Q8 key).
- `¬∀x(Ex → Rxa)` = "Some editor does not recommend Ari" (mock Q11 key: the counterexample to the universal).
- **Traps:** `∃x(Fx → Gx)` for "some" (too weak); `∀x(Fx ∧ Gx)` for "all"; flipping "only".
- Sources: H16, H17; Pitt ch. 21-22; Slides S16, S17; `canvas/text/Additional-Exercises/17399852_PL1.txt`, `17470786_PL2_Translation.txt`; PS5 part 1.

## K10 Multiple generality

- Two-place predicates: order matters. In `Rxy`, x does the relating; ⟨Sammy, Tammy⟩ in L makes Lab true and Lba false (H20, H18).
- Quantifier order (H21): `∀x∃y Lxy` everyone loves someone; `∃y∀x Lxy` someone is loved by everyone; `∃y∀x Lyx` someone loves everyone; `∀x∃y Lyx` everyone is loved by someone.
- Mock Q10: "Every writer is recommended by at least one editor" = `∀x[Wx → ∃y(Ey ∧ Ryx)]`; key: "The editor can vary with the writer. In Ryx the editor is the one recommending."
- Mock Q12: "Anyone who recommends a writer also recommends an editor" = `∀x[∃y(Wy ∧ Rxy) → ∃z(Ez ∧ Rxz)]`.
- **Traps:** swapping argument order (Rxy vs Ryx); putting ∃ outside ∀ (claims one fixed witness for everyone); forgetting a conjunct when one witness must satisfy several conditions (mock Q9).
- Sources: H18, H21; Pitt ch. 23; Slides S18; PS5 part 2 (the PS5 feedback asked her to recheck 2.4, 2.7, 2.9, 2.11, 2.13).

## K11 PL syntax

- Atomic: an N-place predicate followed by exactly N terms (H19). Mock Q4: with R two-place and F one-place, only `∀x(Rxa → Fx)` is a sentence.
- Bound vs free (H19): "A variable, x, in a sentence of PL, is bound iff it occurs within the scope of a quantifier, ∀x or ∃x, whose associated variable is x." Otherwise free. A quantifier binds only free occurrences of its variable.
- Mock Q3: in `∀x(Rxy → ∃y Sxy)` only the y in Rxy is free; the ∃y begins after the arrow.
- Closed (no free variables) vs open (H19; Pitt ch. 24). Translations must be closed. The mock key treats only the closed choice as "a sentence of PL" (Q4: option B has a free y and is marked wrong).
- **Traps:** H19 and Pitt ch. 24 both call open expressions "open sentences", yet the mock key counts only the closed one as a sentence. On the exam, when asked for "a sentence of PL", pick the closed one with the right arity. Wrong arity (`Rx` with a two-place R; `Fxa` with a one-place F).
- Sources: H19; Pitt ch. 24; Slides S19; `canvas/text/Additional-Exercises/17470787_PL3_Syntax.txt`.

## K12 Interpretations and truth

- An interpretation gives a domain, a referent for each name, and for each predicate what it is true of: objects for one-place, ordered pairs ⟨ , ⟩ for two-place (H20). Written:

```text
Domain: 1, 2, 3
F: 1 and 3
R: ⟨1, 2⟩, ⟨2, 3⟩, ⟨3, 2⟩
a: 1
```

- Atomic `Rt1...tN` is true iff R is true of the referents in that order (H20).
- `∃xA` is true on I iff A is true on I[x:d] for some d in the domain; `∀xA` iff for every d (H20, H21). I[x:d] is I with x referring to d.
- Nested: for `∀x∃y Rxy`, every object must start some pair; for `∀x∃y Ryx`, every object must end some pair (mock Q19-20 key).
- Extensionality: co-referring names can be swapped without changing truth values (mock Q13 key: "Substituting a for b preserves the ordered pair denoted by the two terms"; Pitt ch. 25).
- **Traps:** reading ⟨1,2⟩ as ⟨2,1⟩; checking only one object for ∀; a blank extension means the predicate is true of nothing.
- Sources: H20, H21; Pitt ch. 25-26; Slides S20, S21; PS6 and its key.

## K13 Quantifier negation and equivalence

- `¬∀x A` ≡ `∃x ¬A`; `¬∃x A` ≡ `∀x ¬A`. So `¬∀x∃y Rxy` ≡ `∃x¬∃y Rxy` ≡ `∃x∀y ¬Rxy` (mock Q15 key, step by step).
- Vacuous truth: if nothing is F, `∀x(Fx → Gx)` is true whatever G is (mock Q14 key: "No object can be F and fail to be G").
- `∀x∃y` and `∃y∀x` are not equivalent; `∃y∀x Rxy` entails `∀x∃y Rxy`, not the reverse (H21, mock Q22).
- **Trap:** pushing ¬ through only one quantifier, or not flipping it (mock Q15 distractors).
- Sources: H20, H21; Pitt ch. 26, 32 (conversion of quantifiers).

## K14 Using interpretations

- PL versions of the SL notions, with interpretations in place of valuations (H20; Pitt ch. 27).
- **One interpretation can show:** a sentence is not a tautology (make it false) or not a contradiction (make it true); sentences are jointly satisfiable (make all true); an argument is invalid / premises do not entail the conclusion (premises true, conclusion false); two sentences are not equivalent (different values). (Pitt ch. 28; PS6 key)
- **One interpretation cannot show:** validity, tautology, contradiction, equivalence, or unsatisfiability. Those need reasoning about every interpretation (Pitt ch. 29).
- Mock Q16 key: one interpretation with A and B true "witnesses joint satisfiability"; one with A true and B false "refutes entailment from A to B. Neither settles the reverse direction."
- Write a counterexample as in the PS6 key: domain, each predicate's extension (blank = true of nothing), each name's referent. Small domains (1 or 2 objects) usually do it.
- **Traps:** concluding "valid" because one interpretation makes premises and conclusion true; forgetting the domain cannot be empty ("A domain must have at least one member", Pitt ch. 21).
- Sources: Pitt ch. 27-29 (ch. 28 p. 171 Practice A.3 and Practice C are cited in the mock key); H20, H21; PS6 and key; Calgary solutions.

## K15 PL natural deduction (light)

- ∀E: from ∀x A, get A with a name for x. ∃I: from A with a name, get ∃x A. ∀I: the name must be arbitrary (not in any premise or open assumption). ∃E: from ∃x A, assume A with a new name, derive a conclusion without that name. Conversion of quantifiers (CQ): ¬∀ ↔ ∃¬ etc. (Pitt ch. 30-33).
- Taught only briefly (Dec 3 announcement); no PL proof on the mock.
- Sources: Pitt ch. 30-34.

## Not found on Canvas

- Venn diagrams (syllabus, Sep 24, "Canvas handout"): no Venn handout is in the course files. Low priority.
- Identity (=) and definite descriptions: not in the Pitt edition's chapters 1-34 and not on the mock.

## Practice exercises and where their solutions are

The Dec 14 announcement says to work the textbook's practice exercises and check them against the Calgary solutions (`canvas/text/Calgary-Edition-and-Solution/16852345_forallxyyc-solutions.txt`). The solutions booklet is numbered by Calgary chapter. Chapters with the same title:

| Skill | Pitt chapter | Calgary chapter (solutions) |
|---|---|---|
| K02 | 11 Semantic concepts | 12 Semantic concepts |
| K05 | 10 Complete truth tables; 13 Partial truth tables | 11 Complete truth tables; 15 Partial truth tables |
| K06 | 15 Basic rules for SL | 17 Basic rules for TFL |
| K07 | 17 Additional rules; 19 Derived rules | 19 Additional rules for TFL; 21 Derived rules |
| K09 | 22 Sentences with one quantifier | 24 Sentences with one quantifier |
| K10 | 23 Multiple generality | 25 Multiple generality |
| K11 | 24 Sentences of PL | 27 Sentences of FOL |
| K12 | 26 Truth in PL | 31 Truth in FOL |
| K14 | 27 Semantic concepts; 28 Using interpretations | 32 Semantic concepts; 33 Using interpretations |
| K15 | 30 Basic rules for PL; 32 Conversion of quantifiers | 36 Basic rules for FOL; 38 Conversion of quantifiers |

Matching is by chapter title only; exercise numbers can differ between the editions. Skip Calgary exercises that use identity (=) or definite descriptions.
