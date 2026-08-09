import { Resend } from 'resend'

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error('Missing RESEND_API_KEY. Add it to your .env.local file.')
  }
  return new Resend(apiKey)
}

export async function sendContactEmail(
  name: string,
  email: string,
  message: string,
  phone?: string,
  company?: string,
  projectType?: string,
  budget?: string
) {
  try {
    const resend = getResend()
    const result = await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>',
      to: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hetnicdigital@gmail.com',
      replyTo: email,
      subject: `New Contact: ${name} - ${projectType || 'General Inquiry'}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ffffff; background: linear-gradient(135deg, #2563eb, #7c3aed); 
            padding: 20px; margin: 0; border-radius: 8px 8px 0 0;">
            New Contact Form Submission
          </h2>
          
          <div style="background: #111118; border: 1px solid #1e1e2e; padding: 20px; 
            border-radius: 0 0 8px 8px;">
            
            <p style="margin: 0 0 15px 0; color: #94a3b8;">
              <strong style="color: #ffffff;">Name:</strong> ${name}
            </p>
            
            <p style="margin: 0 0 15px 0; color: #94a3b8;">
              <strong style="color: #ffffff;">Email:</strong> ${email}
            </p>

            ${phone ? `
            <p style="margin: 0 0 15px 0; color: #94a3b8;">
              <strong style="color: #ffffff;">Phone:</strong> ${phone}
            </p>
            ` : ''}

            ${company ? `
            <p style="margin: 0 0 15px 0; color: #94a3b8;">
              <strong style="color: #ffffff;">Company:</strong> ${company}
            </p>
            ` : ''}

            ${projectType ? `
            <p style="margin: 0 0 15px 0; color: #94a3b8;">
              <strong style="color: #ffffff;">Project Type:</strong> ${projectType}
            </p>
            ` : ''}

            ${budget ? `
            <p style="margin: 0 0 15px 0; color: #94a3b8;">
              <strong style="color: #ffffff;">Budget Range:</strong> ${budget}
            </p>
            ` : ''}

            <hr style="border: none; border-top: 1px solid #1e1e2e; margin: 20px 0;" />

            <p style="margin: 0; color: #94a3b8; line-height: 1.6;">
              <strong style="color: #ffffff;">Message:</strong><br />
              ${message.replace(/\n/g, '<br />')}
            </p>
          </div>

          <p style="text-align: center; margin-top: 20px; color: #475569; font-size: 12px;">
            Sent from hetnic.vercel.com contact form
          </p>
        </div>
      `,
    })

    return result
  } catch (error) {
    console.error('Error sending email:', error)
    throw new Error('Failed to send email')
  }
}

export async function sendConfirmationEmail(name: string, email: string) {
  try {
    const resend = getResend()
    const result = await resend.emails.send({
      from: 'Hetnic <onboarding@resend.dev>',
      to: email,
      subject: 'We received your message — Hetnic',
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ffffff; background: linear-gradient(135deg, #2563eb, #7c3aed); 
            padding: 20px; margin: 0; border-radius: 8px 8px 0 0;">
            Thank you for reaching out!
          </h2>
          
          <div style="background: #111118; border: 1px solid #1e1e2e; padding: 20px; 
            border-radius: 0 0 8px 8px;">
            
            <p style="color: #ffffff; margin: 0 0 15px 0;">
              Hi ${name},
            </p>

            <p style="color: #94a3b8; line-height: 1.6; margin: 0 0 15px 0;">
              Thank you for contacting Hetnic! We've received your message and 
              our team will review it shortly. We typically respond within 24 hours.
            </p>

            <p style="color: #94a3b8; line-height: 1.6; margin: 0 0 15px 0;">
              In the meantime, feel free to explore our portfolio at 
              <a href="https://hetnic.vercel.com/portfolio" 
                style="color: #2563eb; text-decoration: none;">hetnic.vercel.com/portfolio</a>
              or learn more about our services at 
              <a href="https://hetnic.vercel.com/services" 
                style="color: #2563eb; text-decoration: none;">hetnic.vercel.com/services</a>.
            </p>

            <p style="color: #94a3b8; line-height: 1.6; margin: 0;">
              Best regards,<br />
              The Hetnic Team
            </p>
          </div>

          <p style="text-align: center; margin-top: 20px; color: #475569; font-size: 12px;">
            © ${new Date().getFullYear()} Hetnic. All rights reserved.
          </p>
        </div>
      `,
    })

    return result
  } catch (error) {
    console.error('Error sending confirmation email:', error)
    throw new Error('Failed to send confirmation email')
  }
}
