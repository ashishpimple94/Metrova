import nodemailer from "nodemailer";
import { contactEmail, contactTimelines, contactTopics } from "../../contact-details.js";

export const runtime = "nodejs";

function readText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return Response.json({ message: "Send the enquiry as JSON." }, { status: 415 });
  }

  const data = await request.json().catch(() => null);
  const name = readText(data?.name);
  const email = readText(data?.email);
  const phone = readText(data?.phone);
  const company = readText(data?.company);
  const interest = readText(data?.interest);
  const timeline = readText(data?.timeline);
  const message = readText(data?.message);

  if (
    !name || name.length > 100 ||
    email.length > 254 || !/^[^@\s<>(),;:"\\]+@[^@\s<>(),;:"\\]+\.[^@\s<>(),;:"\\]+$/.test(email) ||
    company.length > 150 || phone.length > 48 ||
    !contactTopics.includes(interest) ||
    !contactTimelines.includes(timeline) ||
    message.length < 10 || message.length > 600
  ) {
    return Response.json({ message: "Check your name, work email, and project details, then try again." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER || contactEmail;
  const pass = process.env.SMTP_PASS;
  if (!host || !pass || !Number.isInteger(port) || port < 1 || port > 65535) {
    return Response.json({ message: "The form is unavailable right now. Please email us directly." }, { status: 503 });
  }

  const secure = port === 465;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });

  try {
    await transporter.sendMail({
      from: { name: "Metrova website", address: process.env.SMTP_FROM || user },
      to: contactEmail,
      replyTo: { address: email },
      subject: `Website enquiry: ${interest}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        ...(phone ? [`Contact number: ${phone}`] : []),
        `Company: ${company || "Not provided"}`,
        `Interest: ${interest}`,
        `Timeline: ${timeline}`,
        "",
        message,
      ].join("\n"),
    });
    return Response.json({ message: "Thanks, your enquiry was sent. We’ll reply to your work email." });
  } catch (error) {
    console.error("Contact delivery failed", { code: error?.code, responseCode: error?.responseCode });
    return Response.json({ message: "Delivery could not be confirmed. Please try again or email us directly." }, { status: 502 });
  }
}
