# IMAGE-AUDIT: course PDFs scanned for content held in images

## Scope and method

- Scanned 69 PDFs under `canvas/files/`. Skipped 4 of the 73 on purpose: the two `forallx` files (the textbook and its solutions), the `ForAll_X_Pitt` edition, and `through_the_looking_glass`.
- Step 1: `pdfimages -list` for each PDF. A page is a candidate when it has a raster image larger than 150 x 150 px. Each page's text was also measured (non-whitespace characters from `pdftotext`) to catch image-only pages.
- Step 2: each candidate page was rendered (100 dpi) and viewed. Content found was transcribed in course notation. No decorative images were among the candidates.
- Transcriptions: one `.images.md` file beside the text copy of each PDF that had content-bearing images (5 files, listed below).
- The 5 discussion images are described in `canvas/files/discussion-images/DESCRIPTIONS.md`.

## Result

- 16 pages across 5 PDFs carry a raster image larger than 150 px. All 16 hold course content (Venn diagrams, a concentric-circle diagram, and four option proofs). None were decorative.
- Every one of those pages has a transcription in the matching `.images.md` file (`Exams`, `Handouts` and `Slides` folders under `canvas/text/`).

| PDF | Transcription file |
|---|---|
| `Exams/17195858_Midterm_Practice.pdf` | `canvas/text/Exams/17195858_Midterm_Practice.images.md` |
| `Handouts/16854322_H2.pdf` | `canvas/text/Handouts/16854322_H2.images.md` |
| `Slides/16852420_2.pdf` | `canvas/text/Slides/16852420_2.images.md` |
| `Slides/16878154_3_revised.pdf` | `canvas/text/Slides/16878154_3_revised.images.md` |
| `Slides/16989850_S11.pdf` | `canvas/text/Slides/16989850_S11.images.md` |

## Per-PDF table (all 69 scanned PDFs)

"Low-text pages" counts pages with fewer than 60 non-whitespace characters and no raster image. Most are slide title or section pages. Many are truth-table or proof templates whose content is in the text layer (see the vector note below).

