import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Code2,
  HandHeart,
  Languages,
  Trophy,
  Users,
} from "lucide-react";

export type OrganizationTone = "blue" | "green";

export type LeadershipRoleGroup =
  | "Executive"
  | "Committee"
  | "Coordination"
  | "Membership";

export type LeadershipRole = {
  role: string;
  group: LeadershipRoleGroup;
  responsibility: string;
  /** Display name for the role holder. Use a real confirmed name; keep "To be announced" when not confirmed. */
  name?: string;
};

export type StudentOrganization = {
  slug: string;
  category: string;
  name: string;
  shortDescription: string;
  description: string;
  Icon: LucideIcon;
  tone: OrganizationTone;
  focusAreas: string[];
  whoCanJoin: string;
  meetingCadence: string;
  academicYear: string;
  leadershipRoles: LeadershipRole[];
  membershipNotes: string[];
};

function roles(names: Partial<Record<string, string>> = {}): LeadershipRole[] {
  return [
    { role: "President", group: "Executive", responsibility: "Leads the organization, represents members, and guides the annual plan.", name: names.President ?? "To be announced" },
    { role: "Vice President", group: "Executive", responsibility: "Supports the President and oversees delivery of key initiatives.", name: names["Vice President"] ?? "To be announced" },
    { role: "Secretary", group: "Executive", responsibility: "Maintains records, meeting notes, and official communication.", name: names.Secretary ?? "To be announced" },
    { role: "Assistant Secretary", group: "Executive", responsibility: "Assists with documentation and coordination across activities.", name: names["Assistant Secretary"] ?? "To be announced" },
    { role: "Treasurer", group: "Executive", responsibility: "Tracks budgets, expenses, and transparent use of organization funds.", name: names.Treasurer ?? "To be announced" },
  ];
}

