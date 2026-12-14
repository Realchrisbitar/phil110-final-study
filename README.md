# PHIL 110 final: study repo

Everything from Canvas for the Emory PHIL 110 (Introduction to Logic, Fall 2026) final: the mock final and its key, every handout and slide deck as text, the problem sets and keys, the textbook with practice solutions, and a built-in tutor that teaches you one question at a time and tracks your progress.

**Exam:** Tuesday, Dec 15, 2026 (syllabus; called tentative in the Dec 1 announcement). Time and room are not on Canvas: check with the instructor. The mock final is 24 multiple-choice questions. Details and every hint from Canvas: `EXAM-CUES.md`.

## Option 1: Google Antigravity (recommended)

1. Clone the repo. In Antigravity, ask the agent: "Clone `<repo HTTPS URL>` and open it." Or run `git clone <repo HTTPS URL>` yourself and open the folder. Clone it rather than downloading a ZIP: a clone gets updates, a ZIP does not.
2. Tell the agent: **"Follow PROJECT-INSTRUCTIONS.md. Start my study plan."** `AGENTS.md` and `GEMINI.md` point the agent there automatically and tell it to run `git pull` at the start of every session, so new material shows up on its own.
3. Your progress is saved in `tutor/progress.md` on your computer. It is never pushed.

## Option 2: Claude Code

Clone the repo, open it in Claude Code, and type `/phil110-tutor`. The skill is in `.claude/skills/phil110-tutor/`.

## Option 3: Claude Cowork (desktop app)

Clone or download the repo, give Cowork the folder, and say: "Follow PROJECT-INSTRUCTIONS.md in this folder. Start my study plan."

## Option 4: a web chat (claude.ai Project or a Gemini Gem)

1. Paste the part of `PROJECT-INSTRUCTIONS.md` below its line into the project's custom instructions (or a Gem's instructions).
2. Add `EXAM-CUES.md`, the `core/` folder and `core/items.json` as knowledge. Add single files from `canvas/text/Handouts/` when the tutor asks for them.
3. Type **start my study plan**. Chat cannot save files: type `save progress` at the end and paste the block into your next chat.

## What to say to the tutor

| Say | What happens |
|---|---|
| `start my study plan` | Runs the next block of the plan |
| `teach K10` | Learn one skill by answering questions |
| `quiz 10` | 10 multiple-choice questions, one at a time |
| `drill translation` | Walk a worked problem one step at a time |
| `mock` | The 24-question mock final, scored at the end |
| `progress` | Your skill map |
| `just tell me` | Skip the questioning on one item |

## What's in the repo

| Path | What |
|---|---|
| `EXAM-CUES.md` | Exam date, format, and every study hint from Canvas, quoted with links |
| `core/` | Topic map, study plan, mock final and key, rule sheet, item bank, drills |
| `canvas/text/` | Text copies of every course file (handouts, slides, exams, problem sets and keys, textbooks) |
| `canvas/files/` | The original PDFs |
| `canvas/api/` | Raw Canvas data (announcements, assignments, files, syllabus) with student ids removed |
| `canvas/external/` | Public links from Canvas (the Magnus edition, his syllabus, his YouTube lecture list and captions) |
| `canvas/COVERAGE.md` | What was taken from Canvas and where it is |
| `tutor/progress.md` | Your progress (empty to start) |
| `tools/` | Small scripts used to build the repo |

## Notes

- This repo is private. Keep it inside the class.
- Text copies of the course PDFs keep the logic symbols. Files ending `.layout.txt` keep table columns but can split ↔ across two lines.
