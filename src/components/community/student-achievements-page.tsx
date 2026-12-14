import { Award, Medal, Star, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  { title: "Academic Excellence", description: "Recognising students who demonstrate dedication, growth, and outstanding academic performance.", Icon: Award },
  { title: "Leadership & Initiative", description: "Celebrating students who lead with confidence and make a positive impact in the community.", Icon: Star },
  { title: "Professional Progress", description: "Highlighting milestones that reflect real-world skills, ambition, and career readiness.", Icon: Trophy },
  { title: "Community Contribution", description: "Appreciating the effort and spirit students bring to campus life and beyond.", Icon: Medal },
];

export default function StudentAchievementsPage() {
  return (
    <main id="main-content">
      <section className="border-b border-border bg-background px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-pioneer-brand">Community</p>
              <h1 className="mt-3 mb-0 text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl">Student Achievements</h1>
              <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
                Celebrating the talent, dedication, and achievements that set our students apart.
              </p>
            </div>
            <Badge variant="secondary" className="w-fit bg-success/15 text-green-text">Pioneer Pride</Badge>
          </div>
        </div>
      </section>
      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ title, description, Icon }) => (
            <Card key={title} className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-pioneer-brand"><Icon aria-hidden="true" className="size-5" /></span>
                <h2 className="mt-4 mb-0 text-lg font-semibold leading-snug text-pioneer-heading">{title}</h2>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
