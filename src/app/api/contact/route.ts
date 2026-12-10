import { Resend } from "resend";

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  businessType?: string;
  inquiry?: string;
};

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "info@pioneereducations.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Pioneer International Campus <onboarding@resend.dev>";

  if (!apiKey) {
    return Response.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const firstName = asTrimmedString(body.firstName);
  const lastName = asTrimmedString(body.lastName);
  const phone = asTrimmedString(body.phone);
  const email = asTrimmedString(body.email);
  const businessType = asTrimmedString(body.businessType);
  const inquiry = asTrimmedString(body.inquiry);

  if (!firstName || !lastName || !phone || !email || !businessType || !inquiry) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!isEmail(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const resend = new Resend(apiKey);
  const name = `${firstName} ${lastName}`.trim();

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: `New contact inquiry - ${businessType}`,
    text: [
      "New contact form submission",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Business type: ${businessType}`,
      "",
      "Inquiry:",
      inquiry,
    ].join("\n"),
  });

  if (error) {
    return Response.json(
      { error: "Could not send your message. Please try again." },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}