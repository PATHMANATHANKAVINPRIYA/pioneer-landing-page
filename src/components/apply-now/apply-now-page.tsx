"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock3, GraduationCap, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField, fieldA11y } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SimpleSelect } from "@/components/ui/simple-select";
import { focusFirstError, validateAndSubmit } from "@/lib/submit-form";
import {
  APPLY_GENDERS,
  APPLY_MARITAL_STATUSES,
  APPLY_OCCUPATIONS,
  APPLY_SOURCES,
  applySchema,
  type FieldErrors,
} from "@/lib/validations";

const programmes = ["Diploma in Professional Modeling", "HND in Cyber Security", "HND in Business Management"];

// Next registration deadline shown in the countdown.
const REGISTRATION_DEADLINE = "2026-12-31T23:59:59+05:30";

const CURRENT_YEAR = new Date().getFullYear();
const EXAM_YEARS = [...Array.from({ length: 15 }, (_, i) => String(CURRENT_YEAR - i)), "Other"];

type TextKey =
  | "firstName"
  | "middleName"
  | "lastName"
  | "dob"
  | "occupation"
  | "gender"
  | "maritalStatus"
  | "email"
  | "address1"
  | "city"
  | "state"
  | "postalCode"
  | "country"
  | "parentName"
  | "parentNumber"
  | "school"
  | "olYear"
  | "alYear"
  | "qualification"
  | "completionYear"
  | "result"
  | "employerName"
  | "designation"
  | "fromDate"
  | "toDate"
  | "declarationName"
  | "declarationDate";

type ApplyForm = Record<TextKey, string> & { source: string[]; declarationAccepted: boolean };

const initialForm: ApplyForm = {
  firstName: "",
  middleName: "",
  lastName: "",
  dob: "",
  occupation: "",
  gender: "",
  maritalStatus: "",
  email: "",
  address1: "",
  city: "",
  state: "",
  postalCode: "",
  country: "Sri Lanka",
  parentName: "",
  parentNumber: "",
  school: "",
  olYear: "",
  alYear: "",
  qualification: "",
  completionYear: "",
  result: "",
  employerName: "",
  designation: "",
  fromDate: "",
  toDate: "",
  source: [],
  declarationAccepted: false,
  declarationName: "",
  declarationDate: "",
};

