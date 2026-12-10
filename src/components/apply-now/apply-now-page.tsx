"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Clock3, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const programmes = ["Diploma in Professional Modeling", "HND in Cyber security", "HND in Business Management"];

function Countdown() {
  // Set a default upcoming intake/registration date (can be changed).
  const target = useMemo(() => new Date("2026-12-31T00:00:00").getTime(), []);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, (now ?? target) - target);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const items = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4 text-center">
          <p className="m-0 text-3xl font-bold tabular-nums leading-none text-primary-foreground">
            {String(item.value).padStart(2, "0")}
          </p>
          <p className="m-0 mt-2 text-xs font-medium uppercase tracking-[0.12em] text-primary-foreground/75">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

function FieldLabel({ children, required = false }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="mb-1.5 block text-sm font-medium text-pioneer-heading">
      {children} {required && <span className="text-destructive">*</span>}
    </label>
  );
}

function TextField({
  label,
  required,
  type = "text",
  placeholder,
  name,
}: {
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  name?: string;
}) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>
      <Input type={type} name={name} placeholder={placeholder} required={required} className="bg-background" />
    </div>
  );
}

function SelectField({
  label,
  required,
  name,
  options,
  placeholder = "Select",
}: {
  label: string;
  required?: boolean;
  name?: string;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function ApplyNowPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const sources = formData.getAll("source").map(String);

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source: sources }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error || "Could not submit your application. Please try again.");
        return;
      }

      setStatus("success");
      setMessage("Thank you. Your application has been submitted.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Could not submit your application. Please try again.");
    }
  }

  return (
    <main>
      <section className="bg-primary px-4 py-12 text-primary-foreground sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground">Apply Now</Badge>
            <h1 className="mt-5 mb-0 text-4xl font-bold leading-[1.06] text-balance sm:text-6xl">
              Start Your Journey at Pioneer
            </h1>
            <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
              Complete your registration and take the next step toward your future.
            </p>

            <div className="mt-8 space-y-3">
              <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">Available Programmes</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {programmes.map((programme) => (
                  <li key={programme} className="flex items-center gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/10 px-4 py-3">
                    <GraduationCap aria-hidden="true" className="size-5 shrink-0 text-primary-foreground/90" />
                    <span className="text-sm font-medium">{programme}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="m-0 mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">Registration Countdown</p>
            <Countdown />
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4">
              <Clock3 aria-hidden="true" className="size-5 shrink-0" />
              <p className="m-0 text-sm text-primary-foreground/90">Register now and secure your place.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <p className="home-kicker m-0 mb-3">Register Now</p>
            <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">Application Form</h2>
            <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
              Fill in your details below. Our admissions team will guide you through the next steps.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <h3 className="m-0 text-xl font-semibold text-pioneer-heading">General Details</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <TextField label="First Name" required name="firstName" />
                  <TextField label="Middle Name" name="middleName" />
                  <TextField label="Last Name" required name="lastName" />
                  <TextField label="Date of Birth" required type="date" name="dob" />
                  <SelectField label="Occupation" required name="occupation" options={["Student", "Employed", "Entrepreneur"]} />
                  <SelectField label="Gender" required name="gender" options={["Female", "Male", "Other"]} />
                  <SelectField label="Marital Status" required name="maritalStatus" options={["Married", "Single"]} />
                  <TextField label="Email" required type="email" name="email" placeholder="you@example.com" />
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <TextField label="Address Line 1" name="address1" />
                  </div>
                  <TextField label="City" name="city" />
                  <TextField label="State / Province / Region" name="state" />
                  <TextField label="Postal Code" name="postalCode" />
                  <TextField label="Country" name="country" />
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <h3 className="m-0 text-xl font-semibold text-pioneer-heading">Parent Details</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <TextField label="Parent Name" required name="parentName" />
                  <TextField label="Parent Number" required name="parentNumber" type="tel" />
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <h3 className="m-0 text-xl font-semibold text-pioneer-heading">Educational Qualification</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <TextField label="School" name="school" />
                  <SelectField label="O/L Examination Year" name="olYear" options={["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "Other"]} />
                  <SelectField label="A/L Examination Year" name="alYear" options={["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "Other"]} />
                  <TextField label="Qualification" name="qualification" />
                  <TextField label="Year of Completion" name="completionYear" />
                  <TextField label="Result" name="result" />
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <h3 className="m-0 text-xl font-semibold text-pioneer-heading">Employment Details</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <TextField label="Employer Name" name="employerName" />
                  <TextField label="Designation" name="designation" />
                  <TextField label="From Date" name="fromDate" type="date" />
                  <TextField label="To Date" name="toDate" type="date" />
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <h3 className="m-0 text-xl font-semibold text-pioneer-heading">How did you know about Pioneer Education?</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {["Friends", "Social Media", "Radio Advertisement", "Newspaper", "Expo", "E-Mail", "Agents", "Web", "Other"].map((item) => (
                    <label key={item} className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-pioneer-text">
                      <input type="checkbox" name="source" value={item} className="size-4 accent-primary" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <h3 className="m-0 text-xl font-semibold text-pioneer-heading">Declaration</h3>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-pioneer-text">
                  <p className="m-0">- I confirm that the information given by me in this application form is true.</p>
                  <p className="m-0">
                    - I further hereby confirm that I have completely read and understood all information stated in the Guidelines for assignments, Project Reports and Thesis of Pioneer Education and will adhere by the stated conditions of the guideline and that Pioneer Education is not responsible for any circumstance I experience as a result of failure to follow the guidelines.
                  </p>
                </div>

                <label className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm text-pioneer-text">
                  <input type="checkbox" required name="declarationAccepted" value="yes" className="mt-0.5 size-4 accent-primary" />
                  <span>I agree to the declaration above. <span className="text-destructive">*</span></span>
                </label>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <TextField label="Name" required name="declarationName" />
                  <TextField label="Date / Time" required name="declarationDate" type="datetime-local" />
                </div>

                {message ? (
                  <p
                    role="status"
                    className={`m-0 mt-6 rounded-lg px-3 py-2 text-sm ${
                      status === "success"
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {message}
                  </p>
                ) : null}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button type="submit" className="min-w-40" disabled={status === "submitting"}>
                    {status === "submitting" ? "Submitting..." : "Submit"}
                  </Button>
                  <p className="m-0 inline-flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle2 aria-hidden="true" className="size-4 text-success" />
                    Your details will be reviewed by our admissions team.
                  </p>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </section>
    </main>
  );
}