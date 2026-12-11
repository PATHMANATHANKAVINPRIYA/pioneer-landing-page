"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { GraduationCap, MapPin, Search, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type Member = {
  name: string;
  id: string;
  location: string;
  role: string;
  programme: string;
};

type Faculty = {
  name: string;
  memberCount?: string;
  description?: string;
  image?: string;
  members?: Member[];
};

const stats = [
  { value: "2,500+", label: "Active Members" },
  { value: "25+", label: "Communities" },
  { value: "150+", label: "Clubs & Groups" },
  { value: "1,200+", label: "Annual Events" },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80";
const BUSINESS_IMAGE =
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80";
const COMPUTING_IMAGE =
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80";
const EDUCATION_IMAGE =
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80";
const LANGUAGES_IMAGE =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80";
const SCIENCE_IMAGE =
  "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80";

const people: Array<{ name: string; id: string }> = [
  { name: "Mohammad Rauf", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Ahammed M.", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Chandi Malwis", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Puwana", id: "KAN/FB-MASTERS/0001/26.1" },
  { name: "Chamil T. Gamage", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Pandula Hasitha", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Lasanthi Bandara", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Sawani Ranasinghe", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Sachin Samalka", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Akeetha Hansini", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Dilip Liyanaarachchi", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "Yasiru D. Fernando", id: "KAN/FB-MASTERS/0001/25.1" },
  { name: "C. C. B. Gamage", id: "KAN/FB-MASTERS/0001/25.1" },
];

const businessMembers: Member[] = people.map((person) => ({
  ...person,
  location: "Kandy Campus",
  role: "MBA Student",
  programme: "City University Malaysia — Master of Business Administration",
}));

const faculties: Faculty[] = [
  {
    name: "Faculty of Business",
    memberCount: "250+ members",
    description:
      "A dynamic community of future entrepreneurs, business leaders, consultants, and finance professionals, driven by innovation, industry collaboration, case competitions, and startup opportunities.",
    image: BUSINESS_IMAGE,
    members: businessMembers,
  },
  {
    name: "Faculty of Computing",
    memberCount: "Growing community",
    description:
      "A collaborative space for future developers, IT professionals, and digital innovators to learn, build, and solve real-world problems through technology.",
    image: COMPUTING_IMAGE,
    members: [],
  },
  {
    name: "Faculty of Education",
    memberCount: "Growing community",
    description:
      "A supportive community for aspiring educators and mentors, focused on inspiring learning, leadership, and positive impact in classrooms and communities.",
    image: EDUCATION_IMAGE,
    members: [],
  },
  {
    name: "Faculty of Languages",
    memberCount: "Growing community",
    description:
      "A vibrant community for language learners and communicators, building confidence, cultural understanding, and global connections through language.",
    image: LANGUAGES_IMAGE,
    members: [],
  },
  {
    name: "Faculty of Science",
    memberCount: "Growing community",
    description:
      "A curious and driven community exploring science, discovery, and practical knowledge to understand the world and shape a better future.",
    image: SCIENCE_IMAGE,
    members: [],
  },
];

const avatarStyles = ["bg-primary/10 text-pioneer-brand", "bg-success/10 text-green-text"];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function FacultyPanel({ faculty }: { faculty: Faculty }) {
  const [query, setQuery] = useState("");
  const members = useMemo(() => faculty.members ?? [], [faculty.members]);

  const visibleMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter((member) =>
      `${member.name} ${member.id} ${member.location} ${member.role}`.toLowerCase().includes(q),
    );
  }, [members, query]);

  if (!faculty.description) {
    return (
      <Card className="gap-0 border-dashed border-pioneer-border bg-card py-0 shadow-sm">
        <CardContent className="flex min-h-52 flex-col items-start justify-center p-6 sm:p-8">
          <Badge variant="secondary" className="bg-muted text-pioneer-text">
            {faculty.name}
          </Badge>
          <h3 className="mt-4 mb-0 text-xl font-semibold leading-snug text-pioneer-heading">
            Community details coming soon
          </h3>
          <p className="mb-0 mt-3 max-w-2xl text-sm leading-relaxed text-pioneer-text text-pretty">
            We’re building this space to highlight members, activities, and opportunities from the {faculty.name}.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <Card className="gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-64 bg-muted">
            {faculty.image && (
              <Image
                src={faculty.image}
                alt={`${faculty.name} students collaborating`}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            )}
          </div>

          <CardContent className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="bg-success/15 text-green-text">
                {faculty.name}
              </Badge>
              {faculty.memberCount && (
                <span className="text-sm font-semibold text-pioneer-brand">{faculty.memberCount}</span>
              )}
            </div>

            <h3 className="mt-5 mb-0 text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-3xl">
              A community built for growth
            </h3>
            <p className="mb-0 mt-4 max-w-2xl text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
              {faculty.description}
            </p>
          </CardContent>
        </div>
      </Card>

      <div>
        <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                <Users aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Featured Members</p>
                <h3 className="m-0 mt-1 text-2xl font-bold leading-tight text-pioneer-heading">Meet the community</h3>
              </div>
            </div>
          </div>

          {members.length > 0 && (
            <div className="relative w-full sm:max-w-xs">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search members..."
                aria-label="Search members"
                className="bg-card pl-9"
              />
            </div>
          )}
        </div>

        {members.length === 0 ? (
          <Card className="mt-5 gap-0 border-dashed border-pioneer-border py-0 shadow-none">
            <CardContent className="p-8 text-center">
              <p className="m-0 text-sm font-medium text-pioneer-heading">Featured members coming soon</p>
              <p className="mb-0 mt-2 text-sm text-pioneer-text">
                Member profiles for the {faculty.name} will be added here.
              </p>
            </CardContent>
          </Card>
        ) : visibleMembers.length === 0 ? (
          <Card className="mt-5 gap-0 border-dashed border-pioneer-border py-0 shadow-none">
            <CardContent className="p-8 text-center">
              <p className="m-0 text-sm font-medium text-pioneer-heading">No members found</p>
              <p className="mb-0 mt-2 text-sm text-pioneer-text">
                No members match “{query}”. Try a different name or student ID.
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {visibleMembers.map((member, index) => (
                <li key={`${member.name}-${member.id}-${index}`}>
                  <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <CardContent className="flex h-full gap-4 p-5">
                      <div
                        className={cn(
                          "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                          avatarStyles[index % avatarStyles.length],
                        )}
                        aria-hidden="true"
                      >
                        {initials(member.name)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="m-0 truncate text-sm font-semibold text-pioneer-heading">{member.name}</p>
                            <p className="m-0 mt-1 text-xs font-medium text-pioneer-brand">{member.role}</p>
                          </div>
                          <Badge variant="secondary" className="shrink-0 bg-muted text-pioneer-text">
                            MBA
                          </Badge>
                        </div>

                        <p className="mb-0 mt-3 text-xs leading-relaxed text-pioneer-text text-pretty">
                          {member.programme}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <GraduationCap aria-hidden="true" className="size-3.5 shrink-0" />
                            <span className="break-all">{member.id}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                            {member.location}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>

            <p className="mb-0 mt-4 text-xs text-muted-foreground" aria-live="polite">
              Showing {visibleMembers.length} of {members.length} featured members
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default function CommunityOverviewPage() {
  return (
    <main>
      <section
        className="overflow-hidden bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-16"
        aria-labelledby="community-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <Badge variant="secondary" className="bg-success/15 text-green-text">
                Pioneer Community
              </Badge>
              <h1
                id="community-heading"
                className="mt-5 mb-0 max-w-3xl text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl"
              >
                Find Your Community
              </h1>
              <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
                Connect with inspiring people, explore new interests, and discover a community where you can learn, grow, and make a lasting impact.
              </p>

              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-pioneer-border bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:max-w-xl">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Users aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="m-0 text-sm font-semibold text-pioneer-heading">By The Numbers</p>
                  <p className="m-0 mt-1 text-sm leading-relaxed text-pioneer-text">
                    A growing community built on connection, creativity, and opportunity.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border bg-muted shadow-md">
                <Image
                  src={HERO_IMAGE}
                  alt="Students connecting and spending time together on campus"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 hidden rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lg sm:block">
                <p className="m-0 text-2xl font-bold leading-none">25+</p>
                <p className="m-0 mt-1 text-xs font-medium text-primary-foreground/85">Communities to explore</p>
              </div>
            </div>
          </div>

          <ul className="m-0 mt-10 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-4">
            {stats.map((item, index) => (
              <li key={item.label}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                  <CardContent className="p-5">
                    <span
                      className={cn(
                        "mb-4 block h-1 w-8 rounded-full",
                        index % 2 === 0 ? "bg-primary" : "bg-success",
                      )}
                      aria-hidden="true"
                    />
                    <p
                      className={cn(
                        "m-0 text-3xl font-bold leading-none",
                        index % 2 === 0 ? "text-pioneer-brand" : "text-green-text",
                      )}
                    >
                      {item.value}
                    </p>
                    <p className="m-0 mt-2 text-sm leading-snug text-pioneer-text">{item.label}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="faculties-heading">
        <div className="mx-auto max-w-7xl">
          <Tabs defaultValue={faculties[0].name} className="flex w-full flex-col gap-8">
            <div className="flex flex-col gap-6">
              <div className="max-w-2xl">
                <p className="home-kicker m-0 mb-3">Communities</p>
                <h2
                  id="faculties-heading"
                  className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
                >
                  Communities Across Every Faculty
                </h2>
                <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
                  Bringing diverse interests and talents together to build connections, creativity, and opportunity.
                </p>
              </div>

              <TabsList
                aria-label="Faculties"
                className="h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0"
              >
                {faculties.map((faculty) => (
                  <TabsTrigger
                    key={faculty.name}
                    value={faculty.name}
                    className="flex-none rounded-full border border-pioneer-border bg-card px-4 py-2 text-xs font-medium text-pioneer-text shadow-none data-active:border-primary data-active:bg-primary data-active:text-primary-foreground"
                  >
                    {faculty.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {faculties.map((faculty) => (
              <TabsContent key={faculty.name} value={faculty.name} className="mt-0 w-full min-w-0">
                <FacultyPanel faculty={faculty} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </main>
  );
}
