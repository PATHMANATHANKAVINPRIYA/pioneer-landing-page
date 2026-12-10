// Builds the Pioneer International Campus chatbot knowledge base (HTML -> PDF via Edge).
// Set NEW_DOMAIN when the new domain is known, e.g.  NEW_DOMAIN=https://www.example.lk node kb.mjs
import { readFileSync, writeFileSync } from "node:fs";

const NEW = (process.env.NEW_DOMAIN || "https://[NEW-DOMAIN]").replace(/\/$/, "");
const OLD = "https://pioneereducations.com";
const here = (f) => new URL(f, import.meta.url);
const full = JSON.parse(readFileSync(here("./full.json"), "utf8"));
const pages = JSON.parse(readFileSync(here("./pages.json"), "utf8"));
const page = (p) => pages.find((x) => x.path === p);
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const logo = "data:image/png;base64," + readFileSync("D:/pioneer-landing-page-sg/public/pioneer-logo-footer.png").toString("base64");
const url = (p) => `${NEW}${p === "/" ? "/" : p}`;
const ul = (items) => (items && items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "");
const table = (head, rows, cls = "") =>
  `<table class="${cls}">${head ? `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const kv = (rows) => table(null, rows.filter(([, v]) => v).map(([k, v]) => [`<b>${k}</b>`, v]), "kv");

// ---------- Courses ----------
const levelLabel = { certificate: "Certificate", diploma: "Diploma", hnd: "HND (Level 4/5)", degree: "Degree", postgraduate: "Postgraduate (Level 7)", masters: "Masters", doctorate: "Doctorate", "test-preparation": "Test preparation", "language-programme": "Language programme" };
const offered = [];
for (const a of full.areas) for (const s of a.subjects) {
  if (s.hidden) continue;
  if (s.comingSoon) { offered.push({ area: a, s, d: null }); continue; }
  for (const d of s.levelDetails ?? []) offered.push({ area: a, s, d });
}
const qualUrl = (area, d) => d.href ?? full.quals.find((q) => q.area === area.title && q.title === d.title)?.url;

const courseSummaryRows = offered.map(({ area, s, d }) => d
  ? [esc(area.title), `<b>${esc(d.title)}</b>`, esc(levelLabel[d.cardCategory ?? d.value] ?? d.label), esc(d.duration), esc(s.studyMode)]
  : [esc(area.title), `<b>${esc(s.title)}</b> <span class="tag">Coming soon</span>`, "Diploma", "Not yet announced", esc(s.studyMode)]);

const langPage = { "/language-studies/diploma-in-english": "/language-studies/diploma-in-english", "/language-studies/ielts": "/language-studies/ielts", "/language-studies/japan-jft-ssw": "/language-studies/japan-jft-ssw" };
const pageText = (p) => esc(page(p).text.replace(/\[\[LINK [^\]]*\]\]/g, ""))
  .split("\n").filter((l) => !/^(Apply Now|x|Course Overview|Programme Details|Mandatory Units|Progress|Language Studies|International English Language|JAPAN - JFT SSW Exam)$/.test(l))
  .map((l) => l.startsWith("### ") ? `<h5>${l.slice(4)}</h5>` : l.startsWith("## ") ? `<h5>${l.slice(3)}</h5>` : l.startsWith("# ") ? "" : l.startsWith("- ") ? `<div class="li">• ${l.slice(2)}</div>` : `<p>${l}</p>`).join("");

const courseDetails = full.areas.map((a) => {
  const items = offered.filter((o) => o.area.slug === a.slug);
  if (!items.length) return "";
  return `<h3 class="areah">${esc(a.title)}</h3><p class="muted">${esc(a.heroIntro ?? a.description)}</p>` + items.map(({ s, d }) => {
    if (!d) return `<div class="course"><h4>${esc(s.title)} <span class="tag">Coming soon</span></h4><p>${esc(s.cardDescription ?? s.description)} Programme details and enrolment information have not been published yet.</p></div>`;
    const link = qualUrl(a, d);
    const lp = langPage[d.href];
    const semesters = (d.semesters ?? []).map((sem) => `<div class="sem"><b>${esc(sem.label)}:</b> ${sem.units.map(esc).join("; ")}</div>`).join("");
    return `<div class="course"><h4>${esc(d.title)}</h4>
${kv([
  ["Subject area", esc(a.title)],
  ["Level", esc(levelLabel[d.cardCategory ?? d.value] ?? d.label) + (s.level && s.level.toLowerCase() !== String(levelLabel[d.cardCategory ?? d.value] ?? d.label).toLowerCase() ? ` (${esc(s.level)})` : "")],
  ["Qualification title", esc(d.qualificationTitle)],
  ["Duration", esc(d.duration)],
  ["Study mode", esc(d.deliveryMode ?? s.studyMode)],
  ["Grading", esc(d.gradingType)],
  ["Assessment", esc(d.assessmentMethods)],
  ["Language of assessment", esc(d.languageOfAssessment)],
  ["Total credits", esc(d.totalCreditValue)],
  ["Guided learning hours", esc(d.guidedLearningHours)],
  ["Structure", esc(d.qualificationStructure)],
  ["Web page", `<span class="u">${esc(url(link))}</span>`],
])}
<p>${esc(d.intro ?? "")}</p>${d.overview && d.overview !== d.intro ? `<p>${esc(d.overview)}</p>` : ""}
${d.highlights?.length ? `<h5>Key topics</h5>${ul(d.highlights)}` : ""}
${d.entryRequirements?.length ? `<h5>Entry requirements</h5>${ul(d.entryRequirements)}` : ""}
${d.units?.length ? `<h5>Units / modules</h5>${ul(d.units)}` : ""}
${semesters ? `<h5>Semester structure</h5>${semesters}` : ""}
${d.learningOutcomes?.length ? `<h5>Learning outcomes</h5>${ul(d.learningOutcomes)}` : ""}
${d.progression?.length ? `<h5>Progression</h5>${ul(d.progression)}` : ""}
${lp ? `<div class="extra">${pageText(lp)}</div>` : ""}
</div>`;
  }).join("");
}).join("");

