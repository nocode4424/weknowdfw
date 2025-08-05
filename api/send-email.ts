import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, currentAddress, phone, cityMovingTo } = req.body;

  // Validate required fields
  if (!name || !currentAddress || !phone || !cityMovingTo) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Create transporter using Gmail SMTP (you'll need to set up app password)
  // Alternative: Use SendGrid, AWS SES, or other email services
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER, // Your Gmail address
      pass: process.env.EMAIL_PASS  // Your Gmail app password
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: 'joanne@weknowdfw.com',
    subject: 'New Lead from WeKnowDFW.com',
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Current Address:</strong> ${currentAddress}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>City Looking to Move To:</strong> ${cityMovingTo}</p>
      <hr>
      <p><em>This email was sent from the contact form on WeKnowDFW.com</em></p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
}