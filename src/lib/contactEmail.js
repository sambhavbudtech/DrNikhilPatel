import nodemailer from "nodemailer";

const sender = '"Advanced Superspeciality Hospital" <info@drnikhilpatel.com>';
const recipients = [
  "Info@advancedhospital.co.in",
  "Nikhilexam@yahoo.in",
  "soniyal.budtech@gmail.com",
  "sambhav.budtech@gmail.com",
];

let transporter;

async function sendAndConfirmRecipients(mailer, options, expectedRecipients) {
  const result = await mailer.sendMail(options);
  const rejected = new Set(
    (result.rejected || []).map((address) => String(address).toLowerCase()),
  );

  if (expectedRecipients.some((address) => rejected.has(address.toLowerCase()))) {
    throw new Error("The SMTP server rejected one or more email recipients.");
  }
}

function getTransporter() {
  const required = ["SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD"];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length) {
    throw new Error(`Missing SMTP configuration: ${missing.join(", ")}`);
  }

  const port = Number(process.env.SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid TCP port.");
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
  }

  return transporter;
}

export async function sendContactEmails({ name, email, phone, message }) {
  const mailer = getTransporter();
  const adminText = [
    "A new contact form enquiry was submitted.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const results = await Promise.allSettled([
    sendAndConfirmRecipients(
      mailer,
      {
        from: sender,
        to: recipients,
        replyTo: email,
        subject: `Website enquiry from ${name}`,
        text: adminText,
      },
      recipients,
    ),
    sendAndConfirmRecipients(
      mailer,
      {
        from: sender,
        to: email,
        subject: "We received your enquiry",
        text: [
          `Hello ${name},`,
          "",
          "Thank you for contacting Advanced Superspeciality Hospital.",
          "We have received your enquiry and will get back to you soon.",
          "",
          "Your message:",
          message,
          "",
          "Advanced Superspeciality Hospital",
        ].join("\n"),
      },
      [email],
    ),
  ]);
  const failedDelivery = results.find((result) => result.status === "rejected");

  if (failedDelivery) {
    throw failedDelivery.reason;
  }
}
