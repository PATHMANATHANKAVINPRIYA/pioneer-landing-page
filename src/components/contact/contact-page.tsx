"use client";

import { useRef, useState } from "react";
import { ArrowRight, Clock3, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FormField, fieldA11y } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { SimpleSelect } from "@/components/ui/simple-select";
import { Textarea } from "@/components/ui/textarea";
import { focusFirstError, validateAndSubmit } from "@/lib/submit-form";
import { CONTACT_INQUIRY_TYPES, contactSchema, type FieldErrors } from "@/lib/validations";

const branches = [
  {
    name: "Kandy (Main Campus)",
    status: "Main Campus",
    description:
      "Our main campus in Kandy, offering programmes and student support in a vibrant learning environment.",
    address: "333/1 William Gopallawa Mawatha, Kandy, Sri Lanka",
    phone: "+94 77 778 4784",
    phoneHref: "tel:+94777784784",
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=333%2F1+William+Gopallawa+Mawatha%2C+Kandy%2C+Sri+Lanka",
  },
  {
    name: "Hatton Branch",
    status: "Now Open",
    description:
      "Now open in Hatton with physical classes and diploma programmes. Applications are now open.",
    address: "No. 86/14, Dunbar Road, Hatton",
    phone: "077 2020 504",
    phoneHref: "tel:+94772020504",
    mapHref: "https://www.google.com/maps/search/?api=1&query=No.+86%2F14%2C+Dunbar+Road%2C+Hatton",
  },
] as const;

type FormState = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  businessType: string;
  inquiry: string;
};

