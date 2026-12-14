# PHIL 110 final: every exam cue found on Canvas

Pulled from Canvas course 168701 on Dec 14, 2026: syllabus, all 8 announcements, all 12 assignments, the one discussion, and all course files. Quotes are exact. Links need a Canvas login. The tutor uses this file to set priorities.

## The facts

| Fact | What Canvas says | Source |
|---|---|---|
| Date | **Tuesday, Dec 15, 2026.** Syllabus schedule: "Tue 12/15 FINAL EXAMINATION". The Dec 1 announcement: "I'll share more details about the exam soon (which will be tentatively on Dec 15th)." No later announcement changes the date. | [Syllabus PDF](https://canvas.emory.edu/courses/168701/files/16847346) p. 3 · [Dec 1 announcement](https://canvas.emory.edu/courses/168701/discussion_topics/1433520) |
| Time and room | **Not posted on Canvas.** The class meets TTHF 4:00-4:50 pm in Candler Library 121; the syllabus does not say the final is held then. Check Emory's final exam schedule or email the instructor. | Syllabus p. 1 |
| Weight | "The in-person Final Examination is Tuesday, December 15 and counts for 20%." | Syllabus p. 2 |
| Scope | "It emphasizes the second half of the course, although later material presupposes concepts and techniques introduced earlier." Review session listed as "Final Exam Practice and Comprehensive Review: Chs. 1-11 and 15-34". | Syllabus pp. 2-3 |
| Format | "Both exams are in person and on paper." The mock final is **24 multiple-choice questions** ("Choose one answer for each of the 24 questions. Circle its letter.") in six parts. On Dec 8 the instructor worked through the mock "so you can see how the final will be structured and what kinds of questions to expect." | Syllabus p. 2 · `core/past-exams/MOCK-FINAL.md` · [Dec 8 announcement](https://canvas.emory.edu/courses/168701/discussion_topics/1437250) |
| AI and notes | "AI and other outside assistance cannot be used during quizzes or examinations." | Syllabus p. 2 |
| Rule sheet | For the midterm: "You will be given the Natural Deduction rule sheet (basic and derived rules) during the exam." **Not stated for the final.** Learn the rules; the sheet is in `core/RULES.md`. | [Oct 22 announcement](https://canvas.emory.edu/courses/168701/discussion_topics/1413976) |

## The instructor's study advice (Dec 14, the most recent announcement)

[Final Exam announcement, Dec 14](https://canvas.emory.edu/courses/168701/discussion_topics/1439430):

> "For now, please set aside any make-up work for the class and focus instead merely on the final exam."

> "Start by reviewing our handouts and working through the practice exercises in the textbook. Try the exercises on your own, then compare your work with the solutions."

The solutions link goes to `canvas/files/Calgary-Edition-and-Solution/16852345_forallxyyc-solutions.pdf` (text: `canvas/text/Calgary-Edition-and-Solution/16852345_forallxyyc-solutions.txt`).

> "Also, check out the Problem Set 6 answer key just attached, especially the examples of how to construct and write out an interpretation."

PS6 key: `canvas/text/root/17640050_PS6_Key.txt`.

> "Most importantly, work through the mock exam and review the answer key, both attached. Each answer in the key refers you to a handout or textbook chapter; it can be a good guide for your review plan."

Mock: `core/past-exams/MOCK-FINAL.md`. Key: `core/past-exams/MOCK-FINAL-KEY.md`.

## What the mock final tests (the blueprint)

Six parts, four questions each. The key's references show where each part comes from.

| Part | Mock Qs | Key cites | Skills (`core/TOPIC-MAP.md`) |
|---|---|---|---|
| Logical concepts and PL syntax | 1-4 | Pitt ch. 8, 11, 24; H19 | K02, K11 |
| Natural deduction for SL (fill in a proof) | 5-7 | Pitt ch. 14-15 | K06, K07 |
| Translation into and out of PL | 8-12 | Pitt ch. 22-23; H21 | K09, K10 |
| Extensions, quantifiers, equivalence | 13-16 | Pitt ch. 25-28; H20, H21 | K12, K13, K14 |
| Truth on an interpretation | 17-20 | Pitt ch. 26; H20, H21 | K12, K13 |
| Using and reasoning about interpretations | 21-24 | Pitt ch. 26, 28 (p. 171, Practice A.3, Practice C); H20, H21 | K14 |

Count of key references: H21 cited 8 times, H20 6, H19 2; Pitt ch. 26 cited 7 times, ch. 28 5, ch. 23 5, ch. 22 2, ch. 24 2, ch. 15 3, ch. 11 2. **So 19 of 24 questions are predicate logic, and 12 of those are about interpretations (H20, H21, Pitt ch. 25-28).** Interpretations are the top priority.

## Other cues from the term

- **Predicate-logic natural deduction was only touched briefly.** Dec 3: "Tomorrow will be our last session on semantics. On Friday, we'll wrap up predicate logic with a brief touch on natural deduction and see how the quantifiers figure in a proof." The mock has no PL proof. ([Dec 3 announcement](https://canvas.emory.edu/courses/168701/discussion_topics/1435088))
- **Interpretations, in the instructor's words (Dec 3):** "we'll work through exercises from Chapters 26 and 28 of the textbook to learn to construct interpretations (or models)... We'll use them to see if we can tell, merely by knowing semantics of PL, whether a sentence is a tautology or a contradiction? When are two sentences logically equivalent? And how could we show that an argument is invalid?" These are exactly mock Qs 16 and 21-24.
- **PL translation and syntax material (Nov 20):** Quiz 4 and PS5 "cover predicate logic translation and syntax from Chapters 21–24 of the textbook, slides S16–S19, and handouts H16–H19. For extra practice, use PL1-2 (translation) and PL3 (syntax); find them in Files/Additional Exercises." ([Nov 20 announcement](https://canvas.emory.edu/courses/168701/discussion_topics/1429856)) Files: `canvas/text/Additional-Exercises/17399852_PL1.txt`, `17470786_PL2_Translation.txt`, `17470787_PL3_Syntax.txt`.
- **PS5 instructor feedback** asked the student to check her answers to PS5 2.4, 2.7, 2.9, 2.11 and 2.13 against the attached key (instructor comment on the student's PS5; the comment itself is kept out of this public repo). Those are all English-to-PL translations with two-place predicates and nested quantifiers; treat K10 as a weak spot until tested.
- **Midterm advice that carries over (Oct 22):** "the handouts are useful when you need to remind yourself of a definition or rule, but I recommend spending your time solving problems. Try the mock yourself, work through examples from the problem sets, and note where you get stuck."
- **Earlier feedback on her work (PS3):** "the scope of necessity in english is bigger than the scope of tautology in SL, and SL is only a part of the english necessity." Useful for any K01/K02 question on necessity vs tautology. (Instructor comment on PS3; kept out of this public repo.)
- **The Dec 5 "Natural Deduction Challenge"** (`canvas/text/unfiled/17572717_SL_Challenge_.txt`) is graded make-up work for the midterm, due by email Dec 17. The tutor will not solve it. The Dec 14 announcement says to set make-up work aside for now.

## Things Canvas does not say

- Exam start time and room.
- Whether the rule sheet is handed out at the final.
- Whether the real final has exactly 24 questions (only the mock says so) or any written part.
- Canvas shows no quizzes (quizzes were on paper), no pages, no modules, and Gradescope has no released work.

## Conflicts noticed

- The syllabus lists the midterm on Friday, Oct 16; the Oct 22 announcement moved it to Friday, Oct 23. The final's date has no such change on Canvas, but the Dec 1 announcement calls Dec 15 tentative.
- The syllabus lists seven problem sets and six quizzes; Canvas has six problem sets (PS1-PS6) and five quiz entries.
