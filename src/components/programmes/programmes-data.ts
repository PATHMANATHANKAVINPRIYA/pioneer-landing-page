import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  Calculator,
  GraduationCap,
  HeartPulse,
  Languages,
  Monitor,
  Sparkles,
} from "lucide-react";

export type ProgrammeAreaIconName = "BriefcaseBusiness" | "Calculator" | "GraduationCap" | "HeartPulse" | "Languages" | "Monitor" | "Sparkles";

export const programmeAreaIcons: Record<ProgrammeAreaIconName, LucideIcon> = {
  BriefcaseBusiness,
  Calculator,
  GraduationCap,
  HeartPulse,
  Languages,
  Monitor,
  Sparkles,
};

export type ProgrammeSemester = {
  label: string;
  units: string[];
};

export type ProgrammeLevelDetail = {
  value: "diploma" | "hnd" | "degree" | "postgraduate";
  label: "DIPLOMA" | "HND" | "DEGREE" | "POSTGRADUATE" | "LEVEL 4/5";
  displayLabel?: string;
  cardTitle?: string;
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
  semesters?: ProgrammeSemester[];
  progression?: string[];
  highlights?: string[];
};

export type ProgrammeSubject = {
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
  levelDetails?: ProgrammeLevelDetail[];
};

export type ProgrammeListing = {
  title: string;
  href?: string;
};

export type ProgrammeArea = {
  slug: string;
  title: string;
  description: string;
  image: string;
  Icon: LucideIcon;
  iconName: ProgrammeAreaIconName;
  postgraduate?: {
    intro: string;
    programmes: ProgrammeListing[];
  };
  subjects: ProgrammeSubject[];
};

const make = (
  area: { title: string; slug: string },
  subject: Omit<ProgrammeSubject, "area" | "areaSlug">,
): ProgrammeSubject => ({ ...subject, area: area.title, areaSlug: area.slug });

const business = { title: "Business", slug: "business" };
const computing = { title: "Computing", slug: "computing" };
const accountancy = { title: "Accountancy", slug: "accountancy" };
const education = { title: "Education", slug: "education" };
const health = { title: "Health", slug: "health" };
const language = { title: "Language", slug: "language" };
const modeling = { title: "Modeling", slug: "modeling" };