| PDF (under canvas/files/) | Pages | Embedded images | Pages with raster image >150px | Content-bearing image pages | Low-text pages with no raster image |
|---|---|---|---|---|---|
| `Additional-Exercises/16893194_PS1-practice+solution.pdf` | 4 | 0 | 0 | none | 0 |
| `Additional-Exercises/16893196_Quiz_1_Sample.pdf` | 5 | 0 | 0 | none | 1 |
| `Additional-Exercises/16957692_2_practices_+_solutions.pdf` | 8 | 0 | 0 | none | 0 |
| `Additional-Exercises/16989841_3_practices_+_solutions.pdf` | 6 | 0 | 0 | none | 0 |
| `Additional-Exercises/17105337_ND1.pdf` | 8 | 0 | 0 | none | 0 |
| `Additional-Exercises/17126801_ND2.pdf` | 2 | 0 | 0 | none | 0 |
| `Additional-Exercises/17399852_PL1.pdf` | 4 | 0 | 0 | none | 0 |
| `Additional-Exercises/17470786_PL2_Translation.pdf` | 3 | 0 | 0 | none | 0 |
| `Additional-Exercises/17470787_PL3_Syntax.pdf` | 2 | 0 | 0 | none | 0 |
| `Exams/17195858_Midterm_Practice.pdf` | 8 | 4 | 1 | 4 | -1 |
| `Exams/17195887_ND_rules.pdf` | 3 | 0 | 0 | none | 0 |
| `Exams/17640044_Mock_Final_Key.pdf` | 3 | 0 | 0 | none | 0 |
| `Exams/17640045_Mock_Final.pdf` | 6 | 0 | 0 | none | 0 |
| `Handouts/16854322_H2.pdf` | 2 | 1 | 1 | 2 | -1 |
| `Handouts/16857771_H1.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/16872230_H3_revised_1_.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/16889718_H4.pdf` | 4 | 0 | 0 | none | 0 |
| `Handouts/16893185_H5.pdf` | 3 | 0 | 0 | none | 0 |
| `Handouts/16926535_H6.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/16935108_H7_.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/16957506_H8.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/16975029_H9_.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/16983173_H10.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/16992757_H11.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/17032122_H12.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/17063528_H13.pdf` | 5 | 0 | 0 | none | 0 |
| `Handouts/17105350_H14_.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/17134243_H15.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/17297854_H16.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/17297855_H17.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/17399845_H18.pdf` | 1 | 0 | 0 | none | 0 |
| `Handouts/17470789_H19.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/17475148_H20.pdf` | 2 | 0 | 0 | none | 0 |
| `Handouts/17535966_H21.pdf` | 2 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/16878272_PS1.pdf` | 4 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/16934788_PS2.pdf` | 4 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17005676_PS3.pdf` | 2 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17134231_PS4.pdf` | 3 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17475109_PL3_Syntax.pdf` | 2 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17488128_PS5_.pdf` | 6 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17572709_PS6.pdf` | 3 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17640155_Mock_Final.pdf` | 6 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17640157_Mock_Final_Key.pdf` | 3 | 0 | 0 | none | 0 |
| `linked-in-assignments-announcements/17640159_PS6_Key.pdf` | 7 | 0 | 0 | none | 1 |
| `root/16847346_Phil110F26_Syllab.pdf` | 3 | 0 | 0 | none | 0 |
| `root/17105330_summary_of_natural_deduction_basic_rules.pdf` | 1 | 0 | 0 | none | 0 |
| `root/17156731_ND_rules.pdf` | 3 | 0 | 0 | none | 0 |
| `root/17640050_PS6_Key.pdf` | 7 | 0 | 0 | none | 1 |
| `Slides/16852420_2.pdf` | 117 | 1 | 1 | 86 | 16 |
| `Slides/16878154_3_revised.pdf` | 100 | 16 | 10 | 5,43,44,45,50,76,83,84,90,91 | 15 |
| `Slides/16892520_4.pdf` | 105 | 0 | 0 | none | 6 |
| `Slides/16892816_5.pdf` | 141 | 0 | 0 | none | 10 |
| `Slides/16926627_6.pdf` | 81 | 0 | 0 | none | 10 |
| `Slides/16957540_S8.pdf` | 59 | 0 | 0 | none | 5 |
| `Slides/16983171_S10.pdf` | 44 | 0 | 0 | none | 10 |
| `Slides/16989850_S11.pdf` | 317 | 6 | 3 | 135,232,299 | 69 |
| `Slides/17032121_S12.pdf` | 68 | 0 | 0 | none | 14 |
| `Slides/17063533_S13.pdf` | 143 | 0 | 0 | none | 56 |
| `Slides/17105347_S14.pdf` | 123 | 0 | 0 | none | 31 |
| `Slides/17134244_S15.pdf` | 97 | 0 | 0 | none | 42 |
| `Slides/17297831_S16.pdf` | 178 | 0 | 0 | none | 14 |
| `Slides/17297832_S17.pdf` | 93 | 0 | 0 | none | 1 |
| `Slides/17399847_S18.pdf` | 98 | 0 | 0 | none | 1 |
| `Slides/17470982_S19.pdf` | 47 | 0 | 0 | none | 29 |
| `Slides/17471534_S20.pdf` | 86 | 0 | 0 | none | 15 |
| `Slides/17535956_S21.pdf` | 117 | 0 | 0 | none | 17 |
| `unfiled/17572715_Midterm_Logic_Challenge_3_.pdf` | 1 | 0 | 0 | none | 0 |
| `unfiled/17572717_SL_Challenge_.pdf` | 1 | 0 | 0 | none | 0 |
| `unfiled/17640152_PS6_Key.pdf` | 7 | 0 | 0 | none | 1 |

## Vector-drawn content (no raster image)

Truth tables, natural-deduction proof boxes and grid lines are often drawn as vector paths, not images. `pdfimages` does not see them, so they are not in the 16 raster pages above. I checked them two ways.

- Pages that were viewed and their text layer compared: `16989850_S11` pages 7, 31 and 49 (truth-table templates with blank result cells; the text layer holds the headers and the given T/F values, matching the render), `16983171_S10` page 4 (a coloured truth table; text layer matches), `17032121_S12` page 44 (truth table, "Legal Proofs"), `17063533_S13` page 128 (truth-table template for ¬P ∧ Q, blank cells), `16957540_S8` page 48 (¬I proof with ⊥), `17134244_S15` page 43 (proof of P → ¬P ∴ P → Q), `17105347_S14` page 3 (¬I template with blank lines). In each case the text layer carries the formulas, line numbers, and justifications. The vertical and horizontal rules and subproof bars exist only in the drawing, so the layout is not in the text.
- Heuristic count: about 120 low-text pages carry 12 or more vector drawing elements beyond the slide frame (SVG path count from `pdftocairo`). Most are truth-table or proof grids like those above. These 120 pages were not each viewed.

## Open issues

- The 120 vector-heavy pages were not each viewed. A diagram drawn only as vector shapes, with no text label, would have been missed. The labelled Venn and concentric-circle diagrams were caught by the raster route only where they are raster. If certainty is needed on those pages, run a visual pass over them.
- `Slides/16878154_3_revised` page 44: I could not tell reliably whether a central region is shared by all three sets. Re-check against the source if it matters for a question.
- The `Exams/17195858_Midterm_Practice` page 4 bar placement for options (b) and (c) is the least certain reading. Check the original PDF.
- The key for Midterm Q11 is not in the files I scanned.
- Slide numbers differ from PDF page numbers. The `.images.md` files use PDF page numbers and give slide numbers in brackets.

## Second pass: vector-drawn pages

A second scan listed every page (outside the textbooks) with under 120 text characters and more than 15 vector paths: 1,243 pages, almost all slide builds (one slide revealed step by step). Spot checks rendered the six pages with the most drawing (S11 pp. 94-99, truth tables) and a sparse S20 page (p. 20, "∃zHz → Fa"). In every case the text layer holds all the symbols and table values; the vector paths are table rules, header bars and colour highlights. What the text copies lose: colour (S11 marks the rows that matter in orange) and boxes around main-operator columns. No content-bearing vector diagram was found. Pages not individually viewed: the rest of the 1,243.