const initialForm: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  businessType: "",
  inquiry: "",
};

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function setField(name: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function updateField(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setField(e.target.name as keyof FormState, e.target.value);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await validateAndSubmit(
      contactSchema,
      form,
      "/api/contact",
      "Could not send your message. Please try again."
    );
    setIsSubmitting(false);

    if (!result.ok) {
      setErrors(result.fieldErrors);
      focusFirstError(formRef.current, result.fieldErrors);
      toast.error(result.message);
      return;
    }

    toast.success("Your message has been sent. We'll get back to you soon.");
    setErrors({});
    setForm(initialForm);
  }

  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">Contact Us</Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl">
            Get in Touch
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Have a question or need more information? We&apos;re here to help. Reach out to Pioneer International Campus and our team will get back to you.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16">
        <div id="branches" className="mx-auto mt-0 max-w-7xl scroll-mt-[7.25rem]">
          <div className="max-w-2xl">
            <p className="home-kicker m-0 mb-3">Branch Network</p>
            <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-3xl">
              Our Branch Network
            </h2>
            <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
              Visit our main campus in Kandy or our Hatton branch.
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {branches.map((branch) => (
              <Card key={branch.name} className="gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="flex h-full flex-col p-6">
                  <Badge
                    variant="secondary"
                    className={branch.status === "Main Campus" ? "w-fit bg-primary/10 text-pioneer-brand" : "w-fit bg-success/15 text-green-text"}
                  >
                    {branch.status}
                  </Badge>
                  <h3 className="mt-4 mb-0 text-xl font-bold text-pioneer-heading">{branch.name}</h3>
                  <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty">{branch.description}</p>

                  <div className="mt-5 space-y-3 text-sm text-pioneer-text">
                    <p className="m-0 flex items-start gap-3">
                      <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                      <span>{branch.address}</span>
                    </p>
                    <p className="m-0 flex items-center gap-3">
                      <Phone aria-hidden="true" className="size-4 shrink-0 text-pioneer-brand" />
                      <a href={branch.phoneHref} className="text-pioneer-text no-underline hover:text-pioneer-brand">
                        {branch.phone}
                      </a>
                    </p>
                  </div>

                  <div className="mt-6">
                    <a
                      href={branch.mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline hover:underline"
                    >
                      Get directions
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                    <MapPin aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Address</h2>
                    <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                      333/1 William Gopallawa Mawatha, Kandy, Sri Lanka
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                    <Phone aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Contact Info</h2>
                    <div className="mt-2 space-y-1.5 text-sm text-pioneer-text">
                      <p className="m-0">
                        Mobile:{" "}
                        <a href="tel:+94778822799" className="text-pioneer-brand no-underline hover:underline">
                          (+94) - 77 88 22 7 99
                        </a>
                      </p>
                      <p className="m-0">
                        Hotline:{" "}
                        <a href="tel:+94817221213" className="text-pioneer-brand no-underline hover:underline">
                          (+94) - 81 7 22 12 13
                        </a>
                      </p>
                      <p className="m-0">
                        Mail:{" "}
                        <a href="mailto:info@pioneereducations.com" className="text-pioneer-brand no-underline hover:underline">
                          info@pioneereducations.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                    <Clock3 aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Work Hours</h2>
                    <div className="mt-2 space-y-1.5 text-sm text-pioneer-text">
                      <p className="m-0">Monday – Friday: 8:30 AM – 5:30 PM</p>
                      <p className="m-0">Saturday &amp; Sunday: 8:30 AM – 5:30 PM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border bg-muted py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-success/15 text-green-text">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Send us a message</h2>
                    <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                      Fill out the form and we&apos;ll get back to you as soon as possible.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <h2 className="m-0 text-2xl font-bold text-pioneer-heading">Contact Form</h2>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                Please provide your details and inquiry below.
              </p>

              <form ref={formRef} className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField id="firstName" label="First name" required error={errors.firstName}>
                    <Input {...fieldA11y("firstName", errors.firstName)} name="firstName" autoComplete="given-name" placeholder="First name" className="h-10 bg-background" value={form.firstName} onChange={updateField} />
                  </FormField>
                  <FormField id="lastName" label="Last name" required error={errors.lastName}>
                    <Input {...fieldA11y("lastName", errors.lastName)} name="lastName" autoComplete="family-name" placeholder="Last name" className="h-10 bg-background" value={form.lastName} onChange={updateField} />
                  </FormField>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField id="phone" label="Phone number" required error={errors.phone}>
                    <Input {...fieldA11y("phone", errors.phone)} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" className="h-10 bg-background" value={form.phone} onChange={updateField} />
                  </FormField>
                  <FormField id="email" label="Email" required error={errors.email}>
                    <Input {...fieldA11y("email", errors.email)} name="email" type="email" autoComplete="email" placeholder="you@example.com" className="h-10 bg-background" value={form.email} onChange={updateField} />
                  </FormField>
                </div>

                <FormField id="businessType" label="Inquiry type" required error={errors.businessType}>
                  <SimpleSelect
                    id="businessType"
                    name="businessType"
                    value={form.businessType}
                    onValueChange={(value) => setField("businessType", value)}
                    options={CONTACT_INQUIRY_TYPES}
                    placeholder="Please select"
                    error={errors.businessType}
                  />
                </FormField>

                <FormField id="inquiry" label="Inquiry details" required error={errors.inquiry} hint="Tell us what you'd like to know — at least 10 characters.">
                  <Textarea {...fieldA11y("inquiry", errors.inquiry, true)} name="inquiry" rows={5} placeholder="How can we help you?" className="min-h-32 bg-background" value={form.inquiry} onChange={updateField} />
                </FormField>

                <Button type="submit" size="lg" className="h-11 min-w-40" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Send aria-hidden="true" />}
                  {isSubmitting ? "Sending…" : "Send message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mx-auto mt-8 max-w-7xl">
          <Card className="gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-0">
              <div className="border-b border-pioneer-border px-6 py-4">
                <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Location</h2>
                <p className="mb-0 mt-1 text-sm text-pioneer-text">333/1 William Gopallawa Mawatha, Kandy, Sri Lanka</p>
              </div>
              <div className="relative aspect-[16/9] w-full bg-muted sm:aspect-[21/9]">
                <iframe
                  title="Pioneer International Campus location"
                  src="https://www.google.com/maps?q=333%2F1+William+Gopallawa+Mawatha,+Kandy,+Sri+Lanka&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}