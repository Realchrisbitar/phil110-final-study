// Builds canvas/COVERAGE.md from the saved Canvas API JSON and the files on disk.
// Usage: bun tools/coverage.ts
import { existsSync, readdirSync, statSync } from "fs";
const R = new URL("../", import.meta.url).pathname;
const j = async (f: string) => Bun.file(R + "canvas/api/" + f).json();
const files = await j("files_meta.json"), listed = await j("files.json"), anns = await j("announcements.json"),
  asg = await j("assignments.json"), groups = await j("assignment_groups.json"), disc = await j("discussions.json"),
  tabs = await j("tabs.json"), tools = await j("external_tools.json"), cal = await j("cal_assign.json"), folders = await j("folders.json");
const walk = (d: string): string[] => existsSync(d) ? readdirSync(d).flatMap(f => statSync(d + "/" + f).isDirectory() ? walk(d + "/" + f) : [d + "/" + f]) : [];
const all = walk(R + "canvas/files").map(p => p.replace(R, ""));
const txt = walk(R + "canvas/text").map(p => p.replace(R, ""));
const listedIds = new Set(listed.map((f: any) => String(f.id)));
let o = `# Canvas coverage: PHIL 110-3, course 168701\n\nPulled Dec 14, 2026 through the Canvas REST API in the student's signed-in browser. Raw API JSON (student ids removed): \`canvas/api/\`. Built by \`bun tools/coverage.ts\`.\n\n`;
o += `## Counts\n\n| API item | Count | Where |\n|---|---|---|\n`;
o += `| Syllabus (course syllabus_body) | 1 | Links the syllabus PDF (file 16847346); text in \`canvas/text/root/16847346_Phil110F26_Syllab.txt\`; raw in \`canvas/api/course.json\` |\n`;
o += `| Front page / Home | 0 | \`/front_page\` returned 404: the course has no wiki front page; Home shows the syllabus. |\n`;
o += `| Pages | 0 | \`/pages\` returned 404: Pages is turned off for this course. |\n`;
o += `| Modules | 0 | \`/modules\` returned an empty list. |\n`;
o += `| Quizzes (Canvas) | 0 | \`/quizzes\` returned 404. Quizzes were on paper (the 5 quiz entries are assignments with submission type on_paper); no questions on Canvas. |\n`;
o += `| Announcements | ${anns.length} | All quoted where they bear on the exam in \`EXAM-CUES.md\`; full HTML in \`canvas/api/announcements.json\` |\n`;
o += `| Assignments | ${asg.length} | \`canvas/api/assignments.json\`; table below |\n`;
o += `| Assignment groups | ${groups.length} | ${groups.map((g: any) => g.name).join(", ")} (Canvas weights are 0; real weights are in the syllabus) |\n`;
o += `| Discussions | ${disc.length} | Logic Lounge: \`canvas/api/discussions.json\`; replies listed below |\n`;
o += `| Files (course file list) | ${listed.length} | \`canvas/files/<folder>/\`, text in \`canvas/text/<folder>/\` |\n`;
o += `| Files linked from assignments/announcements but hidden from the file list | ${files.length - listed.length} | \`canvas/files/linked-in-assignments-announcements/\` |\n`;
o += `| Folders | ${folders.length} | ${folders.map((f: any) => f.full_name + " (" + f.files_count + ")").join("; ")} |\n`;
o += `| Calendar events (assignment dates) | ${cal.length} | Same dates as the assignments; no separate exam event |\n`;
o += `| Navigation tabs | ${tabs.length} | Table below |\n`;
o += `| External tools installed | ${tools.length} | Only Gradescope is course-relevant (see tabs) |\n`;
o += `| Gradescope assignments | 0 released | \`canvas/gradescope/INDEX.md\` |\n`;
o += `| Student's submissions with instructor comments | 13 submissions; comments on PS1, PS2, PS3, PS5 | \`canvas/her-submissions/FEEDBACK.md\` (her handwritten scans of PS1, PS2, PS3 are kept out of git: they carry her name). The instructor's PS5 key (comment attachment) is in git with a transcription of its handwritten answers: \`canvas/her-submissions/PS5_key_answers.md\` |\n\n`;
o += `## Files (${files.length})\n\n| Canvas id | Name | Folder | Original | Text copy |\n|---|---|---|---|---|\n`;
for (const f of files) {
  const orig = all.find(p => p.includes("/" + f._id + "_")) || "MISSING";
  const t = txt.filter(p => p.includes("/" + f._id + "_")).map(p => "`" + p + "`").join("<br>") || "none";
  o += `| ${f._id} | ${f.display_name} | ${listedIds.has(String(f._id)) ? "" : "(hidden, linked) "}${orig.split("/")[2]} | \`${orig}\` | ${t} |\n`;
}
o += `\nDuplicates on Canvas (same bytes, kept under each id): ND rules (17156731, 17195887); PS6 Key (17640050, 17640152, 17640159); Mock Final (17640045, 17640155); Mock Final Key (17640044, 17640157); PL3 Syntax (17470787, 17475109); SL Challenge and Midterm Logic Challenge (17572717, 17572715).\n`;
o += `\nText extraction: \`pdftotext -layout\`. Files whose PDFs draw ↔ as two glyphs also got a \`-raw\` copy as the main \`.txt\` (with ↔ restored by \`tools/fix-symbols.ts\`) and keep the layout copy as \`.layout.txt\`. Every PDF had a text layer. Pictures inside the PDFs (drawn tables, proofs, diagrams) were checked page by page: \`canvas/text/IMAGE-AUDIT.md\`, with transcriptions in \`*.images.md\` beside the text copies.\n\n`;
o += `## Assignments (${asg.length})\n\n| Name | Due | Type | Content captured |\n|---|---|---|---|\n`;
for (const a of asg) {
  const linked = [...(a.description || "").matchAll(/files\/(\d+)/g)].map(m => m[1]);
  o += `| ${a.name} | ${a.due_at ? a.due_at.slice(0, 10) : "none"} | ${a.submission_types.join(", ")} | ${linked.length ? "Linked file " + linked.join(", ") + " (see Files)" : "No description or files on Canvas (paper quiz or exam)"} |\n`;
}
o += `\n## Announcements (${anns.length})\n\n| Posted | Title | Link |\n|---|---|---|\n`;
for (const a of anns) o += `| ${a.posted_at.slice(0, 10)} | ${a.title} | ${a.html_url} |\n`;
o += `\n## Discussion: Logic Lounge\n\nOpening post by the instructor links the P. D. Magnus lectures and edition (captured in \`canvas/external/\`). Four replies: a meme, a Zeno paradox image, a Lewis Carroll note pointing to "Through the Looking Glass" (file 17213102, captured), and a De Morgan illustration. The five reply images (files 16944373, 17126744, 17213038, 17213091, 17215534) are saved in \`canvas/files/discussion-images/\`; descriptions in \`canvas/files/discussion-images/DESCRIPTIONS.md\`.\n\n`;
o += `## Navigation tabs (${tabs.length})\n\n| Tab | Captured |\n|---|---|\n`;
const tabNote: Record<string, string> = { Home: "Syllabus view; see Syllabus", Announcements: "Yes", Assignments: "Yes", Discussions: "Yes", Grades: "Used only for weighting; the syllabus gives the weights. Scores not copied.", People: "Not copied (other students' names)", Files: "Yes, all", Syllabus: "Yes", Namecoach: "Not course content", "Library Course Reserves": "Not opened; the textbooks are in Files", "Microsoft Education": "Not course content", Collaborations: "Not opened (no collaborations linked anywhere)", "Course Analytics": "Not course content", "Course Evaluations": "Not course content", Gradescope: "Opened: no released assignments (canvas/gradescope/INDEX.md)" };
for (const t of tabs) o += `| ${t.label} | ${tabNote[t.label] || "Not captured"} |\n`;
o += `\n## External links found on Canvas\n\nSee \`canvas/external/INDEX.md\`: the Magnus forall x PDF, his syllabus, his homepage, his YouTube playlists (all video titles listed; YouTube's bot check blocked most caption downloads, 2 of 31 topic videos have captions), the Zoom link for Nov 24 (not followed), and an anonymous class poll (Google Form, title only, not opened or filled).\n`;
await Bun.write(R + "canvas/COVERAGE.md", o);
console.log("written; files", files.length, "missing", files.filter((f: any) => !all.some(p => p.includes("/" + f._id + "_"))).length);
