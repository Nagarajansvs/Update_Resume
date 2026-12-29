import nodemailer from "nodemailer";

// Vercel serverless function: POST /api/contact
// Sends the portfolio contact form to your inbox over SMTP.
// The SMTP password stays on the server and never reaches the browser.

const EMAIL_PATTERN = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

const toText = (value) => (typeof value === "string" ? value.trim() : "");
const toOneLine = (value) => toText(value).replace(/\s+/g, " ");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  let data;
  try {
    data = req.body || {};
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }

  // Hidden field that people never see. If it is filled, a bot did it.
  if (toText(data.website)) {
    return res.status(200).json({ ok: true });
  }

  const name = toOneLine(data.name);
  const email = toText(data.email);
  const message = toText(data.message);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in all the fields." });
  }
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return res.status(400).json({ error: "Your message is too long." });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email." });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } =
    process.env;

  if (!SMTP_USER || !SMTP_PASS) {
    console.error("SMTP_USER or SMTP_PASS is missing.");
    return res.status(500).json({ error: "Email is not set up yet." });
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  try {
    await transporter.sendMail({
      from: { name: "Portfolio contact form", address: SMTP_USER },
      to: CONTACT_TO || SMTP_USER,
      replyTo: { name, address: email }, // "Reply" goes to the visitor
      subject: `Portfolio enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Email failed:", error.message);
    return res.status(502).json({ error: "Could not send your message." });
  }
}
