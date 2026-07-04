import { Resend } from "resend";
import { NextResponse } from "next/server";
import { EmailTemplate } from "@/emails/ContactEmail";
import { render } from "@react-email/render";

export async function POST(request: Request) {
  try {
    // Check for API key
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not defined");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { name, email, phone, service, message } = await request.json();

    // Validate input
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email || !phone || !service || !message || !emailRegex.test(email)) {
      return NextResponse.json({ error: "All fields are required and email must be valid" }, { status: 400 });
    }

    // Render notification email for Eljards (await the render)
    const notificationHtml = await render(
      EmailTemplate({ name, email, phone, service, message, isAutoResponse: false }),
      { pretty: true } // Optional: if you're using options like pretty
    );

    // Render auto-response email for user (await the render)
    const autoResponseHtml = await render(
      EmailTemplate({ name, email, phone, service, message, isAutoResponse: true }),
      { pretty: true } // Optional: if you're using options like pretty
    );

    // Send notification email to Eljards
    const notificationEmail = await resend.emails.send({
      from: "Eljards Ltd Services <eljards-notification@mail.ibiz.name.ng>",
      to: ["info@eljardsltdservices.com.ng"],
      subject: `New Contact Form Submission from ${name}`,
      html: notificationHtml, // Now a string
    });

    // Send auto-response email to user
    const autoResponseEmail = await resend.emails.send({
      from: "Eljards Ltd Services <eljards-response@mail.ibiz.name.ng>",
      to: [email],
      subject: "Thank You for Contacting Eljards Ltd Services",
      html: autoResponseHtml, // Now a string
    });

    return NextResponse.json({ message: "Emails sent successfully" }, { status: 200 });
  } catch (error: any) {
    console.error("Error sending emails:", error.message, error.stack);
    return NextResponse.json({ error: "Failed to send emails", details: error.message }, { status: 500 });
  }
}