export const programmeAreas: ProgrammeArea[] = [
  {
    ...business,
    description: "Build practical business knowledge and leadership skills for modern workplaces and entrepreneurship.",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80",
    Icon: BriefcaseBusiness,
    iconName: "BriefcaseBusiness" as const,
    subjects: [
      make(business, { slug: "business-management", title: "Business Management", description: "Develop core management skills for business operations and leadership.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme introduces key business and management principles, helping learners build the confidence and practical skills needed to support organisational success.", highlights: ["Management fundamentals", "Business communication", "Team leadership", "Practical decision-making"] }),
      make(business, { slug: "human-resource-management", title: "Human Resource Management", description: "Learn how to manage people, performance, and workplace culture.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "Focused on people and performance, this programme covers essential HR practices that support positive and productive workplaces.", highlights: ["Recruitment basics", "Employee relations", "Performance support", "Workplace communication"] }),
      make(business, { slug: "marketing-and-sales", title: "Marketing & Sales", description: "Understand customer needs and learn practical marketing and sales skills.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme helps learners understand how brands connect with customers through practical marketing and sales strategies.", highlights: ["Marketing fundamentals", "Customer engagement", "Sales techniques", "Brand communication"] }),
      make(business, { slug: "entrepreneurship", title: "Entrepreneurship", description: "Turn ideas into opportunities with practical entrepreneurial skills.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "Designed for aspiring entrepreneurs, this programme builds the mindset and practical skills needed to develop and grow business ideas.", highlights: ["Business idea development", "Problem solving", "Planning & budgeting", "Growth mindset"] }),
      make(business, { slug: "project-management", title: "Project Management", description: "Learn how to plan, organize, and deliver projects effectively.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme provides practical tools for planning and managing projects, timelines, and teams in real-world settings.", highlights: ["Project planning", "Time management", "Team coordination", "Goal delivery"] }),
    ],
  },
  {
    ...computing,
    description: "Develop in-demand digital and technical skills for the fast-growing technology sector.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80",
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
        duration: "Flexible",
        level: "Certificate",
        studyMode: "On-campus / Blended",
        overview:
          "This certificate programme builds practical knowledge of information and communication technology, helping learners develop confidence with core digital tools and workplace-ready ICT skills.",
        highlights: ["Computer fundamentals", "Office applications", "Digital communication", "Practical ICT skills"],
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
        duration: "Flexible",
        level: "Diploma",
        studyMode: "On-campus / Blended",
        overview:
          "This programme introduces the principles of visual communication and hands-on graphic design, helping learners create professional designs for branding, marketing, and digital platforms.",
        highlights: ["Design principles", "Branding & layout", "Creative software skills", "Portfolio-ready projects"],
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
      }),
      make(computing, {
        slug: "mcsa-70-740",
        title: "MCSA 70-740",
        description: "Build practical skills in Windows Server installation, storage, and compute.",
        duration: "Flexible",
        level: "Professional Certification",
        studyMode: "On-campus / Blended",
        overview:
          "This programme prepares learners with practical knowledge aligned to MCSA 70-740, focusing on installation, storage, and compute features in Windows Server environments.",
        highlights: ["Windows Server fundamentals", "Installation & configuration", "Storage & compute", "Hands-on lab skills"],
      }),
      make(computing, {
        slug: "web-development",
        title: "Web Development",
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
            title: "Diploma in Web Development",
            qualificationTitle: "Web Development",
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
              "The Diploma in Web Development qualification consists of mandatory units and a final project for completing the qualification.",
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
        slug: "certificate-in-web-development",
        title: "Certificate in Web Development",
        description: "Learn the fundamentals of building modern, responsive websites.",
        duration: "Flexible",
        level: "Certificate",
        studyMode: "On-campus / Blended",
        overview:
          "This certificate programme introduces the essential skills for creating modern websites, covering core web technologies and practical hands-on projects.",
        highlights: ["HTML, CSS & JavaScript basics", "Responsive web design", "Hands-on projects", "Practical web skills"],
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
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    Icon: Calculator,
    iconName: "Calculator" as const,
    subjects: [
      make(accountancy, { slug: "computerized-accounting", title: "Computerized Accounting", description: "Learn practical accounting skills using modern computerized systems.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme builds practical accounting knowledge with a focus on computerized tools used in real business environments.", highlights: ["Accounting software basics", "Record keeping", "Financial accuracy", "Practical reporting"] }),
      make(accountancy, { slug: "financial-accounting", title: "Financial Accounting", description: "Understand how financial information is recorded and reported.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "Learners gain essential knowledge of financial accounting principles used to track and report business performance.", highlights: ["Accounting principles", "Financial statements", "Business records", "Reporting fundamentals"] }),
      make(accountancy, { slug: "bookkeeping", title: "Bookkeeping", description: "Master the basics of day-to-day financial record keeping.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme focuses on accurate bookkeeping practices that support healthy business finances.", highlights: ["Daily records", "Invoices & payments", "Accuracy and organization", "Business finance basics"] }),
      make(accountancy, { slug: "business-finance", title: "Business Finance", description: "Learn how businesses manage money, budgets, and financial decisions.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme introduces key finance concepts that help learners understand budgeting and business financial planning.", highlights: ["Budgeting basics", "Financial planning", "Cost awareness", "Business decisions"] }),
      make(accountancy, { slug: "payroll-and-tax-basics", title: "Payroll & Tax Basics", description: "Understand payroll processes and basic tax responsibilities.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "A practical introduction to payroll handling and basic tax concepts relevant to business operations.", highlights: ["Payroll processes", "Basic tax awareness", "Compliance basics", "Accurate calculations"] }),
    ],
  },
  {
    ...education,
    description: "Prepare for a meaningful career in teaching, training, and educational support.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
    Icon: GraduationCap,
    iconName: "GraduationCap" as const,
    subjects: [
      make(education, { slug: "early-childhood-education", title: "Early Childhood Education", description: "Support young learners through foundational early childhood teaching skills.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme introduces key concepts in early childhood learning and development for those passionate about working with young children.", highlights: ["Child-centered learning", "Early development", "Classroom support", "Positive learning environments"] }),
      make(education, { slug: "teaching-and-learning-methods", title: "Teaching & Learning Methods", description: "Explore effective approaches to teaching and learner engagement.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "Learn practical teaching strategies and methods that support engaging and effective learning experiences.", highlights: ["Lesson planning", "Learner engagement", "Teaching strategies", "Assessment basics"] }),
      make(education, { slug: "classroom-management", title: "Classroom Management", description: "Build skills to create positive and well-managed learning environments.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme focuses on practical classroom management techniques that support productive learning.", highlights: ["Positive discipline", "Classroom routines", "Student engagement", "Supportive environments"] }),
      make(education, { slug: "educational-psychology", title: "Educational Psychology", description: "Understand how learners think, grow, and learn.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "An introduction to psychological principles that influence learning, motivation, and student development.", highlights: ["Learning behaviour", "Motivation", "Student development", "Support strategies"] }),
      make(education, { slug: "child-development", title: "Child Development", description: "Learn the key stages of child growth and development.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme explores physical, emotional, and cognitive development in children to support effective care and education.", highlights: ["Development stages", "Child wellbeing", "Learning support", "Care foundations"] }),
    ],
  },
  {
    ...health,
    description: "Learn essential knowledge and skills for health, wellbeing, and care-related pathways.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    Icon: HeartPulse,
    iconName: "HeartPulse" as const,
    subjects: [
      make(health, { slug: "health-and-social-care", title: "Health & Social Care", description: "Build foundational skills for supporting health and wellbeing in communities.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme provides an introduction to health and social care principles, focusing on people-centered support and wellbeing.", highlights: ["Care principles", "Communication skills", "Wellbeing support", "Community care awareness"] }),
      make(health, { slug: "public-health-basics", title: "Public Health Basics", description: "Understand key concepts that promote community health and prevention.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "Learn the basics of public health, including prevention, awareness, and healthy communities.", highlights: ["Health awareness", "Prevention basics", "Community wellbeing", "Healthy practices"] }),
      make(health, { slug: "wellbeing-and-support", title: "Wellbeing & Support", description: "Explore practical approaches to supporting personal and community wellbeing.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "This programme focuses on wellbeing, support skills, and positive practices that help individuals and communities thrive.", highlights: ["Wellbeing foundations", "Supportive communication", "Healthy habits", "Person-centered support"] }),
      make(health, { slug: "healthcare-administration", title: "Healthcare Administration", description: "Learn administrative skills that support healthcare environments.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "A practical programme covering administrative and organisational skills relevant to healthcare settings.", highlights: ["Office administration", "Record handling", "Service coordination", "Professional communication"] }),
      make(health, { slug: "first-aid-and-safety-awareness", title: "First Aid & Safety Awareness", description: "Gain essential awareness of safety and basic first aid principles.", duration: "Flexible", level: "Short Course / Diploma", studyMode: "On-campus", overview: "This programme builds awareness of safety practices and basic first aid knowledge for everyday and workplace settings.", highlights: ["Safety awareness", "Basic first aid concepts", "Emergency readiness", "Healthy environments"] }),
    ],
  },
  {
    ...language,
    description: "Improve communication skills and open doors to global study and career opportunities.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1600&q=80",
    Icon: Languages,
    iconName: "Languages" as const,
    subjects: [
      make(language, { slug: "diploma-in-english", title: "Diploma in English", description: "Build strong English communication skills for study, work, and everyday life.", duration: "4 Months", level: "Diploma", studyMode: "On-campus / Blended", overview: "A comprehensive programme to improve reading, writing, listening, and speaking skills in English.", highlights: ["Communication skills", "Grammar and vocabulary", "Academic writing", "Confident speaking"] }),
      make(language, { slug: "ielts-preparation", title: "IELTS Preparation", description: "Prepare for the IELTS exam with focused training and practice.", duration: "Flexible", level: "Test Preparation", studyMode: "On-campus / Blended", overview: "This programme helps learners prepare for IELTS with targeted practice in listening, speaking, reading, and writing.", highlights: ["Listening practice", "Speaking confidence", "Reading strategies", "Writing skills"] }),
      make(language, { slug: "japanese-language-jft", title: "Japanese Language (JFT / SSW Pathway)", description: "Learn Japanese and prepare for JFT/SSW opportunities.", duration: "Structured pathway", level: "Language Programme", studyMode: "On-campus / Blended", overview: "A practical Japanese language pathway designed to support learners aiming for JFT and SSW opportunities.", highlights: ["Japanese language basics", "JFT preparation", "Practical communication", "Japan pathway support"] }),
      make(language, { slug: "spoken-english", title: "Spoken English", description: "Improve everyday spoken English with practical, confidence-building lessons.", duration: "Flexible", level: "Certificate / Diploma", studyMode: "On-campus / Blended", overview: "This programme focuses on speaking and listening skills to help learners communicate clearly and confidently.", highlights: ["Speaking practice", "Pronunciation", "Everyday conversations", "Confidence building"] }),
      make(language, { slug: "academic-english", title: "Academic English", description: "Develop English skills for academic study and professional settings.", duration: "Flexible", level: "Certificate / Diploma", studyMode: "On-campus / Blended", overview: "Designed for learners who need English for study or professional contexts, with focus on academic communication.", highlights: ["Academic writing", "Presentation skills", "Study communication", "Professional language"] }),
    ],
  },
  {
    ...modeling,
    description: "Build confidence, professionalism, and practical skills for the fashion and modeling industry.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80",
    Icon: Sparkles,
    iconName: "Sparkles" as const,
    subjects: [
      make(modeling, { slug: "fashion-modeling", title: "Fashion Modeling", description: "Learn the essentials of fashion modeling and professional presentation.", duration: "Flexible", level: "Diploma", studyMode: "On-campus", overview: "This programme introduces the fundamentals of fashion modeling, including confidence, presentation, and industry awareness.", highlights: ["Modeling basics", "Professional presentation", "Confidence building", "Industry awareness"] }),
      make(modeling, { slug: "runway-and-presentation", title: "Runway & Presentation", description: "Develop runway skills, posture, and stage presence.", duration: "Flexible", level: "Diploma / Workshop", studyMode: "On-campus", overview: "A practical programme focused on runway techniques, posture, and confident presentation.", highlights: ["Runway techniques", "Posture and movement", "Stage presence", "Performance confidence"] }),
      make(modeling, { slug: "personal-grooming", title: "Personal Grooming", description: "Build personal style, grooming habits, and professional image.", duration: "Flexible", level: "Certificate / Diploma", studyMode: "On-campus", overview: "This programme covers grooming and personal presentation skills that support confidence and professionalism.", highlights: ["Personal presentation", "Grooming essentials", "Style awareness", "Professional image"] }),
      make(modeling, { slug: "confidence-and-communication", title: "Confidence & Communication", description: "Strengthen communication skills and self-confidence for public-facing roles.", duration: "Flexible", level: "Certificate / Diploma", studyMode: "On-campus", overview: "Designed to help learners build confidence and communication skills for modeling and professional environments.", highlights: ["Public speaking basics", "Self-confidence", "Body language", "Professional communication"] }),
      make(modeling, { slug: "portfolio-development", title: "Portfolio Development", description: "Create a strong personal portfolio to showcase your potential.", duration: "Flexible", level: "Certificate / Diploma", studyMode: "On-campus", overview: "This programme helps learners understand how to present themselves professionally and build a portfolio for opportunities.", highlights: ["Portfolio basics", "Personal branding", "Presentation skills", "Career readiness"] }),
    ],
  },
];

export const allProgrammeSubjects: ProgrammeSubject[] = programmeAreas.flatMap((a) => a.subjects);

export function getProgrammeSubject(slug: string) {
  return allProgrammeSubjects.find((s) => s.slug === slug);
}

export function qualificationSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type ProgrammeQualification = {
  slug: string;
  areaSlug: string;
  areaTitle: string;
  subjectSlug: string;
  subjectTitle: string;
  detail: ProgrammeLevelDetail;
};

export const allProgrammeQualifications: ProgrammeQualification[] = programmeAreas.flatMap((area) =>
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

export function getProgrammeQualification(areaSlug: string, slug: string) {
  return allProgrammeQualifications.find((q) => q.areaSlug === areaSlug && q.slug === slug);
}
