import { Resend } from "resend";

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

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
    process.env.CONTACT_FROM_EMAIL || "Pioneer International Campus <onboarding@resend.dev>";

  if (!apiKey) {
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const firstName = asTrimmedString(body.firstName);
  const lastName = asTrimmedString(body.lastName);
  const email = asTrimmedString(body.email);
  const declarationAccepted = asTrimmedString(body.declarationAccepted);

  if (!firstName || !lastName || !email) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!isEmail(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (declarationAccepted !== "yes") {
    return Response.json({ error: "Please accept the declaration." }, { status: 400 });
  }

  const lines: string[] = ["New application form submission", ""];

  for (const [key, label] of Object.entries(labels)) {
    const value = body[key];
    if (Array.isArray(value)) {
      const items = value.map((v) => asTrimmedString(v)).filter(Boolean);
      lines.push(`${label}: ${items.length ? items.join(", ") : "-"}`);
    } else {
      const text = asTrimmedString(value);
      lines.push(`${label}: ${text || "-"}`);
    }
  }

  const resend = new Resend(apiKey);
  const name = `${firstName} ${lastName}`.trim();

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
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