function Countdown() {
  const target = Date.parse(REGISTRATION_DEADLINE);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = now === null ? 0 : Math.max(0, target - now);
  const totalSeconds = Math.floor(diff / 1000);
  const items = [
    { label: "Days", value: Math.floor(totalSeconds / 86400) },
    { label: "Hours", value: Math.floor((totalSeconds % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((totalSeconds % 3600) / 60) },
    { label: "Seconds", value: totalSeconds % 60 },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="timer" aria-live="off">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-sm">
          <p className="m-0 text-3xl font-bold tabular-nums leading-none text-white">
            {now === null ? "--" : String(item.value).padStart(2, "0")}
          </p>
          <p className="m-0 mt-2 text-xs font-medium uppercase tracking-[0.12em] text-white/75">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
      <CardContent className="p-6 sm:p-8">
        <h3 className="m-0 text-xl font-semibold text-pioneer-heading">{title}</h3>
        {description && <p className="mb-0 mt-1.5 text-sm text-muted-foreground">{description}</p>}
        <div className="mt-6">{children}</div>
      </CardContent>
    </Card>
  );
}

export default function ApplyNowPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<ApplyForm>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function clearError(name: string) {
    if (errors[name]) setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function setField<K extends keyof ApplyForm>(name: K, value: ApplyForm[K]) {
    setForm((prev) => ({ ...prev, [name]: value }));
    clearError(name);
  }

  function toggleSource(item: string, checked: boolean) {
    setForm((prev) => ({
      ...prev,
      source: checked ? [...prev.source, item] : prev.source.filter((s) => s !== item),
    }));
  }

  function text(name: TextKey, label: string, options: { required?: boolean; type?: string; placeholder?: string; autoComplete?: string; className?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"] } = {}) {
    const { required, type = "text", placeholder, autoComplete, className, inputMode } = options;
    return (
      <FormField id={name} label={label} required={required} error={errors[name]} className={className}>
        <Input
          {...fieldA11y(name, errors[name])}
          name={name}
          type={type}
          inputMode={inputMode}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="h-10 bg-background"
          value={form[name]}
          onChange={(e) => setField(name, e.target.value)}
        />
      </FormField>
    );
  }

  function select(name: TextKey, label: string, options: readonly string[], required = false) {
    return (
      <FormField id={name} label={label} required={required} error={errors[name]}>
        <SimpleSelect
          id={name}
          name={name}
          value={form[name]}
          onValueChange={(value) => setField(name, value)}
          options={options}
          placeholder="Select"
          error={errors[name]}
        />
      </FormField>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await validateAndSubmit(
      applySchema,
      form,
      "/api/apply",
      "Could not submit your application. Please try again."
    );
    setIsSubmitting(false);

    if (!result.ok) {
      setErrors(result.fieldErrors);
      focusFirstError(formRef.current, result.fieldErrors);
      toast.error(result.message);
      return;
    }

    toast.success("Your application has been submitted. Our admissions team will contact you soon.");
    setErrors({});
    setForm(initialForm);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main id="main-content">
      <section className="bg-brand-surface px-4 py-12 text-white sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <Badge variant="secondary" className="border-white/20 bg-white/15 text-white">Apply Now</Badge>
            <h1 className="mb-0 mt-5 text-4xl font-bold leading-[1.06] text-balance sm:text-6xl">
              Start your journey at Pioneer
            </h1>
            <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-white/85 text-pretty sm:text-lg">
              Complete your registration and take the next step toward your future.
            </p>

            <div className="mt-8 space-y-3">
              <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-white/75">Available programmes</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {programmes.map((programme) => (
                  <li key={programme} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                    <GraduationCap aria-hidden="true" className="size-5 shrink-0 text-green-text" />
                    <span className="text-sm font-medium">{programme}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="m-0 mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/75">Registration closes in</p>
            <Countdown />
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
              <Clock3 aria-hidden="true" className="size-5 shrink-0 text-green-text" />
              <p className="m-0 text-sm text-white/90">Register now and secure your place for the next intake.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <p className="home-kicker m-0 mb-3">Register now</p>
            <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">Application form</h2>
            <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
              Fill in your details below. Fields marked <span className="text-destructive">*</span> are required. Our admissions team will guide you through the next steps.
            </p>
          </div>

          <form ref={formRef} className="space-y-6" onSubmit={handleSubmit} noValidate>
            <Section title="General details">
              <div className="grid gap-5 sm:grid-cols-2">
                {text("firstName", "First name", { required: true, autoComplete: "given-name" })}
                {text("middleName", "Middle name", { autoComplete: "additional-name" })}
                {text("lastName", "Last name", { required: true, autoComplete: "family-name" })}
                {text("dob", "Date of birth", { required: true, type: "date", autoComplete: "bday" })}
                {select("occupation", "Occupation", APPLY_OCCUPATIONS, true)}
                {select("gender", "Gender", APPLY_GENDERS, true)}
                {select("maritalStatus", "Marital status", APPLY_MARITAL_STATUSES, true)}
                {text("email", "Email", { required: true, type: "email", placeholder: "you@example.com", autoComplete: "email" })}
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {text("address1", "Address", { autoComplete: "street-address", className: "sm:col-span-2" })}
                {text("city", "City", { autoComplete: "address-level2" })}
                {text("state", "State / Province / Region", { autoComplete: "address-level1" })}
                {text("postalCode", "Postal code", { autoComplete: "postal-code" })}
                {text("country", "Country", { autoComplete: "country-name" })}
              </div>
            </Section>

            <Section title="Parent / guardian details">
              <div className="grid gap-5 sm:grid-cols-2">
                {text("parentName", "Parent name", { required: true })}
                {text("parentNumber", "Parent phone number", { required: true, type: "tel", inputMode: "tel", placeholder: "077 123 4567" })}
              </div>
            </Section>

            <Section title="Educational qualifications">
              <div className="grid gap-5 sm:grid-cols-2">
                {text("school", "School")}
                {select("olYear", "O/L examination year", EXAM_YEARS)}
                {select("alYear", "A/L examination year", EXAM_YEARS)}
                {text("qualification", "Highest qualification")}
                {text("completionYear", "Year of completion", { inputMode: "numeric", placeholder: "e.g. 2024" })}
                {text("result", "Result")}
              </div>
            </Section>

            <Section title="Employment details" description="Only if you are currently or were previously employed.">
              <div className="grid gap-5 sm:grid-cols-2">
                {text("employerName", "Employer name", { autoComplete: "organization" })}
                {text("designation", "Designation", { autoComplete: "organization-title" })}
                {text("fromDate", "From", { type: "date" })}
                {text("toDate", "To", { type: "date" })}
              </div>
            </Section>

            <Section title="How did you hear about Pioneer?" description="Select all that apply.">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {APPLY_SOURCES.map((item) => {
                  const id = `source-${item.toLowerCase().replace(/[^a-z]+/g, "-")}`;
                  const checked = form.source.includes(item);
                  return (
                    <Label
                      key={item}
                      htmlFor={id}
                      className="cursor-pointer gap-3 rounded-lg border border-border bg-background px-3 py-3 font-normal text-pioneer-text transition-colors hover:bg-accent has-data-checked:border-primary/40 has-data-checked:bg-accent"
                    >
                      <Checkbox id={id} checked={checked} onCheckedChange={(value) => toggleSource(item, value === true)} />
                      {item}
                    </Label>
                  );
                })}
              </div>
            </Section>

            <Section title="Declaration">
              <ul className="m-0 space-y-3 pl-5 text-sm leading-relaxed text-pioneer-text">
                <li>I confirm that the information given by me in this application form is true.</li>
                <li>
                  I have read and understood the Guidelines for Assignments, Project Reports and Thesis of Pioneer Education, will follow them, and accept that Pioneer Education is not responsible for any consequence of failing to follow them.
                </li>
              </ul>

              <div className="mt-5">
                <Label
                  htmlFor="declarationAccepted"
                  className="cursor-pointer items-start gap-3 rounded-xl border border-border bg-muted/50 p-4 font-normal leading-relaxed text-pioneer-text data-[invalid=true]:border-destructive"
                  data-invalid={errors.declarationAccepted ? "true" : undefined}
                >
                  <Checkbox
                    id="declarationAccepted"
                    className="mt-0.5"
                    checked={form.declarationAccepted}
                    onCheckedChange={(value) => setField("declarationAccepted", value === true)}
                    aria-invalid={errors.declarationAccepted ? true : undefined}
                    aria-describedby={errors.declarationAccepted ? "declarationAccepted-error" : undefined}
                  />
                  <span>
                    I agree to the declaration above. <span className="text-destructive" aria-hidden="true">*</span>
                  </span>
                </Label>
                {errors.declarationAccepted && (
                  <p id="declarationAccepted-error" role="alert" className="m-0 mt-2 text-xs font-medium text-destructive">
                    {errors.declarationAccepted}
                  </p>
                )}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {text("declarationName", "Full name", { required: true, autoComplete: "name" })}
                {text("declarationDate", "Date", { required: true, type: "date" })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" className="h-11 min-w-44" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Send aria-hidden="true" />}
                  {isSubmitting ? "Submitting…" : "Submit application"}
                </Button>
                <p className="m-0 inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 aria-hidden="true" className="size-4 text-green-text" />
                  Your details will be reviewed by our admissions team.
                </p>
              </div>
            </Section>
          </form>
        </div>
      </section>
    </main>
  );
}