// ---------- Website links ----------
const sections = [
  ["Main pages", ["/", "/about", "/qualifications", "/admissions", "/apply-now", "/contact", "/branches", "/study-abroad", "/campus-life", "/community", "/research", "/corporate-partnerships", "/csr"]],
  ["About", ["/about/about-pioneer-international", "/about/vision", "/about/mission-and-values", "/about/history-and-heritage", "/about/rankings-and-accreditations", "/about/virtual-campus-tour", "/about/research-and-innovation"]],
  ["Qualification areas", full.areas.map((a) => `/qualifications/${a.slug}`)],
  ["Course pages", full.quals.map((q) => q.url)],
  ["Language studies", ["/language-studies/diploma-in-english", "/language-studies/ielts", "/language-studies/japan-jft-ssw"]],
  ["Admissions", ["/admissions/undergraduate-admissions", "/admissions/graduate-admissions", "/admissions/international-students", "/admissions/financial-aid-scholarships", "/admissions/visit-campus", "/admissions/tuition-costs"]],
  ["Study abroad", ["/study-abroad/australia", "/study-abroad/uk", "/study-abroad/canada"]],
  ["Branches", ["/branches/hatton"]],
  ["Legal", ["/privacy-policy", "/terms-and-conditions"]],
  ["Campus life", ["/campus-life/dining-services", "/campus-life/athletics", "/campus-life/housing-residence", "/campus-life/student-organizations", "/campus-life/health-wellness"]],
  ["Community", ["/community/student-achievements", "/community/news", "/community/alumni-network", "/community/events-calendar", "/community/student-organizations"]],
  ["Research", ["/research/featured-research-projects", "/research/publications", "/research/funding-opportunities", "/research/research-centers", "/research/industry-partnerships", "/research/innovation-hub", "/research/focus-areas", "/research/focus-areas/artificial-intelligence", "/research/focus-areas/climate-sustainability", "/research/focus-areas/biomedical-sciences", "/research/focus-areas/quantum-computing", "/research/focus-areas/global-health", "/research/focus-areas/space-exploration"]],
];
const cleanTitle = (t) => (t || "").replace(/ \| Pioneer International Campus/g, "").replace(/ \| Qualifications$/, "");
let linkCount = 0;
const linksHtml = sections.map(([name, paths]) => `<h3>${name}</h3>` + table(["Page", "URL"], paths.map((p) => {
  linkCount++;
  const pg = page(p);
  let t = cleanTitle(pg?.title) || { "/privacy-policy": "Privacy and Data Protection Policy", "/terms-and-conditions": "Terms & Conditions" }[p] || "";
  if (p === "/") t = "Home";
  if (p.startsWith("/qualifications/") && p.split("/").length === 4) t = t.replace(/ \| .*$/, "");
  return [esc(t), `<span class="u">${esc(url(p))}</span>`];
}), "links")).join("");

