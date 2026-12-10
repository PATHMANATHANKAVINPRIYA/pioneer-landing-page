import { Resend } from "resend";
import { contactSchema, getFieldErrors } from "@/lib/validations";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "info@pioneereducations.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Pioneer International Campus <Contact@pioneeredu.lk>";

  if (!apiKey) {
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = getFieldErrors(parsed.error);
    return Response.json(
      { error: Object.values(fieldErrors)[0] || "Please check your details.", fieldErrors },
      { status: 400 }
    );
  }

  const { firstName, lastName, phone, email, businessType, inquiry } = parsed.data;
  const name = `${firstName} ${lastName}`.trim();

  const resend = new Resend(apiKey);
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