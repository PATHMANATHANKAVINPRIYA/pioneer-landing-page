export type NavItem = {
  title: string;
  id?: string;
  href?: string;
  children?: Array<NavItem | string>;
};

export const NAV: Array<NavItem | string> = [
  {
    title: "About",
    children: [
      { title: "About Pioneer International", id: "about-pioneer-international", href: "/about" },
      { title: "Vision", id: "vision", href: "/about/vision" },
      { title: "Mission & Values", id: "mission-and-values", href: "/about/mission-and-values" },
      { title: "Our History & Heritage", id: "history-and-heritage", href: "/about/history-and-heritage" },
      { title: "Rankings & Accreditations", id: "rankings-and-accreditations", href: "/about/rankings-and-accreditations" },
      { title: "Virtual Campus Tour", id: "virtual-campus-tour", href: "/about/virtual-campus-tour" },
      { title: "Research & Innovation", id: "research-and-innovation", href: "/research" },
    ],
  },
  {
    title: "Programmes",
    children: [
      { title: "Qualifications", id: "qualifications", href: "/qualifications" },
      { title: "Business", id: "programmes-business", href: "/qualifications/business" },
      { title: "Computing", id: "programmes-computing", href: "/qualifications/computing" },
      { title: "Accountancy", id: "programmes-accountancy", href: "/qualifications/accountancy" },
      { title: "Education", id: "programmes-education", href: "/qualifications/education" },
      { title: "Health", id: "programmes-health", href: "/qualifications/health" },
      { title: "Language Studies", id: "language-studies", href: "/qualifications/language" },
      { title: "Modeling", id: "programmes-modeling", href: "/qualifications/modeling" },
      { title: "Human Resource Management", id: "programmes-hrm", href: "/qualifications/hrm" },
      { title: "Psychology", id: "programmes-psychology", href: "/qualifications/psychology" },
    ],
  },
  {
    title: "Research",
    children: [
      { title: "Research Overview", id: "research-overview", href: "/research" },
      { title: "Featured Research Projects", id: "featured-research-projects", href: "/research/featured-research-projects" },
      { title: "Publications", id: "publications", href: "/research/publications" },
      { title: "Funding Opportunities", id: "funding-opportunities", href: "/research/funding-opportunities" },
      { title: "Research Centers", id: "research-centers", href: "/research/research-centers" },
      { title: "Industry Partnerships", id: "industry-partnerships", href: "/research/industry-partnerships" },
      { title: "Innovation Hub", id: "innovation-hub", href: "/research/innovation-hub" },
      {
        title: "Research Focus Areas",
        id: "research-focus-areas",
        href: "/research/focus-areas",
        children: [
          { title: "Artificial Intelligence", id: "focus-artificial-intelligence", href: "/research/focus-areas/artificial-intelligence" },
          { title: "Climate & Sustainability", id: "focus-climate-sustainability", href: "/research/focus-areas/climate-sustainability" },
          { title: "Biomedical Sciences", id: "focus-biomedical-sciences", href: "/research/focus-areas/biomedical-sciences" },
          { title: "Quantum Computing", id: "focus-quantum-computing", href: "/research/focus-areas/quantum-computing" },
          { title: "Global Health", id: "focus-global-health", href: "/research/focus-areas/global-health" },
          { title: "Space Exploration", id: "focus-space-exploration", href: "/research/focus-areas/space-exploration" },
        ],
      },
    ],
  },
  {
    title: "Campus Life",
    children: [
      { title: "Campus Life Overview", id: "campus-life-overview", href: "/campus-life" },
      { title: "Dining Services", id: "dining-services", href: "/campus-life/dining-services" },
      { title: "Athletics", id: "athletics", href: "/campus-life/athletics" },
      { title: "Housing & Residence", id: "housing-residence", href: "/campus-life/housing-residence" },
      { title: "Student Organizations", id: "student-organizations", href: "/campus-life/student-organizations" },
      { title: "Health & Wellness", id: "health-wellness", href: "/campus-life/health-wellness" },
    ],
  },
  {
    title: "Community",
    children: [
      { title: "Communities", id: "communities", href: "/community" },
      { title: "Student Achievements", id: "student-achievements", href: "/community/student-achievements" },
      { title: "News", id: "news", href: "/community/news" },
      { title: "Alumni Network", id: "alumni-network", href: "/community/alumni-network" },
      { title: "Events Calendar", id: "events-calendar", href: "/community/events-calendar" },
      { title: "Student Organizations", id: "community-student-organizations", href: "/community/student-organizations" },
      { title: "Student Club", id: "student-club", href: "/community/student-club" },
      { title: "Corporate Partnerships", id: "corporate-partnerships", href: "/corporate-partnerships" },
    ],
  },
  {
    title: "Admissions",
    children: [
      { title: "How to Apply", id: "how-to-apply", href: "/admissions" },
      { title: "Undergraduate Admissions", id: "undergraduate-admissions", href: "/admissions/undergraduate-admissions" },
      { title: "Graduate Admissions", id: "graduate-admissions", href: "/admissions/graduate-admissions" },
      { title: "International Students", id: "international-students", href: "/admissions/international-students" },
      { title: "Financial Aid & Scholarships", id: "financial-aid-scholarships", href: "/admissions/financial-aid-scholarships" },
      { title: "Visit Campus", id: "visit-campus", href: "/admissions/visit-campus" },
      { title: "Tuition & Costs", id: "tuition-costs", href: "/admissions/tuition-costs" },
    ],
  },
  {
    title: "Study Abroad",
    children: [
      { title: "Study Abroad Overview", id: "study-abroad", href: "/study-abroad" },
      { title: "Australia", id: "study-abroad-australia", href: "/study-abroad/australia" },
      { title: "UK", id: "study-abroad-uk", href: "/study-abroad/uk" },
      { title: "Canada", id: "study-abroad-canada", href: "/study-abroad/canada" },
    ],
  },
  {
    title: "Branches",
    children: [
      { title: "Branch Network", id: "branches", href: "/branches" },
      { title: "Hatton (Now Open)", id: "hatton-branch", href: "/branches/hatton" },
    ],
  },
  { title: "Contact", id: "contact", href: "/contact" },
];

export function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function normalize(item: NavItem | string): NavItem {
  return typeof item === "string" ? { title: item } : item;
}

export function getId(item: NavItem) {
  return item.id || slug(item.title);
}

export function getHref(item: NavItem) {
  if (item.href) return item.href;
  const firstChild = item.children?.[0];
  if (firstChild) {
    const child = normalize(firstChild);
    return child.href ?? `/#${getId(child)}`;
  }
  return `/#${getId(item)}`;
}

export function matchesHref(pathname: string, href?: string) {
  if (!href || href === "/" || href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function itemIsActive(item: NavItem, pathname: string): boolean {
  if (matchesHref(pathname, item.href)) return true;
  return Boolean(item.children?.some((child) => itemIsActive(normalize(child), pathname)));
}