// ---------- Redirects ----------
const internal = [
  ["/language-studies", "/qualifications/language", "307 (temporary)"],
  ["/programmes/modeling", "/qualifications/modeling", "308 (permanent)"],
  ["/programmes/<i>anything</i>", "/qualifications", "308 (permanent)"],
];
const C = "/qualifications/computing", B = "/qualifications/business", A = "/qualifications/accountancy";
const oldMap = [
  ["/", "/"], ["/about/", "/about"], ["/blog/", "/community/news"], ["/k-dunally-tamil-vidyalaya-galaha/", "/csr"], ["/csr/", "/csr"],
  ["/contact-us/", "/contact"], ["/registration/", "/apply-now"], ["/partnership/", "/corporate-partnerships"],
  ["/study-abroud/", "/study-abroad"], ["/study-abroad-aus/", "/study-abroad/australia"], ["/study-abroad-uk/", "/study-abroad/uk"], ["/study-abroad-canada/", "/study-abroad/canada"],
  ["/qualifications/", "/qualifications"], ["/courses/", "/qualifications"],
  ["/qualifications/business/", B],
  ["/qualifications/business/diploma-in-business-management/", B + "/diploma-in-business-management"],
  ["/qualifications/business/level-4-5-diploma-in-business-management/", B + "/level-4-5-diploma-in-business-management"],
  ["/qualifications/business/level-4-5-diploma-in-entrepreneurship/", B, "No matching course on new site (Level 4 &amp; 5 Diploma in Entrepreneurship)"],
  ["/qualifications/business/bachelor-of-business-administration-hons/", B + "/bachelor-of-business-administration-hons"],
  ["/qualifications/business/level-7-diploma-in-human-resource-management/", B + "/level-7-diploma-in-human-resource-management"],
  ["/qualifications/business/level-7-diploma-in-strategic-management-and-leadership/", B + "/level-7-diploma-in-strategic-management-and-leadership"],
  ["/qualifications/business/level-7-diploma-in-executive-management/", B + "/level-7-diploma-in-executive-management"],
  ["/qualifications/business/master-of-business-administration-mba/", B + "/master-of-business-administration-mba"],
  ["/qualifications/business/master-of-business-administration-mba-top-up/", B + "/master-of-business-administration-mba-top-up"],
  ["/qualifications/business/mba-city/", B + "/master-of-business-administration-mba", "Old page: “MBA – City Uni”"],
  ["/qualifications/business/exmba-2/", B, "No matching course on new site (Executive MBA)"],
  ["/qualifications/business/dba/", B + "/doctor-of-business-administration-dba"],
  ["/qualifications/information-technology/", C], ["/qualifications/information-technology-2/", C],
  ["/qualifications/information-technology/level-3-certificate-it/", C + "/level-3-certificate-in-information-communication-technology"],
  ["/qualifications/information-technology/level-3-diploma-it/", C + "/level-3-diploma-in-information-communication-technology"],
  ["/qualifications/information-technology/level-4-5-it/", C + "/level-4-5-diploma-in-information-technology"],
  ["/qualifications/information-technology/level-4-5-cyber-security/", C + "/level-4-5-diploma-in-cyber-security"],
  ["/qualifications/information-technology/level-4-5-networking/", C + "/level-4-5-diploma-in-networking"],
  ["/qualifications/information-technology/bsc-hons-in-mngit/", C + "/bsc-hons-in-management-information-technology"],
  ["/qualifications/information-technology/mcsa-70-740/", C + "/mcsa-70-740"],
  ["/qualifications/information-technology/diploma-in-web-development/", C + "/diploma-in-web-design"],
  ["/qualifications/information-technology/graphic-designing/", C + "/diploma-in-graphic-designing"],
  ["/qualifications/information-technology/azure-administrators/", C, "No matching course on new site (Azure Administrators)"],
  ["/qualifications/information-technology/bsc-hons-in-cyber-security-top-up/", C, "No matching course on new site (BSc (Hons) Cyber Security Top-Up)"],
  ["/qualifications/information-technology/bsc-bachelor-of-information-technology/", C, "No matching course on new site (BSc Bachelor of IT)"],
  ["/qualifications/information-technology/bsc-hons-in-computing/", C, "No matching course on new site (BSc (Hons) in Computing)"],
  ["/qualifications/accounting-and-finance/", A],
  ["/qualifications/accounting-and-finance/level-3-diploma-in-computerized-accounting/", A + "/level-3-diploma-in-computerized-accounting"],
  ["/qualifications/accounting-and-finance/level-4-diploma-in-accounting-and-finance/", A + "/level-4-5-diploma-in-accounting-and-finance"],
  ["/qualifications/accounting-and-finance/level-5-diploma-in-accounting-and-finance/", A + "/level-4-5-diploma-in-accounting-and-finance"],
  ["/qualifications/accounting-and-finance/level-4-5-accounting-and-finance/", A + "/level-4-5-diploma-in-accounting-and-finance"],
  ["/qualifications/accounting-and-finance/level-7-accounting-and-finance/", A + "/level-7-accounting-and-finance"],
  ["/qualifications/accounting-and-finance/level-7-accounting-and-finance-2/", A + "/level-7-accounting-and-finance"],
  ["/qualifications/education/", "/qualifications/education"],
  ["/qualifications/education/level-5-education/", "/qualifications/education/level-5-education"],
  ["/qualifications/education/level-7-diploma-in-educational-management-and-leadership/", "/qualifications/education/level-7-diploma-in-educational-management-and-leadership"],
  ["/qualifications/health2/", "/qualifications/health"],
  ["/qualifications/health2/first-aid/", "/qualifications/health/first-aid"],
  ["/qualifications/health2/level-4-5-health-and-social-care/", "/qualifications/health/level-4-5-health-and-social-care"],
  ["/qualifications/language-studies/", "/qualifications/language"],
  ["/qualifications/language-studies/diploma-in-english/", "/language-studies/diploma-in-english"],
  ["/qualifications/language-studies/ielts/", "/language-studies/ielts"],
  ["/qualifications/language-studies/japan-jft/", "/language-studies/japan-jft-ssw"],
  ["/qualifications/language-studies/jft/", "/language-studies/japan-jft-ssw"],
  ["/qualifications/professional-modeling-2/", "/qualifications/modeling"],
  ["/qualifications/professional-modeling-2/professional-modeling/", "/qualifications/modeling/diploma-in-professional-modeling"],
  ["/events/diploma-in-fashion-modeling/", "/qualifications/modeling/diploma-in-professional-modeling"],
  ["/events/hnd-in-cyber-security/", C + "/level-4-5-diploma-in-cyber-security"],
  ["/lp-profile/", "https://lms.pioneereducations.com/login/index.php", "Student profile → LMS login"],
  ["/lp-checkout/", "/apply-now"], ["/instructor/", "/about"], ["/instructors/", "/about"],
  ["/lp-term-conditions/", "/terms-and-conditions", "Terms &amp; Conditions"],
  ["/privacy/", "/privacy-policy", "Privacy and Data Protection Policy"],
  ["/elementor-landing-page-13002/", "/"],
  ["/category/uncategorized/", "/community/news"], ["/category/blog/", "/community/news"],
  ...["reading-glasses", "design-cover", "library", "electronic-book", "opened-book", "fighting", "keeping-smile", "home-work", "about-soft-skills", "startup-team", "up-your-skill", "reading-book"].map((p) => [`/portfolio/${p}/`, "/", "Old theme demo page"]),
  ["/portfolio_category/books/", "/", "Old theme demo page"], ["/portfolio_category/courses/", "/qualifications"], ["/portfolio_category/presentations/", "/", "Old theme demo page"],
];
const fullTarget = (t) => (t.startsWith("http") ? t : url(t));
const oldRows = oldMap.map(([o, n, note]) => [`<span class="u">${esc(OLD + o)}</span>`, `<span class="u">${esc(fullTarget(n))}</span>`, note ?? ""]);
const csv = ["old_url,new_url,status,note", ...oldMap.map(([o, n, note]) => `${OLD}${o},${fullTarget(n)},301,"${(note ?? "").replace(/&amp;/g, "&").replace(/"/g, "'")}"`)].join("\n");
writeFileSync("D:/pioneer-landing-page-sg/docs/pioneer-redirects.csv", csv);

