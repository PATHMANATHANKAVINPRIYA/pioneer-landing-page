"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  ChevronDown,
  Mail,
  Menu,
  Monitor,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { useTheme, type ThemePreference } from "@/components/ThemeProvider";

type NavItem = {
  title: string;
  id?: string;
  href?: string;
  children?: Array<NavItem | string>;
};

const NAV: Array<NavItem | string> = [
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
      { title: "Programmes Overview", id: "programmes", href: "/programmes" },
      { title: "Qualifications", id: "qualifications", href: "/qualifications" },
      { title: "Language Studies", id: "language-studies", href: "/language-studies" },
      {
        title: "Business",
        id: "programmes-business",
        href: "/programmes#business",
        children: [
          { title: "Business Management", id: "p-business-management", href: "/programmes/business-management" },
          { title: "Human Resource Management", id: "p-hrm", href: "/programmes/human-resource-management" },
          { title: "Marketing & Sales", id: "p-marketing", href: "/programmes/marketing-and-sales" },
          { title: "Entrepreneurship", id: "p-entrepreneurship", href: "/programmes/entrepreneurship" },
          { title: "Project Management", id: "p-project-management", href: "/programmes/project-management" },
        ],
      },
      {
        title: "Computing",
        id: "programmes-computing",
        href: "/programmes#computing",
        children: [
          { title: "Information Technology", id: "p-it", href: "/programmes/information-technology" },
          { title: "Cyber Security", id: "p-cyber-security", href: "/programmes/cyber-security" },
          { title: "Web Design", id: "p-web-design", href: "/programmes/web-design" },
          { title: "Software Development", id: "p-software-development", href: "/programmes/software-development" },
          { title: "Networking Fundamentals", id: "p-networking", href: "/programmes/networking-fundamentals" },
        ],
      },
      {
        title: "Accountancy",
        id: "programmes-accountancy",
        href: "/programmes#accountancy",
        children: [
          { title: "Computerized Accounting", id: "p-computerized-accounting", href: "/programmes/computerized-accounting" },
          { title: "Financial Accounting", id: "p-financial-accounting", href: "/programmes/financial-accounting" },
          { title: "Bookkeeping", id: "p-bookkeeping", href: "/programmes/bookkeeping" },
          { title: "Business Finance", id: "p-business-finance", href: "/programmes/business-finance" },
          { title: "Payroll & Tax Basics", id: "p-payroll", href: "/programmes/payroll-and-tax-basics" },
        ],
      },
      {
        title: "Education",
        id: "programmes-education",
        href: "/programmes#education",
        children: [
          { title: "Early Childhood Education", id: "p-early-childhood", href: "/programmes/early-childhood-education" },
          { title: "Teaching & Learning Methods", id: "p-teaching", href: "/programmes/teaching-and-learning-methods" },
          { title: "Classroom Management", id: "p-classroom", href: "/programmes/classroom-management" },
          { title: "Educational Psychology", id: "p-edu-psychology", href: "/programmes/educational-psychology" },
          { title: "Child Development", id: "p-child-development", href: "/programmes/child-development" },
        ],
      },
      {
        title: "Health",
        id: "programmes-health",
        href: "/programmes#health",
        children: [
          { title: "Health & Social Care", id: "p-health-social-care", href: "/programmes/health-and-social-care" },
          { title: "Public Health Basics", id: "p-public-health", href: "/programmes/public-health-basics" },
          { title: "Wellbeing & Support", id: "p-wellbeing", href: "/programmes/wellbeing-and-support" },
          { title: "Healthcare Administration", id: "p-healthcare-admin", href: "/programmes/healthcare-administration" },
          { title: "First Aid & Safety Awareness", id: "p-first-aid", href: "/programmes/first-aid-and-safety-awareness" },
        ],
      },
      {
        title: "Language",
        id: "programmes-language",
        href: "/programmes#language",
        children: [
          { title: "Diploma in English", id: "p-diploma-english", href: "/programmes/diploma-in-english" },
          { title: "IELTS Preparation", id: "p-ielts", href: "/programmes/ielts-preparation" },
          { title: "Japanese Language (JFT / SSW)", id: "p-japanese", href: "/programmes/japanese-language-jft" },
          { title: "Spoken English", id: "p-spoken-english", href: "/programmes/spoken-english" },
          { title: "Academic English", id: "p-academic-english", href: "/programmes/academic-english" },
        ],
      },
      {
        title: "Modeling",
        id: "programmes-modeling",
        href: "/programmes#modeling",
        children: [
          { title: "Fashion Modeling", id: "p-fashion-modeling", href: "/programmes/fashion-modeling" },
          { title: "Runway & Presentation", id: "p-runway", href: "/programmes/runway-and-presentation" },
          { title: "Personal Grooming", id: "p-grooming", href: "/programmes/personal-grooming" },
          { title: "Confidence & Communication", id: "p-confidence", href: "/programmes/confidence-and-communication" },
          { title: "Portfolio Development", id: "p-portfolio", href: "/programmes/portfolio-development" },
        ],
      },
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

const THEME_OPTIONS = [
  { value: "light", label: "Light Mode", Icon: Sun },
  { value: "dark", label: "Dark Mode", Icon: Moon },
  { value: "system", label: "System Default", Icon: Monitor },
] as const;

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalize(item: NavItem | string): NavItem {
  return typeof item === "string" ? { title: item } : item;
}

function getId(item: NavItem) {
  return item.id || slug(item.title);
}

const TOP_LIST =
  "m-0 flex list-none flex-col gap-1 p-0 lg:flex-row lg:flex-nowrap lg:items-center lg:justify-center lg:gap-1.5 xl:gap-2";
const SUBMENU_LIST = "nav-submenu m-0 flex list-none flex-col gap-1 border-l border-border pl-3";

function NavItems({
  items,
  depth = 0,
  id,
  open,
  onNavigate,
}: {
  items: Array<NavItem | string>;
  depth?: number;
  id?: string;
  open?: boolean;
  onNavigate: () => void;
}) {
  const isTop = depth === 0;

  return (
    <ul
      id={id}
      className={isTop ? TOP_LIST : SUBMENU_LIST}
      aria-label={isTop ? undefined : "Submenu"}
      aria-hidden={isTop ? undefined : !open}
      inert={isTop ? undefined : !open}
      data-submenu={isTop ? undefined : "true"}
      data-open={isTop ? undefined : open}
      data-depth={isTop ? undefined : depth}
    >
      {items.map((raw) => (
        <NavEntry key={getId(normalize(raw))} raw={raw} depth={depth} onNavigate={onNavigate} />
      ))}
    </ul>
  );
}

function NavEntry({
  raw,
  depth,
  onNavigate,
}: {
  raw: NavItem | string;
  depth: number;
  onNavigate: () => void;
}) {
  const item = normalize(raw);
  const itemId = getId(item);
  const hasChildren = Boolean(item.children?.length);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const submenuId = useId();
  const isTop = depth === 0;

  return (
    <li
      className={`relative ${isTop ? "lg:shrink-0" : ""}`}
      onPointerEnter={(event) => {
        if (
          hasChildren &&
          event.pointerType === "mouse" &&
          window.matchMedia("(min-width: 64rem)").matches
        ) {
          setSubmenuOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (
          hasChildren &&
          event.pointerType === "mouse" &&
          window.matchMedia("(min-width: 64rem)").matches
        ) {
          setSubmenuOpen(false);
        }
      }}
    >
      <div className="flex min-h-10 items-center">
        <Link
          href={item.href ?? `/#${itemId}`}
          onClick={onNavigate}
          className={`min-h-10 ${hasChildren ? "flex-none" : "flex-1"} rounded-lg px-3 py-2 text-sm text-foreground no-underline transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring ${isTop ? "font-normal lg:whitespace-nowrap lg:px-1.5" : "lg:px-3"}`}
        >
          {item.title}
        </Link>
        {hasChildren && (
          <button
            type="button"
            aria-label={`Toggle ${item.title} submenu`}
            aria-expanded={submenuOpen}
            aria-controls={submenuId}
            onClick={() => setSubmenuOpen((current) => !current)}
            className="-ml-2 inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring lg:size-7"
          >
            <ChevronDown
              aria-hidden="true"
              className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${submenuOpen ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>
      {hasChildren && (
        <NavItems
          items={item.children as Array<NavItem | string>}
          depth={depth + 1}
          id={submenuId}
          open={submenuOpen}
          onNavigate={onNavigate}
        />
      )}
    </li>
  );
}

const utilityLink =
  "inline-flex min-h-7 items-center justify-center gap-1.5 rounded-md px-1 text-[11px] font-medium leading-4 text-muted-foreground no-underline transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function ThemeMenu() {
  const { preference, setTheme } = useTheme();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const selectedOption = THEME_OPTIONS.find((option) => option.value === preference) ?? THEME_OPTIONS[2];
  const CurrentIcon = selectedOption.Icon;

  useEffect(() => {
    function closeWhenOutside(event: MouseEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        if (menuRef.current) menuRef.current.open = false;
      }
    }

    document.addEventListener("mousedown", closeWhenOutside);
    return () => document.removeEventListener("mousedown", closeWhenOutside);
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape" && menuRef.current?.open) {
      menuRef.current.open = false;
      menuRef.current.querySelector("summary")?.focus();
    }
  }

  function chooseTheme(value: ThemePreference) {
    setTheme(value);
    if (menuRef.current) menuRef.current.open = false;
  }

  return (
    <details ref={menuRef} className="group relative" onKeyDown={handleKeyDown}>
      <summary
        aria-label={`Theme preference: ${selectedOption.label}. Choose theme`}
        className="flex size-9 cursor-pointer list-none items-center justify-center gap-1 rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden sm:w-auto sm:px-2"
      >
        <CurrentIcon aria-hidden="true" className="size-4 shrink-0 text-primary" />
        <span className="hidden text-xs font-medium sm:inline">Theme</span>
        <ChevronDown aria-hidden="true" className="hidden size-3.5 sm:block" />
      </summary>
      <div
        aria-label="Theme preference"
        className="absolute right-0 top-full z-50 mt-2 hidden w-48 flex-col gap-1 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl group-open:flex"
      >
        {THEME_OPTIONS.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={preference === value}
            onClick={() => chooseTheme(value)}
            className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${preference === value ? "bg-muted font-medium text-primary" : "text-foreground"}`}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {label}
          </button>
        ))}
      </div>
    </details>
  );
}


export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 text-foreground shadow-sm backdrop-blur">
      {/* Top Utility Bar */}
      <div className="border-b border-border bg-muted/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-x-2 px-3 py-1 sm:gap-x-3 sm:px-4">
          <a className={utilityLink} href="tel:+94777784784">
            <Phone aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
            <span>Hotline +94 77 778 4784</span>
          </a>

          <a
            className={utilityLink}
            href="mailto:info@pioneereducations.com"
            aria-label="Email info@pioneereducations.com"
          >
            <Mail aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
            <span>info@pioneereducations.com</span>
          </a>

          <div className="flex items-center gap-1">
            <a
              className="inline-flex min-h-7 items-center rounded-md px-1 text-xs font-semibold text-primary no-underline transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href="https://lms.pioneereducations.com/login/index.php"
              target="_blank"
              rel="noopener noreferrer"
            >
              LMS
            </a>

            <a
              className="inline-flex min-h-7 items-center rounded-md px-1 text-xs font-semibold text-primary no-underline transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href="/csr"
            >
              CSR
            </a>
            <ThemeMenu />
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4 lg:flex-nowrap lg:gap-4">

        {/* Logo */}
        <Link
          href="/"
          aria-label="Pioneer International Campus home"
          className="order-1 flex shrink-0 items-center no-underline"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/pioneer-logo.png"
            alt="Pioneer International Campus"
            width={220}
            height={75}
            priority
            className="h-11 w-auto object-contain object-left sm:h-14 lg:h-14"
          />
        </Link>

        {/* Navigation Links */}
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${open ? "block" : "hidden"} order-3 max-h-[min(75vh,36rem)] w-full overflow-y-auto rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl lg:order-2 lg:block lg:max-h-none lg:w-auto lg:flex-1 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <NavItems items={NAV} onNavigate={() => setOpen(false)} />
        </nav>

        {/* Actions */}
        <div className="order-2 flex shrink-0 items-center gap-1 lg:order-3 lg:gap-2">

          <Link
            href="/apply-now"
            className="pioneer-gradient-button inline-flex min-h-9 items-center justify-center rounded-full px-2 text-xs font-semibold no-underline transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-3 sm:text-sm"
            onClick={() => setOpen(false)}
          >
            Apply Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((current) => !current)}
            className="inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

