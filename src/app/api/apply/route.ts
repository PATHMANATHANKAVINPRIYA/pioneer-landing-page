import { Resend } from "resend";
import { applySchema, getFieldErrors } from "@/lib/validations";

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
    const fieldErrors = getFieldErrors(parsed.error);
    return Response.json(
      { error: Object.values(fieldErrors)[0] || "Please check your details.", fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const name = `${data.firstName} ${data.lastName}`.trim();

  const lines: string[] = ["New application form submission", ""];
  for (const [key, label] of Object.entries(labels)) {
    const value = data[key as keyof typeof data];
    if (typeof value === "boolean") {
      lines.push(`${label}: ${value ? "Yes" : "No"}`);
    } else if (Array.isArray(value)) {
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