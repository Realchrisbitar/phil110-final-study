# Canvas coverage: PHIL 110-3, course 168701

Pulled Dec 14, 2026 through the Canvas REST API in the student's signed-in browser. Raw API JSON (student ids removed): `canvas/api/`. Built by `bun tools/coverage.ts`.

## Counts

| API item | Count | Where |
|---|---|---|
| Syllabus (course syllabus_body) | 1 | Links the syllabus PDF (file 16847346); text in `canvas/text/root/16847346_Phil110F26_Syllab.txt`; raw in `canvas/api/course.json` |
| Front page / Home | 0 | `/front_page` returned 404: the course has no wiki front page; Home shows the syllabus. |
| Pages | 0 | `/pages` returned 404: Pages is turned off for this course. |
| Modules | 0 | `/modules` returned an empty list. |
| Quizzes (Canvas) | 0 | `/quizzes` returned 404. Quizzes were on paper (the 5 quiz entries are assignments with submission type on_paper); no questions on Canvas. |
| Announcements | 8 | All quoted where they bear on the exam in `EXAM-CUES.md`; full HTML in `canvas/api/announcements.json` |
| Assignments | 12 | `canvas/api/assignments.json`; table below |
| Assignment groups | 3 | Quizzes, Problem Sets, Exams (Canvas weights are 0; real weights are in the syllabus) |
| Discussions | 1 | Logic Lounge: `canvas/api/discussions.json`; replies listed below |
| Files (course file list) | 63 | `canvas/files/<folder>/`, text in `canvas/text/<folder>/` |
| Files linked from assignments/announcements but hidden from the file list | 10 | `canvas/files/linked-in-assignments-announcements/` |
| Folders | 7 | course files/Additional Exercises (9); course files/Calgary Edition and Solution (2); course files/Exams (4); course files/Handouts (21); course files/Slides (18); course files (6); course files/unfiled (3) |
| Calendar events (assignment dates) | 12 | Same dates as the assignments; no separate exam event |
| Navigation tabs | 15 | Table below |
| External tools installed | 58 | Only Gradescope is course-relevant (see tabs) |
| Gradescope assignments | 0 released | `canvas/gradescope/INDEX.md` |
| Student's submissions with instructor comments | 13 submissions; comments on PS1, PS2, PS3, PS5 | `canvas/her-submissions/FEEDBACK.md` (her handwritten scans of PS1, PS2, PS3 are kept out of git: they carry her name). The instructor's PS5 key (comment attachment) is in git with a transcription of its handwritten answers: `canvas/her-submissions/PS5_key_answers.md` |

## Files (73)

