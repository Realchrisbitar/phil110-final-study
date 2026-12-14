# Mock final exam (instructor, posted Dec 14)

Text copy of the course file(s) below, as extracted from the PDF (layout kept). Original PDF: same path under `canvas/files/`.

Source: `canvas/text/Exams/17640045_Mock_Final.txt`

```text
PHIL 110 · INTRODUCTION TO LOGIC                                                               FALL 2026



Mock Final Exam
Logical concepts and PL syntax


Name

Choose one answer for each of the 24 questions. Circle its letter.


1.   An SL argument has a contradiction among its premises. What follows about the argument?
     A.   It is sound if its conclusion happens to be true.
     B.   It is valid only if its conclusion is a tautology.
     C.   It is valid, whatever its conclusion.
     D.   It is invalid whenever its conclusion can be false.


2.   A and B are contingent SL sentences. A and B have the same truth value on every valuation.
     Which sentence must be a tautology?
     A.   A∧B
     B.   A ↔ ¬B
     C.   A∨B
     D.   A↔B


3.   In ∀x(Rxy → ∃y Sxy), which variable occurrences are free?
     A.   Only the y in Rxy.
     B.   Both occurrences of y in the atomic formulas.
     C.   Only the x in Sxy.
     D.   None of the occurrences.


4.   Which is a sentence of PL if R is a two-place predicate, F is a one-place predicate, and a is a
     name?
     A.   ∀x(Rx → Fx)
     B.   ∀x(Rxy → Fx)
     C.   ∀x(Rxa → Fxa)
     D.   ∀x(Rxa → Fx)




                                                                                 Mock Final Exam   ·   1/6
PHIL 110 · INTRODUCTION TO LOGIC                                                          FALL 2026



Mock Final Exam
Natural deduction for SL


Use the proof below for questions 5–7.

 1   (P ∨ Q) → (R ∧ S)                        Premise

 2        P                                   Assumption (→I)

 3        P∨Q                                 ∨I 2

 4        ________                            →E 1, 3

 5        S                                   ________

 6   ________                                 →I 2–5



5.   Which formula belongs on line 4?
     A.   R∧S
     B.   P∨Q
     C.   R
     D.   S


6.   Which justification belongs on line 5?
     A.   ∧I 4
     B.   ∧E 1
     C.   ∧E 4
     D.   →E 1, 3


7.   Which argument does the completed proof establish, using just its stated premise?
     A.   (P ∨ Q) → (R ∧ S) ∴ P → S
     B.   (P ∨ Q) → (R ∧ S) ∴ S
     C.   P ∴ (R ∧ S) → (P ∨ Q)
     D.   (P ∨ Q) → (R ∧ S) ∴ S → P




                                                                            Mock Final Exam   ·   2/6
PHIL 110 · INTRODUCTION TO LOGIC                                                      FALL 2026



Mock Final Exam
Translation into and out of PL


  Domain: people
  Ex  x is an editor.
  Wx x is a writer.
  Rxy x recommends y.
  a   Ari

8.   Only editors recommend Ari.
     A.   ∃x(Ex ∧ Rxa)
     B.   ∀x(Rxa → Ex)
     C.   ∀x(Rax → Ex)
     D.   ∀x(Ex → Rxa)

9.   Some writer recommends an editor who does not recommend that writer.
     A.   ∃x∃y[(Wx ∧ Ey) → (Rxy ∧ ¬Ryx)]
     B.   ∃x∃y[Wx ∧ Ey ∧ Rxy ∧ ¬Ryx]
     C.   ∃x∃y[Wx ∧ Ey ∧ Rxy ∧ ¬Ryy]
     D.   ∃x∃y[Wx ∧ Ey ∧ Ryx ∧ ¬Rxy]

10. Every writer is recommended by at least one editor.
     A.   ∀x[Ex → ∃y(Wy ∧ Rxy)]
     B.   ∀x[Wx → ∃y(Ey ∧ Ryx)]
     C.   ∃y[Ey ∧ ∀x(Wx → Ryx)]
     D.   ∀x[Wx → ∃y(Ey ∧ Rxy)]

11. Which English sentence translates ¬∀x(Ex → Rxa)?
     A.   Ari does not recommend every editor.
     B.   No editor recommends Ari.
     C.   Some editor does not recommend Ari.
     D.   Someone who recommends Ari is not an editor.

12. Anyone who recommends a writer also recommends an editor.
     A.   ∀x[∃y(Wy ∧ Ryx) → ∃z(Ez ∧ Rxz)]
     B.   ∃z[Ez ∧ ∀x(∃y(Wy ∧ Rxy) → Rxz)]
     C.   ∀x[∃y(Wy ∧ Rxy) → ∃z(Ez ∧ Rxz)]
     D.   ∀x∃y[(Wy ∧ Rxy) → (Ey ∧ Rxy)]




                                                                        Mock Final Exam   ·   3/6
PHIL 110 · INTRODUCTION TO LOGIC                                                         FALL 2026



Mock Final Exam
Extensions, quantifiers, and equivalence


13. Two names a and b pick out the same person. Which pair must agree in truth value in that
    interpretation?
     A.   Fa and Ga
     B.   Rab and ∃x ¬Rxb
     C.   Rab and ∀x Rax
     D.   Rab and Raa


14. No member of the domain is F. Which sentence must be true, whatever the extension of G?
     A.   ∀x(Fx → Gx)
     B.   ∀x(Gx → Fx)
     C.   ∃x(Fx ∧ Gx)
     D.   ∃x Gx


15. Which sentence is equivalent to ¬∀x∃y Rxy?
     A.   ∃x∀y ¬Rxy
     B.   ∃x∃y ¬Rxy
     C.   ∀x∃y ¬Rxy
     D.   ∀y∃x ¬Rxy


16. One interpretation makes A and B both true. Another makes A true and B false. What do
    these two findings establish?
     A.   Neither A nor B entails the other.
     B.   A is a tautology, and B is contingent.
     C.   A and B are jointly satisfiable, and A does not entail B.
     D.   A entails B, and B does not entail A.




                                                                           Mock Final Exam   ·   4/6
PHIL 110 · INTRODUCTION TO LOGIC                                                                 FALL 2026



Mock Final Exam
Truth on an interpretation


  Domain : 1, 2, and 3
  F : 1 and 3
  G : 2 and 3
  R : ⟨1, 2⟩, ⟨2, 3⟩, ⟨3, 2⟩
  a:1
  b:2

17. Which sentence is true in the interpretation above?
      A.   Rab ∧ Rba
      B.   Rba ∧ ¬Rab
      C.   ¬Rab ∧ ¬Rba
      D.   Rab ∧ ¬Rba


18. In order, what are the truth values of ∀x(Fx → Gx) and ∃x(Fx ∧ Gx)?
      A.   True, true
      B.   False, false
      C.   True, false
      D.   False, true


19. Which claim about R is true?
      A.   Some object relates to every object, but not every object relates to something.
      B.   Every object is the second member of at least one R pair.
      C.   Every object relates to some object, but none relates to every object.
      D.   Some object relates to itself.


20. Which single change would make ∀x∃y Ryx true?
      A.   Add ⟨3,3⟩ to R.
      B.   Add ⟨2,2⟩ to R.
      C.   Add ⟨1,3⟩ to R.
      D.   Add ⟨2,1⟩ to R.




                                                                                   Mock Final Exam   ·   5/6
PHIL 110 · INTRODUCTION TO LOGIC                                                                   FALL 2026



Mock Final Exam
Using and reasoning about interpretations


A blank after a predicate means that it is true of no objects or ordered pairs.

21. Which interpretation is a counterexample to ∀x(Fx → Gx), ∃x Gx ∴ ∃x Fx? The domain is 1
    and 2.
          A.                           B.                   C.                      D.
          F:1                          F:                   F:                      F:1
          G:2                          G:2                  G:                      G:1


22. The domain is 1 and 2. Which interpretation makes ∀x∃y Rxy true and ∃y∀x Rxy false?
          A.                           B.                   C.                      D.
          R : ⟨1, 1⟩, ⟨1, 2⟩           R : ⟨1, 2⟩, ⟨2, 1⟩   R:                      R : ⟨1, 1⟩, ⟨2, 1⟩


23. Which set of sentences is jointly satisfiable?
     A.    ∀x(Fx → ¬Gx), ∃x(Fx ∧ Gx)
     B.    ∀x(Fx → Gx), ∀x(Fx → ¬Gx), ∃x Gx
     C.    ∀x(Fx → Gx), ∃x(Fx ∧ ¬Gx)
     D.    ∀x(Fx ∨ Gx), ∃x(¬Fx ∧ ¬Gx)


24. Which row makes Pm ∧ ¬∀x Px true on interpretation I and false on interpretation J? Both
    interpretations have domain 1 and 2, and m refers to 1 in both.
                    Interpretation I                             Interpretation J
          A.        P:1                                          P : 1 and 2
          B.        P:2                                          P:1
          C.        P:1                                          P:1
          D.        P : 1 and 2                                  P:2




                                                                                    Mock Final Exam      ·   6/6
```
