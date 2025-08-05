import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, currentAddress, phone, cityMovingTo, email, message } = req.body;

  // Validate required fields
  if (!name || !phone || !cityMovingTo || !email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  
  if (!RESEND_API_KEY) {
    console.error('RESEND_API_KEY not configured');
    return res.status(500).json({ error: 'Email service not configured' });
  }

  const emailHtml = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Current Address:</strong> ${currentAddress || 'Not provided'}</p>
    <p><strong>City Looking to Move To:</strong> ${cityMovingTo}</p>
    ${message ? `<p><strong>Message:</strong> ${message}</p>` : ''}
    <hr>
    <p><em>This email was sent from the contact form on WeKnowDFW.com</em></p>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'WeKnowDFW Contact Form <onboarding@resend.dev>',
        to: 'joanne@weknowdfw.com',
        subject: 'New Lead from WeKnowDFW.com',
        html: emailHtml,
        reply_to: email,
      }),
    });

    if (response.ok) {
      res.status(200).json({ success: true, message: 'Email sent successfully' });
    } else {
      const error = await response.json();
      console.error('Resend API error:', error);
      res.status(500).json({ error: 'Failed to send email' });
    }
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
}