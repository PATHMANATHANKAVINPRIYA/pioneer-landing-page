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
};

export type ProgrammeArea = {
  slug: string;
  title: string;
  description: string;
  Icon: LucideIcon;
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
    Icon: BriefcaseBusiness,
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
    Icon: Monitor,
    subjects: [
      make(computing, { slug: "information-technology", title: "Information Technology", description: "Build a strong foundation in IT concepts and practical digital skills.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme covers essential IT knowledge and practical skills to support further study and entry-level tech roles.", highlights: ["IT fundamentals", "Digital productivity", "Systems basics", "Practical computer skills"] }),
      make(computing, { slug: "cyber-security", title: "Cyber Security", description: "Learn how to protect systems, data, and networks from digital threats.", duration: "Flexible", level: "HND", studyMode: "On-campus / Blended", overview: "This programme introduces key cybersecurity concepts and practices for protecting information and digital environments.", highlights: ["Security fundamentals", "Threat awareness", "Safe digital practices", "Network protection basics"] }),
      make(computing, { slug: "web-design", title: "Web Design", description: "Create user-friendly, modern websites with practical design skills.", duration: "Flexible", level: "Diploma", studyMode: "On-campus / Blended", overview: "Learn the essentials of designing effective websites, from layout and usability to visual design principles.", highlights: ["Web layout basics", "User-friendly design", "Responsive thinking", "Creative web skills"] }),
      make(computing, { slug: "software-development", title: "Software Development", description: "Understand the foundations of building software and applications.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme introduces programming concepts and problem-solving skills used to create software solutions.", highlights: ["Programming basics", "Problem solving", "Application logic", "Development foundations"] }),
      make(computing, { slug: "networking-fundamentals", title: "Networking Fundamentals", description: "Learn how computer networks connect and communicate.", duration: "Flexible", level: "Diploma / HND", studyMode: "On-campus / Blended", overview: "This programme covers the basics of networking, helping learners understand how devices and systems connect securely and reliably.", highlights: ["Network basics", "Connectivity concepts", "Troubleshooting", "IT infrastructure awareness"] }),
    ],
  },
  {
    ...accountancy,
    description: "Gain a strong foundation in accounting practices, finance, and business decision-making.",
    Icon: Calculator,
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
    Icon: GraduationCap,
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
    Icon: HeartPulse,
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
    Icon: Languages,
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
    Icon: Sparkles,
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
