import type { LucideIcon } from "lucide-react";
import {
  Brain,
  BriefcaseBusiness,
  Calculator,
  GraduationCap,
  HeartPulse,
  Languages,
  Lightbulb,
  Monitor,
  Sparkles,
  Users,
} from "lucide-react";

export type QualificationAreaIconName = "BriefcaseBusiness" | "Calculator" | "GraduationCap" | "HeartPulse" | "Languages" | "Monitor" | "Sparkles" | "Brain" | "Users";

export const qualificationAreaIcons: Record<QualificationAreaIconName, LucideIcon> = {
  BriefcaseBusiness,
  Calculator,
  GraduationCap,
  HeartPulse,
  Languages,
  Monitor,
  Sparkles,
  Brain,
  Users,
};

export type QualificationSemester = {
  label: string;
  units: string[];
};

/** Category used to group a course on its area page tabs and card badge. */
export type QualificationLevelCategory =
  | "certificate"
  | "diploma"
  | "hnd"
  | "degree"
  | "postgraduate"
  | "masters"
  | "doctorate"
  | "test-preparation"
  | "language-programme";

export const qualificationLevelLabels: Record<QualificationLevelCategory, string> = {
  certificate: "Certificate",
  diploma: "Diploma",
  hnd: "HND",
  degree: "Degree",
  postgraduate: "Postgraduate",
  masters: "Masters",
  doctorate: "Doctorate",
  "test-preparation": "Test Preparation",
  "language-programme": "Language Programme",
};

export const qualificationLevelOrder: QualificationLevelCategory[] = [
  "certificate",
  "diploma",
  "hnd",
  "degree",
  "postgraduate",
  "masters",
  "doctorate",
  "test-preparation",
  "language-programme",
];

export type QualificationLevelDetail = {
  value: "diploma" | "hnd" | "degree" | "postgraduate" | "certificate";
  label: "DIPLOMA" | "HND" | "DEGREE" | "POSTGRADUATE" | "LEVEL 4/5" | "CERTIFICATE";
  displayLabel?: string;
  cardTitle?: string;
  /** Tab/badge category shown on course cards. Defaults to `value`. */
  cardCategory?: QualificationLevelCategory;
  /** Short text shown on course cards. */
  cardDescription?: string;
  /** Optional link override for the course card (defaults to qualification detail route). */
  href?: string;
  title: string;
  qualificationTitle?: string;
  intro?: string;
  overview: string;
  duration: string;
  gradingType?: string;
  assessmentMethods?: string;
  languageOfAssessment?: string;
  deliveryMode?: string;
  totalCreditValue?: string;
  guidedLearningHours?: string;
  qualificationStructure?: string;
  entryRequirements?: string[];
  units?: string[];
  learningOutcomes?: string[];
  semesters?: QualificationSemester[];
  progression?: string[];
  highlights?: string[];
};

export type QualificationSubject = {
  slug: string;
  title: string;
  area: string;
  areaSlug: string;
  description: string;
  duration: string;
  level: string;
  studyMode: string;
  overview: string;
  highlights: string[];
  hidden?: boolean;
  degreeOnly?: boolean;
  /** Course is announced but not yet open for enrolment (no detail page). */
  comingSoon?: boolean;
  /** Card-only fields for subjects without level details (e.g. coming soon). */
  cardCategory?: QualificationLevelCategory;
  cardTitle?: string;
  cardDescription?: string;
  levelDetails?: QualificationLevelDetail[];
};

export type QualificationListing = {
  title: string;
  href?: string;
};

export type QualificationArea = {
  slug: string;
  title: string;
  description: string;
  image: string;
  Icon: LucideIcon;
  iconName: QualificationAreaIconName;
  /** Area page heading. Defaults to `description`. */
  headline?: string;
  /** Area page hero paragraph. */
  heroIntro?: string;
  /** Text in the "Find Courses" card on the area page. */
  findCourses?: string;
  /** Paragraph under the "{Title} Programmes" heading. */
  coursesIntro?: string;
  /** Tabs shown on the area page, in order. Defaults to the levels present. */
  tabs?: QualificationLevelCategory[];
  /** Link used on the qualifications overview. Defaults to `/qualifications/{slug}`. */
  href?: string;
  postgraduate?: {
    intro: string;
    programmes: QualificationListing[];
  };
  subjects: QualificationSubject[];
};

const make = (
  area: { title: string; slug: string },
  subject: Omit<QualificationSubject, "area" | "areaSlug">,
): QualificationSubject => ({ ...subject, area: area.title, areaSlug: area.slug });

const business = { title: "Business", slug: "business" };
const computing = { title: "Computing", slug: "computing" };
const accountancy = { title: "Accountancy", slug: "accountancy" };
const education = { title: "Education", slug: "education" };
const health = { title: "Health", slug: "health" };
const language = { title: "Language", slug: "language" };
const modeling = { title: "Modeling", slug: "modeling" };
const hrm = { title: "Human Resource Management", slug: "hrm" };
const psychology = { title: "Psychology", slug: "psychology" };

