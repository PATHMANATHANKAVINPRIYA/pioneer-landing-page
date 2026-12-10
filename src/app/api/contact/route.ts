import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(100),
  lastName: z.string().trim().min(1, "Last name is required.").max(100),
  phone: z.string().trim().min(1, "Phone number is required.").max(30),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  businessType: z.string().trim().min(1, "Please select a business type.").max(100),
  inquiry: z.string().trim().min(1, "Inquiry details are required.").max(5000),
});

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
    const firstIssue = parsed.error.issues[0]?.message || "Please check your details.";
    return Response.json({ error: firstIssue }, { status: 400 });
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