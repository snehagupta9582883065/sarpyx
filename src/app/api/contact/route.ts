import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { name, email, projectType, message } = await req.json();

        // Create a transporter using SMTP
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: `"Sarpyx Leads" <${process.env.SMTP_USER}>`,
            to: process.env.LEAD_RECIPIENT || process.env.SMTP_USER,
            subject: `New Lead: ${name} - ${projectType}`,
            html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #eee; border-radius: 12px;">
          <h2 style="color: #ff6b00; border-bottom: 2px solid #ff6b00; padding-bottom: 10px;">New Business Inquiry</h2>
          <div style="margin-top: 20px;">
            <p style="margin: 10px 0;"><strong>Name:</strong> <span style="color: #555;">${name}</span></p>
            <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #ff6b00; text-decoration: none;">${email}</a></p>
            <p style="margin: 10px 0;"><strong>Project Type:</strong> <span style="background: #fff4ed; color: #ff6b00; padding: 2px 8px; border-radius: 4px; font-weight: bold;">${projectType}</span></p>
          </div>
          <div style="margin-top: 30px;">
            <p><strong>Message:</strong></p>
            <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; border-left: 4px solid #ff6b00; line-height: 1.6;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          <hr style="margin-top: 30px; border: none; border-top: 1px solid #eee;" />
          <p style="font-size: 12px; color: #888; text-align: center;">This lead was captured from the Sarpyx official website.</p>
        </div>
      `,
        };

        // Send the email
        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: 'Email sent successfully via SMTP' });
    } catch (err: any) {
        console.error('SMTP Error:', err);
        return NextResponse.json({ error: 'Internal Server Error', details: err.message }, { status: 500 });
    }
}