export const qualificationAreas: QualificationArea[] = [
  {
    ...business,
    description: "Build practical business knowledge and leadership skills for modern workplaces and entrepreneurship.",
    headline: "Turn ideas into business success.",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80",
    heroIntro: "Discover business programmes from a Level 3 diploma and Level 4/5 HND to a bachelor's degree and postgraduate pathways, designed for study, work, and future opportunities in business.",
    findCourses: "Start with the Diploma in Business Management, progress to the Level 4/5 Diploma in Business Management, continue to the Bachelor of Business Administration (Hons) degree, or advance to postgraduate study with Level 7 diplomas, the Masters programmes in Business Administration and Textile & Apparel Management & Merchandising, and the Doctor of Business Administration (DBA). Use the tabs below to browse by level — diploma, HND, degree, postgraduate, Masters, and Doctorate.",
    coursesIntro: "Choose a pathway by level — diploma, HND, degree, postgraduate, Masters, or Doctorate — that helps you build business knowledge and leadership skills for study, work, and professional opportunities.",
    tabs: ["diploma", "hnd", "degree", "postgraduate", "masters", "doctorate"],
    Icon: BriefcaseBusiness,
    iconName: "BriefcaseBusiness" as const,
    postgraduate: {
      intro:
        "Advance your career with postgraduate business qualifications designed for experienced professionals and aspiring leaders.",
      programmes: [
        { title: "Level 7 Diploma in Human Resource Management", href: "/qualifications/business/level-7-diploma-in-human-resource-management" },
        { title: "Level 7 Diploma in Strategic Management and Leadership", href: "/qualifications/business/level-7-diploma-in-strategic-management-and-leadership" },
        { title: "Level 7 Diploma in Executive Management", href: "/qualifications/business/level-7-diploma-in-executive-management" },
        { title: "Master of Business Administration (MBA)", href: "/qualifications/business/master-of-business-administration-mba" },
        { title: "Master of Business Administration (MBA) (Top-up)", href: "/qualifications/business/master-of-business-administration-mba-top-up" },
        { title: "Master of Textile and Apparel Management and Merchandising", href: "/qualifications/business/master-of-textile-and-apparel-management-and-merchandising" },
        { title: "Doctor of Business Administration (DBA)", href: "/qualifications/business/doctor-of-business-administration-dba" },
      ],
    },
    subjects: [
      make(business, {
        slug: "diploma-in-business-management",
        title: "Diploma in Business Management",
        description:
          "Gain an in-depth understanding of the operations and structure of businesses, with the knowledge and skills to succeed in employment or further studies.",
        duration: "4/6 Months",
        level: "Level 3 Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "The objective of the Diploma in Business Management Level 3 qualification is to provide learners with an in depth understanding of the operations and structure of businesses. Successful completion of this qualification will equip learners with the underpinning knowledge and skills required to succeed in employment or further studies.",
        highlights: [
          "Business environment & operations",
          "Marketing, economics & accounting",
          "IT for business & customer service",
          "HR, operations & business statistics",
        ],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            cardTitle: "DIPLOMA IN BUSINESS MANAGEMENT",
            cardDescription: "Gain an in-depth understanding of the operations and structure of businesses, and the knowledge and skills required to succeed in employment or further studies.",
            title: "Diploma in Business Management",
            qualificationTitle: "Diploma in Business Management",
            intro:
              "Gain an in-depth understanding of the operations and structure of businesses, and equip yourself with the knowledge and skills required to succeed in employment or further studies.",
            overview:
              "The objective of the Diploma in Business Management Level 3 qualification is to provide learners with an in depth understanding of the operations and structure of businesses. Successful completion of this qualification will equip learners with the underpinning knowledge and skills required to succeed in employment or further studies.",
            duration: "4/6 Months",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Business environment & operations",
              "Marketing, economics & accounting",
              "IT for business & customer service",
              "HR, operations & business statistics",
            ],
            entryRequirements: [
              "Age 17+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Business Environment",
              "Marketing",
              "Economics and Accounting",
              "Using IT for Business",
              "Introduction to Customer Service",
              "Human Resource Management",
              "Operations Management",
              "Business Communication",
              "Business Statistics",
            ],
            progression: [
              "The Level 4 Diploma in Business Management",
              "The Level 4 Diploma in Accounting and Finance",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "level-4-5-diploma-in-business-management",
        title: "Level 4/5 Diploma in Business Management",
        description:
          "Be at the forefront of business management, developing organisation, HR, marketing and operations skills for a wide range of professions and industries.",
        duration: "1 Year",
        level: "Level 4 / Level 5 HND",
        studyMode: "On-campus / Blended",
        overview:
          "Pursuing this qualification will enable you to be at the forefront of business management. You will be able to develop the organization, HR, marketing and operation skills and apply these skills in a wide range of professions and industries.",
        highlights: [
          "Leadership, teams & managing change",
          "Financial awareness & business operations",
          "Business development & customer management",
          "Risk management & effective decision making",
        ],
        levelDetails: [
          {
            value: "hnd",
            label: "HND",
            cardTitle: "LEVEL 4/5 BUSINESS MANAGEMENT",
            cardDescription: "Be at the forefront of business management — develop organisation, HR, marketing and operations skills and apply them across a wide range of professions and industries.",
            title: "Level 4/5 Diploma in Business Management",
            qualificationTitle: "Level 4/5 Diploma in Business Management",
            intro:
              "Be at the forefront of business management — develop organisation, HR, marketing and operations skills and apply these skills across a wide range of professions and industries.",
            overview:
              "Pursuing this qualification will enable you to be at the forefront of business management. You will be able to develop the organization, HR, marketing and operation skills and apply these skills in a wide range of professions and industries.",
            duration: "1 Year",
            totalCreditValue: "240",
            guidedLearningHours: "960 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            qualificationStructure:
              "The Level 4/5 Diploma in Business Management qualification consists of 8 mandatory units total of 240 credits, 2400 hours Total Qualification Time (TQT) and 960 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "Leadership, teams & managing change",
              "Financial awareness & business operations",
              "Business development & customer management",
              "Risk management & effective decision making",
            ],
            entryRequirements: [
              "For access to the level 4/5 Diploma in Business Management, you will usually meet the following criteria:",
              "Level 3 Diploma in Business Management or equivalent.",
              "Age 17+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Communications in Organizations",
              "Leadership and the Organization",
              "Financial Awareness",
              "Managing Change",
              "Business Operations",
              "Developing Teams",
              "Responding to the Changing Business Environment",
              "Effective Decision Making",
              "Business Development",
              "Business Models and Growing Organizations",
              "Customer Management",
              "Risk Management and Organizations",
            ],
            progression: [
              "Level 6,7 Diploma in Business Management",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "bachelor-of-business-administration-hons",
        title: "Bachelor of Business Administration (Hons)",
        description:
          "Become an academically qualified, skill and job ready graduate who is sensitive to their operating environment and the factors that enhance the effectiveness of their work.",
        duration: "2 Years",
        level: "Degree",
        studyMode: "Online / Classroom",
        overview:
          "This programme is designed to produce graduates who are academically qualified with skill and job ready upon graduation, sensitive to their operating environment and to the factors that can enhance the effectiveness of their work.",
        highlights: [
          "Management, marketing & economics",
          "Accounting, finance & business statistics",
          "Leadership, HR & organisational behavior",
          "Strategy, entrepreneurship & project management",
        ],
        degreeOnly: true,
        levelDetails: [
          {
            value: "degree",
            label: "DEGREE",
            cardTitle: "BA (HONS) IN BUSINESS ADMINISTRATION",
            cardDescription: "Become an academically qualified, skill and job ready graduate who is sensitive to their operating environment and to the factors that can enhance the effectiveness of their work.",
            title: "Bachelor of Business Administration (Hons)",
            qualificationTitle: "BBA (Hons) in Business",
            intro:
              "Become an academically qualified, skill and job ready graduate — sensitive to your operating environment and to the factors that can enhance the effectiveness of your work.",
            overview:
              "This programme is designed to produce graduates who are academically qualified with skill and job ready upon graduation, sensitive to their operating environment and to the factors that can enhance the effectiveness of their work.",
            duration: "2 Years",
            guidedLearningHours: "3,400 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            highlights: [
              "Management, marketing & economics",
              "Accounting, finance & business statistics",
              "Leadership, HR & organisational behavior",
              "Strategy, entrepreneurship & project management",
            ],
            semesters: [
              {
                label: "Year 1 (Semester 1)",
                units: [
                  "Principles of Management",
                  "Microeconomics",
                  "Business Mathematics",
                  "Information Technology for Business",
                  "Principles of Marketing",
                ],
              },
              {
                label: "Year 1 (Semester 2)",
                units: [
                  "Management Accounting",
                  "Business Statistics",
                  "Leadership and Teamwork",
                  "Operations and Supply Chain Management",
                  "Financial Management",
                ],
              },
              {
                label: "Year 2 (Semester 1)",
                units: [
                  "Financial Accounting",
                  "Legal & Political Environment in Business",
                  "Human Resources Management",
                  "Personal Development Planning",
                  "Organizational Behavior",
                ],
              },
              {
                label: "Year 2 (Semester 2)",
                units: [
                  "Operations Research",
                  "Entrepreneurship Essentials",
                  "Strategic Management",
                  "Project Management",
                  "Economic Analysis for Managers",
                  "Management Information Systems",
                ],
              },
            ],
            entryRequirements: [
              "For access to the level 6 programme in Business, HR, Finance, you will usually meet the following criteria:",
              "Working experience in a managerial-level role of more than 5+ years.",
              "Age 25+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            progression: [
              "Business Executive",
              "Account Executive",
              "Administrative Executive",
              "Sales & Retail Manager",
              "Administrative Manager",
              "Business Partner",
              "Logistics Manager",
            ],
          },
        ],
      }),
      make(business, {
        slug: "level-7-diploma-in-human-resource-management",
        title: "Level 7 Diploma in Human Resource Management",
        description:
          "Gain the skills and understanding in HRM that align with good strategic decision making to maintain organisations' competitive advantage.",
        duration: "Full Time: 6 Months / Part Time: 8 Months",
        level: "Level 7 Postgraduate",
        studyMode: "Online / Classroom",
        overview:
          "The objective of the Level 7 Diploma in Human Resource Management qualification is to provide learners with the skills and understanding in Human Resource Management (HRM) that align with good strategic decision making to maintain organisations' competitive advantage.",
        highlights: [
          "Contemporary HRM",
          "Leading, managing & HR development",
          "Resourcing & talent management",
          "Performance management & employee relations",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "LEVEL 7 HUMAN RESOURCE MANAGEMENT",
            cardDescription: "Gain the skills and understanding in Human Resource Management that align with good strategic decision making to maintain organisations' competitive advantage.",
            title: "Level 7 Diploma in Human Resource Management",
            qualificationTitle: "Level 7 Diploma in Human Resource Management",
            intro:
              "Gain the skills and understanding in Human Resource Management that align with good strategic decision making to maintain your organisation's competitive advantage.",
            overview:
              "The objective of the Level 7 Diploma in Human Resource Management qualification is to provide learners with the skills and understanding in Human Resource Management (HRM) that align with good strategic decision making to maintain organisations' competitive advantage.",
            duration: "Full Time: 6 Months / Part Time: 8 Months",
            guidedLearningHours: "1200 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            qualificationStructure:
              "The Level 7 Diploma in Human Resource Management qualification consists of 6 mandatory units total of 120 credits, 1200 hours Total Qualification Time (TQT) and 720 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "Contemporary HRM",
              "Leading, managing & HR development",
              "Resourcing & talent management",
              "Performance management & employee relations",
            ],
            entryRequirements: [
              "For access to the level 6 Diploma in Business management, you will usually meet the following criteria:",
              "Working experience in a managerial-level role of more than 5+ years.",
              "Age 25+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Contemporary HRM",
              "Leading, Managing and HR Development",
              "Resourcing, Talent Management and Development",
              "Performance Management",
              "Employee Relations",
              "Investigating a Business Issue from an HR Perspective",
            ],
            progression: [
              "Masters of Business Management",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "level-7-diploma-in-strategic-management-and-leadership",
        title: "Level 7 Diploma in Strategic Management and Leadership",
        description:
          "Develop strategic management and leadership skills to translate organisational strategy into effective operational performance.",
        duration: "Full Time: 6 Months / Part Time: 8 Months",
        level: "Level 7 Postgraduate",
        studyMode: "Online / Classroom",
        overview:
          "The objective of the Level 7 Diploma in Strategic Management and Leadership qualification is to develop strategic management and leadership skills for managers who have the authority and personal attributes to translate organisational strategy into effective operational performance.",
        highlights: [
          "Strategic direction & planning",
          "Team performance to support strategy",
          "Information management & decision taking",
          "Finance & HR planning for managers",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "LEVEL 7 STRATEGIC MANAGEMENT AND LEADERSHIP",
            cardDescription: "Develop strategic management and leadership skills for managers who have the authority and personal attributes to translate organisational strategy into effective operational performance.",
            title: "Level 7 Diploma in Strategic Management and Leadership",
            qualificationTitle: "Strategic Management & Leadership",
            intro:
              "Develop strategic management and leadership skills so you can translate organisational strategy into effective operational performance.",
            overview:
              "The objective of the Level 7 Diploma in Strategic Management and Leadership qualification is to develop strategic management and leadership skills for managers who have the authority and personal attributes to translate organisational strategy into effective operational performance.",
            duration: "Full Time: 6 Months / Part Time: 8 Months",
            guidedLearningHours: "1200 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            qualificationStructure:
              "The Level 7 Diploma in Strategic Management and Leadership qualification consists of 8 mandatory units total of 120 credits, 1200 hours Total Qualification Time (TQT) and 720 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "Strategic direction & planning",
              "Team performance to support strategy",
              "Information management & decision taking",
              "Finance & HR planning for managers",
            ],
            entryRequirements: [
              "For access to the level 6 diploma in Business management, you will usually meet the following criteria:",
              "Working experience in a managerial-level role of more than 5+ years.",
              "Age 25+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Manage Team Performance to Support Strategy",
              "Information Management and Strategic Decision Taking",
              "Leading a Strategic Management Project",
              "Strategic Direction",
              "Strategic Planning",
              "Development as a Strategic Manager",
              "Human Resource Planning",
              "Finance for Managers",
            ],
            progression: [
              "Masters of Business Management",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "level-7-diploma-in-executive-management",
        title: "Level 7 Diploma in Executive Management",
        description:
          "Designed for senior managers, executives and consultants, with a strong emphasis on academic applied content across organisational contexts.",
        duration: "Full Time: 6 Months / Part Time: 8 Months",
        level: "Level 7 Postgraduate",
        studyMode: "Online / Classroom",
        overview:
          "The objective of the Level 7 Diploma in Executive Management qualification is designed for Senior Managers, Executives and Consultants. There is a strong emphasis on academic applied content, much of the assessment has been designed to ensure that this is applied to a variety of organisational contexts.",
        highlights: [
          "Corporate strategy & global trade",
          "Corporate finance & financial strategy",
          "Strategic marketing & project management",
          "Operations, quality & supply chain management",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "LEVEL 7 EXECUTIVE MANAGEMENT",
            cardDescription: "Designed for senior managers, executives and consultants, with a strong emphasis on academic applied content across a variety of organisational contexts.",
            title: "Level 7 Diploma in Executive Management",
            qualificationTitle: "Level 7 Diploma in Executive Management",
            intro:
              "Designed for senior managers, executives and consultants, with applied assessment across a variety of organisational contexts.",
            overview:
              "The objective of the Level 7 Diploma in Executive Management qualification is designed for Senior Managers, Executives and Consultants. There is a strong emphasis on academic applied content, much of the assessment has been designed to ensure that this is applied to a variety of organisational contexts.",
            duration: "Full Time: 6 Months / Part Time: 8 Months",
            guidedLearningHours: "1200 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            qualificationStructure:
              "The Level 7 Diploma in Executive Management qualification consists of 8 mandatory units total of 120 credits, 1200 hours Total Qualification Time (TQT) and 720 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "Corporate strategy & global trade",
              "Corporate finance & financial strategy",
              "Strategic marketing & project management",
              "Operations, quality & supply chain management",
            ],
            entryRequirements: [
              "For access to the level 6 Diploma in Business management, you will usually meet the following criteria:",
              "Working experience in a managerial-level role of more than 5+ years.",
              "Age 25+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Corporate Strategy",
              "Corporate Finance and Financial Strategy",
              "Human Resource Practice, Leadership and Managing People",
              "Global Trade and its Impact on Strategy",
              "Research, Problem Solving and Business Reporting",
              "Operations, Quality and Supply Chain Management",
              "Strategic Marketing",
              "Project Management",
            ],
            progression: [
              "Masters of Business Management",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "master-of-business-administration-mba",
        title: "Master of Business Administration (MBA)",
        description:
          "Master of Business Administration from the University, UK — 11 mandatory units totalling 180 credits, studied part time over 1 year.",
        duration: "Part Time: 1 Year",
        level: "Level 7 Postgraduate",
        studyMode: "Part-time",
        overview: "Master of Business Administration from the University, UK.",
        highlights: [
          "Strategic management & leadership",
          "Finance & human resource planning",
          "Proposal, dissertation & reflective paper",
          "Research-based assessment",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "MASTER OF BUSINESS ADMINISTRATION (MBA) - UK",
            cardCategory: "masters",
            cardDescription: "Master of Business Administration from the University, UK — 11 mandatory units totalling 180 credits.",
            title: "Master of Business Administration (MBA)",
            qualificationTitle: "Masters of Business Administration",
            intro:
              "Master of Business Administration from the University, UK — 11 mandatory units totalling 180 credits.",
            overview: "Master of Business Administration from the University, UK.",
            duration: "Part Time: 1 Year",
            totalCreditValue: "180",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            qualificationStructure:
              "The Level 7 Master of Business Administration qualification consists of 11 mandatory units total of 180 credits, 1200 hours Total Qualification Time (TQT) for the completed qualification.",
            highlights: [
              "Strategic management & leadership",
              "Finance & human resource planning",
              "Proposal, dissertation & reflective paper",
              "Research-based assessment",
            ],
            entryRequirements: [
              "For access to the level 7 MBA, you will usually meet the following criteria:",
              "Working experience in a managerial-level role of more than 5+ years.",
              "Bachelors Degree",
              "Age 25+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Manage Team Performance to Support Strategy",
              "Information Management and Strategic Decision Taking",
              "Leading a Strategic Management Project",
              "Strategic Direction",
              "Strategic Planning",
              "Development as a Strategic Manager",
              "Finance for Managers",
              "Human Resource Planning",
              "Proposal",
              "Dissertation",
              "Reflective Paper",
            ],
            progression: [
              "PhD (Doctor of Philosophy)",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "master-of-business-administration-mba-top-up",
        title: "Master of Business Administration (MBA) (Top-up)",
        description:
          "Top up your current postgraduate qualification in 6 months with a Master of Business Administration from a UK university.",
        duration: "Part Time: 6 Months",
        level: "Level 7 Postgraduate",
        studyMode: "Part-time",
        overview:
          "Top up your current postgraduate qualification in 6 months with a Master of Business Administration from a UK university.",
        highlights: ["Proposal", "Dissertation", "Reflective paper", "60 credits in 6 months"],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "MASTER OF BUSINESS ADMINISTRATION (MBA) (TOP-UP) - UK",
            cardCategory: "masters",
            cardDescription: "Top up your current postgraduate qualification in 6 months with a Master of Business Administration from a UK university.",
            title: "Master of Business Administration (MBA) (Top-up)",
            qualificationTitle: "Masters of Business Administration (TopUp)",
            intro:
              "Top up your current postgraduate qualification in 6 months with a Master of Business Administration from a UK university.",
            overview:
              "Top up your current postgraduate qualification in 6 months with a Master of Business Administration from a UK university.",
            duration: "Part Time: 6 Months",
            totalCreditValue: "60",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            qualificationStructure:
              "The Level 7 Master of Business Administration (Top-up) qualification consists of 3 mandatory units total of 60 credits, 569 hours Total Qualification Time (TQT) for the completed qualification.",
            highlights: ["Proposal", "Dissertation", "Reflective paper", "60 credits in 6 months"],
            entryRequirements: [
              "For access to the level 7 MBA, you will usually meet the following criteria:",
              "Holding a postgraduate diploma (120 credits) or equivalent or relevant industry experience",
              "Working experience in a managerial-level role of more than 5+ years.",
              "Age 25+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: ["Proposal", "Dissertation", "Reflective Paper"],
            progression: [
              "PhD (Doctor of Philosophy)",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "master-of-textile-and-apparel-management-and-merchandising",
        title: "Master of Textile and Apparel Management and Merchandising",
        description:
          "Advanced study of textile and apparel management and merchandising for the fashion and apparel industry — covering production, supply chain, buying, branding and sustainable fashion.",
        duration: "Part Time: 1 Year",
        level: "Masters",
        studyMode: "Part-time",
        overview:
          "This Masters programme develops specialist knowledge of the textile and apparel industry, combining textile science and technology with apparel production management, merchandising, fashion marketing and supply chain management. Learners explore quality management, compliance and sustainable textiles, and complete a research project or dissertation relevant to the apparel sector.",
        highlights: [
          "Textile science & technology",
          "Apparel production & merchandising",
          "Fashion marketing, branding & buying",
          "Sustainability, quality & supply chain",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "MASTER OF TEXTILE AND APPAREL MANAGEMENT AND MERCHANDISING",
            cardCategory: "masters",
            cardDescription: "Advanced study of textile and apparel management and merchandising — from textile science and apparel production to buying, branding, supply chain and sustainable fashion.",
            title: "Master of Textile and Apparel Management and Merchandising",
            qualificationTitle: "Masters in Textile and Apparel Management and Merchandising",
            intro:
              "Advanced study of textile and apparel management and merchandising — from textile science and apparel production to buying, branding, supply chain and sustainable fashion.",
            overview:
              "This Masters programme develops specialist knowledge of the textile and apparel industry, combining textile science and technology with apparel production management, merchandising, fashion marketing and supply chain management. Learners explore quality management, compliance and sustainable textiles, and complete a research project or dissertation relevant to the apparel sector.",
            duration: "Part Time: 1 Year",
            totalCreditValue: "180",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Part-time",
            qualificationStructure:
              "The Masters in Textile and Apparel Management and Merchandising consists of mandatory units totalling 180 credits, including a research project or dissertation, for the completed qualification.",
            highlights: [
              "Textile science & technology",
              "Apparel production & merchandising",
              "Fashion marketing, branding & buying",
              "Sustainability, quality & supply chain",
            ],
            entryRequirements: [
              "For access to this Masters programme, you will usually meet the following criteria:",
              "Holding a Bachelor's degree or equivalent qualification.",
              "Relevant work experience in textile, apparel, fashion or a related field is an advantage.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Textile Science and Technology",
              "Apparel Production and Operations Management",
              "Merchandising and Buying Management",
              "Fashion Marketing and Branding",
              "Apparel Supply Chain and Logistics",
              "Quality Management, Testing and Compliance",
              "Sustainable Textiles and Circular Fashion",
              "Research Project and Dissertation",
            ],
            progression: [
              "PhD (Doctor of Philosophy)",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(business, {
        slug: "doctor-of-business-administration-dba",
        title: "Doctor of Business Administration (DBA)",
        description:
          "Advanced research activity to create new theories, strategies and practices for leaders confronting novel situations — culminating in a doctoral dissertation.",
        duration: "Part Time: 3 Years",
        level: "Doctorate",
        studyMode: "Part-time",
        overview:
          "The world of business and management is going through rapid and profound changes; therefore new theories need to be created and novel strategies, as well as practices, needs to be implemented. Institutional leaders, policy makers, and administrators are confronted with novel situations in their respective professional field and indeed this has precipitated the need for new knowledge to be quickly translated into practice, which can be achieved with the help of advanced research activity.",
        highlights: [
          "Research design & methodology",
          "Organizational behaviour & marketing philosophy",
          "Global enterprise, leadership & entrepreneurship",
          "Doctoral dissertation",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "DOCTOR OF BUSINESS ADMINISTRATION (DBA)",
            cardCategory: "doctorate",
            cardDescription: "Advanced research activity to create new theories, novel strategies and practices, and translate new knowledge quickly into practice.",
            title: "Doctor of Business Administration (DBA)",
            qualificationTitle: "Doctor of Business Administration (DBA)",
            intro:
              "Create new theories, strategies and practices through advanced research activity, and translate new knowledge quickly into practice.",
            overview:
              "The world of business and management is going through rapid and profound changes; therefore new theories need to be created and novel strategies, as well as practices, needs to be implemented. Institutional leaders, policy makers, and administrators are confronted with novel situations in their respective professional field and indeed this has precipitated the need for new knowledge to be quickly translated into practice, which can be achieved with the help of advanced research activity.",
            duration: "Part Time: 3 Years",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Research design & methodology",
              "Organizational behaviour & marketing philosophy",
              "Global enterprise, leadership & entrepreneurship",
              "Doctoral dissertation",
            ],
            entryRequirements: [
              "For access to the DBA, you will usually meet the following criteria:",
              "Holding an MBA (180 credits) or equivalent or relevant industry experience",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "DBA 7013 – Research Design",
              "DBA 7024 – Organizational Behaviour",
              "DBA 7034 – Marketing Philosophy and Strategy",
              "DBA 7043 – Research Methodology",
              "DBA 7054 – Research Analysis Techniques",
              "DBA 7064 – Current Issues in Economics",
              "DBA 7073 – Entrepreneurship Management",
              "DBA 7084 – Global Enterprise and Leadership",
              "DBA 7093 – Recent Trends in Financial Decision Making",
              "DBA 7148 – Doctoral Dissertation",
            ],
            progression: [
              "PhD (Doctor of Philosophy)",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
    ],
  },
  {
    ...computing,
    description: "Develop in-demand digital and technical skills for the fast-growing technology sector.",
    headline: "Shape the future with technology.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80",
    heroIntro: "Discover computing programmes from certificate and diploma pathways to HND and degree study, designed for study, work, and future opportunities in technology.",
    findCourses: "Start with a certificate in ICT, MCSA 70-740, web design, or graphic designing, progress through a diploma, advance to a Level 4/5 HND in cyber security, information technology, or networking, or complete the BSc (Hons) in Management Information Technology degree. Use the tabs below to browse by level — certificate, diploma, HND, and degree.",
    coursesIntro: "Choose a pathway by level — certificate, diploma, HND, or degree — that helps you build digital and technical skills for study, work, and professional opportunities.",
    tabs: ["certificate", "diploma", "hnd", "degree"],
    Icon: Monitor,
    iconName: "Monitor" as const,
    subjects: [
      make(computing, {
        slug: "bsc-hons-management-information-technology",
        title: "BSc (Hons) in Management Information Technology",
        description:
          "Combine IT knowledge with management skills to design, manage, and deliver modern IT solutions.",
        duration: "2 Years",
        level: "Degree",
        studyMode: "Online / Classroom",
        overview:
          "The goal of this program is to produce Information Technology professionals who are capable of finding possibilities for software and IT solution creation that will benefit industry and society. This is accomplished through the use of their expertise in system evaluation, consulting, project management, programming, and data and process modeling.",
        highlights: [
          "Software and IT solution development",
          "System evaluation and consulting",
          "Project management and programming",
          "Data and process modeling",
        ],
        degreeOnly: true,
        levelDetails: [
          {
            value: "degree",
            label: "DEGREE",
            title: "BSc (Hons) in Management Information Technology",
            cardDescription: "Combine IT knowledge with management skills to design, manage, and deliver modern IT solutions for industry and society.",
            qualificationTitle: "BSc (Hons) in MIT",
            overview:
              "The goal of this program is to produce Information Technology professionals who are capable of finding possibilities for software and IT solution creation that will benefit industry and society. This is accomplished through the use of their expertise in system evaluation, consulting, project management, programming, and data and process modeling.\n\nIT professionals are in high demand both locally and internationally. This certification prepares BSc graduates to design and build new IT solutions ranging from online and mobile apps to cloud computing in a variety of contexts ranging from manufacturing to healthcare, as well as to support and upgrade current IT systems. A bachelor's degree in information technology lays the groundwork for positions such as Solution Architect, Information Technology Consultant, Systems Analyst, and Chief Information Officer.",
            duration: "2 Years",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            guidedLearningHours: "3,400 Hours",
            highlights: [
              "Software and IT solution development",
              "System evaluation and consulting",
              "Project management and programming",
              "Data and process modeling",
            ],
            semesters: [
              {
                label: "Year 1",
                units: [
                  "Principle of Management",
                  "Professional English & Communication",
                  "Introduction to Information Technology",
                  "Mathematics for Computing",
                  "Entrepreneurship & Small Business Management",
                  "Business Economics",
                ],
              },
              {
                label: "Year 2 (Top Up)",
                units: [
                  "Business Information System",
                  "Fundamental of Programming",
                  "Object Oriented System Analysis and Design",
                  "Marketing Management",
                  "Business Law",
                  "Computerized Accounting System",
                ],
              },
              {
                label: "Year 3 (Top Up)",
                units: [
                  "Technology Management & Applications",
                  "Data Communication & Network Administration",
                  "HRM and Financial Modeling",
                  "Web Designing & Development",
                  "Software Engineering",
                  "Strategic Management",
                  "Software Project Management",
                  "Rapid Application Development",
                  "Operations Management",
                  "Java Components & Technology",
                  "Hardware and Networking",
                ],
              },
            ],
            entryRequirements: [
              "For access to the Level 5 Diploma in IT, Computing, or Networking, applicants will usually meet the following criteria.",
              "Working experience in a managerial-level role of more than 5 years.",
              "Age 25+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "We will accept every application on its own terms even if you do not meet the standard specifications. Our Admissions Panel will assess whether you have any alternative/incomplete credentials or work experience appropriate for program entry.",
            ],
            progression: [
              "Masters of Business Management",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "certificate-in-information-communication-technology",
        title: "Certificate in Information Communication Technology",
        description: "Gain essential ICT skills for office, study, and everyday digital work.",
        duration: "4 Months",
        level: "Level 3 Certificate",
        studyMode: "On-campus / Blended",
        overview:
          "Level 3 Certificate in Information Communication Technology (RQF) (L3IT) makes up the first year of the undergraduate journey. The qualification is equivalent to the first year of an IT degree in a UK university. It develops essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. The qualification allows learners to recognise and enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills to a range of IT-related functions.",
        highlights: [
          "Fundamentals of ICT, hardware & networking",
          "MS Office, graphics & internet and email skills",
          "Web based development foundations",
          "Essential study and thinking skills for IT",
        ],
        levelDetails: [
          {
            value: "certificate",
            label: "CERTIFICATE",
            title: "Level 3 Certificate in Information Communication Technology",
            cardDescription: "Gain essential ICT skills across fundamentals of ICT, MS Office, hardware, networking, graphics, internet and email, and web based development.",
            qualificationTitle: "Level 3 Certificate in Information Technology",
            intro:
              "Build essential computing and business skills with the first year of the undergraduate journey, equivalent to the first year of an IT degree in a UK university.",
            overview:
              "Level 3 Certificate in Information Communication Technology (RQF) (L3IT) makes up the first year of the undergraduate journey. The qualification is equivalent to the first year of an IT degree in a UK university. The opportunity to develop essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. The qualification will allow learners to recognize and enter the computing profession with the essential knowledge expected within the industry and the ability to apply the skills to a range of IT-related functions.",
            duration: "4 Months",
            totalCreditValue: "50",
            guidedLearningHours: "480 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            qualificationStructure:
              "The Level 3 Certificate in Information Communication Technology qualification consists of 7 mandatory units for a combined total of 50 credits, 500 hours Total Qualification Time (TQT) and 360 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "Fundamentals of ICT, hardware & networking",
              "MS Office, graphics & internet and email skills",
              "Web based development foundations",
              "Essential study and thinking skills for IT",
            ],
            entryRequirements: [
              "Age 17+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Fundamentals of ICT",
              "MS Office",
              "Hardware",
              "Networking",
              "Graphics",
              "Internet and Email",
              "Web Based Development",
            ],
            progression: [
              "Level 4 Diplomas in Networking, Software Engineering, and Cyber Security",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "diploma-in-information-communication-technology",
        title: "Level 3 Diploma in Information Communication Technology",
        description: "Build a strong foundation in ICT for modern business and technology environments.",
        duration: "4/6 Months",
        level: "Level 3 Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "The Diploma in Information Technology provides the opportunity to develop essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. The qualification allows learners to recognize and enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills to a range of IT-related functions.",
        highlights: [
          "ICT & computing fundamentals",
          "MS Office, hardware & networking skills",
          "Web, software & graphic design basics",
          "Programming with C# and Python",
        ],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            title: "Level 3 Diploma in Information Communication Technology",
            cardDescription: "Build a strong foundation in ICT for modern business and technology environments, including programming with C# and Python.",
            qualificationTitle: "Diploma in Information Technology",
            intro:
              "Build essential computing and business skills with a practical Level 3 diploma designed to prepare you for entry into the IT profession and further study.",
            overview:
              "The Diploma in Information Technology provides the opportunity to develop essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. The qualification allows learners to recognize and enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills to a range of IT-related functions.",
            duration: "4/6 Months",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            qualificationStructure:
              "The Diploma in Information Technology qualification consists of 10 mandatory units and a final project for completing the qualification.",
            highlights: [
              "ICT & computing fundamentals",
              "MS Office, hardware & networking skills",
              "Web, software & graphic design basics",
              "Programming with C# and Python",
            ],
            entryRequirements: [
              "Age 17+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative/incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Fundamentals of ICT",
              "MS Office",
              "Hardware",
              "Networking",
              "Graphics Designing",
              "Internet and Email",
              "Web Based Development",
              "Software Engineering",
              "Programming with C#",
              "Programming with Python",
            ],
            progression: [
              "Level 4 Diplomas in Networking, Software Engineering, and Cyber Security",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "diploma-in-graphic-designing",
        title: "Diploma In Graphic Designing",
        description: "Develop creative and practical design skills for digital and print media.",
        duration: "5 Days",
        level: "Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "The study of Graphic Design involves an in-depth understanding of a Graphic Designer's role. Students will have the opportunity to explore issues of cultural and social implications of graphic design solutions. Through major practical projects students will have the opportunity to offer creative and practical solutions and prepare for challenging careers combining creativity, concepts and computer software skills in the highly competitive advertising and publishing industries.",
        highlights: [
          "Adobe Photoshop, Illustrator, InDesign & CorelDraw",
          "Basic graphic designing techniques & photo retouching",
          "Page layout, colour matching & special effects",
          "Concept development & practical design projects",
        ],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            title: "Diploma in Graphic Designing",
            cardDescription: "Develop creative and practical design skills with Adobe Photoshop, Illustrator, InDesign, and CorelDraw for advertising and publishing.",
            qualificationTitle: "Graphic Designing",
            intro:
              "Explore the cultural and social implications of graphic design and prepare for a career combining creativity, concepts, and computer software skills.",
            overview:
              "The study of Graphic Design involves an in-depth understanding of a Graphic Designer's role. Students will have the opportunity to explore issues of cultural and social implications of graphic design solutions. Through major practical projects students will have the opportunity to offer creative and practical solutions and prepare for challenging careers combining creativity, concepts and computer software skills in the highly competitive advertising and publishing industries.",
            duration: "5 Days",
            guidedLearningHours: "45 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Adobe Photoshop, Illustrator, InDesign & CorelDraw",
              "Basic graphic designing techniques & photo retouching",
              "Page layout, colour matching & special effects",
              "Concept development & practical design projects",
            ],
            entryRequirements: [
              "Age 17+ in the year of registration.",
              "English to GCSE Level (Grade C) or equivalent.",
              "O/L completed students.",
              "Working professionals.",
              "Those hoping to build a career in graphic designing.",
            ],
            units: [
              "Adobe PhotoShop",
              "Adobe Illustrator",
              "InDesign",
              "CorelDraw",
              "Basic Graphic Designing Techniques: Introduction of Graphic Design",
              "Basic Graphic Designing Techniques: Basic Tools and Basic Editing Techniques",
              "Basic Graphic Designing Techniques: Filters, Blending Modes and Blending Options",
              "Basic Graphic Designing Techniques: Photo Retouching Techniques",
              "Advanced Graphic Designing Techniques: Page Layout Designing",
              "Advanced Graphic Designing Techniques: Colour Matching",
              "Advanced Graphic Designing Techniques: Special Effects",
              "Advanced Graphic Designing Techniques: Concept Development",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "certificate-in-graphic-designing",
        title: "Certificate in Graphic Designing",
        description: "Learn the essentials of graphic design for digital and print media.",
        duration: "Flexible",
        level: "Certificate",
        studyMode: "On-campus / Blended",
        overview:
          "This certificate programme introduces the core principles of graphic design and practical creative skills, helping learners produce eye-catching visuals for digital and print use.",
        highlights: ["Design fundamentals", "Branding basics", "Creative software skills", "Practical design projects"],
        levelDetails: [
          {
            value: "certificate",
            label: "CERTIFICATE",
            title: "Certificate in Graphic Designing",
            cardDescription: "Learn the essentials of graphic design for digital and print media, from design fundamentals to practical creative software projects.",
            qualificationTitle: "Certificate in Graphic Designing",
            intro:
              "Learn the essentials of graphic design for digital and print media, with practical creative skills for eye-catching visuals.",
            overview:
              "This certificate programme introduces the core principles of graphic design and practical creative skills, helping learners produce eye-catching visuals for digital and print use. Learners build design fundamentals, branding basics, and creative software skills through practical design projects.",
            duration: "Flexible",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: ["Design fundamentals", "Branding basics", "Creative software skills", "Practical design projects"],
          },
        ],
      }),
      make(computing, {
        slug: "mcsa-70-740",
        title: "MCSA 70-740",
        description: "Build practical skills in Windows Server installation, storage, and compute.",
        duration: "5 Days",
        level: "Certificate",
        studyMode: "On-campus / Blended",
        overview:
          "Candidates for this exam are involved with the installation, storage, and compute functionalities available in Windows Server 2016. Candidates perform general installation tasks, as well as creating and managing images for deployment. Candidates should have experience with local and server storage solutions including the configuration of disks and volumes, Data Deduplication, High Availability, Disaster Recovery, Storage Spaces Direct, and Failover Clustering solutions. Candidates should also be familiar with managing Hyper-V and Containers as well as maintaining and monitoring servers in physical and compute environments.",
        highlights: [
          "Windows Server 2016 installation & deployment images",
          "Storage solutions, disks, volumes & deduplication",
          "Hyper-V, Containers & high availability",
          "Maintaining & monitoring server environments",
        ],
        levelDetails: [
          {
            value: "certificate",
            label: "CERTIFICATE",
            title: "MCSA 70-740",
            cardDescription: "Build practical skills in Windows Server 2016 installation, storage, and compute, including Hyper-V, containers, and high availability.",
            qualificationTitle: "MCSA 70-740",
            intro:
              "Build practical skills in installing, storing, and computing with Windows Server 2016, from deployment images to high availability and monitoring.",
            overview:
              "Candidates for this exam are involved with the installation, storage, and compute functionalities available in Windows Server 2016. Candidates perform general installation tasks, as well as creating and managing images for deployment. Candidates should have experience with local and server storage solutions including the configuration of disks and volumes, Data Deduplication, High Availability, Disaster Recovery, Storage Spaces Direct, and Failover Clustering solutions. Candidates should also be familiar with managing Hyper-V and Containers as well as maintaining and monitoring servers in physical and compute environments.",
            duration: "5 Days",
            guidedLearningHours: "45 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Windows Server 2016 installation & deployment images",
              "Storage solutions, disks, volumes & deduplication",
              "Hyper-V, Containers & high availability",
              "Maintaining & monitoring server environments",
            ],
            units: [
              "Install Windows Servers in Host and Compute Environments",
              "Implement Storage Solutions",
              "Implement Hyper-V",
              "Implement Windows Containers",
              "Implement High Availability",
              "Maintain and Monitor Server Environments",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "web-design",
        title: "Web Design",
        description: "Learn to build modern, responsive websites and web applications.",
        duration: "5 Days",
        level: "Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "This programme covers the core skills needed to plan, build, and maintain modern websites, combining practical front-end development techniques with real-world project experience.",
        highlights: ["HTML, CSS & JavaScript", "Responsive websites", "Practical projects", "Modern web skills"],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            title: "Diploma in Web Design",
            cardDescription: "Gain hands-on experience in web design techniques, PHP and MySQL web applications, UI/UX, SEO, and web security through a final project.",
            qualificationTitle: "Web Design",
            intro:
              "Gain hands-on experience designing and coding real-world web projects, building the confidence to create and manage professional websites.",
            overview:
              "The participants would be provided hands-on experience in designing and coding real-world projects. this may give them the arrogance to pursue similar projects whether or not they’re already an internet site designer. This program is additionally suitable for participants who want to induce into web designing and development or enhance their current business site",
            duration: "5 Days",
            guidedLearningHours: "45 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            qualificationStructure:
              "The Diploma in Web Design qualification consists of mandatory units and a final project for completing the qualification.",
            highlights: [
              "Hands-on real-world web projects",
              "Front-end design and coding skills",
              "PHP, MySQL, and web app deployment",
              "UI/UX, SEO, and web security basics",
            ],
            units: [
              "FUNDAMENTALS OF INTERNET: Structure of the Internet",
              "FUNDAMENTALS OF INTERNET: Client/Server Architecture",
              "WEB DESIGN TECHNIQUES: HTML, HTML 5 & HTML Forms",
              "WEB DESIGN TECHNIQUES: CSS 3",
              "WEB DESIGN TECHNIQUES: Bootstrap",
              "WEB DESIGN TECHNIQUES: Java Script",
              "WEB DESIGN TECHNIQUES: XML",
              "WEB DESIGN TECHNIQUES: Adobe Dreamweaver",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: PHP Essentials",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: Accessing Form data (GET and POST)",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: MYSQL database with PHP",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: Deployment and Hosting",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: Introduction to PHP Frameworks (Laravel or CodeIgniter)",
              "USER INTERFACE DESIGNING CONCEPTS (UI): Introduction to UI/UX Design",
              "USER INTERFACE DESIGNING CONCEPTS (UI): UI Design Principles and Golden Rules",
              "USER INTERFACE DESIGNING CONCEPTS (UI): How to make Great UIs",
              "SEARCH ENGINE OPTIMIZATION (SEO): Introduction to SEO",
              "SEARCH ENGINE OPTIMIZATION (SEO): SEO Optimization Techniques",
              "SEARCH ENGINE OPTIMIZATION (SEO): SEO Tools",
              "INTRODUCTION TO WEB SECURITY AND PAYMENT GATEWAYS: Introduction to Web Security",
              "INTRODUCTION TO WEB SECURITY AND PAYMENT GATEWAYS: Introduction to Payment Gateways",
              "INTRODUCTION TO WEB SECURITY AND PAYMENT GATEWAYS: Introduction to Shopping Carts",
              "FINAL PROJECT: Real world case study",
              "FINAL PROJECT: Design and Develop a Web Application",
              "FINAL PROJECT: Host the Web Application",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "certificate-in-web-design",
        title: "Certificate in Web Design",
        description: "Learn the fundamentals of building modern, responsive websites.",
        duration: "5 Days",
        level: "Certificate",
        studyMode: "On-campus / Blended",
        overview:
          "The participants would be provided hands-on experience in designing and coding real-world projects. This program is also suitable for participants who want to get into web designing and development or enhance their current business site.",
        highlights: ["HTML, CSS & JavaScript basics", "Responsive web design", "Hands-on projects", "Practical web skills"],
        levelDetails: [
          {
            value: "certificate",
            label: "CERTIFICATE",
            title: "Certificate in Web Design",
            cardDescription: "Learn the fundamentals of building modern, responsive websites with hands-on experience designing and coding real-world projects.",
            qualificationTitle: "Web Design",
            intro:
              "Gain hands-on experience designing and coding real-world web projects, whether you are entering web design or enhancing your current business site.",
            overview:
              "The participants would be provided hands-on experience in designing and coding real-world projects. This program is also suitable for participants who want to get into web designing and development or enhance their current business site.",
            duration: "5 Days",
            guidedLearningHours: "45 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Hands-on real-world web projects",
              "HTML, CSS 3, Bootstrap & JavaScript",
              "PHP, MySQL, UI/UX and SEO basics",
              "Design, develop and host a web application",
            ],
            units: [
              "FUNDAMENTALS OF INTERNET: Structure of the Internet",
              "FUNDAMENTALS OF INTERNET: Client/Server Architecture",
              "WEB DESIGN TECHNIQUES: HTML, HTML 5 & HTML Forms",
              "WEB DESIGN TECHNIQUES: CSS 3",
              "WEB DESIGN TECHNIQUES: Bootstrap",
              "WEB DESIGN TECHNIQUES: Java Script",
              "WEB DESIGN TECHNIQUES: XML",
              "WEB DESIGN TECHNIQUES: Adobe Dreamweaver",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: PHP Essentials",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: Accessing Form data (GET and POST)",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: MYSQL database with PHP",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: Deployment and Hosting",
              "WEB APPLICATION DEVELOPMENT USING PHP AND MYSQL: Introduction to PHP Frameworks (Laravel or CodeIgniter)",
              "USER INTERFACE DESIGNING CONCEPTS (UI): Introduction to UI/UX Design",
              "USER INTERFACE DESIGNING CONCEPTS (UI): UI Design Principles and Golden Rules",
              "USER INTERFACE DESIGNING CONCEPTS (UI): How to make Great UIs",
              "SEARCH ENGINE OPTIMIZATION (SEO): Introduction to SEO",
              "SEARCH ENGINE OPTIMIZATION (SEO): SEO Optimization Techniques",
              "SEARCH ENGINE OPTIMIZATION (SEO): SEO Tools",
              "INTRODUCTION TO WEB SECURITY AND PAYMENT GATEWAYS: Introduction to Web Security",
              "INTRODUCTION TO WEB SECURITY AND PAYMENT GATEWAYS: Introduction to Payment Gateways",
              "INTRODUCTION TO WEB SECURITY AND PAYMENT GATEWAYS: Introduction to Shopping Carts",
              "FINAL PROJECT: Real world case study",
              "FINAL PROJECT: Design and Develop a Web Application",
              "FINAL PROJECT: Host the Web Application",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "level-4-5-cyber-security",
        title: "Level 4/5 Cyber Security",
        description: "Build practical skills to protect systems, networks, and data from cyber threats.",
        duration: "1 Year",
        level: "Level 4 / Level 5 HND",
        studyMode: "Online / Classroom",
        overview:
          "The Level 4/5 Diploma in Cyber Security (RQF) (L5IT) makes up the second year of the undergraduate journey. The qualification is equivalent to the first year of an IT degree in a UK university. It develops essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. The qualification enables learners to enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills across a range of IT-related functions.",
        highlights: [
          "Cyber security threats, risk & response",
          "Network, database & cryptography skills",
          "Digital investigations & forensics",
          "Security strategy, laws & leadership",
        ],
        levelDetails: [
          {
            value: "hnd",
            label: "HND",
            title: "Level 4/5 Diploma in Cyber Security",
            cardTitle: "LEVEL 4/5 CYBER SECURITY",
            cardDescription: "Build practical skills to protect systems, networks, and data from cyber threats, including forensics, cryptography, and security strategy.",
            qualificationTitle: "Level 4/5 Diploma in Cyber Security",
            intro:
              "The Level 4/5 Diploma in Cyber Security (RQF) (L5IT) makes up the second year of the undergraduate journey, equivalent to the first year of an IT degree in a UK university.",
            overview:
              "This qualification develops essential thinking and study skills within the computing domain and the wider business framework through a balance of academic and vocational subjects. It enables learners to enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills across a range of IT-related functions.",
            duration: "1 Year",
            totalCreditValue: "240",
            guidedLearningHours: "960 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            qualificationStructure:
              "The Level 4/5 Diploma in Cyber Security qualification consists of 5 mandatory units with a total of 120 credits, 1200 hours Total Qualification Time (TQT) and 480 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "Cyber security threats, risk & response",
              "Network, database & cryptography skills",
              "Digital investigations & forensics",
              "Security strategy, laws & leadership",
            ],
            entryRequirements: [
              "Level 3 Diploma in Information Technology or equivalent.",
              "Age 17+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "Every application is considered on its own terms. The Admissions Panel will assess alternative or incomplete credentials, or relevant work experience, for programme entry.",
            ],
            units: [
              "Cyber Security Threat and Risk",
              "Network Security and Data Communications",
              "Database Security and Computer Programming",
              "Incident Response, Investigations and Forensics",
              "Security Strategy: Laws, Policies and Implementation",
              "Cyber Security Threats and Risk: Banking and Finance",
              "Cryptography",
              "Digital Investigations and Forensics",
              "Communications and Incident Management",
              "Strategic Leadership",
            ],
            progression: [
              "Level 6 Diploma in Cyber Security.",
              "Directly into employment in an associated profession.",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "level-4-5-information-technology",
        title: "Level 4/5 Information Technology",
        description:
          "Build a strong foundation in IT systems, programming, networking, and digital business skills.",
        duration: "1 Year",
        level: "Level 4 / Level 5 HND",
        studyMode: "Online / Classroom",
        overview:
          "The Level 4/5 Diploma in Information Technology (RQF) (L4/5IT) makes up the first year of the undergraduate journey. The qualification is equivalent to the first year of an IT degree in a UK university. It develops essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. The qualification enables learners to enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills across a range of IT-related functions.",
        highlights: [
          "IT systems, ethics & professional skills",
          "Programming, web & database fundamentals",
          "Networking, security & system administration",
          "Business, e-commerce & technopreneurship",
        ],
        levelDetails: [
          {
            value: "hnd",
            label: "LEVEL 4/5",
            title: "Level 4/5 Diploma in Information Technology",
            cardTitle: "LEVEL 4/5 INFORMATION TECHNOLOGY",
            cardDescription: "Build a strong foundation in IT systems, programming, networking, and digital business skills, from web programming to network security.",
            qualificationTitle: "Level 4/5 Diploma in Information Technology",
            intro:
              "The Level 4/5 Diploma in Information Technology (RQF) (L4/5IT) makes up the first year of the undergraduate journey, equivalent to the first year of an IT degree in a UK university.",
            overview:
              "This qualification provides the opportunity to develop essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. It enables learners to recognize and enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills to a range of IT-related functions.",
            duration: "1 Year",
            totalCreditValue: "240",
            guidedLearningHours: "960 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            qualificationStructure:
              "The Level 4/5 Diploma in Information Technology qualification consists of 12 mandatory units with a total of 240 credits, 2400 hours Total Qualification Time (TQT) and 960 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "IT systems, ethics & professional skills",
              "Programming, web & database fundamentals",
              "Networking, security & system administration",
              "Business, e-commerce & technopreneurship",
            ],
            entryRequirements: [
              "Level 3 Diploma in Information Technology or equivalent.",
              "Age 17+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "Every application is considered on its own terms. The Admissions Panel will assess alternative or incomplete credentials, or relevant work experience, for programme entry.",
            ],
            units: [
              "Information Technology and IT Ethics",
              "Mathematics and Statistics for IT",
              "PC Maintenance and Operating Systems",
              "Computer Graphics Editing and Database Concepts",
              "Web Programming",
              "Programming Concepts and Java for Android Programming",
              "Technopreneurship",
              "Network Security",
              "C#.NET Programming",
              "System Administration",
              "Business to Consumer (B2C) E-commerce",
              "Network Routing and Switching",
            ],
            progression: [
              "Level 6 Diploma in IT, Networking, Software Engineering, and Cyber Security.",
              "Directly into employment in an associated profession.",
            ],
          },
        ],
      }),
      make(computing, {
        slug: "level-4-5-networking",
        title: "Level 4/5 Networking",
        description:
          "Build practical networking skills to design, configure, and manage secure, reliable IT networks.",
        duration: "1 Year",
        level: "Level 4 / Level 5 HND",
        studyMode: "Online / Classroom",
        overview:
          "The Level 4/5 Diploma in Networking (RQF) (L5IT) makes up the second year of the undergraduate journey. The qualification is equivalent to the first year of an IT degree in a UK university. It develops essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. The qualification enables learners to enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills across a range of IT-related functions.",
        highlights: [
          "Network design, routing & switching",
          "PC maintenance & operating systems",
          "Network security & administration",
          "Programming & system administration skills",
        ],
        levelDetails: [
          {
            value: "hnd",
            label: "LEVEL 4/5",
            title: "Level 4/5 Diploma in Networking",
            cardTitle: "LEVEL 4/5 NETWORKING",
            cardDescription: "Build practical networking skills to design, configure, and manage secure, reliable IT networks, routing, switching, and administration.",
            qualificationTitle: "Level 4/5 Diploma in Networking",
            intro:
              "The Level 4/5 Diploma in Networking (RQF) (L5IT) makes up the second year of the undergraduate journey, equivalent to the first year of an IT degree in a UK university.",
            overview:
              "This qualification provides the opportunity to develop essential thinking and study skills, not only within the computing domain but also within the framework of business through a balance of academic and vocational subjects. It enables learners to recognize and enter the computing profession with the essential knowledge expected within the industry and the ability to apply skills to a range of IT-related functions.",
            duration: "1 Year",
            totalCreditValue: "240",
            guidedLearningHours: "960 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            qualificationStructure:
              "The Level 4/5 Diploma in Networking qualification consists of 12 mandatory units with a total of 240 credits, 2400 hours Total Qualification Time (TQT) and 960 Guided Learning Hours (GLH) for the completed qualification.",
            highlights: [
              "Network design, routing & switching",
              "PC maintenance & operating systems",
              "Network security & administration",
              "Programming & system administration skills",
            ],
            entryRequirements: [
              "Level 3 Diploma in Information Technology or equivalent.",
              "Age 17+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "Every application is considered on its own terms. The Admissions Panel will assess alternative or incomplete credentials, or relevant work experience, for programme entry.",
            ],
            units: [
              "Information Technology and IT Ethics",
              "Mathematics and Statistics for IT",
              "PC Maintenance and Operating Systems",
              "Computer Graphics Editing and Database Concepts",
              "Logical IT Networking",
              "Physical IT Networking",
              "Technopreneurship",
              "Network Security",
              "C#.NET Programming",
              "System Administration",
              "Network Routing and Switching",
              "Network Design and Administration",
            ],
            progression: [
              "Level 6 Diploma in Networking.",
              "Directly into employment in an associated profession.",
            ],
          },
        ],
      }),
    ],
  },
  {
    ...accountancy,
    description: "Gain a strong foundation in accounting practices, finance, and business decision-making.",
    headline: "Master numbers. Build your future.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    heroIntro: "Discover accountancy programmes that develop practical accounting and finance skills for study, work, and future opportunities.",
    findCourses: "Start with the Diploma in Computerized Accounting, progress to the Level 4/5 Accounting and Finance HND, or advance to the Level 7 Accounting and Finance postgraduate diploma. Use the tabs below to browse by level — all, diploma, HND, and postgraduate.",
    coursesIntro: "Choose a pathway by level — diploma, HND, or postgraduate — that helps you build accounting and finance skills for study, work, and professional opportunities.",
    tabs: ["diploma", "hnd", "postgraduate"],
    Icon: Calculator,
    iconName: "Calculator" as const,
    subjects: [
      make(accountancy, {
        slug: "diploma-in-computerized-accounting",
        title: "Diploma in Computerized Accounting",
        description:
          "Learn practical accounting skills using modern computerized systems, including Microsoft Excel, QuickBooks, SAGE Line 50, and MYOB.",
        duration: "4/6 Months",
        level: "Level 3 Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "The goal of the Diploma in Computerized Accounting is to offer beginners a foundation for a profession in a variety of organisations with regards to monetary control and accountancy. It is designed to make sure that every learner is prepared with know-how of accountancy, and the abilities to adapt quickly to change and development in their learning.",
        highlights: [
          "Financial records & transactions",
          "Microsoft Excel",
          "QuickBooks & SAGE Line 50",
          "MYOB accounting software",
        ],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            cardTitle: "DIPLOMA IN COMPUTERIZED ACCOUNTING",
            cardDescription: "Gain a foundation for a profession in monetary control and accountancy, and the abilities to adapt quickly to change and development in your learning.",
            title: "Level 3 Diploma in Computerized Accounting",
            qualificationTitle: "Diploma in Computerized Accounting",
            intro:
              "Build a foundation for a career in monetary control and accountancy with practical, computerized accounting skills.",
            overview:
              "The goal of the Diploma in Computerized Accounting is to offer beginners a foundation for a profession in a variety of organisations with regards to monetary control and accountancy. It is designed to make sure that every learner is prepared with know-how of accountancy, and the abilities to adapt quickly to change and development in their learning.",
            duration: "4/6 Months",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Financial records & transactions",
              "Microsoft Excel",
              "QuickBooks & SAGE Line 50",
              "MYOB accounting software",
            ],
            entryRequirements: [
              "Age 17+ in the year of registration.",
              "Mathematics to GCSE Level (Grade C) or equivalent.",
              "English to GCSE Level (Grade C) or equivalent.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Management Information",
              "Maintaining Financial Records",
              "Recording Financial Transactions",
              "Microsoft Excel",
              "QuickBooks",
              "SAGE Line 50 Financial Controller",
              "MYOB",
            ],
            progression: [
              "The Level 4 Diplomas in Accounting and Business",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(accountancy, {
        slug: "level-4-5-accounting-and-finance",
        title: "Level 4/5 Accounting and Finance",
        description:
          "Understand management accounting and finance and their role in business, and develop practical skills for managing business finances.",
        duration: "1 Year",
        level: "Level 4 / Level 5 HND",
        studyMode: "On-campus / Blended",
        overview:
          "The aim of the Level 4/5 Diploma in Accounting and Finance is to provide learners with an understanding of management accounting and finance and their role in business. Learners will develop practical skills for a career in managing business finances.",
        highlights: [
          "Management & financial accounting",
          "Financial planning, reporting & control",
          "Taxation principles & practices",
          "Ethics and corporate responsibility",
        ],
        levelDetails: [
          {
            value: "hnd",
            label: "HND",
            cardTitle: "LEVEL 4/5 ACCOUNTING AND FINANCE",
            cardDescription: "Understand management accounting and finance and their role in business, and develop practical skills for a career in managing business finances.",
            title: "Level 4/5 Diploma in Accounting and Finance",
            qualificationTitle: "Level 4/5 Diploma in Accounting and Finance",
            intro:
              "Understand management accounting and finance and their role in business, and develop practical skills for a career in managing business finances.",
            overview:
              "The aim of the Level 4/5 Diploma in Accounting and Finance is to provide learners with an understanding of management accounting and finance and their role in business. Learners will develop practical skills for a career in managing business finances.",
            duration: "1 Year",
            totalCreditValue: "240",
            guidedLearningHours: "960 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Management & financial accounting",
              "Financial planning, reporting & control",
              "Taxation principles & practices",
              "Ethics and corporate responsibility",
            ],
            entryRequirements: [
              "For access to the Level 4/5 Diploma in Accounting and Finance, you will usually meet the following criteria:",
              "Level 3 Diploma in Business Management or equivalent.",
              "Age 17+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Accounting in a Business Context",
              "Economics for Business",
              "Mathematical Accounting Methods",
              "Financial Accounting",
              "Management Accounting",
              "Leadership and Management in Accounting",
              "Financial Management",
              "Financial Planning and Control",
              "Financial Reporting",
              "Principles and Practices of Taxation",
              "Management of People",
              "Ethics and Corporate Responsibility in Business",
            ],
            progression: [
              "Level 6,7 Diploma in Business Management",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(accountancy, {
        slug: "level-7-accounting-and-finance",
        title: "Level 7 Accounting and Finance",
        description:
          "Develop understanding, skills and abilities to become an effective accounting and finance manager at senior level.",
        duration: "7 Months",
        level: "Level 7 Postgraduate",
        studyMode: "On-campus / Blended",
        overview:
          "The Qualifi Diploma in Accounting and Finance is designed to meet the needs of senior/middle managers and accountants in the running of their businesses, and to facilitate their progression to higher levels within their organisation. It focuses on developing understanding, skills and abilities to equip the learner with the awareness and aptitudes to be an effective accounting and finance manager.",
        highlights: [
          "Strategic financial management",
          "Strategy & global finance",
          "Strategic auditing & corporate reporting",
          "Ethical behaviour & corporate governance",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "LEVEL 7 ACCOUNTING AND FINANCE",
            cardDescription: "Designed for senior and middle managers and accountants, to equip you with the awareness and aptitudes to be an effective accounting and finance manager.",
            title: "Level 7 Accounting and Finance",
            qualificationTitle: "Diploma in Accounting and Finance",
            intro:
              "For senior and middle managers and accountants: develop the understanding, skills and abilities to be an effective accounting and finance manager.",
            overview:
              "The Qualifi Diploma in Accounting and Finance is designed to meet the needs of senior/middle managers and accountants in the running of their businesses, and to facilitate their progression to higher levels within their organisation. It focuses on developing understanding, skills and abilities to equip the learner with the awareness and aptitudes to be an effective accounting and finance manager.",
            duration: "7 Months",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Strategic financial management",
              "Strategy & global finance",
              "Strategic auditing & corporate reporting",
              "Ethical behaviour & corporate governance",
            ],
            entryRequirements: [
              "Level 6 Qualification or First Degree.",
            ],
            units: [
              "Strategy and Global Finance",
              "Strategic Financial Management",
              "Strategic Auditing",
              "Ethical Behaviour and Corporate Governance",
              "Corporate Reporting",
              "Financial Analyst",
            ],
            progression: ["MBA in Accounting and Finance"],
          },
        ],
      }),
    ],
  },
  {
    ...education,
    description: "Prepare for a meaningful career in teaching, training, and educational support.",
    headline: "Inspire learners. Lead with purpose.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
    heroIntro: "Discover education programmes that develop practical teaching and leadership skills for study, work, and future opportunities.",
    findCourses: "Choose the HND pathway with Level 5 Education, the postgraduate Level 7 Diploma in Educational Management and Leadership, the Masters in Education, or the Doctor of Education (EdD) doctorate, and build the skills to support learners and lead in education.",
    coursesIntro: "Choose a pathway by level — HND, postgraduate, Masters, or Doctorate — that helps you build teaching, training, and educational leadership skills for study, work, and professional opportunities.",
    tabs: ["hnd", "postgraduate", "masters", "doctorate"],
    Icon: GraduationCap,
    iconName: "GraduationCap" as const,
    subjects: [
      make(education, {
        slug: "level-5-education",
        title: "Level 5 Education",
        description:
          "Become a fully qualified further education teacher, with the possibility of gaining the professional status of Qualified Teacher Learning and Skills (QTLS).",
        duration: "6 Months",
        level: "Level 5 / HND",
        studyMode: "On-campus / Blended",
        overview:
          "This qualification has been created for learners who wish to become fully qualified as further education teachers, with the possibility of gaining the professional status of Qualified Teacher Learning and Skills (QTLS).",
        highlights: [
          "Pathway to QTLS professional status",
          "Teaching, learning and assessment in education and training",
          "Professional practice in education and training",
          "Equality and diversity",
        ],
        levelDetails: [
          {
            value: "hnd",
            label: "HND",
            cardTitle: "LEVEL 5 EDUCATION",
            cardDescription: "Become a fully qualified further education teacher, with the possibility of gaining the professional status of Qualified Teacher Learning and Skills (QTLS).",
            title: "Level 5 Education",
            qualificationTitle: "Level 5 Education",
            intro:
              "Become a fully qualified further education teacher, with the possibility of gaining the professional status of Qualified Teacher Learning and Skills (QTLS).",
            overview:
              "This qualification has been created for learners who wish to become fully qualified as further education teachers, with the possibility of gaining the professional status of Qualified Teacher Learning and Skills (QTLS).",
            duration: "6 Months",
            totalCreditValue: "120",
            guidedLearningHours: "960 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Pathway to QTLS professional status",
              "Teaching, learning and assessment in education and training",
              "Professional practice in education and training",
              "Equality and diversity",
            ],
            entryRequirements: [
              "Level 3 Diploma in Education or equivalent.",
              "Age 17+ in the year of registration.",
              "GCSE Ordinary Level Grade C or equivalent to Mathematics.",
              "GCSE Ordinary Level Grade C or equivalent to English.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Theories, Principles and Models in Education and Training",
              "Teaching, Learning and Assessment in Education and Training",
              "Developing Teaching, Learning and Assessment in Education and Training",
              "Professional Practice in Education and Training",
              "Equality and Diversity",
              "Develop and Prepare Resources for Learning and Development",
            ],
            progression: [
              "Level 6, 7 Diploma in Education",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(education, {
        slug: "level-7-diploma-in-educational-management-and-leadership",
        title: "Level 7 Diploma in Educational Management and Leadership",
        description:
          "Develop understanding of policy, management theory and practice, and the knowledge to work as an effective manager in the education sector.",
        duration: "6 Months",
        level: "Level 7 Postgraduate",
        studyMode: "Online / Classroom",
        overview:
          "The qualification has been created to develop learners' understanding of policy, management theory and practice in education. It provides learners with an opportunity to engage with the challenges facing professionals and policy makers and will provide knowledge that underpins the ability to work as an effective manager in the education sector.",
        highlights: [
          "Leadership qualities and practice in education",
          "Managing change in an educational context",
          "Pedagogy and reflective practice in education",
          "Research methods in education",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "LEVEL 7 DIPLOMA IN EDUCATIONAL MANAGEMENT AND LEADERSHIP",
            cardDescription: "Develop understanding of policy, management theory and practice, and the knowledge to work as an effective manager in the education sector.",
            title: "Level 7 Diploma in Educational Management and Leadership",
            qualificationTitle: "Level 7 – Education Management and Leadership",
            intro:
              "Develop your understanding of policy, management theory and practice, and your ability to work as an effective manager in the education sector.",
            overview:
              "The qualification has been created to develop learners' understanding of policy, management theory and practice in education. It provides learners with an opportunity to engage with the challenges facing professionals and policy makers and will provide knowledge that underpins the ability to work as an effective manager in the education sector.\n\nThe qualification also combines both theoretical and practical knowledge in the education profession and will develop and enhance knowledge and skills in the areas of leading change, effective performance and team leadership. Learners will be able to work in a variety of roles within education administration and/or management.",
            duration: "6 Months",
            totalCreditValue: "120",
            guidedLearningHours: "1,200 Hours",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            highlights: [
              "Leadership qualities and practice in education",
              "Managing change in an educational context",
              "Pedagogy and reflective practice in education",
              "Research methods in education",
            ],
            units: [
              "Leadership Qualities and Practice in Education",
              "Contemporary Issues in Education: Theory, Policy and Practice",
              "Managing Change in an Educational Context",
              "Pedagogy and Practice in Education",
              "Leading Reflective Practice in Education",
              "Research Methods in Education",
            ],
            learningOutcomes: [
              "To understand and apply the principles of management strategy in an educational environment.",
              "Review and apply the principles of educational leadership within industry.",
              "To improve the employability of learners by allowing them to explore the relationship between management theories and their practical application in education.",
              "Analyse problem-solving techniques specific to education.",
              "Select, collate, review and analyse information from a wide range of sources.",
              "Work independently and as part of a team.",
              "Manage one's own personal development and growth.",
            ],
            entryRequirements: [
              "Level 6 Qualification or First Degree.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            progression: [
              "Level 7 Masters in Education",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(education, {
        slug: "master-in-education",
        title: "Master in Education",
        description:
          "Advance beyond the Level 7 diploma with a Masters in Education — deepening educational leadership, curriculum and pedagogy, policy and research expertise.",
        duration: "Part Time: 1 Year",
        level: "Masters",
        studyMode: "Online / Classroom",
        overview:
          "The Masters in Education builds on the Level 7 Diploma in Educational Management and Leadership, developing advanced understanding of educational leadership and management, curriculum development, teaching, learning and assessment, and contemporary policy and practice in education. Learners complete research methods and a dissertation, and can progress from this Masters programme to doctoral study in education.",
        highlights: [
          "Educational leadership & management",
          "Curriculum, pedagogy & assessment",
          "Policy and contemporary issues in education",
          "Research methods and dissertation",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "MASTER IN EDUCATION",
            cardCategory: "masters",
            cardDescription: "Advance beyond the Level 7 diploma with a Masters in Education — deepening educational leadership, curriculum and pedagogy, policy and research expertise.",
            title: "Master in Education",
            qualificationTitle: "Masters in Education",
            intro:
              "Advance beyond the Level 7 diploma with a Masters in Education — deepening leadership, curriculum and pedagogy, policy and research expertise.",
            overview:
              "The Masters in Education builds on the Level 7 Diploma in Educational Management and Leadership, developing advanced understanding of educational leadership and management, curriculum development, teaching, learning and assessment, and contemporary policy and practice in education. Learners complete research methods and a dissertation, and can progress from this Masters programme to doctoral study in education.",
            duration: "Part Time: 1 Year",
            totalCreditValue: "180",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Online / Classroom",
            highlights: [
              "Educational leadership & management",
              "Curriculum, pedagogy & assessment",
              "Policy and contemporary issues in education",
              "Research methods and dissertation",
            ],
            units: [
              "Educational Leadership and Management",
              "Curriculum Development and Studies",
              "Teaching, Learning and Assessment in Education",
              "Pedagogy and Reflective Practice in Education",
              "Contemporary Issues in Education: Theory, Policy and Practice",
              "Research Methods in Education",
              "Proposal and Dissertation",
            ],
            entryRequirements: [
              "For access to the Masters in Education, you will usually meet the following criteria:",
              "Level 6 Qualification or First Degree.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            progression: [
              "Doctor of Education (EdD) / Doctorate in Education",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(education, {
        slug: "doctor-of-education-edd",
        title: "Doctor of Education (EdD)",
        description:
          "Doctoral research for experienced education professionals — creating new knowledge in educational leadership, policy, curriculum and pedagogy, culminating in a doctoral dissertation.",
        duration: "Part Time: 3 Years",
        level: "Doctorate",
        studyMode: "Part-time",
        overview:
          "The Doctor of Education (EdD) is a professional doctorate for experienced educators and education leaders. Through advanced research design, methodology and analysis, learners create new knowledge in areas such as educational leadership, policy, curriculum and pedagogy, and translate it into practice through a substantial doctoral dissertation.",
        highlights: [
          "Advanced research design & methodology",
          "Leadership, policy & change in education",
          "Curriculum and pedagogy research",
          "Doctoral dissertation",
        ],
        levelDetails: [
          {
            value: "postgraduate",
            label: "POSTGRADUATE",
            cardTitle: "DOCTOR OF EDUCATION (EDD)",
            cardCategory: "doctorate",
            cardDescription: "Doctoral research for experienced education professionals — creating new knowledge in educational leadership, policy, curriculum and pedagogy, culminating in a doctoral dissertation.",
            title: "Doctor of Education (EdD)",
            qualificationTitle: "Doctorate in Education",
            intro:
              "Doctoral research for experienced education professionals — creating new knowledge in leadership, policy, curriculum and pedagogy, culminating in a doctoral dissertation.",
            overview:
              "The Doctor of Education (EdD) is a professional doctorate for experienced educators and education leaders. Through advanced research design, methodology and analysis, learners create new knowledge in areas such as educational leadership, policy, curriculum and pedagogy, and translate it into practice through a substantial doctoral dissertation.",
            duration: "Part Time: 3 Years",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            deliveryMode: "Part-time",
            highlights: [
              "Advanced research design & methodology",
              "Leadership, policy & change in education",
              "Curriculum and pedagogy research",
              "Doctoral dissertation",
            ],
            entryRequirements: [
              "For access to the Doctor of Education (EdD), you will usually meet the following criteria:",
              "Holding a Masters degree or equivalent, or relevant senior professional experience in education.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for programme entry.",
            ],
            units: [
              "Advanced Research Design",
              "Research Methodology and Analysis Techniques",
              "Leadership and Management in Education",
              "Education Policy Analysis",
              "Curriculum and Pedagogy Research",
              "Organisational Change in Education",
              "Doctoral Dissertation",
            ],
            progression: [
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),
      make(education, { slug: "early-childhood-education", hidden: true, title: "Early Childhood Education", description: "Support young learners through foundational early childhood teaching skills.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme introduces key concepts in early childhood learning and development for those passionate about working with young children.", highlights: ["Child-centered learning", "Early development", "Classroom support", "Positive learning environments"] }),
      make(education, { slug: "teaching-and-learning-methods", hidden: true, title: "Teaching & Learning Methods", description: "Explore effective approaches to teaching and learner engagement.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "Learn practical teaching strategies and methods that support engaging and effective learning experiences.", highlights: ["Lesson planning", "Learner engagement", "Teaching strategies", "Assessment basics"] }),
      make(education, { slug: "classroom-management", hidden: true, title: "Classroom Management", description: "Build skills to create positive and well-managed learning environments.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme focuses on practical classroom management techniques that support productive learning.", highlights: ["Positive discipline", "Classroom routines", "Student engagement", "Supportive environments"] }),
      make(education, { slug: "educational-psychology", hidden: true, title: "Educational Psychology", description: "Understand how learners think, grow, and learn.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "An introduction to psychological principles that influence learning, motivation, and student development.", highlights: ["Learning behaviour", "Motivation", "Student development", "Support strategies"] }),
      make(education, { slug: "child-development", hidden: true, title: "Child Development", description: "Learn the key stages of child growth and development.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme explores physical, emotional, and cognitive development in children to support effective care and education.", highlights: ["Development stages", "Child wellbeing", "Learning support", "Care foundations"] }),
    ],
  },
  {
    ...health,
    description: "Learn essential knowledge and skills for health, wellbeing, and care-related pathways.",
    headline: "Care for others. Make a difference.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    heroIntro: "Discover health programmes that develop practical care skills for study, work, and future opportunities.",
    findCourses: "Choose a short certificate course in first aid training, or an HND pathway in health and social care, and build the skills to support others with confidence. Use the tabs below to browse by level — certificate, diploma, HND, degree, and postgraduate.",
    coursesIntro: "Choose a pathway by level that helps you build essential first aid and health and social care skills for study, work, and professional opportunities.",
    tabs: ["certificate", "hnd"],
    Icon: HeartPulse,
    iconName: "HeartPulse" as const,
    subjects: [
      make(health, {
        slug: "certificate-in-first-aid-training",
        title: "Certificate in First Aid Training",
        description: "Learn essential first aid skills, including CPR, to respond confidently in emergency situations in community and workplace settings.",
        duration: "3 Days",
        level: "Certificate",
        studyMode: "On-campus",
        overview:
          "This training programme describes the skills and knowledge required to perform in emergency situations in line with international guidelines. It introduces students to the concepts and analysis involved in assessing and solving emergency care issues. The programme focuses on covering CPR in a range of situations, including community and workplace settings.",
        highlights: [
          "CPR – Cardiopulmonary Resuscitation",
          "Basic Life Support",
          "Wounds, bleeding & bone injuries",
          "Emergency care in community and workplace settings",
        ],
        levelDetails: [
          {
            value: "certificate",
            label: "CERTIFICATE",
            cardTitle: "CERTIFICATE IN FIRST AID TRAINING",
            cardDescription: "Learn the skills and knowledge required to perform in emergency situations in line with international guidelines, covering CPR in community and workplace settings.",
            title: "First Aid",
            qualificationTitle: "Certificate in First Aid Training",
            intro:
              "Learn the skills and knowledge required to respond to emergency situations in line with international guidelines, with a focus on CPR in community and workplace settings.",
            overview:
              "This training programme describes the skills and knowledge required to perform in emergency situations in line with international guidelines. It introduces students to the concepts and analysis involved in assessing and solving emergency care issues. The programme focuses on covering CPR in a range of situations, including community and workplace settings.",
            duration: "3 Days",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "CPR – Cardiopulmonary Resuscitation",
              "Basic Life Support",
              "Wounds, bleeding & bone injuries",
              "Emergency care in community and workplace settings",
            ],
            entryRequirements: [
              "Any healthy person who is happy to train and save others' lives in an emergency situation.",
            ],
            units: [
              "CPR – Cardiopulmonary Resuscitation",
              "Basic Life Support",
              "Wounds & Bleeding",
              "Bone Injuries",
              "Medical Emergencies",
              "Poisoning",
              "Bandages and Dressing",
              "Casualty Transport",
            ],
            progression: ["Level 4 Diploma in Health and Social Care"],
          },
        ],
      }),
      make(health, {
        slug: "level-4-5-health-and-social-care",
        title: "Level 4/5 Health and Social Care",
        description: "Develop your management and care capabilities within the health and social care sector, with a career path for health and social care workers.",
        duration: "1 Year",
        level: "Level 4 / Level 5 HND",
        studyMode: "On-campus / Blended",
        overview:
          "The qualification has been created to develop and reward the health and social care workers of today and the future, and to continue to bring recognition and professionalism to the health and social care sector. The rationale of the programme is to provide a career path for learners who wish to develop their management and care capabilities within the health and social care sector.",
        highlights: [
          "Academic study & communication skills",
          "Healthcare policy & reflective practice",
          "Managing people & quality in care",
          "Working with service users with complex needs",
        ],
        levelDetails: [
          {
            value: "hnd",
            label: "HND",
            title: "Level 4/5 Health and Social Care",
            cardDescription: "Develop and reward your management and care capabilities within the health and social care sector, and continue your career path towards Level 6 study.",
            qualificationTitle: "Level 4/5 Health and Social Care",
            intro:
              "Develop your management and care capabilities within the health and social care sector, and build a career path as a health and social care worker of today and the future.",
            overview:
              "The qualification has been created to develop and reward the health and social care workers of today and the future, and to continue to bring recognition and professionalism to the health and social care sector. The rationale of the programme is to provide a career path for learners who wish to develop their management and care capabilities within the health and social care sector.",
            duration: "1 Year",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework",
            languageOfAssessment: "English",
            highlights: [
              "Academic study & communication skills",
              "Healthcare policy & reflective practice",
              "Managing people & quality in care",
              "Working with service users with complex needs",
            ],
            entryRequirements: [
              "Learners who have demonstrated some ability and possess qualifications at Level 3, for example 'A' Levels or vocational awards;",
              "Learners who have spent some time in an organisational role and shown they have capability and drive to develop;",
              "Learners seeking further professional development and to gain work-related skills and know-how.",
            ],
            units: [
              "Academic Study Skills",
              "Communication for Health and Social Care",
              "An Introduction to Healthcare Policy",
              "Reflective Practice",
              "Managing People in Health and Social Care",
              "Sociology Concepts in Health and Ill Health",
              "Principles Underpinning Health and Social Care",
              "The Management of Quality in Health and Social Care",
              "Research Project",
              "Partnership Working in Health and Social Care",
              "Working with Service Users with Complex Needs",
            ],
            progression: ["Level 6 Diploma in Health and Social Care"],
          },
        ],
      }),
      make(health, { slug: "health-and-social-care", title: "Health & Social Care", description: "Build foundational skills for supporting health and wellbeing in communities.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme provides an introduction to health and social care principles, focusing on people-centered support and wellbeing.", highlights: ["Care principles", "Communication skills", "Wellbeing support", "Community care awareness"] }),
      make(health, { slug: "public-health-basics", title: "Public Health Basics", description: "Understand key concepts that promote community health and prevention.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "Learn the basics of public health, including prevention, awareness, and healthy communities.", highlights: ["Health awareness", "Prevention basics", "Community wellbeing", "Healthy practices"] }),
      make(health, { slug: "wellbeing-and-support", title: "Wellbeing & Support", description: "Explore practical approaches to supporting personal and community wellbeing.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme focuses on wellbeing, support skills, and positive practices that help individuals and communities thrive.", highlights: ["Wellbeing foundations", "Supportive communication", "Healthy habits", "Person-centered support"] }),
      make(health, { slug: "healthcare-administration", title: "Healthcare Administration", description: "Learn administrative skills that support healthcare environments.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "A practical programme covering administrative and organisational skills relevant to healthcare settings.", highlights: ["Office administration", "Record handling", "Service coordination", "Professional communication"] }),
      make(health, { slug: "first-aid-and-safety-awareness", title: "First Aid & Safety Awareness", description: "Gain essential awareness of safety and basic first aid principles.", duration: "Flexible", level: "Short Course / Diploma", studyMode: "On-campus", overview: "This programme builds awareness of safety practices and basic first aid knowledge for everyday and workplace settings.", highlights: ["Safety awareness", "Basic first aid concepts", "Emergency readiness", "Healthy environments"] }),
    ],
  },
  {
    ...language,
    title: "Language Studies",
    description: "Improve communication skills and open doors to global study and career opportunities.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1600&q=80",
    headline: "Speak confidently. Connect globally.",
    heroIntro: "Discover language programmes that open doors to global opportunities, confidence, and communication.",
    findCourses: "Explore language pathways designed to build communication skills for study, work, and international opportunities.",
    coursesIntro: "Choose a pathway that helps you build skills for study, work, and international opportunities.",
    tabs: ["diploma", "test-preparation", "language-programme"],
    Icon: Languages,
    iconName: "Languages" as const,
    subjects: [
      make(language, {
        slug: "diploma-in-english",
        title: "Diploma in English",
        description: "Build strong English communication skills for study, work, and everyday life.",
        duration: "4 Months",
        level: "Diploma",
        studyMode: "On-campus / Blended",
        overview: "A comprehensive programme to improve reading, writing, listening, and speaking skills in English.",
        highlights: ["Communication skills", "Grammar and vocabulary", "Academic writing", "Confident speaking"],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            cardCategory: "diploma",
            cardTitle: "DIPLOMA IN ENGLISH",
            cardDescription: "Build strong English communication skills for academic, professional, and everyday success.",
            href: "/language-studies/diploma-in-english",
            title: "Diploma in English",
            duration: "4 Months",
            overview: "A comprehensive programme to improve reading, writing, listening, and speaking skills in English.",
            intro: "A comprehensive programme to improve reading, writing, listening, and speaking skills in English.",
          },
        ],
      }),
      make(language, {
        slug: "ielts-preparation",
        title: "IELTS Preparation",
        description: "Prepare for the IELTS exam with focused training and practice.",
        duration: "Flexible",
        level: "Test Preparation",
        studyMode: "On-campus / Blended",
        overview: "This programme helps learners prepare for IELTS with targeted practice in listening, speaking, reading, and writing.",
        highlights: ["Listening practice", "Speaking confidence", "Reading strategies", "Writing skills"],
        levelDetails: [
          {
            value: "certificate",
            label: "CERTIFICATE",
            cardCategory: "test-preparation",
            cardTitle: "IELTS",
            cardDescription: "Prepare for the IELTS exam with focused training to improve your confidence and performance.",
            href: "/language-studies/ielts",
            title: "IELTS Preparation",
            duration: "Flexible",
            overview: "Focused IELTS training to improve confidence and performance across listening, speaking, reading, and writing.",
            intro: "Focused IELTS training to improve confidence and performance across listening, speaking, reading, and writing.",
          },
        ],
      }),
      make(language, {
        slug: "japanese-language-jft",
        title: "Japanese Language (JFT / SSW Pathway)",
        description: "Learn Japanese and prepare for JFT/SSW opportunities.",
        duration: "Structured pathway",
        level: "Language Programme",
        studyMode: "On-campus / Blended",
        overview: "A practical Japanese language pathway designed to support learners aiming for JFT and SSW opportunities.",
        highlights: ["Japanese language basics", "JFT preparation", "Practical communication", "Japan pathway support"],
        levelDetails: [
          {
            value: "certificate",
            label: "CERTIFICATE",
            cardCategory: "language-programme",
            cardTitle: "JAPAN - JFT",
            cardDescription: "Develop Japanese language skills and prepare for the JFT with practical, structured learning.",
            href: "/language-studies/japan-jft-ssw",
            title: "Japanese Language (JFT / SSW Pathway)",
            duration: "Structured pathway",
            overview: "A practical Japanese language pathway designed to support learners aiming for JFT and SSW opportunities.",
            intro: "A practical Japanese language pathway designed to support learners aiming for JFT and SSW opportunities.",
          },
        ],
      }),
    ],
  },
  {
    ...modeling,
    description: "Build confidence, professionalism, and practical skills for the fashion and modeling industry.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80",
    headline: "Own the spotlight with confidence.",
    heroIntro: "Discover modeling programmes that develop practical skills, personality, and presentation for study, work, and future opportunities.",
    findCourses: "Explore our diploma programmes in modeling and related professional fields. Use the tabs below to browse all available courses and diploma pathways.",
    coursesIntro: "Choose a diploma pathway that helps you build skills for study, work, and professional opportunities.",
    tabs: ["diploma"],
    Icon: Sparkles,
    iconName: "Sparkles" as const,
    subjects: [
      make(modeling, {
        slug: "diploma-in-professional-modeling",
        title: "Diploma in Professional Modeling",
        description:
          "Train in fashion modeling, grooming, runway, makeup, styling, fitness, and communication skills for a professional modeling career.",
        duration: "6 Months",
        level: "Diploma",
        studyMode: "On-campus",
        overview:
          "This Diploma aims to train young persons in the various aspects connected with fashion as well as other areas of modeling, grooming, personality projection, make-up and styling, backstage management, fitness, communication skills, and so on. This performance-based course aims to build up students' individuality by enriching their charisma and uniqueness in order to create their own long-term success in the modeling career and life. It aims to provide students with a clear perspective of the fashion industry and its work environment. It trains the students in runway training, along with focusing on developing their communication skills and visible personality traits.",
        highlights: [
          "Runway training and professional presentation",
          "Grooming, make-up, styling, and wardrobe",
          "Fitness, wellness, and personality development",
          "Communication skills and career opportunities",
        ],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            cardTitle: "DIPLOMA IN PROFESSIONAL MODELING",
            cardDescription: "Train in fashion modeling, grooming, personality projection, make-up and styling, runway training, fitness, and communication skills.",
            title: "Diploma in Professional Modeling",
            qualificationTitle: "Diploma In Professional Modeling",
            intro:
              "Train in fashion, modeling, grooming, runway, make-up, styling, fitness, and communication skills to build your own long-term success in the modeling career and life.",
            overview:
              "This Diploma aims to train young persons in the various aspects connected with fashion as well as other areas of modeling, grooming, personality projection, make-up and styling, backstage management, fitness, communication skills, and so on. This performance-based course aims to build up students' individuality by enriching their charisma and uniqueness in order to create their own long-term success in the modeling career and life. It aims to provide students with a clear perspective of the fashion industry and its work environment. It trains the students in runway training, along with focusing on developing their communication skills and visible personality traits.",
            duration: "6 Months",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework / Exam",
            languageOfAssessment: "English",
            deliveryMode: "On-campus",
            highlights: [
              "Runway training and professional presentation",
              "Grooming, make-up, styling, and wardrobe",
              "Fitness, wellness, and personality development",
              "Communication skills and career opportunities",
            ],
            entryRequirements: [
              "Height: Girls – 5' 8\" and above.",
              "Height: Boys – 5'10\" and above with good physique.",
              "English to GCSE Level (Grade C) or equivalent.",
              "We will accept every application on its own terms even if you don't meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for program entry.",
            ],
            units: [
              "Establishment to the Modeling Industry",
              "Professional Career Opportunities",
              "Runway Modeling",
              "Fashion Modeling",
              "Jewelry Modeling",
              "Accessory Modeling",
              "Fit Modeling",
              "Commercials – TV adverts",
              "Performing Arts – Acting",
              "The inception of the Fashion and Beauty Pageants",
              "Personal Grooming Orientation",
              "Hygiene and skin care",
              "Makeup & Hair care with Makeover Styling",
              "Wardrobe Style",
              "Fitness and wellness",
              "Personality Development",
              "Professional Runway Training & Techniques",
            ],
            progression: [
              "The Level 4 Diplomas in Professional Modeling",
              "Directly into employment in an associated profession",
            ],
          },
        ],
      }),

      make(modeling, {
        slug: "global-innovation-design",
        comingSoon: true,
        cardCategory: "diploma",
        cardTitle: "GLOBAL INNOVATION DESIGN (COMING SOON..)",
        cardDescription: "Global Innovation Design is coming soon. Please check back for programme details and enrolment information.",
        title: "Global Innovation Design",
        description: "Global Innovation Design (Coming Soon).",
        duration: "Coming Soon",
        level: "Diploma",
        studyMode: "On-campus / Blended",
        overview: "Global Innovation Design (Coming Soon).",
        highlights: [],
      }),
    ],
  },
  {
    ...hrm,
    description: "Build practical people-management and HR skills for modern workplaces.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80",
    headline: "Lead people. Build strong workplaces.",
    heroIntro: "Discover Human Resource Management programmes that develop practical skills in recruitment, employee relations, and workplace administration.",
    findCourses: "Explore our diploma programme in Human Resource Management. Use the tabs below to browse all available courses and diploma pathways.",
    coursesIntro: "Choose a diploma pathway that helps you build HR knowledge and people-management skills for study, work, and professional opportunities.",
    tabs: ["diploma"],
    Icon: Users,
    iconName: "Users" as const,
    subjects: [
      make(hrm, {
        slug: "diploma-in-hrm",
        title: "Diploma in HRM",
        description:
          "Build practical knowledge in human resource management, people management, and workplace administration.",
        duration: "6 Months",
        level: "Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "This Diploma in Human Resource Management (HRM) introduces the key principles and practices of managing people in organisations. Learners develop practical skills in recruitment, employee relations, performance management, and HR administration to support effective workplaces.",
        highlights: [
          "Human resource management fundamentals",
          "Recruitment and selection",
          "Employee relations and communication",
          "Performance and workplace administration",
        ],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            cardTitle: "DIPLOMA IN HRM",
            cardDescription: "Build practical knowledge in human resource management, recruitment, employee relations, and workplace administration.",
            title: "Diploma in HRM",
            qualificationTitle: "Diploma in Human Resource Management (HRM)",
            intro:
              "Develop practical HR skills for managing people, supporting teams, and contributing to effective organisations.",
            overview:
              "This Diploma in Human Resource Management (HRM) introduces the key principles and practices of managing people in organisations. Learners develop practical skills in recruitment, employee relations, performance management, and HR administration to support effective workplaces and career progression in human resources.",
            duration: "6 Months",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework / Exam",
            languageOfAssessment: "English",
            deliveryMode: "On-campus / Blended",
            highlights: [
              "Human resource management fundamentals",
              "Recruitment and selection",
              "Employee relations and communication",
              "Performance and workplace administration",
            ],
            entryRequirements: [
              "GCE O/L or equivalent qualification.",
              "English proficiency suitable for diploma-level study.",
              "We will accept every application on its own terms. Our Admissions Panel will assess whether you have any alternative credentials or work experience appropriate for program entry.",
            ],
            units: [
              "Introduction to Human Resource Management",
              "Recruitment and Selection",
              "Training and Development",
              "Performance Management",
              "Employee Relations and Labour Laws",
              "HR Administration and Record Keeping",
              "Workplace Communication and Teamwork",
              "Health, Safety and Workplace Wellbeing",
            ],
            progression: [
              "Higher-level studies in Human Resource Management or Business",
              "Entry-level roles in HR and office administration",
            ],
          },
        ],
      }),
    ],
  },
  {
    ...psychology,
    description: "Understand human behaviour, thinking, and wellbeing through practical psychology foundations.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    headline: "Understand minds. Change lives.",
    heroIntro: "Discover Psychology programmes that build a strong foundation in human behaviour, communication, and mental wellbeing.",
    findCourses: "Explore our diploma programme in Psychology. Use the tabs below to browse all available courses and diploma pathways.",
    coursesIntro: "Choose a diploma pathway that helps you build psychology knowledge and people-focused skills for study, work, and professional opportunities.",
    tabs: ["diploma"],
    Icon: Brain,
    iconName: "Brain" as const,
    subjects: [
      make(psychology, {
        slug: "diploma-in-psychology",
        title: "Diploma in Psychology",
        description:
          "Explore the foundations of psychology and develop an understanding of human behaviour, thinking, and wellbeing.",
        duration: "6 Months",
        level: "Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "This Diploma in Psychology provides an introduction to the key concepts of human behaviour and mental processes. Learners explore topics such as developmental psychology, social behaviour, communication, and wellbeing, building a foundation for further study or people-focused careers.",
        highlights: [
          "Foundations of psychology",
          "Understanding human behaviour",
          "Communication and social interaction",
          "Wellbeing and personal development",
        ],
        levelDetails: [
          {
            value: "diploma",
            label: "DIPLOMA",
            cardTitle: "DIPLOMA IN PSYCHOLOGY",
            cardDescription: "Explore the foundations of psychology, human behaviour, communication, and wellbeing.",
            title: "Diploma in Psychology",
            qualificationTitle: "Diploma in Psychology",
            intro:
              "Build a strong foundation in psychology and understand how people think, behave, and relate to others.",
            overview:
              "This Diploma in Psychology provides an introduction to the key concepts of human behaviour and mental processes. Learners explore topics such as developmental psychology, social behaviour, communication, and wellbeing, building a foundation for further study or people-focused careers.",
            duration: "6 Months",
            gradingType: "Pass / Fail",
            assessmentMethods: "Coursework / Exam",
            languageOfAssessment: "English",
            deliveryMode: "On-campus / Blended",
            highlights: [
              "Foundations of psychology",
              "Understanding human behaviour",
              "Communication and social interaction",
              "Wellbeing and personal development",
            ],
            entryRequirements: [
              "GCE O/L or equivalent qualification.",
              "English proficiency suitable for diploma-level study.",
              "We will accept every application on its own terms. Our Admissions Panel will assess whether you have any alternative credentials or work experience appropriate for program entry.",
            ],
            units: [
              "Introduction to Psychology",
              "Developmental Psychology",
              "Social Psychology",
              "Personality and Individual Differences",
              "Counselling and Communication Skills",
              "Mental Health and Wellbeing",
              "Research Methods in Psychology",
              "Applied Psychology in Everyday Life",
            ],
            progression: [
              "Higher-level studies in Psychology or related fields",
              "People-focused roles in education, care, and community support",
            ],
          },
        ],
      }),
    ],
  },
];

export const allQualificationSubjects: QualificationSubject[] = qualificationAreas.flatMap((a) => a.subjects);

export function getQualificationSubject(slug: string) {
  return allQualificationSubjects.find((s) => s.slug === slug);
}

export function qualificationSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type QualificationDetail = {
  slug: string;
  areaSlug: string;
  areaTitle: string;
  subjectSlug: string;
  subjectTitle: string;
  detail: QualificationLevelDetail;
};

export const allQualifications: QualificationDetail[] = qualificationAreas.flatMap((area) =>
  area.subjects.flatMap((subject) =>
    (subject.levelDetails ?? []).map((detail) => ({
      slug: qualificationSlug(detail.title),
      areaSlug: area.slug,
      areaTitle: area.title,
      subjectSlug: subject.slug,
      subjectTitle: subject.title,
      detail,
    })),
  ),
);

export function getQualification(areaSlug: string, slug: string) {
  return allQualifications.find((q) => q.areaSlug === areaSlug && q.slug === slug);
}

export function getQualificationArea(areaSlug: string) {
  return qualificationAreas.find((a) => a.slug === areaSlug);
}

/**
 * Canonical "View Details" href for a qualification detail page.
 * Single source for the `/qualifications/{area}/{qualification}` route
 * used by course cards, the qualifications overview, and related links
 * in the reusable detail layout.
 */
export function getQualificationHref(areaSlug: string, slug: string) {
  return `/qualifications/${areaSlug}/${slug}`;
}

/** View model for the one shared course card used on every area page. */
export type QualificationCourseCardData = {
  id: string;
  category: QualificationLevelCategory;
  badge: string;
  duration?: string;
  title: string;
  description: string;
  href?: string;
  comingSoon?: boolean;
  Icon: LucideIcon;
};

/**
 * Builds the course cards for an area from the data file: one card per level
 * detail, plus subjects flagged `comingSoon`. Card text comes from
 * `cardDescription` (falling back to the detail intro / subject description).
 */
export function getQualificationCourseCards(area: QualificationArea): QualificationCourseCardData[] {
  const cards: QualificationCourseCardData[] = [];

  for (const subject of area.subjects) {
    if (subject.comingSoon) {
      cards.push({
        id: subject.slug,
        category: subject.cardCategory ?? "diploma",
        badge: "Coming Soon",
        title: subject.cardTitle ?? subject.title.toUpperCase(),
        description: subject.cardDescription ?? subject.description,
        comingSoon: true,
        Icon: Lightbulb,
      });
      continue;
    }

    for (const detail of subject.levelDetails ?? []) {
      const category = detail.cardCategory ?? detail.value;
      cards.push({
        id: `${subject.slug}:${detail.value}`,
        category,
        badge: qualificationLevelLabels[category],
        duration: detail.duration,
        title: detail.cardTitle ?? detail.title.toUpperCase(),
        description: detail.cardDescription ?? detail.intro ?? subject.description,
        href: detail.href ?? getQualificationHref(area.slug, qualificationSlug(detail.title)),
        Icon: area.Icon,
      });
    }
  }

  return cards;
}

/** Tabs for an area page: the configured list, or the levels present in data. */
export function getQualificationAreaTabs(area: QualificationArea): QualificationLevelCategory[] {
  if (area.tabs) return area.tabs;
  const present = new Set(getQualificationCourseCards(area).map((c) => c.category));
  return qualificationLevelOrder.filter((category) => present.has(category));
}
