import { NAV, normalize, type NavItem } from "@/lib/navigation";

export type SearchEntry = {
  title: string;
  href: string;
  section: string;
  description?: string;
  keywords?: string;
};

/**
 * Hand-written entries for pages that are not part of the main navigation,
 * or that need extra search synonyms.
 */
const CURATED_ENTRIES: SearchEntry[] = [
  {
    title: "Home",
    href: "/",
    section: "Pages",
    description: "Pioneer International Campus homepage",
    keywords: "homepage start front main",
  },
  {
    title: "Programmes & Qualifications",
    href: "/qualifications",
    section: "Programmes",
    description: "Browse every course by subject and level",
    keywords:
      "courses course programmes programs degree degrees diploma hnd undergraduate postgraduate masters doctorate certificate study",
  },
  {
    title: "Apply Now",
    href: "/apply-now",
    section: "Admissions",
    description: "Start your application online",
    keywords: "apply application enrol enroll admission form register",
  },
  {
    title: "Contact Us",
    href: "/contact",
    section: "Support",
    description: "Talk to admissions, find a branch or send a message",
    keywords: "phone call email hotline address enquiry inquiry help support",
  },
  {
    title: "Student Club",
    href: "/community/student-club",
    section: "Community",
    description: "Clubs and societies linked to your programme",
    keywords: "clubs societies extracurricular activities student life",
  },
  {
    title: "Language Studies",
    href: "/language-studies",
    section: "Programmes",
    description: "English, IELTS and Japanese language pathways",
    keywords: "english ielts japanese jft ssw language test preparation",
  },
  {
    title: "IELTS Preparation",
    href: "/language-studies/ielts",
    section: "Programmes",
    description: "Prepare for the IELTS exam",
    keywords: "english test exam preparation band score",
  },
  {
    title: "Diploma in English",
    href: "/language-studies/diploma-in-english",
    section: "Programmes",
    description: "Build academic and professional English skills",
    keywords: "english diploma language certificate",
  },
  {
    title: "Japan JFT & SSW",
    href: "/language-studies/japan-jft-ssw",
    section: "Programmes",
    description: "Japanese language and specified skilled worker pathway",
    keywords: "japanese japan jft ssw language work",
  },
  {
    title: "CSR",
    href: "/csr",
    section: "About",
    description: "Corporate social responsibility at Pioneer",
    keywords: "community social responsibility outreach service",
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
    section: "Support",
    keywords: "privacy data policy personal information",
  },
  {
    title: "Terms & Conditions",
    href: "/terms-and-conditions",
    section: "Support",
    keywords: "terms conditions policy website",
  },
];

function flattenNav(
  items: Array<NavItem | string>,
  parentSection: string,
  depth = 0,
  out: SearchEntry[] = [],
) {
  for (const raw of items) {
    const item = normalize(raw);
    const isTop = depth === 0;

    if (item.href) {
      out.push({
        title: item.title,
        href: item.href,
        section: isTop ? "Pages" : parentSection,
        description: item.children?.length ? `Explore ${item.title.toLowerCase()}` : undefined,
      });
    }

    if (item.children?.length) {
      flattenNav(item.children, isTop ? item.title : parentSection, depth + 1, out);
    }
  }

  return out;
}

/** Navigation pages plus hand-written extras, de-duplicated by destination. */
export const SITE_SEARCH_ENTRIES: SearchEntry[] = (() => {
  const seen = new Set<string>();
  return [...CURATED_ENTRIES, ...flattenNav(NAV, "")].filter((entry) => {
    if (seen.has(entry.href)) return false;
    seen.add(entry.href);
    return true;
  });
})();

export const POPULAR_SEARCHES = ["MBA", "IELTS", "Business", "Admissions", "Study abroad", "Student club"];

export const QUICK_LINK_HREFS = ["/apply-now", "/qualifications", "/study-abroad", "/community/student-club"];

/**
 * Course detail pages are a large dataset, so they are loaded on first search
 * instead of shipping with the header on every page.
 */
export async function loadCourseEntries(): Promise<SearchEntry[]> {
  const { allQualifications } = await import("@/lib/qualifications-data");
  const seen = new Set<string>();

  return allQualifications
    .map(({ slug, areaSlug, areaTitle, subjectTitle, detail }) => ({
      title: detail.cardTitle ?? detail.title,
      href: `/qualifications/${areaSlug}/${slug}`,
      section: "Programmes",
      description: `${areaTitle} · ${detail.displayLabel ?? detail.label}${subjectTitle ? ` · ${subjectTitle}` : ""}`,
      keywords: `${subjectTitle} ${areaTitle} ${detail.label} ${detail.title} course programme qualification`,
    }))
    .filter((entry) => {
      if (seen.has(entry.href)) return false;
      seen.add(entry.href);
      return true;
    });
}

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Ranked, fuzzy-enough search over a flat list of site entries. */
export function searchEntries(query: string, entries: SearchEntry[], limit = 10): SearchEntry[] {
  const normalizedQuery = normalizeText(query.trim());
  if (!normalizedQuery) return [];

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const scored: Array<{ entry: SearchEntry; score: number }> = [];

  for (const entry of entries) {
    const title = normalizeText(entry.title);
    const section = normalizeText(entry.section);
    const keywords = normalizeText(entry.keywords ?? "");
    const description = normalizeText(entry.description ?? "");
    const titleWords = title.split(/\s+/);
    const haystack = `${title} ${section} ${keywords} ${description}`;

    if (!tokens.every((token) => haystack.includes(token))) continue;

    let score = 0;
    for (const token of tokens) {
      if (title === token) score += 100;
      if (titleWords.some((word) => word === token)) score += 40;
      else if (titleWords.some((word) => word.startsWith(token))) score += 28;
      else if (title.includes(token)) score += 16;
      if (keywords.includes(token)) score += 6;
      if (section.includes(token)) score += 3;
    }

    if (title === normalizedQuery) score += 60;
    if (title.startsWith(normalizedQuery)) score += 25;

    scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map(({ entry }) => entry);
}
