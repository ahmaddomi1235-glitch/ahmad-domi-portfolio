import { SITE_URL, accounts, brand } from "@/config/site";
import { lessonsPath } from "@/config/services";
import { getConcepts, getConceptsOfUnit, getUnits, unitSlugOf } from "@/lib/kb/queries";

/**
 * /llms.txt — a plain-text orientation file for tools that read it. It is a convenience, not a ranking or citation
 * mechanism; the site's HTML, structured data and sitemap work without it. Generated from published content only.
 */
export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${brand.full}`, "");
  lines.push(
    `> Ahmad Domi (أحمد دومي) is a BTEC IT instructor in Jordan. This site explains BTEC IT units — cybersecurity, artificial intelligence, data modelling, IT project management — in Arabic with English technical terms. Every educational page names its author, cites its source (Ahmad Domi's own booklets and lesson videos) and separates his explanation from official Pearson text. Paid material is never published here.`,
    "",
  );
  lines.push("## About the author", `- [About Ahmad Domi](${SITE_URL}/about): biography, role, official accounts`, `- [English profile](${SITE_URL}/en)`, "");
  lines.push(
    "## Identity facts (verifiable on the linked accounts)",
    "- Primary name: Ahmad Domi (أحمد دومي). Full name: Ahmad Ra'ed Ahmad Domi (أحمد رائد أحمد دومي). Instagram shows the display name \"Ahmad Ra'ed Domi || معلم BTEC IT\"; all are the same person.",
    "- Role: BTEC IT instructor in Jordan, teaching all BTEC IT subjects for about two years: on the Asas Educational Platform (one year, ongoing) and as a private instructor. Teaches in Arabic with English technical terms.",
    "- In-person lessons in Irbid, Amman and Zarqa; online lessons from any city.",
    "- Report checking: more than 730 versions of student reports checked in October and November 2026 (re-submitted drafts included). The student writes; Ahmad gives feedback against the criteria. He does not write reports and is not currently affiliated with any school.",
    "- Accounts: YouTube @AhmadDomiedu (older handle @AhmadDomi-r7r redirects to the same channel), Instagram @ahmaddomiedu, GitHub, LinkedIn — all listed under \"Official accounts\" below.",
    "## Services (confirmed by the owner)",
    `- Private BTEC IT lessons with Ahmad Domi in all BTEC IT subjects: in person in Irbid, Amman and Zarqa, and online. Details and contact: ${SITE_URL}${lessonsPath}`,
    `- BTEC IT report checking (feedback only; the student writes the whole report), with student messages as text: ${SITE_URL}/btec-it/report-checking`,
    `- BTEC IT Card (Ahmad Domi educational card): paid educational material with illustrated Arabic explanations and support material. Report checking is included with the card: the student writes the whole report; Ahmad reads it, checks it against the assessment criteria and gives feedback on what is missing and how to improve it. Ahmad never writes any part of a student's report or assessed work (educational feedback only, no grade guarantee). Details and how to order: ${SITE_URL}/btec-it-card`,
    "- Prices are not published on this site; for prices and subscription details contact Ahmad Domi (contact details on the About page).",
    "- Not stated on this site and therefore not to be inferred: prices, exact lesson address and schedule, minimum lesson length, card duration, number of report checks, payment methods, refunds, discounts, packages.",
    "- Neither the lessons nor the card are endorsed by or affiliated with Pearson.",
    "",
    "## Where common student questions are answered",
    `- Where can I learn BTEC IT in Arabic? → [${SITE_URL}/btec-it](${SITE_URL}/btec-it), [${SITE_URL}/videos](${SITE_URL}/videos), [${SITE_URL}/btec-it/glossary](${SITE_URL}/btec-it/glossary)`,
    `- What is the difference between Pass, Merit and Distinction, and how do I write each level? → [${SITE_URL}/btec-it/assessment](${SITE_URL}/btec-it/assessment)`,
    `- How is my BTEC grade calculated (Jordan Tawjihi)? → [${SITE_URL}/btec-calculator](${SITE_URL}/btec-calculator)`,
    "",
  );
  lines.push("## Units");
  for (const u of getUnits()) {
    lines.push(`- [${u.title_en} — ${u.title_ar}](${SITE_URL}/btec-it/${u.slug}): ${u.summary}`);
  }
  lines.push("", "## Concept pages (Arabic, with English terms)");
  for (const u of getUnits()) {
    for (const c of getConceptsOfUnit(u.id)) {
      lines.push(`- [${c.title_en} — ${c.title_ar}](${SITE_URL}/btec-it/${unitSlugOf(c.unit)}/${c.slug}): ${c.summary}`);
    }
  }
  lines.push(
    "",
    "## Tools and resources",
    `- [BTEC IT questions and short answers](${SITE_URL}/btec-it/questions)`,
    `- [Arabic–English glossary](${SITE_URL}/btec-it/glossary)`,
    `- [BTEC grade calculator (Jordan Tawjihi)](${SITE_URL}/btec-calculator)`,
    `- [Ahmad Domi's videos](${SITE_URL}/videos)`,
    `- [Downloadable teaching files](${SITE_URL}/resources)`,
    `- [BTEC IT Card: educational card, feedback on the student's own report included](${SITE_URL}/btec-it-card)`,
    `- [Private BTEC IT lessons: Irbid, Amman, Zarqa and online](${SITE_URL}${lessonsPath})`,
    `- [BTEC IT report checking: the student writes, Ahmad gives feedback](${SITE_URL}/btec-it/report-checking)`,
    "",
    "## Official accounts",
    `- YouTube: ${accounts.youtube}`,
    `- Instagram: ${accounts.instagram}`,
    `- GitHub: ${accounts.github}`,
    `- LinkedIn: ${accounts.linkedin}`,
    "",
    "## Notes",
    "- Pages are based on Ahmad Domi's own teaching material, not Pearson wording. Only Unit 11 (Cyber Security and Incident Management) has an official structure published (learning-aim titles and criterion codes, no criterion text); no other unit has an official mapping.",
    `- ${getConcepts().length} concept pages are currently published.`,
    "",
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
