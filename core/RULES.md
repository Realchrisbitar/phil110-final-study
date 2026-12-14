# Natural deduction rule sheet

The midterm gave students this sheet (basic and derived rules) during the exam (Oct 22 announcement). Whether the final does is not stated on Canvas. Pitt edition, Appendix C. Original: `canvas/files/root/17156731_ND_rules.pdf` (also in Exams/).

Reading the sheet: `m`, `n` are cited line numbers; `i–j` is a subproof from its assumption on line i to its last line j. Pitt's ¬E means: assume ¬A, derive ⊥, conclude A. ⊥E means: from ⊥, conclude anything.

```text
APPENDIX C. QUICK REFERENCE                                              208


3.3   Basic deduction rules for SL

Conjunction                      Contradiction

m     A
n     B
      A∧ B        ∧I m, n
                                     m   ¬A
                                     n   A
m     A∧ B
                                         ⊥       ⊥I m, n
      A           ∧E m

                                     m   ⊥
m     A∧ B
                                         A       ⊥E m
      B           ∧E m



Conditional

i         A
 j        B
                                 Disjunction
      A→ B          →I i – j


m     A→ B
n     A                              m   A
      B             →E m, n              A∨ B       ∨I m


                                     m   A
Negation
                                         B∨ A       ∨I m

i         A
                                     m   A∨ B
 j        ⊥
                                     i       A
      ¬A       ¬I i – j
                                     j       C
i         ¬A                         k       B
 j        ⊥                          l       C
      A          ¬E i – j                C          ∨E m, i – j , k –l
3.3. BASIC DEDUCTION RULES FOR SL   209


Biconditional

i        A
 j       B
k        B
l        A
     A↔ B       ↔I i – j , k –l


m    A↔ B
n    A
     B          ↔E m, n


m    A↔ B
n    B
     A          ↔E m, n
APPENDIX C. QUICK REFERENCE                                    210


3.4   Derived rules for SL

Disjunctive syllogism         Excluded middle

m     A∨ B
                              i        A
n     ¬A
                               j       B
      B          DS m, n
                              k        ¬A
m     A∨ B                    l        B
n     ¬B                           B        LEM i – j , k –l
      A          DS m, n


Reiteration
                              De Morgan Rules
m     A
      A     Rm                m    ¬(A ∨ B)
                                   ¬A ∧ ¬B       DeM m
Modus Tollens
                              m    ¬A ∧ ¬B
m     A→ B
                                   ¬(A ∨ B)      DeM m
n     ¬B
      ¬A          MT m, n
                              m    ¬(A ∧ B)
                                   ¬A ∨ ¬B       DeM m
Double-negation elimination

m     ¬¬A                     m    ¬A ∨ ¬B
      A       DNE m                ¬(A ∧ B)      DeM m
```

## The instructor's one-page summary of the basic rules

Source: `canvas/text/root/17105330_summary_of_natural_deduction_basic_rules.txt` (extracted in raw mode; the layout copy beside it keeps columns).

```text
summary of natural deduction rules
Assumption
◃ A
Conjunction Introduction (∧I )
A
B
◃ A∧ B
Conjunction Elimination (∧E)
A∧ B
◃ A
◃ B
Disjunction Introduction (∨I )
A
◃ A∨ B
◃ B∨ A
Disjunction Elimination (∨E)
A∨ B
A
. . .
C
B
. . .
C
◃ C
Conditional Introduction (→ I )
A
. . .
B
◃ A→ B
Conditional Elimination (→ E)
A→ B
A
◃ B
Biconditional Introduction
(↔ I )
A
. . .
B
B
. . .
A
◃ A↔ B
Biconditional Elimination
(↔ E)
A↔ B
A
◃ B
A↔ B
B
◃ A
Negation Introduction (¬I )
A
. . .
⊥
◃ ¬A
Negation Elimination (¬E)
¬A
. . .
⊥
◃ A
Contradiction Introduction (⊥I )
A
¬A
◃ ⊥
Contradiction Elimination (⊥E)
⊥
◃ A
50```
