// /app/api/contact/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { name, email, phone, service, message } = await req.json();

  const transporter = nodemailer.createTransport({
    host: "mail.hostinger.com", // or smtp.gmail.com, depending on your provider
    port: 465,
    secure: true,
    auth: {
      user: "info@hvacEAGLE.com",
      pass: process.env.EMAIL_PASSWORD, // store in .env
    },
  });

  try {
    await transporter.sendMail({
      from: `"HVAC Eagle" <info@hvacEAGLE.com>`,
      to: "info@hvacEAGLE.com",
      subject: `New Contact Request from ${name}`,
      html: `
        <h2>New Contact Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ success: false, error });
  }
}
