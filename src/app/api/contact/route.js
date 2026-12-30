import { getDatabasePool } from "@/lib/database";
import { sendContactEmails } from "@/lib/contactEmail";
import { validateContact } from "@/lib/contactValidation";

export const runtime = "nodejs";

const maxRequestBytes = 8192;

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return Response.json({ error: "The submitted form is too large." }, { status: 413 });
  }

  let payload;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > maxRequestBytes) {
      return Response.json({ error: "The submitted form is too large." }, { status: 413 });
    }
    payload = JSON.parse(body);
  } catch {
    return Response.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  const submission = {
    name: typeof payload.name === "string" ? payload.name.trim() : "",
    email: typeof payload.email === "string" ? payload.email.trim() : "",
    phone: typeof payload.phone === "string" ? payload.phone.trim() : "",
    message: typeof payload.message === "string" ? payload.message.trim() : "",
  };
  const errors = validateContact(submission);

  if (Object.keys(errors).length) {
    return Response.json(
      { error: "Please correct the highlighted fields.", errors },
      { status: 400 },
    );
  }

  try {
    await getDatabasePool().execute(
      `INSERT INTO contact_submissions (name, email, phone, message)
       VALUES (?, ?, ?, ?)`,
      [submission.name, submission.email, submission.phone, submission.message],
    );
  } catch (error) {
    console.error("Could not save contact form submission.", error);
    return Response.json(
      { error: "We couldn't save your enquiry right now. Please try again later." },
      { status: 503 },
    );
  }

  try {
    await sendContactEmails(submission);
  } catch (error) {
    console.error("Contact form email delivery failed.", error);
    return Response.json(
      {
        error:
          "Your enquiry was saved, but we couldn't send the email notifications. Please call the hospital.",
      },
      { status: 502 },
    );
  }

  return Response.json(
    { message: "Your enquiry was sent successfully." },
    { status: 201 },
  );
}