// Names include featured community members and mock data for display.
export const studentOrganizations: StudentOrganization[] = [
  {
    slug: "it-computing-society",
    category: "Technology",
    name: "IT & Computing Society",
    shortDescription: "A student community focused on technology, computing, digital skills, and innovation.",
    description: "The IT & Computing Society brings together students who want to explore technology beyond the classroom. Members collaborate on digital skills, practical projects, and innovation-focused activities that support learning across computing pathways.",
    Icon: Code2,
    tone: "blue",
    focusAreas: ["Digital skills workshops", "Peer learning and projects", "Tech talks and innovation"],
    whoCanJoin: "Open to Pioneer students interested in IT, computing, and digital skills.",
    meetingCadence: "Regular meetings and activity sessions during the academic term.",
    academicYear: "2025 / 2026 Academic Year",
    leadershipRoles: roles({ President: "Mohammad Rauf", "Vice President": "Ahammed M.", Secretary: "Chandi Malwis", "Assistant Secretary": "Nimal Perera", Treasurer: "Kavindi Silva" }),
    membershipNotes: [
      "Membership is open to interested students through the campus student activities process.",
      "Leadership positions are appointed for the stated academic year and reviewed by authorized staff.",
      "Role assignments and member records are maintained by the campus office to avoid duplicate records.",
    ],
  },
  {
    slug: "pioneer-business-leadership-forum",
    category: "Business",
    name: "Pioneer Business Leadership Forum",
    shortDescription: "A platform for students interested in business, entrepreneurship, leadership, and professional development.",
    description: "The Pioneer Business Leadership Forum connects students who want to build confidence in business, entrepreneurship, and leadership. It creates space for practical discussion, professional development, and collaboration across business-related programmes.",
    Icon: Briefcase,
    tone: "green",
    focusAreas: ["Leadership development", "Entrepreneurship and business ideas", "Professional networking"],
    whoCanJoin: "Open to Pioneer students interested in business, leadership, and entrepreneurship.",
    meetingCadence: "Regular meetings and activity sessions during the academic term.",
    academicYear: "2025 / 2026 Academic Year",
    leadershipRoles: roles({ President: "Puwana", "Vice President": "Chamil T. Gamage", Secretary: "Rashmi Jayawardena", "Assistant Secretary": "Tharindu Wickramasinghe", Treasurer: "Ishara Fernando" }),
    membershipNotes: [
      "Membership is open to interested students through the campus student activities process.",
      "Leadership positions are appointed for the stated academic year and reviewed by authorized staff.",
      "Role assignments and member records are maintained by the campus office to avoid duplicate records.",
    ],
  },
  {
    slug: "english-language-oratory-guild",
    category: "Languages",
    name: "English Language & Oratory Guild",
    shortDescription: "Build communication, presentation, public speaking, and English language skills through collaborative activities.",
    description: "The English Language & Oratory Guild helps students grow as confident communicators. Through speaking, presentation, and language-focused activities, members practise skills that support academic success and professional life.",
    Icon: Languages,
    tone: "blue",
    focusAreas: ["Public speaking and oratory", "Communication practice", "Language confidence building"],
    whoCanJoin: "Open to Pioneer students who want to strengthen English and communication skills.",
    meetingCadence: "Regular meetings and activity sessions during the academic term.",
    academicYear: "2025 / 2026 Academic Year",
    leadershipRoles: roles({ President: "Pandula Hasitha", "Vice President": "Lasanthi Bandara", Secretary: "Dinusha Rathnayake", "Assistant Secretary": "Sahan Kumara", Treasurer: "Nadeesha Peris" }),
    membershipNotes: [
      "Membership is open to interested students through the campus student activities process.",
      "Leadership positions are appointed for the stated academic year and reviewed by authorized staff.",
      "Role assignments and member records are maintained by the campus office to avoid duplicate records.",
    ],
  },
  {
    slug: "student-sports-fitness-club",
    category: "Recreation",
    name: "Student Sports & Fitness Club",
    shortDescription: "Promote an active campus lifestyle through sports, fitness, recreation, and team-based activities.",
    description: "The Student Sports & Fitness Club encourages an active, balanced campus life. Members take part in sports, fitness, and recreational activities that build teamwork, wellbeing, and positive student connections.",
    Icon: Trophy,
    tone: "green",
    focusAreas: ["Sports and recreation", "Fitness and wellbeing", "Team-based activities"],
    whoCanJoin: "Open to Pioneer students interested in sports, fitness, and recreation.",
    meetingCadence: "Regular meetings and activity sessions during the academic term.",
    academicYear: "2025 / 2026 Academic Year",
    leadershipRoles: roles({ President: "Sawani Ranasinghe", "Vice President": "Sachin Samalka", Secretary: "Kasun Madushanka", "Assistant Secretary": "Harsha Dissanayake", Treasurer: "Malith Senanayake" }),
    membershipNotes: [
      "Membership is open to interested students through the campus student activities process.",
      "Leadership positions are appointed for the stated academic year and reviewed by authorized staff.",
      "Role assignments and member records are maintained by the campus office to avoid duplicate records.",
    ],
  },
  {
    slug: "community-outreach-service-alliance",
    category: "Community",
    name: "Community Outreach & Service Alliance",
    shortDescription: "Encourage students to participate in community initiatives, social activities, and meaningful service projects.",
    description: "The Community Outreach & Service Alliance gives students a way to contribute beyond campus. Members plan and participate in service projects and community initiatives that build responsibility, empathy, and real-world impact.",
    Icon: HandHeart,
    tone: "blue",
    focusAreas: ["Community service projects", "Social responsibility", "Campus-to-community initiatives"],
    whoCanJoin: "Open to Pioneer students who want to contribute through community service.",
    meetingCadence: "Regular meetings and activity sessions during the academic term.",
    academicYear: "2025 / 2026 Academic Year",
    leadershipRoles: roles({ President: "Akeetha Hansini", "Vice President": "Dilip Liyanaarachchi", Secretary: "Thilini Weerasinghe", "Assistant Secretary": "Oshadi Karunaratne", Treasurer: "Sewmini Abeysekara" }),
    membershipNotes: [
      "Membership is open to interested students through the campus student activities process.",
      "Leadership positions are appointed for the stated academic year and reviewed by authorized staff.",
      "Role assignments and member records are maintained by the campus office to avoid duplicate records.",
    ],
  },
  {
    slug: "young-hr-management-association",
    category: "Professional",
    name: "Young HR & Management Association",
    shortDescription: "Develop practical knowledge and professional connections in human resources, management, leadership, and workplace skills.",
    description: "The Young HR & Management Association supports students who want to understand people, workplaces, and management in practice. It connects classroom learning with professional skills, leadership, and HR-focused activities.",
    Icon: Users,
    tone: "green",
    focusAreas: ["HR and people management", "Workplace skills", "Leadership and professional growth"],
    whoCanJoin: "Open to Pioneer students interested in HR, management, and workplace skills.",
    meetingCadence: "Regular meetings and activity sessions during the academic term.",
    academicYear: "2025 / 2026 Academic Year",
    leadershipRoles: roles({ President: "Yasiru D. Fernando", "Vice President": "C. C. B. Gamage", Secretary: "Nethmi Gunasekara", "Assistant Secretary": "Pradeep Jayasinghe", Treasurer: "Sanduni Rajapaksha" }),
    membershipNotes: [
      "Membership is open to interested students through the campus student activities process.",
      "Leadership positions are appointed for the stated academic year and reviewed by authorized staff.",
      "Role assignments and member records are maintained by the campus office to avoid duplicate records.",
    ],
  },
];

export function getStudentOrganization(slug: string): StudentOrganization | undefined {
  return studentOrganizations.find((org) => org.slug === slug);
}
