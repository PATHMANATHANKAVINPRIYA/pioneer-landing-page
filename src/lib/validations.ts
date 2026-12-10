import { z } from "zod";

/**
 * Shared form schemas. Each one is used twice: in the browser to show
 * field errors before submitting, and in the matching API route so the
 * server never trusts the client.
 */

const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;
const NAME_PATTERN = /^[\p{L}\p{M}\s.'-]+$/u;

const name = (label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .max(100, `${label} must be 100 characters or fewer.`)
    .regex(NAME_PATTERN, `${label} can only contain letters, spaces, apostrophes, dots and hyphens.`);

const email = z
  .string({ error: "Email is required." })
  .trim()
  .min(1, "Email is required.")
  .max(254, "Email is too long.")
  .pipe(z.email("Please enter a valid email address."));

const phone = (label = "Phone number") =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .regex(PHONE_PATTERN, `Please enter a valid ${label.toLowerCase()}, e.g. 077 123 4567.`);

const optionalText = (max = 200) =>
  z.string().trim().max(max, `Must be ${max} characters or fewer.`).optional().default("");

const requiredChoice = (label: string) => z.string({ error: `Please select ${label}.` }).trim().min(1, `Please select ${label}.`).max(100);

const isoDate = (label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .refine((value) => !Number.isNaN(Date.parse(value)), `Please enter a valid ${label.toLowerCase()}.`);

const optionalDate = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine((value) => value === "" || !Number.isNaN(Date.parse(value)), "Please enter a valid date.");

/* ---------------- Contact ---------------- */

export const CONTACT_INQUIRY_TYPES = [
  "Student Inquiry",
  "Course Information",
  "Admissions",
  "Corporate Partnership",
  "Other",
] as const;

export const contactSchema = z.object({
  firstName: name("First name"),
  lastName: name("Last name"),
  phone: phone(),
  email,
  businessType: z.enum(CONTACT_INQUIRY_TYPES, { message: "Please select an inquiry type." }),
  inquiry: z
    .string({ error: "Inquiry details are required." })
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(5000, "Inquiry must be 5000 characters or fewer."),
});

export type ContactInput = z.input<typeof contactSchema>;

/* ---------------- Apply now ---------------- */

export const APPLY_OCCUPATIONS = ["Student", "Employed", "Entrepreneur"] as const;
export const APPLY_GENDERS = ["Female", "Male", "Other"] as const;
export const APPLY_MARITAL_STATUSES = ["Single", "Married"] as const;
export const APPLY_SOURCES = [
  "Friends",
  "Social Media",
  "Radio Advertisement",
  "Newspaper",
  "Expo",
  "E-Mail",
  "Agents",
  "Web",
  "Other",
] as const;

const yearOption = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine((value) => value === "" || value === "Other" || /^(19|20)\d{2}$/.test(value), "Please select a valid year.");

export const applySchema = z
  .object({
    firstName: name("First name"),
    middleName: optionalText(100),
    lastName: name("Last name"),
    dob: isoDate("Date of birth").refine((value) => {
      const age = (Date.now() - Date.parse(value)) / (365.25 * 24 * 3600 * 1000);
      return age >= 14 && age <= 100;
    }, "Please enter a valid date of birth (applicants must be at least 14)."),
    occupation: requiredChoice("an occupation"),
    gender: requiredChoice("a gender"),
    maritalStatus: requiredChoice("a marital status"),
    email,
    address1: optionalText(),
    city: optionalText(100),
    state: optionalText(100),
    postalCode: optionalText(20),
    country: optionalText(100),
    parentName: name("Parent name"),
    parentNumber: phone("Parent number"),
    school: optionalText(),
    olYear: yearOption,
    alYear: yearOption,
    qualification: optionalText(),
    completionYear: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((value) => value === "" || /^(19|20)\d{2}$/.test(value), "Please enter a 4-digit year."),
    result: optionalText(100),
    employerName: optionalText(),
    designation: optionalText(100),
    fromDate: optionalDate,
    toDate: optionalDate,
    source: z.array(z.string().trim().max(100)).max(20).optional().default([]),
    declarationAccepted: z.literal(true, { message: "Please accept the declaration to continue." }),
    declarationName: name("Declaration name"),
    declarationDate: isoDate("Declaration date"),
  })
  .refine((data) => !data.fromDate || !data.toDate || Date.parse(data.toDate) >= Date.parse(data.fromDate), {
    path: ["toDate"],
    message: "End date must be after the start date.",
  });

export type ApplyInput = z.input<typeof applySchema>;

/* ---------------- Alumni update ---------------- */

export const alumniSchema = z.object({
  name: name("Full name"),
  email,
  programme: optionalText(150),
  message: z
    .string({ error: "Message is required." })
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
});

export type AlumniInput = z.input<typeof alumniSchema>;

/* ---------------- Helpers ---------------- */

export type FieldErrors = Record<string, string>;

/** First error message for each field, keyed by field name. */
export function getFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
