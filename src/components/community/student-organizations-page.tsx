import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Heart, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const groups = [
  { title: "Find Your Circle", description: "Meet people who share your interests and make campus feel like home.", Icon: Users },
  { title: "Follow Your Passions", description: "Explore clubs and activities that match what you love and what you want to learn.", Icon: Compass },
  { title: "Build New Skills", description: "Grow confidence, leadership, and teamwork through real involvement.", Icon: BookOpen },
  { title: "Create Lasting Memories", description: "Turn campus connections into experiences you’ll carry beyond graduation.", Icon: Heart },
];

export default function CommunityStudentOrganizationsPage() {
  return (
    <main>
      <section className="border-b border-border bg-background px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-pioneer-brand">Community</p>
          <h1 className="mt-3 mb-0 text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl">Student Organizations</h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Find your circle, follow your passions, and turn campus connections into lasting experiences.
          </p>
        </div>
      </section>
      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map(({ title, description, Icon }) => (
              <Card key={title} className="gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-pioneer-brand"><Icon aria-hidden="true" className="size-5" /></span>
                  <h2 className="mt-4 mb-0 text-lg font-semibold leading-snug text-pioneer-heading">{title}</h2>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8">
            <Badge variant="secondary" className="bg-success/15 text-green-text">Campus Life</Badge>
            <p className="mb-0 mt-3 text-sm text-pioneer-text">
              Looking for clubs and societies?{" "}
              <Link href="/campus-life/student-organizations" className="inline-flex items-center gap-1 font-semibold text-pioneer-brand no-underline">
                Explore student organizations <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
