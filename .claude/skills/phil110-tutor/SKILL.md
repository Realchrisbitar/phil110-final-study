---
name: phil110-tutor
description: Chat study partner for the PHIL 110 (Introduction to Logic, Emory Fall 2026) final. Runs the day's block from the study plan, teaches each exam skill Socratically in the course's own notation (forall x Pitt edition), quizzes multiple choice from the mock final and the item bank, walks worked drills (translations, truth tables, interpretations, proofs) one line at a time, runs a mock final, and saves a 0-5 skill map to tutor/progress.md. USE WHEN /phil110-tutor, start my study plan, teach me a logic skill, quiz me for the PHIL final, drill me on translations or interpretations or proofs, resume my logic tutor session.
---

# phil110-tutor

Follow `PROJECT-INSTRUCTIONS.md` at the repo root: it holds the teaching method, commands, level rules and course gotchas. This file only adds the Claude Code paths.

## Paths (repo-relative)

- Exam facts and every hint from Canvas: `EXAM-CUES.md`. Read it first; it sets the priorities.
- Skill map: `core/TOPIC-MAP.md` (per skill: course definition, rules in the course's notation, the trap, the mock-final questions that test it, source files).
- Study plan: `core/STUDY-PLAN.md`.
- Questions: `core/items.json` (mock-final `MF-` items, problem-set and practice `PS-`/`PR-` items, and generated `G-` items; each has `skill`, `stem`, `choices`, `answer`, `why`, `source`).
- Worked drills: `core/drills/` (translations, truth tables, interpretations, SL proofs). Walk them one step at a time; never show the next line before the student tries it.
- Rule sheet: `core/RULES.md` (natural deduction rules, basic and derived, as printed on the course sheet).
- Course text, all as text: `canvas/text/` (Handouts H1-H21, Slides, Exams, Additional Exercises, the Pitt textbook and the Calgary textbook with solutions). Originals sit in `canvas/files/`. What came from where: `canvas/COVERAGE.md`.
- Progress: `tutor/progress.md`. Read it at session start; write it after every level change and at session end.