| Canvas id | Name | Folder | Original | Text copy |
|---|---|---|---|---|
| 16957692 | 2 practices + solutions.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/16957692_2_practices_+_solutions.pdf` | `canvas/text/Additional-Exercises/16957692_2_practices_+_solutions.layout.txt`<br>`canvas/text/Additional-Exercises/16957692_2_practices_+_solutions.txt` |
| 16852420 | 2.pdf | Slides | `canvas/files/Slides/16852420_2.pdf` | `canvas/text/Slides/16852420_2.txt`<br>`canvas/text/Slides/16852420_2.images.md` |
| 16989841 | 3 practices + solutions.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/16989841_3_practices_+_solutions.pdf` | `canvas/text/Additional-Exercises/16989841_3_practices_+_solutions.layout.txt`<br>`canvas/text/Additional-Exercises/16989841_3_practices_+_solutions.txt` |
| 16878154 | 3_revised.pdf | Slides | `canvas/files/Slides/16878154_3_revised.pdf` | `canvas/text/Slides/16878154_3_revised.images.md`<br>`canvas/text/Slides/16878154_3_revised.txt` |
| 16892520 | 4.pdf | Slides | `canvas/files/Slides/16892520_4.pdf` | `canvas/text/Slides/16892520_4.txt` |
| 16892816 | 5.pdf | Slides | `canvas/files/Slides/16892816_5.pdf` | `canvas/text/Slides/16892816_5.txt`<br>`canvas/text/Slides/16892816_5.layout.txt` |
| 16926627 | 6.pdf | Slides | `canvas/files/Slides/16926627_6.pdf` | `canvas/text/Slides/16926627_6.txt` |
| 16847634 | ForAll X Pitt edition.pdf | root | `canvas/files/root/16847634_ForAll_X_Pitt_edition.pdf` | `canvas/text/root/16847634_ForAll_X_Pitt_edition.txt` |
| 16852345 | forallxyyc-solutions.pdf | Calgary-Edition-and-Solution | `canvas/files/Calgary-Edition-and-Solution/16852345_forallxyyc-solutions.pdf` | `canvas/text/Calgary-Edition-and-Solution/16852345_forallxyyc-solutions.txt` |
| 16853235 | forallxyyc.pdf | Calgary-Edition-and-Solution | `canvas/files/Calgary-Edition-and-Solution/16853235_forallxyyc.pdf` | `canvas/text/Calgary-Edition-and-Solution/16853235_forallxyyc.txt` |
| 16857771 | H1.pdf | Handouts | `canvas/files/Handouts/16857771_H1.pdf` | `canvas/text/Handouts/16857771_H1.txt` |
| 16854322 | H2.pdf | Handouts | `canvas/files/Handouts/16854322_H2.pdf` | `canvas/text/Handouts/16854322_H2.images.md`<br>`canvas/text/Handouts/16854322_H2.txt` |
| 16872230 | H3_revised (1).pdf | Handouts | `canvas/files/Handouts/16872230_H3_revised_1_.pdf` | `canvas/text/Handouts/16872230_H3_revised_1_.txt` |
| 16889718 | H4.pdf | Handouts | `canvas/files/Handouts/16889718_H4.pdf` | `canvas/text/Handouts/16889718_H4.txt` |
| 16893185 | H5.pdf | Handouts | `canvas/files/Handouts/16893185_H5.pdf` | `canvas/text/Handouts/16893185_H5.txt`<br>`canvas/text/Handouts/16893185_H5.layout.txt` |
| 16926535 | H6.pdf | Handouts | `canvas/files/Handouts/16926535_H6.pdf` | `canvas/text/Handouts/16926535_H6.txt`<br>`canvas/text/Handouts/16926535_H6.layout.txt` |
| 16935108 | H7 .pdf | Handouts | `canvas/files/Handouts/16935108_H7_.pdf` | `canvas/text/Handouts/16935108_H7_.txt` |
| 16957506 | H8.pdf | Handouts | `canvas/files/Handouts/16957506_H8.pdf` | `canvas/text/Handouts/16957506_H8.txt`<br>`canvas/text/Handouts/16957506_H8.layout.txt` |
| 16975029 | H9 .pdf | Handouts | `canvas/files/Handouts/16975029_H9_.pdf` | `canvas/text/Handouts/16975029_H9_.txt` |
| 16983173 | H10.pdf | Handouts | `canvas/files/Handouts/16983173_H10.pdf` | `canvas/text/Handouts/16983173_H10.layout.txt`<br>`canvas/text/Handouts/16983173_H10.txt` |
| 16992757 | H11.pdf | Handouts | `canvas/files/Handouts/16992757_H11.pdf` | `canvas/text/Handouts/16992757_H11.txt` |
| 17032122 | H12.pdf | Handouts | `canvas/files/Handouts/17032122_H12.pdf` | `canvas/text/Handouts/17032122_H12.txt`<br>`canvas/text/Handouts/17032122_H12.layout.txt` |
| 17063528 | H13.pdf | Handouts | `canvas/files/Handouts/17063528_H13.pdf` | `canvas/text/Handouts/17063528_H13.layout.txt`<br>`canvas/text/Handouts/17063528_H13.txt` |
| 17105350 | H14 .pdf | Handouts | `canvas/files/Handouts/17105350_H14_.pdf` | `canvas/text/Handouts/17105350_H14_.txt` |
| 17134243 | H15.pdf | Handouts | `canvas/files/Handouts/17134243_H15.pdf` | `canvas/text/Handouts/17134243_H15.txt` |
| 17297854 | H16.pdf | Handouts | `canvas/files/Handouts/17297854_H16.pdf` | `canvas/text/Handouts/17297854_H16.layout.txt`<br>`canvas/text/Handouts/17297854_H16.txt` |
| 17297855 | H17.pdf | Handouts | `canvas/files/Handouts/17297855_H17.pdf` | `canvas/text/Handouts/17297855_H17.layout.txt`<br>`canvas/text/Handouts/17297855_H17.txt` |
| 17399845 | H18.pdf | Handouts | `canvas/files/Handouts/17399845_H18.pdf` | `canvas/text/Handouts/17399845_H18.txt` |
| 17470789 | H19.pdf | Handouts | `canvas/files/Handouts/17470789_H19.pdf` | `canvas/text/Handouts/17470789_H19.layout.txt`<br>`canvas/text/Handouts/17470789_H19.txt` |
| 17475148 | H20.pdf | Handouts | `canvas/files/Handouts/17475148_H20.pdf` | `canvas/text/Handouts/17475148_H20.layout.txt`<br>`canvas/text/Handouts/17475148_H20.txt` |
| 17535966 | H21.pdf | Handouts | `canvas/files/Handouts/17535966_H21.pdf` | `canvas/text/Handouts/17535966_H21.txt` |
| 17195858 | Midterm Practice.pdf | Exams | `canvas/files/Exams/17195858_Midterm_Practice.pdf` | `canvas/text/Exams/17195858_Midterm_Practice.txt`<br>`canvas/text/Exams/17195858_Midterm_Practice.images.md` |
| 17572715 | Midterm_Logic_Challenge (3).pdf | unfiled | `canvas/files/unfiled/17572715_Midterm_Logic_Challenge_3_.pdf` | `canvas/text/unfiled/17572715_Midterm_Logic_Challenge_3_.txt`<br>`canvas/text/unfiled/17572715_Midterm_Logic_Challenge_3_.layout.txt` |
| 17640044 | Mock Final Key.pdf | Exams | `canvas/files/Exams/17640044_Mock_Final_Key.pdf` | `canvas/text/Exams/17640044_Mock_Final_Key.txt` |
| 17640045 | Mock Final.pdf | Exams | `canvas/files/Exams/17640045_Mock_Final.pdf` | `canvas/text/Exams/17640045_Mock_Final.txt` |
| 17156731 | ND rules.pdf | root | `canvas/files/root/17156731_ND_rules.pdf` | `canvas/text/root/17156731_ND_rules.txt` |
| 17195887 | ND rules.pdf | Exams | `canvas/files/Exams/17195887_ND_rules.pdf` | `canvas/text/Exams/17195887_ND_rules.txt` |
| 17105337 | ND1.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/17105337_ND1.pdf` | `canvas/text/Additional-Exercises/17105337_ND1.layout.txt`<br>`canvas/text/Additional-Exercises/17105337_ND1.txt` |
| 17126801 | ND2.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/17126801_ND2.pdf` | `canvas/text/Additional-Exercises/17126801_ND2.txt` |
| 16847346 | Phil110F26 Syllab.pdf | root | `canvas/files/root/16847346_Phil110F26_Syllab.pdf` | `canvas/text/root/16847346_Phil110F26_Syllab.txt` |
| 17399852 | PL1.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/17399852_PL1.pdf` | `canvas/text/Additional-Exercises/17399852_PL1.txt` |
| 17470786 | PL2 Translation.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/17470786_PL2_Translation.pdf` | `canvas/text/Additional-Exercises/17470786_PL2_Translation.txt` |
| 17470787 | PL3 Syntax.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/17470787_PL3_Syntax.pdf` | `canvas/text/Additional-Exercises/17470787_PL3_Syntax.txt` |
| 16893194 | PS1-practice+solution.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/16893194_PS1-practice+solution.pdf` | `canvas/text/Additional-Exercises/16893194_PS1-practice+solution.txt` |
| 17640050 | PS6 Key.pdf | root | `canvas/files/root/17640050_PS6_Key.pdf` | `canvas/text/root/17640050_PS6_Key.txt` |
| 17640152 | PS6 Key.pdf | unfiled | `canvas/files/unfiled/17640152_PS6_Key.pdf` | `canvas/text/unfiled/17640152_PS6_Key.txt` |
| 16893196 | Quiz 1 Sample.pdf | Additional-Exercises | `canvas/files/Additional-Exercises/16893196_Quiz_1_Sample.pdf` | `canvas/text/Additional-Exercises/16893196_Quiz_1_Sample.txt` |
| 16957540 | S8.pdf | Slides | `canvas/files/Slides/16957540_S8.pdf` | `canvas/text/Slides/16957540_S8.txt` |
| 16983171 | S10.pdf | Slides | `canvas/files/Slides/16983171_S10.pdf` | `canvas/text/Slides/16983171_S10.txt` |
| 16989850 | S11.pdf | Slides | `canvas/files/Slides/16989850_S11.pdf` | `canvas/text/Slides/16989850_S11.images.md`<br>`canvas/text/Slides/16989850_S11.txt` |
| 17032121 | S12.pdf | Slides | `canvas/files/Slides/17032121_S12.pdf` | `canvas/text/Slides/17032121_S12.layout.txt`<br>`canvas/text/Slides/17032121_S12.txt` |
| 17063533 | S13.pdf | Slides | `canvas/files/Slides/17063533_S13.pdf` | `canvas/text/Slides/17063533_S13.txt`<br>`canvas/text/Slides/17063533_S13.layout.txt` |
| 17105347 | S14.pdf | Slides | `canvas/files/Slides/17105347_S14.pdf` | `canvas/text/Slides/17105347_S14.txt`<br>`canvas/text/Slides/17105347_S14.layout.txt` |
| 17134244 | S15.pdf | Slides | `canvas/files/Slides/17134244_S15.pdf` | `canvas/text/Slides/17134244_S15.txt` |
| 17297831 | S16.pdf | Slides | `canvas/files/Slides/17297831_S16.pdf` | `canvas/text/Slides/17297831_S16.txt` |
| 17297832 | S17.pdf | Slides | `canvas/files/Slides/17297832_S17.pdf` | `canvas/text/Slides/17297832_S17.layout.txt`<br>`canvas/text/Slides/17297832_S17.txt` |
| 17399847 | S18.pdf | Slides | `canvas/files/Slides/17399847_S18.pdf` | `canvas/text/Slides/17399847_S18.txt` |
| 17470982 | S19.pdf | Slides | `canvas/files/Slides/17470982_S19.pdf` | `canvas/text/Slides/17470982_S19.txt` |
| 17471534 | S20.pdf | Slides | `canvas/files/Slides/17471534_S20.pdf` | `canvas/text/Slides/17471534_S20.txt`<br>`canvas/text/Slides/17471534_S20.layout.txt` |
| 17535956 | S21.pdf | Slides | `canvas/files/Slides/17535956_S21.pdf` | `canvas/text/Slides/17535956_S21.txt` |
| 17572717 | SL Challenge .pdf | unfiled | `canvas/files/unfiled/17572717_SL_Challenge_.pdf` | `canvas/text/unfiled/17572717_SL_Challenge_.layout.txt`<br>`canvas/text/unfiled/17572717_SL_Challenge_.txt` |
| 17105330 | summary of natural deduction basic rules.pdf | root | `canvas/files/root/17105330_summary_of_natural_deduction_basic_rules.pdf` | `canvas/text/root/17105330_summary_of_natural_deduction_basic_rules.txt`<br>`canvas/text/root/17105330_summary_of_natural_deduction_basic_rules.layout.txt` |
| 17213102 | through the looking glass.pdf | root | `canvas/files/root/17213102_through_the_looking_glass.pdf` | `canvas/text/root/17213102_through_the_looking_glass.txt` |
| 17640155 | Mock Final.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17640155_Mock_Final.pdf` | `canvas/text/linked-in-assignments-announcements/17640155_Mock_Final.txt` |
| 17640157 | Mock Final Key.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17640157_Mock_Final_Key.pdf` | `canvas/text/linked-in-assignments-announcements/17640157_Mock_Final_Key.txt` |
| 17640159 | PS6 Key.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17640159_PS6_Key.pdf` | `canvas/text/linked-in-assignments-announcements/17640159_PS6_Key.txt` |
| 17475109 | PL3 Syntax.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17475109_PL3_Syntax.pdf` | `canvas/text/linked-in-assignments-announcements/17475109_PL3_Syntax.txt` |
| 16878272 | PS1.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/16878272_PS1.pdf` | `canvas/text/linked-in-assignments-announcements/16878272_PS1.txt` |
| 16934788 | PS2.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/16934788_PS2.pdf` | `canvas/text/linked-in-assignments-announcements/16934788_PS2.txt` |
| 17005676 | PS3.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17005676_PS3.pdf` | `canvas/text/linked-in-assignments-announcements/17005676_PS3.txt` |
| 17134231 | PS4.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17134231_PS4.pdf` | `canvas/text/linked-in-assignments-announcements/17134231_PS4.txt` |
| 17488128 | PS5 .pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17488128_PS5_.pdf` | `canvas/text/linked-in-assignments-announcements/17488128_PS5_.txt` |
| 17572709 | PS6.pdf | (hidden, linked) linked-in-assignments-announcements | `canvas/files/linked-in-assignments-announcements/17572709_PS6.pdf` | `canvas/text/linked-in-assignments-announcements/17572709_PS6.txt` |

Duplicates on Canvas (same bytes, kept under each id): ND rules (17156731, 17195887); PS6 Key (17640050, 17640152, 17640159); Mock Final (17640045, 17640155); Mock Final Key (17640044, 17640157); PL3 Syntax (17470787, 17475109); SL Challenge and Midterm Logic Challenge (17572717, 17572715).

Text extraction: `pdftotext -layout`. Files whose PDFs draw ↔ as two glyphs also got a `-raw` copy as the main `.txt` (with ↔ restored by `tools/fix-symbols.ts`) and keep the layout copy as `.layout.txt`. Every PDF had a text layer. Pictures inside the PDFs (drawn tables, proofs, diagrams) were checked page by page: `canvas/text/IMAGE-AUDIT.md`, with transcriptions in `*.images.md` beside the text copies.

## Assignments (12)

| Name | Due | Type | Content captured |
|---|---|---|---|
| Quiz 1 | 2026-09-11 | on_paper | No description or files on Canvas (paper quiz or exam) |
| Quiz 2 | 2026-09-26 | on_paper | No description or files on Canvas (paper quiz or exam) |
| Quiz 3 | 2026-10-10 | on_paper | No description or files on Canvas (paper quiz or exam) |
| Quiz 4 | none | on_paper | No description or files on Canvas (paper quiz or exam) |
| Quiz 5 | none | on_paper | No description or files on Canvas (paper quiz or exam) |
| Problem Set 1 | 2026-09-07 | online_upload | Linked file 16878272, 16878272 (see Files) |
| Problem Set 2 | 2026-09-16 | online_upload | Linked file 16934788, 16934788 (see Files) |
| Problem Set 3 | 2026-09-28 | online_upload | Linked file 17005676, 17005676 (see Files) |
| Problem Set 4 | 2026-10-19 | online_text_entry, online_url, media_recording, student_annotation, online_upload | Linked file 17134231, 17134231 (see Files) |
| Problem Set 5 | 2026-11-25 | online_text_entry, online_url, media_recording, online_upload | Linked file 17488128, 17488128 (see Files) |
| Problem Set 6 | 2026-12-09 | online_text_entry, online_url, media_recording, online_upload | Linked file 17572709, 17572709 (see Files) |
| Midterm Exam | none | none | No description or files on Canvas (paper quiz or exam) |

## Announcements (8)

| Posted | Title | Link |
|---|---|---|
| 2026-12-14 | Final Exam | https://canvas.emory.edu/courses/168701/discussion_topics/1439430 |
| 2026-12-08 | Last class: wrapping up | https://canvas.emory.edu/courses/168701/discussion_topics/1437250 |
| 2026-12-05 | Natural Deduction Challenge | https://canvas.emory.edu/courses/168701/discussion_topics/1435813 |
| 2026-12-03 | Last session on semantics  | https://canvas.emory.edu/courses/168701/discussion_topics/1435088 |
| 2026-12-01 | Last Week + one review session | https://canvas.emory.edu/courses/168701/discussion_topics/1433520 |
| 2026-11-24 | Today Zoom Class | https://canvas.emory.edu/courses/168701/discussion_topics/1431446 |
| 2026-11-20 | Quiz, Problem Set, and Thanksgiving! | https://canvas.emory.edu/courses/168701/discussion_topics/1429856 |
| 2026-10-22 | Friday’s Midterm | https://canvas.emory.edu/courses/168701/discussion_topics/1413976 |

## Discussion: Logic Lounge

Opening post by the instructor links the P. D. Magnus lectures and edition (captured in `canvas/external/`). Four replies: a meme, a Zeno paradox image, a Lewis Carroll note pointing to "Through the Looking Glass" (file 17213102, captured), and a De Morgan illustration. The five reply images (files 16944373, 17126744, 17213038, 17213091, 17215534) are saved in `canvas/files/discussion-images/`; descriptions in `canvas/files/discussion-images/DESCRIPTIONS.md`.

## Navigation tabs (15)

| Tab | Captured |
|---|---|
| Home | Syllabus view; see Syllabus |
| Announcements | Yes |
| Assignments | Yes |
| Discussions | Yes |
| Grades | Used only for weighting; the syllabus gives the weights. Scores not copied. |
| People | Not copied (other students' names) |
| Files | Yes, all |
| Syllabus | Yes |
| Namecoach | Not course content |
| Library Course Reserves | Not opened; the textbooks are in Files |
| Microsoft Education | Not course content |
| Collaborations | Not opened (no collaborations linked anywhere) |
| Course Analytics | Not course content |
| Course Evaluations | Not course content |
| Gradescope | Opened: no released assignments (canvas/gradescope/INDEX.md) |

## External links found on Canvas

See `canvas/external/INDEX.md`: the Magnus forall x PDF, his syllabus, his homepage, his YouTube playlists (all video titles listed; YouTube's bot check blocked most caption downloads, 2 of 31 topic videos have captions), the Zoom link for Nov 24 (not followed), and an anonymous class poll (Google Form, title only, not opened or filled).