// ---------- FAQ ----------
const faq = [
  ["What is Pioneer International Campus?", "A higher education institution founded in 2019 as Pioneer Education (Pvt) Ltd, with its main campus in Kandy, Sri Lanka, and a branch in Hatton. It offers certificate, diploma, HND (Level 4/5), degree, postgraduate (Level 7), Masters and doctoral programmes, many awarded by UK awarding bodies and international partner universities."],
  ["Where is the campus?", "Main campus: 333/1 William Gopallawa Mawatha, Kandy, Sri Lanka. Hatton branch: No. 86/14, Dunbar Road, Hatton."],
  ["How can I contact Pioneer?", "Hotline +94 77 778 4784 or email info@pioneereducations.com. Hatton branch: 077 2020 504. You can also use the contact form at " + url("/contact") + "."],
  ["What are the opening hours?", "Monday to Friday 08:30–05:30, and Saturday and Sunday 08:30–05:30 (as listed on the Contact page)."],
  ["What subject areas are offered?", "Business, Computing, Accountancy, Education, Health, Language Studies, Modeling, Human Resource Management and Psychology."],
  ["How do I apply?", "Complete the online application form at " + url("/apply-now") + ", or contact the admissions team. The process is: explore your programme, make an enquiry, prepare your documents, submit your application, receive guidance from admissions, and complete enrolment."],
  ["What documents do I need to apply?", "A completed Pioneer Campus admission form; G.C.E. O/L or A/L certificates (or equivalent); NIC or passport copy; an updated CV for postgraduate/Level 7 applicants; work experience letters if applying on mature entry; and two academic or professional references."],
  ["What if I don't meet the entry requirements?", "Pioneer states that every application is considered on its own terms. The Admissions Panel assesses alternative or incomplete credentials and relevant work experience."],
  ["How much are the fees?", "Fee amounts are not published on the website. The site mentions flexible payment plans, low tuition fees and scholarship/financial support options. Ask the admissions team for current fees."],
  ["Are scholarships or discounts available?", "The website mentions scholarship opportunities and flexible payment options. Members of Lions International District 306C1 and Lanka Business Ring (LBR), and their families, receive exclusive discounts. The Hatton branch advertises special discounts."],
  ["Are the qualifications recognised?", "Pioneer Education (Pvt) Ltd is TVEC registered (P09/0319, valid until 23 April 2028). Programmes are offered with City University Malaysia and Daffodil International University, Bangladesh (both recognised by the UGC of Sri Lanka), and awarding bodies QUALIFI (UK), UKCEA (UK) and Pioneer Qualifications (UK)."],
  ["Can I study online or part-time?", "Study mode depends on the course: many are on-campus or blended, and several degree and Level 7 programmes are offered online or in the classroom. The Level 7 business diplomas run full time (6 months) or part time (8 months). Masters and doctoral programmes are part time."],
  ["What can I study at the Hatton branch?", "Diploma programmes in Information Technology, Psychology, English, Graphic Design, Human Resource Management, Computerized Accounting, Business Management and Web Design — 4-month physical classes with an after-O/L intake."],
  ["Do you offer an MBA?", "Yes: Master of Business Administration (MBA), part time 1 year, and MBA (Top-up), part time 6 months. A Doctor of Business Administration (DBA) is also offered (part time, 3 years)."],
  ["Do you help with studying abroad?", "Yes. Pioneer offers counselling and guidance, application support, visa and documentation help and pre-departure support for Australia, the UK and Canada."],
  ["Do you help people go to work in Japan?", "Yes. The Japanese Language (JFT / SSW) pathway runs about 10 months: language studies (months 1–5), JFT exam (month 6), skill training (months 7–8), interview (month 9) and placement/visa (month 10). Entry: work experience, age 20+, and GCE Advanced Level."],
  ["Do you offer IELTS preparation?", "Yes. IELTS preparation is offered with flexible duration, covering Listening, Speaking, Reading and Writing for both Academic and General Training versions."],
  ["Is there a student portal?", "Yes, the Learning Management System (LMS): https://lms.pioneereducations.com/login/index.php"],
  ["Where can I read the privacy policy and terms?", "Privacy and Data Protection Policy: " + url("/privacy-policy") + ". Terms & Conditions: " + url("/terms-and-conditions") + ". To exercise data protection rights (access, correction, erasure, etc.), email privacy@pioneereducations.com or call +94 77 778 4784."],
  ["Is accommodation available?", "The Housing & Residence page mentions shared and private room options with student support. Contact the team to confirm current availability."],
];

// ---------- To verify ----------
const verify = [
  ["Contact page address and phones", "Confirmed: the Kandy campus address is <b>333/1 William Gopallawa Mawatha, Kandy</b>. The Contact page previously showed 02 Mulgampola Road; this has been corrected. The Contact page still lists mobile <b>+94 77 88 22 799</b> and hotline <b>+94 81 722 1213</b>, which appear nowhere else; this knowledge base uses +94 77 778 4784."],
  ["Weekend opening hours", "Saturday/Sunday hours are shown as identical to weekdays (08:30–05:30)."],
  ["Admissions statistics", "“18% acceptance rate”, “92% receive financial aid”, “85,000+ applications annually”, “50+ countries represented”. These look like template text; excluded."],
  ["Admission deadlines", "Early (1 Nov 2026), Second round (1 Jan 2027), Regular (15 Jan 2027) and Transfer (15 Mar 2027) deadlines, and optional materials such as an “athletic resume” and “arts portfolio”. These look like template text; excluded."],
  ["Research statistics &amp; projects", "“$4.5B annual research funding”, “25 Nobel laureates”, “200+ research centres”, “8,500+ publications/year”, focus-area funding figures, “NASA missions”, “250+ startups”, “$750M+ venture funding”, and projects led by Dr. Sarah Chen, Dr. Michael Park and Dr. Elena Vasquez. These look like template text; excluded."],
  ["Campus life &amp; community statistics", "“300+ student organisations”, “25 varsity sports”, “15 dining venues”, “12 campus communities”, “2,500+ active members”, “150+ clubs”, “1,200+ annual events”, “Faculty of Science”. These look like template text; excluded."],
  ["About page figures", "“8+ years”, “1,000+ students &amp; alumni”, “30+ programmes”, “15+ study areas”, “50+ faculty”, “3 campus centres” differ from the History page (founded 2019, 1,500+ learners per year)."],
  ["Health courses", "The Qualifications page says Health has 7 subjects, but only 2 courses have pages (First Aid, Level 4/5 Health and Social Care)."],
  ["Homepage events", "“15 Jan – HND in Cyber Security (online/physical)” and “10 Jan – Diploma in Professional Modeling (Kandy)” have no year. The Events Calendar has no events."],
  ["Apply Now page", "Lists “Available programmes: Diploma in Professional Modeling, HND in Cyber Security, HND in Business Management”, with a registration countdown to 31 December 2026."],
  ["Header logo wording", "The header logo reads “Pioneer International Education” while the site name is “Pioneer International Campus”."],
];

