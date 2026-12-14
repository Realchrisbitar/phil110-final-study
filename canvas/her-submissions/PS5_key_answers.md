# PS5 answer key: transcription

Transcription of the instructor's PS5 key (Problem Set 5, Predicate Logic, phil 110), a 6-page PDF attached to a Canvas comment. The pages were rendered and read visually, because the answers are circled letters and handwriting that the PDF text layer does not contain. Items marked "as read" are handwritten formulas whose subscripts or symbols were hard to make out.

The key's own legend (page 1): green marks = correct, purple marks = wrong, blue marks = extra-credit notes.

## 1 Translation

| ID | Question (short) | Key's answer |
|---|---|---|
| 1-1 | Some funders trust J.D., and some don't | (c) circled |
| 1-2 | J.D. trusts only senators or funders (two correct answers) | (a) and (d) circled |
| 1-3 | Which sentence translates ∀x[(Sx ∧ Rxj) → Tmx] | (b) circled |
| 1-4 | Every senator who funds the campaign trusts exactly one of J.D. and Marco | (c) circled |
| 1-5 | Every funder trusts Marco unless J.D. threatens them | (d) circled |
| 1-6 | If any funders trust J.D., at least one of them also trusts Marco | (b) circled |
| 1-7 | Which sentence translates ¬∀x[(Fx ∧ Txm) → Txj] | (c) circled |

## 2 Translate into predicate logic (Albuquerque)

| ID | Question (short) | Key's answer |
|---|---|---|
| 2-1 | Elliott offered Walter money, but Walter won't take it from him | Oeh ∧ ¬Ahe |
| 2-2 | Walter would work for Gus, even though he doesn't respect him | Whg ∧ ¬Rhg |
| 2-3 | There is someone Walter respects whose money he won't take | ∃x(Rhx ∧ ¬Ahx) (rechecked at higher resolution: the first predicate is R) |
| 2-4 | Gus has offered money only to people willing to work for him | ∀x(Ogx → Wxg) |
| 2-5 | Jesse would work for anyone who respects him, while Walter would work only for someone who respects him | ∀x(Rxj → Wjx) ∧ ∀x(Whx → Rxh) (written vertically in the margin; rechecked) |
| 2-6 | Mike has offered money to both Walter and Jesse; Jesse would take Mike's money, but Walter wouldn't | (Omj ∧ Omh) ∧ (Ajm ∧ ¬Ahm) |
| 2-7 | Everyone Mike respects has offered money to someone in debt | ∀x[Rmx → ∃y(Dy ∧ Oxy)] |
| 2-8 | Anyone who has offered money to someone in debt respects someone who has done the same | ∀x∃y∃z[(Dy ∧ Oxy ∧ Ozy) → Rxz]; green note: "and other ways are possible too!" |
| 2-9 | People who respect someone who has offered money to a person in debt would work for people in debt, and for people who have offered money to someone in debt, only if the prospective employer respects the prospective worker | ∀x[(∃y∃z(Dz ∧ Oyz) ∧ Rxy) → ∀y₂([Dy₂ ∨ ∃z₂(Dz₂ ∧ Oy₂z₂)] → (Wxy₂ → Ry₂x))] (rechecked at higher resolution; subscript placement as best read) |
| 2-10 | Someone took both Eren and Historia captive | ∃x(Kxe ∧ Kxh) |
| 2-11 | Armin spoke up for someone Jean had taken captive | ∃x(Vax ∧ Kjx) |
| 2-12 | Mikasa trusts Eren, and Eren trusts her in return | Tme ∧ Tem |
| 2-13 | Armin spoke up for a captive he did not trust | ∃x(Cx ∧ (Vax ∧ ¬Tax)) |
| 2-14 | A Scout spoke up for someone who had once taken that Scout captive | ∃x(Sx ∧ ∃y(Vxy ∧ Kyx)) |
| 2-15 | Everyone Eren trusts has spoken up for a captive | ∀x(Tex → ∃y(Cy ∧ Vxy)) |
| 2-16 | Anyone who has spoken up for a captive trusts someone who has done the same | ∀x[∃y(Cy ∧ Vxy) → ∃z(∃y₂(Cy₂ ∧ Vzy₂) ∧ Txz)] (rechecked) |
| 2-17 | Suppose you trust someone who has spoken up for a captive; then there is a captive for whom both you and someone who trusts you have spoken up | ∀x[∃y[Txy ∧ ∃z(Cz ∧ Vyz)] → ∃z₂([Cz₂ ∧ Vxz₂] ∧ ∃y₂[Ty₂x ∧ Vy₂z₂])] (rechecked: "someone who trusts you" is Ty₂x) |

## 3 Working with predicate logic (hearing)

| ID | Question (short) | Key's answer |
|---|---|---|
| 3-1 (a) | "Every lawyer trusts at least one lawyer", domain = lawyers | ∀x∃y Txy |
| 3-1 (b) | Same sentence, domain = people at the hearing | ∀x(Lx → ∃y(Ly ∧ Txy)) |
| 3-2 (i) | Each lawyer questioned at least one witness | ∀x∃y[Lx → (Wy ∧ Qxy)], marked true (T) |
| 3-2 (ii) | There is a witness whom every lawyer questioned | ∃y∀x[Wy ∧ (Lx → Qxy)], marked false (F) |
| 3-3 | Add one pair of parentheses to ¬∃x Lx ∧ Qxb so it says "No lawyer questioned Blake" | ¬∃x(Lx ∧ Qxb) |
| 3-4 | Rewrite ∀x[Lx → (Txn ∧ ∃x Qnx)] with y as the inner variable; choose the English | Rewrite: ∃y(Qny); English: (c) circled ("For each lawyer, that lawyer trusts Nora and Nora questioned someone") |
| 3-5 (i) | Nora is a witness | C |
| 3-5 (ii) | Nora trusts a witness | A |
| 3-5 (iii) | As a rule, a witness trusts any lawyer who questioned them | B (D is unused) |
| 3-6 (i) | Nora trusts a witness | ∃y(Wy ∧ Tny) |
| 3-6 (ii) | Every lawyer trusts a witness | ∀x[Lx → ∃y(Wy ∧ Txy)] |
| 3-6 (iii) | A witness trusts Nora | ∃y(Wy ∧ Tyn) |

## Notes the key also carries (not answers)

- 1-2: blue note "J.D. trusts all people who are either Senator or funder!" and a note that ¬(P ∧ ¬Q) is equivalent to P → Q.
- 1-3: a purple rewrite ∀x[(Sx ∧ Tmx) → Rxj] is marked wrong; blue note "either J.D. or Marco (not anyone else) but not both!" sits beside 1-4.
- 1-4: purple notes: (a) "they may trust both J and m in this case!", (b) "they may trust neither in this case!", (d) "again, like (a), both can be true!"
- 1-5: blue circle on "unless"; blue note that P ∨ Q is equivalent to both P → Q and ¬Q → P; a small purple note on ¬P → Q (unclear).
- 1-6: blue note "If there is one funder who trusts J.D., that person trust Marco too!"
- 1-7: purple notes (unclear, partly rewritten quantifier forms) and a purple Tmx under (d).
- 2-4: purple converse ∀x(Wxg → Ogx) marked wrong, with note "All people who would work for Gus are offered money by him."
- 2-5: blue notes "we don't know if he wouldn't work for someone who doesn't respect him!" and "we don't know if he would work for all people who respect him!"
- 2-17: blue circles on "Suppose" and "Then", with "if ... then" and "anyone" written in the margin.
- 3-5: blue circle on "As a rule"; purple underline on Tyx in option D.
