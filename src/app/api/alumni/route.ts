import { Resend } from "resend";
import { alumniSchema, getFieldErrors } from "@/lib/validations";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "info@pioneereducations.com";
  const fromEmail =
    process.env.ALUMNI_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    "Pioneer International Campus <Contact@pioneeredu.lk>";

  if (!apiKey) {
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = alumniSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = getFieldErrors(parsed.error);
    return Response.json(
      { error: Object.values(fieldErrors)[0] || "Please check your details.", fieldErrors },
      { status: 400 }
    );
  }

  const { name, email, programme, message } = parsed.data;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: `Alumni update from ${name}`,
    text: [
      "New alumni update",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Programme & graduation year: ${programme || "-"}`,
      "",
      "Message:",
      message,
    ].join("\n"),
  });

  if (error) {
    return Response.json({ error: "Could not send your update. Please try again." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