const homeEvents = "15 Jan — HND in Cyber Security (online / physical); 10 Jan — Diploma in Professional Modeling (Pioneer International Campus, Kandy).";

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Pioneer International Campus — Chatbot Knowledge Base</title>
<style>
@page { size: A4; margin: 16mm 15mm 16mm 15mm; }
* { box-sizing: border-box; }
body { font-family: "Segoe UI", Arial, sans-serif; color: #111827; font-size: 9.6pt; line-height: 1.45; margin: 0; }
h1 { font-size: 25pt; color: #045da2; margin: 0 0 6pt; line-height: 1.15; }
h2 { font-size: 15pt; color: #045da2; border-bottom: 2px solid #045da2; padding-bottom: 3pt; margin: 20pt 0 8pt; break-after: avoid; }
h2.np { break-before: page; }
h3 { font-size: 12pt; margin: 14pt 0 5pt; color: #0b3b66; break-after: avoid; }
h3.areah { font-size: 13pt; background: #eef4fa; padding: 4pt 8pt; border-left: 4px solid #045da2; margin-top: 18pt; }
h4 { font-size: 11pt; margin: 0 0 5pt; color: #045da2; break-after: avoid; }
h5 { font-size: 9.6pt; margin: 7pt 0 2pt; break-after: avoid; }
p { margin: 0 0 5pt; }
.muted { color: #4b5563; }
.u { font-family: Consolas, monospace; font-size: 8pt; word-break: break-all; }
table { width: 100%; border-collapse: collapse; margin: 3pt 0 7pt; font-size: 8.8pt; }
th { background: #045da2; color: #fff; text-align: left; padding: 3.5pt 5pt; font-weight: 600; }
td { border-bottom: 1px solid #e5e7eb; padding: 3.5pt 5pt; vertical-align: top; }
tr { break-inside: avoid; }
tbody tr:nth-child(even) td { background: #f8fafc; }
table.kv td:first-child { width: 31%; color: #374151; }
table.kv tbody tr:nth-child(even) td { background: none; }
table.links td:first-child { width: 36%; }
ul { margin: 0 0 4pt; padding-left: 15pt; } li { margin-bottom: 1.5pt; }
.tag { background: #00ac54; color: #fff; font-size: 7.5pt; padding: 1px 5px; border-radius: 8px; font-weight: 600; }
.course { border: 1px solid #dbe3ec; border-radius: 6px; padding: 8pt 10pt; margin: 8pt 0; }
.sem { margin-bottom: 3pt; }
.extra { border-top: 1px dashed #cbd5e1; margin-top: 6pt; padding-top: 4pt; }
.extra .li { margin-left: 8pt; }
.cover { height: 258mm; display: flex; flex-direction: column; justify-content: center; break-after: page; }
.cover img { width: 330px; margin-bottom: 26pt; }
.cover .sub { font-size: 13pt; color: #4b5563; margin-bottom: 22pt; }
.meta { border-left: 4px solid #00ac54; padding-left: 12pt; color: #374151; }
.note { background: #fff8e6; border: 1px solid #f5d48a; border-radius: 6px; padding: 7pt 10pt; margin: 6pt 0 8pt; }
.qa { margin-bottom: 6pt; break-inside: avoid; } .qa b { color: #045da2; }
.toc { columns: 2; } .toc li { margin-bottom: 2pt; }
</style></head><body>

<section class="cover">
  <img src="${logo}" alt="Pioneer International Campus">
  <h1>Pioneer International Campus<br>Knowledge Base</h1>
  <div class="sub">Campus, courses, admissions, services, contacts, website links and redirects. Prepared as a source document for the Pioneer chatbot.</div>
  <div class="meta">
    <p><b>Prepared:</b> 10 December 2026</p>
    <p><b>Source:</b> the new Pioneer website (pioneer-landing-page-sg) and the current site ${OLD}</p>
    <p><b>New website domain:</b> ${esc(NEW)}</p>
    <p><b>Contents:</b> ${offered.length} programmes in ${full.areas.length} subject areas · ${linkCount} website links · ${oldMap.length} redirects</p>
  </div>
</section>

<h2>Contents</h2>
<ol class="toc">
<li>Guidance for the chatbot</li><li>Pioneer at a glance</li><li>Campuses, contact details and hours</li><li>Recognition, partners and history</li>
<li>Mission, vision and values</li><li>Programme catalogue (summary)</li><li>Course details</li><li>Admissions and applying</li>
<li>Fees, scholarships and discounts</li><li>Study abroad and Japan pathway</li><li>Campus life and student services</li>
<li>Community, partnerships and CSR</li><li>Research and innovation</li><li>Frequently asked questions</li><li>Website links</li><li>Redirects</li><li>Appendix: content to verify</li>
</ol>

<h2>1. Guidance for the chatbot</h2>
<ul>
<li>Answer only from this document. If a question is not covered here (for example exact fees, intake dates or class timetables), say so and refer the person to admissions: <b>+94 77 778 4784</b> or <b>info@pioneereducations.com</b>.</li>
<li>When recommending a course, give its name, level, duration and study mode, and include its web page link from section 7 or 15.</li>
<li>Website links use the domain <b>${esc(NEW)}</b>. ${NEW.includes("[NEW-DOMAIN]") ? "Replace [NEW-DOMAIN] with the final domain once it is confirmed." : ""}</li>
<li>Do not state the figures listed in the Appendix (template statistics); they have not been confirmed.</li>
</ul>

<h2>2. Pioneer at a glance</h2>
${kv([
  ["Name", "Pioneer International Campus (also “Pioneer Education”)"],
  ["Legal entity (Sri Lanka)", "Pioneer Education (Pvt) Ltd — Company No. PV 0022LL24"],
  ["Legal entity (UK)", "Company No. 15300573 — 27 Old Gloucester Street, London, WC1N 3AX, England"],
  ["Founded", "2019 (started with IT and business education)"],
  ["Main campus", "Kandy, Sri Lanka"],
  ["Branch", "Hatton (now open)"],
  ["Learners", "1,500+ learners each year (History &amp; Heritage page)"],
  ["Subject areas", full.areas.map((a) => a.title).join(", ")],
  ["Levels offered", "Certificate, Diploma (Level 3), HND (Level 4/5), Degree, Postgraduate (Level 7), Masters, Doctorate, test preparation, language programmes"],
  ["Study modes", "On-campus, blended, online, classroom, full time and part time (varies by course)"],
  ["Registration", "TVEC registered, No. P09/0319, valid until 23 April 2028"],
  ["Tagline", "“Learning that moves you forward.” Quality education and practical, industry-focused pathways."],
])}
<p>${esc("Pioneer International Campus is a forward-thinking higher education institution committed to creating meaningful opportunities for students through quality education, practical learning, and industry-focused programmes. From undergraduate studies to postgraduate and professional pathways, it provides learners with the knowledge, skills, guidance, and confidence they need to move towards their academic and career goals. Its approach combines modern learning methods, experienced educators, research, innovation, industry connections, and a supportive campus community, developing critical thinking, creativity, leadership and adaptability.")}</p>
<h3>Why choose Pioneer (as stated on the website)</h3>
<ul>
<li><b>Recognition:</b> accredited in the UK to run Level 3, 4, 5, 6 and 7 programmes leading to Bachelor's and Master's degrees from UK universities.</li>
<li><b>Flexible delivery:</b> balance work, family and study with blended learning options.</li>
<li><b>Low tuition fees:</b> for local and international students, with easy payment methods.</li>
<li><b>Career guidance:</b> personal guidance from application to graduation.</li>
<li>On- and off-campus education in Management, Leisure, Psychology, Languages and Information Technology, in partnership with UK awarding bodies.</li>
</ul>

<h2>3. Campuses, contact details and hours</h2>
${table(["Location", "Details"], [
  ["<b>Kandy — Main Campus</b>", "333/1 William Gopallawa Mawatha, Kandy, Sri Lanka<br>Phone / hotline: +94 77 778 4784<br>Offers the full range of programmes and student support.<br>Map: <span class=\"u\">https://maps.google.com/?q=333%2F1+William+Gopallawa+Mawatha%2C+Kandy%2C+Sri+Lanka</span>"],
  ["<b>Hatton Branch</b> (now open)", "No. 86/14, Dunbar Road, Hatton<br>Phone: 077 2020 504 (+94 77 202 0504)<br>After-O/L intake, applications now open. 4-month diploma programmes, physical classes, special discounts available.<br>Programmes: Information Technology, Psychology, English, Graphic Design, Human Resource Management, Computerized Accounting, Business Management, Web Design."],
  ["<b>UK registered office</b>", "27 Old Gloucester Street, London, WC1N 3AX, England (Company No. 15300573)"],
])}
${kv([
  ["Email", "info@pioneereducations.com"],
  ["Hotline", "+94 77 778 4784"],
  ["Office hours", "Monday – Friday: 08:30 – 05:30; Saturday &amp; Sunday: 08:30 – 05:30"],
  ["Contact form", `<span class="u">${url("/contact")}</span> (fields: first name, last name, phone, email, business type — Student Inquiry, Course Information, Admissions, Corporate Partnership or Other — and inquiry details)`],
  ["Student LMS", '<span class="u">https://lms.pioneereducations.com/login/index.php</span>'],
  ["Social media", "Facebook: “Pioneer International Campus”"],
  ["Campus visits", `Guided in-person visits to the Kandy campus can be booked: <span class="u">${url("/admissions/visit-campus")}</span>`],
])}

<h2>4. Recognition, partners and history</h2>
<h3>Registration and recognition</h3>
<ul>
<li><b>TVEC (Tertiary and Vocational Education Commission, Sri Lanka):</b> Pioneer Education (Pvt) Ltd, registration P09/0319, valid until 23 April 2028. It covers four certificate courses: Computer Applications Assistant, Software Developer, Computer Hardware Technician and Human Resource Management.</li>
<li><b>University partners</b> (recognised by the University Grants Commission (UGC) of Sri Lanka): City University Malaysia; Daffodil International University, Bangladesh.</li>
<li><b>Awarding bodies:</b> QUALIFI (UK), UKCEA (UK), Pioneer Qualifications (UK).</li>
<li><b>Global benchmarks referenced:</b> WES (World Education Services) recognition, QS World University Rankings, International Association of Universities (IAU).</li>
<li>Current MBA students study the City University Malaysia Master of Business Administration at the Kandy campus.</li>
</ul>
<h3>History and milestones</h3>
${table(["Year", "Milestone", "Students"], [
  ["2019", "Pioneer International Campus established, with a vision to make practical, career-focused education more accessible.", "80"],
  ["2020", "Partnership with QUALIFI.", "160"],
  ["2021", "A growing learning community: offerings and student support developed.", "320"],
  ["2022", "Partnership with the University of Gloucestershire.", "600"],
  ["2022", "Expansion of Pioneer's education network: a new stage of growth for Pioneer International Campus and Pioneer Qualifications.", "850"],
  ["2024", "Proposal for collaboration with UKCEA.", "1,100"],
  ["2025", "Approvals secured with UKCEA, UKCCL and ECU; partnership with City University Malaysia.", "1,350"],
  ["2026", "Partnership with Daffodil International University, Bangladesh; TVEC registration P09/0319.", "To be updated"],
])}

<h2>5. Mission, vision and values</h2>
<p><b>Vision statement:</b> “Digitalize the Country’s Priorities in Higher/Professional Education, While Contributing Towards Social and Economic Development in The Country.” In practice this means digital-first education, alignment with national priorities, social impact and economic development.</p>
<p><b>Mission:</b> To bring learners quality education, practical learning, and industry-focused pathways that build the knowledge, skills, and confidence they need to reach their academic and career goals. Pioneer is dedicated to advancing professional skills, fostering industry-driven excellence, and equipping students with internationally recognised qualifications in Sri Lanka.</p>
<p><b>Core values:</b> Academic Excellence · Innovation &amp; Enterprise · Access &amp; Inclusion · Integrity &amp; Accountability · Global Perspective · Student Success &amp; Community (also summarised as Excellence, Innovation, Inclusion, Integrity).</p>
<p><b>Graduate qualities:</b> critical thinking, creativity, leadership, adaptability.</p>

<h2 class="np">6. Programme catalogue (summary)</h2>
<p>${offered.length} programmes across ${full.areas.length} subject areas. Full details for each programme follow in section 7.</p>
${table(["Area", "Programme", "Level", "Duration", "Study mode"], courseSummaryRows)}

<h2 class="np">7. Course details</h2>
${courseDetails}

<h2 class="np">8. Admissions and applying</h2>
<h3>Application steps</h3>
<ol>
<li><b>Explore your programme:</b> choose one that matches your academic and career goals.</li>
<li><b>Make an enquiry:</b> contact the admissions team for programme details and guidance.</li>
<li><b>Prepare your documents:</b> academic certificates, identification and other required documents.</li>
<li><b>Submit your application:</b> with the required information and supporting documents.</li>
<li><b>Receive guidance:</b> the admissions team reviews your application and guides you through the next steps.</li>
<li><b>Begin your journey:</b> complete enrolment and start your studies.</li>
</ol>
<h3>Required documents</h3>
<ul>
<li>Completed Pioneer Campus Admission Form</li>
<li>G.C.E. O/L or A/L certificates (or equivalent qualification)</li>
<li>National Identity Card (NIC) or passport copy</li>
<li>Updated CV (for postgraduate / Level 7 applicants)</li>
<li>Work experience letters (if applying on mature entry)</li>
<li>Two academic / professional references</li>
</ul>
<p><b>Flexible entry:</b> every application is considered on its own terms. The Admissions Panel assesses alternative or incomplete credentials and relevant work experience.</p>
<h3>Online application form</h3>
<p>Apply at <span class="u">${url("/apply-now")}</span>. The page highlights: Diploma in Professional Modeling, HND in Cyber Security and HND in Business Management. The form asks for:</p>
${table(["Section", "Fields (* = required)"], [
  ["General details", "First name*, middle name, last name*, date of birth*, occupation* (Student / Employed / Entrepreneur), gender* (Female / Male / Other), marital status* (Married / Single), email*, address line 1, city, state/province/region, postal code, country"],
  ["Parent details", "Parent name*, parent phone number*"],
  ["Educational qualification", "School, O/L examination year, A/L examination year, qualification, year of completion, result"],
  ["Employment details", "Employer name, designation, from date, to date"],
  ["How did you hear about Pioneer?", "Friends, Social Media, Radio Advertisement, Newspaper, Expo, E-Mail, Agents, Web, Other"],
  ["Declaration*", "Confirm the information is true and that the applicant has read and will follow Pioneer Education's Guidelines for assignments, project reports and thesis; name and date/time"],
])}
<p>After submission, the application is emailed to the admissions team, which reviews it and contacts the applicant.</p>
<h3>Undergraduate admissions</h3>
<p>Foundation, diploma, HND and degree pathways that build practical knowledge and prepare students for further academic progression: strong foundations, clear pathways, career-focused learning and guidance from enquiry to enrolment. <span class="u">${url("/admissions/undergraduate-admissions")}</span></p>
<h3>Graduate admissions</h3>
<p>Postgraduate diplomas, Master's programmes, MBA pathways and doctoral studies for professional growth and recognised achievement. <span class="u">${url("/admissions/graduate-admissions")}</span></p>
<h3>International students</h3>
<p>Internationally aligned qualifications and academic pathways at Pioneer in Kandy, with a welcoming community and support throughout the journey. <span class="u">${url("/admissions/international-students")}</span></p>
<h3>Visit campus</h3>
<p>Book a guided in-person visit to the Kandy campus to explore learning spaces, meet the team and learn about programmes and student life. <span class="u">${url("/admissions/visit-campus")}</span></p>

<h2>9. Fees, scholarships and discounts</h2>
<ul>
<li><b>Fee amounts are not published on the website.</b> Refer fee questions to admissions (+94 77 778 4784, info@pioneereducations.com).</li>
<li>Pioneer advertises <b>low tuition fees</b> for local and international students with easy payment methods and <b>flexible payment plans</b>.</li>
<li><b>Scholarships and financial support:</b> scholarship opportunities, flexible payment options and guidance on available support. <span class="u">${url("/admissions/financial-aid-scholarships")}</span></li>
<li><b>Partner discounts:</b> exclusive discounts for members of Lions International District 306C1 and Lanka Business Ring (LBR), and their families.</li>
<li><b>Hatton branch:</b> special discounts available.</li>
<li>Tuition &amp; Costs page: <span class="u">${url("/admissions/tuition-costs")}</span></li>
</ul>

<h2>10. Study abroad and Japan pathway</h2>
<p>Pioneer guides students who want to study in <b>Australia, the United Kingdom and Canada</b>. Support includes: (1) counselling and guidance on destination and pathway, (2) application support, (3) visa and documentation guidance, (4) pre-departure support, plus course and pathway guidance and student support.</p>
${table(["Destination", "Highlights", "Popular study areas", "Page"], [
  ["Australia", "Globally recognised universities; multicultural, student-friendly cities; practical learning and career growth; high quality of life", "Business &amp; Management, Information Technology, Health Sciences, Engineering", `<span class="u">${url("/study-abroad/australia")}</span>`],
  ["United Kingdom", "Internationally respected degrees; strong academic heritage with modern learning; diverse, global communities", "Business &amp; Finance, Computing &amp; Data, Education, Health &amp; Social Care", `<span class="u">${url("/study-abroad/uk")}</span>`],
  ["Canada", "High-quality education; safe, diverse, student-focused cities; strong learning and career pathways", "Business, Technology, Health &amp; Community Services, Engineering &amp; Applied Sciences", `<span class="u">${url("/study-abroad/canada")}</span>`],
])}
<p><b>Japan:</b> Pioneer specialises in Japanese language education, provides job opportunities for Sri Lankans in Japan, and offers consultancy on studying, working and living in Japan. Its digital platform covers the JLPT, NAT, JFT and SSW exams. See the Japanese Language (JFT/SSW) course in section 7 for the 10-month pathway.</p>

<h2>11. Campus life and student services</h2>
<ul>
<li><b>Housing &amp; residence:</b> student accommodation options (shared and private rooms), study and living spaces, guidance and assistance, safe and comfortable environment. Ask the team about accommodation.</li>
<li><b>Dining services:</b> convenient meal and refreshment options, welcoming social spaces.</li>
<li><b>Athletics:</b> sports and recreational clubs open to all students.</li>
<li><b>Health &amp; wellness:</b> confidential guidance, wellness resources and a caring, safe campus community.</li>
<li><b>Arts &amp; culture:</b> creative and cultural activities beyond the classroom.</li>
<li><b>Facilities listed:</b> recreation centre, student activity &amp; events space, student union, international student hub.</li>
<li><b>Student organisations:</b> IT &amp; Computing Society; Pioneer Business Leadership Forum; English Language &amp; Oratory Guild; Student Sports &amp; Fitness Club; Community Outreach &amp; Service Alliance; Young HR &amp; Management Association.</li>
<li><b>Virtual campus tour:</b> explore learning spaces and the Kandy location online. <span class="u">${url("/about/virtual-campus-tour")}</span></li>
</ul>

<h2>12. Community, partnerships and CSR</h2>
<ul>
<li><b>Faculty communities:</b> Business, Computing, Education and Languages. The Faculty of Business community includes current City University Malaysia MBA students at the Kandy campus.</li>
<li><b>Alumni network:</b> lifelong connections, professional network, mentorship and giving back. Alumni can share updates through the Alumni Network page.</li>
<li><b>Events:</b> the homepage lists ${esc(homeEvents)} The events calendar is at <span class="u">${url("/community/events-calendar")}</span>.</li>
<li><b>News:</b> campus stories, community highlights and announcements. <span class="u">${url("/community/news")}</span></li>
<li><b>Corporate partnerships:</b> Lions International District 306C1 and Lanka Business Ring (LBR) provide a range of programmes with exclusive discounts for members and their families.</li>
<li><b>CSR:</b> at K/Dunally Tamil Vidyalaya, Galaha, Pioneer diploma students reconstructed the existing water tank and added two new tanks. CSR focus areas are community support, education &amp; schools, student-led action and sustainable impact.</li>
</ul>

<h2>13. Research and innovation</h2>
<p>Pioneer turns knowledge into impact through practical learning, industry-focused education and real-world projects across computing, business, healthcare and emerging fields. Research domains listed on the Research &amp; Innovation page:</p>
<ul>
<li>Human Resources &amp; Leadership</li><li>Workplace Wellbeing &amp; Productivity</li><li>Marketing &amp; Consumer Behaviour</li><li>Customer Experience &amp; Service Quality</li>
<li>Banking, Finance &amp; Investment</li><li>Digital Transformation &amp; Emerging Technologies</li><li>Apparel &amp; Manufacturing Excellence</li><li>Supply Chain &amp; Logistics Management</li>
<li>Entrepreneurship &amp; Business Strategy</li><li>Sustainability &amp; Environmental Management</li><li>Tourism &amp; Hospitality Management</li><li>Healthcare, Education &amp; Public Services</li>
</ul>
<p>The Research section also has pages for research centres, publications, funding opportunities, industry partnerships, the Innovation Hub and research focus areas (AI, climate &amp; sustainability, biomedical sciences, quantum computing, global health, space exploration). See the Appendix before quoting figures from those pages.</p>

<h2 class="np">14. Frequently asked questions</h2>
${faq.map(([q, a]) => `<div class="qa"><b>Q: ${esc(q)}</b><br>A: ${esc(a)}</div>`).join("")}

<h2 class="np">15. Website links</h2>
<p>All ${linkCount} pages of the new website, on the domain <b>${esc(NEW)}</b>.</p>
${linksHtml}
<h3>External links used on the website</h3>
${table(["Purpose", "URL"], [
  ["Student LMS login", '<span class="u">https://lms.pioneereducations.com/login/index.php</span>'],
  ["Kandy campus map", '<span class="u">https://maps.google.com/?q=333%2F1+William+Gopallawa+Mawatha%2C+Kandy%2C+Sri+Lanka</span>'],
  ["Hatton branch map", '<span class="u">https://www.google.com/maps/search/?api=1&amp;query=No.%2086%2F14%2C%20Dunbar%20Road%2C%20Hatton</span>'],
  ["Email", "mailto:info@pioneereducations.com"],
  ["Phone links", "tel:+94777784784 (hotline) · tel:+94772020504 (Hatton)"],
], "links")}

<h2 class="np">16. Redirects</h2>
<h3>16.1 Redirects built into the new website</h3>
${table(["From", "To", "Type"], internal.map(([f, t, s]) => [`<span class="u">${NEW}${f}</span>`, `<span class="u">${url(t)}</span>`, s]))}
<h3>16.2 Old website → new website</h3>
<p>Every URL in the current WordPress site's sitemap (${OLD}), mapped to the closest page on the new site. Use <b>301 (permanent)</b> redirects, for both <code>pioneereducations.com</code> and <code>www.pioneereducations.com</code>, with and without the trailing slash. Old URLs not listed here should go to the new homepage. The same list is saved as <b>docs/pioneer-redirects.csv</b> for import into a hosting or DNS redirect tool.</p>
<div class="note"><b>Courses on the old site with no page on the new site:</b> Level 4 &amp; 5 Diploma in Entrepreneurship, Executive MBA, Azure Administrators, BSc (Hons) in Cyber Security (Top-Up), BSc – Bachelor of Information Technology, BSc (Hons) in Computing. These courses redirect to their subject area for now. The old <b>Privacy and Data Protection Policy</b> and <b>Terms &amp; Conditions</b> pages redirect to the new <b>/privacy-policy</b> and <b>/terms-and-conditions</b> pages.</div>
${table(["Old URL", "New URL", "Note"], oldRows, "redir")}

<h2 class="np">Appendix: content to verify</h2>
<p>The website contains the following items that are inconsistent or appear to be placeholder template text. They were <b>left out of this knowledge base</b> so the chatbot does not repeat them. Confirm or correct them on the website.</p>
${table(["Item", "Details"], verify.map(([a, b]) => [`<b>${a}</b>`, b]))}
</body></html>`;

writeFileSync(here("./kb.html"), html);
console.log("ok courses", offered.length, "links", linkCount, "redirects", oldMap.length);
