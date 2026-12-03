import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquiryFormSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = enquiryFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid enquiry details.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 465);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || user;

    if (!host || !user || !pass || !toEmail) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"VYAH Website Enquiry" <${user}>`,
      to: toEmail,
      replyTo: data.email,
      subject: `New ${data.enquiryType} from ${data.fullName}`,
      text: [
        `New Enquiry Received`,
        `--------------------`,
        `Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Enquiry Type: ${data.enquiryType}`,
        `Event Date: ${data.eventDate || "Not specified"}`,
        `Estimated Guests: ${data.estimatedGuests || "Not specified"}`,
        `Venue Preference: ${data.venuePreference || "Not specified"}`,
        ``,
        `Message:`,
        data.message,
      ].join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send enquiry email:", error);
    return NextResponse.json(
      { error: "Failed to send enquiry email. Please try again or contact us directly." },
      { status: 500 }
    );
  }
}
