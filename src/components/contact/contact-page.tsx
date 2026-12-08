"use client";

import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const businessTypes = [
  "Student Inquiry",
  "Course Information",
  "Admissions",
  "Corporate Partnership",
  "Other",
];

export default function ContactPage() {
  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-success">Contact Us</Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl">
            Get in Touch
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Have a question or need more information? We’re here to help. Reach out to Pioneer International Campus and our team will get back to you.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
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
                      02 Mulgampola Road, Kandy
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
                      <p className="m-0">Monday - Friday: 08:30 - 05:30</p>
                      <p className="m-0">Sunday &amp; Saturday: 08:30 - 05:30</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border bg-muted py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Send us a message</h2>
                    <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                      Fill out the form and we’ll get back to you as soon as possible.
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

              <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-pioneer-heading">
                      First Name <span className="text-destructive">*</span>
                    </label>
                    <Input name="firstName" required placeholder="First" className="bg-background" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-pioneer-heading">
                      Last Name <span className="text-destructive">*</span>
                    </label>
                    <Input name="lastName" required placeholder="Last" className="bg-background" />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-pioneer-heading">
                    Phone Number <span className="text-destructive">*</span>
                  </label>
                  <Input name="phone" type="tel" required placeholder="071 234 5678" className="bg-background" />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-pioneer-heading">
                    Work Email <span className="text-destructive">*</span>
                  </label>
                  <Input name="email" type="email" required placeholder="you@example.com" className="bg-background" />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-pioneer-heading">
                    Business Type <span className="text-destructive">*</span>
                  </label>
                  <select
                    name="businessType"
                    required
                    defaultValue=""
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <option value="" disabled>Please Select</option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-pioneer-heading">
                    Inquiry Details <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    name="inquiry"
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  />
                </div>

                <Button type="submit" className="min-w-36">Submit</Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mx-auto mt-8 max-w-7xl">
          <Card className="gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-0">
              <div className="border-b border-pioneer-border px-6 py-4">
                <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Location</h2>
                <p className="mb-0 mt-1 text-sm text-pioneer-text">02 Mulgampola Road, Kandy</p>
              </div>
              <div className="relative aspect-[16/9] w-full bg-muted sm:aspect-[21/9]">
                <iframe
                  title="Pioneer International Campus location"
                  src="https://www.google.com/maps?q=02+Mulgampola+Road,+Kandy,+Sri+Lanka&output=embed"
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
