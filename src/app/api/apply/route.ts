import { Resend } from "resend";
import { z } from "zod";

const optionalText = z.string().trim().max(200).optional().or(z.literal(""));
const requiredText = (message: string, max = 200) =>
  z.string().trim().min(1, message).max(max);

const applySchema = z.object({
  firstName: requiredText("First name is required.", 100),
  middleName: optionalText,
  lastName: requiredText("Last name is required.", 100),
  dob: requiredText("Date of birth is required.", 30),
  occupation: requiredText("Occupation is required.", 100),
  gender: requiredText("Gender is required.", 50),
  maritalStatus: requiredText("Marital status is required.", 50),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  address1: optionalText,
  city: optionalText,
  state: optionalText,
  postalCode: optionalText,
  country: optionalText,
  parentName: requiredText("Parent name is required.", 100),
  parentNumber: requiredText("Parent number is required.", 30),
  school: optionalText,
  olYear: optionalText,
  alYear: optionalText,
  qualification: optionalText,
  completionYear: optionalText,
  result: optionalText,
  employerName: optionalText,
  designation: optionalText,
  fromDate: optionalText,
  toDate: optionalText,
  source: z.array(z.string().trim().max(100)).max(20).optional().default([]),
  declarationAccepted: z.literal("yes", { message: "Please accept the declaration." }),
  declarationName: requiredText("Declaration name is required.", 100),
  declarationDate: requiredText("Declaration date/time is required.", 50),
});

const labels: Record<string, string> = {
  firstName: "First name",
  middleName: "Middle name",
  lastName: "Last name",
  dob: "Date of birth",
  occupation: "Occupation",
  gender: "Gender",
  maritalStatus: "Marital status",
  email: "Email",
  address1: "Address line 1",
  city: "City",
  state: "State / Province / Region",
  postalCode: "Postal code",
  country: "Country",
  parentName: "Parent name",
  parentNumber: "Parent number",
  school: "School",
  olYear: "O/L examination year",
  alYear: "A/L examination year",
  qualification: "Qualification",
  completionYear: "Year of completion",
  result: "Result",
  employerName: "Employer name",
  designation: "Designation",
  fromDate: "From date",
  toDate: "To date",
  source: "How did you know about Pioneer Education?",
  declarationAccepted: "Declaration accepted",
  declarationName: "Declaration name",
  declarationDate: "Declaration date/time",
};

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "info@pioneereducations.com";
  const fromEmail =
    process.env.APPLY_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    "Pioneer International Campus <Application@pioneeredu.lk>";

  if (!apiKey) {
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = applySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Please check your details.";
    return Response.json({ error: firstIssue }, { status: 400 });
  }

  const data = parsed.data;
  const name = `${data.firstName} ${data.lastName}`.trim();

  const lines: string[] = ["New application form submission", ""];
  for (const [key, label] of Object.entries(labels)) {
    const value = data[key as keyof typeof data];
    if (Array.isArray(value)) {
      lines.push(`${label}: ${value.length ? value.join(", ") : "-"}`);
    } else {
      const text = typeof value === "string" ? value.trim() : "";
      lines.push(`${label}: ${text || "-"}`);
    }
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: data.email,
    subject: `New application submission - ${name}`,
    text: lines.join("\n"),
  });

  if (error) {
    return Response.json(
      { error: "Could not submit your application. Please try again." },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}