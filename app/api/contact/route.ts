import { NextRequest, NextResponse } from 'next/server'
import sgMail from '@sendgrid/mail'

// Initialize SendGrid with API key
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, address, message } = body

    // Validate required fields
    if (!name || !email || !phone || !address) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email content
    const subject = `New Free Quote Request from ${name}`
    const emailBody = `
New Quote Request

Name: ${name}
Email: ${email}
Phone: ${phone}
Address: ${address}
${message ? `Message: ${message}` : ''}

---
This email was sent from the Grizzly Lawn website contact form.
    `.trim()

    // Send email using SendGrid
    if (!process.env.SENDGRID_API_KEY) {
      console.error('SENDGRID_API_KEY is not configured')
      console.log('Contact form submission (email not sent):', {
        to: 'pyronevan@gmail.com',
        subject,
        body: emailBody,
      })
      
      // Return success even if email isn't configured (for development)
      return NextResponse.json(
        { message: 'Quote request received (email not configured)' },
        { status: 200 }
      )
    }

    const fromEmail = process.env.SENDGRID_FROM_EMAIL
    if (!fromEmail) {
      console.error('SENDGRID_FROM_EMAIL is not configured')
      return NextResponse.json(
        { error: 'Email configuration error' },
        { status: 500 }
      )
    }

    const msg = {
      to: 'pyronevan@gmail.com',
      from: fromEmail,
      subject: subject,
      text: emailBody,
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Address:</strong> ${address}</p>
        ${message ? `<p><strong>Message:</strong> ${message}</p>` : ''}
        <hr>
        <p><small>This email was sent from the Grizzly Lawn website contact form.</small></p>
      `,
    }

    await sgMail.send(msg)

    // Return success
    return NextResponse.json(
      { message: 'Quote request submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Failed to submit quote request' },
      { status: 500 }
    )
  }
}
