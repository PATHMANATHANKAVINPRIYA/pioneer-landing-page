import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const progressSteps = [
  { period: "1–5 months", title: "Japan Language Studies", note: "Build your Japanese language foundation." },
  { period: "6th month", title: "JFT Exam – Pass", note: "Prepare for and complete the JFT exam." },
  { period: "7–8 months", title: "Skill Training Program", note: "Develop practical skills for your next step." },
  { period: "9th month", title: "Interview", note: "Get ready for interviews and opportunities." },
  { period: "10th month", title: "Placement / VISA", note: "Move forward with placement and visa support." },
];

const entryRequirements = [
  "Working experience",
  "Age 20+ in the year of registration",
  "GCSE Advanced Level",
  "We will accept every application on its own terms even if you don’t meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for program entry.",
];

export default function JapanJftSswPage() {
  return (
    <main>
      <section className="bg-primary px-4 py-12 text-primary-foreground sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="mt-6 bg-primary-foreground/15 text-primary-foreground">
            JAPAN - JFT SSW Exam
          </Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-balance sm:text-6xl">
            Our mission is to help you achieve your Japan dream!
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
            Pioneer specializes in Japanese language education, facilitating and providing job opportunities for Sri Lankans in Japan, and consultancy in studying, working, and living in Japan.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="jft-overview-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="home-kicker m-0 mb-3">Course Overview</p>
            <h2 id="jft-overview-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              A clear pathway to your Japan goal
            </h2>
            <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
              We have a sophisticated digital platform for Japanese language education programmes focused on JLPT, NAT, JFT, and SSW exams.
            </p>

            <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Entry Requirements</p>
                <ul className="m-0 mt-4 space-y-3 p-0 list-none">
                  {entryRequirements.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div>
            <p className="home-kicker m-0 mb-3">Progress</p>
            <h3 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Your Pathway to Japan</h3>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              A clear step-by-step journey from language learning to placement and visa support.
            </p>

            <div className="mt-6 space-y-4">
              {progressSteps.map((step, index) => {
                const value = ((index + 1) / progressSteps.length) * 100;
                return (
                  <Card key={step.title} className="gap-0 border-pioneer-border py-0 shadow-sm">
                    <CardContent className="p-5">
                      <div className="flex gap-4">
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                          {index + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="m-0 text-base font-semibold text-pioneer-heading">{step.title}</p>
                            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-pioneer-text">
                              <Clock3 aria-hidden="true" className="size-3" />
                              {step.period}
                            </span>
                          </div>
                          <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">{step.note}</p>
                          <div className="mt-4">
                            <Progress value={value} aria-label={`${step.title} progress`} />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
