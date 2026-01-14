interface Env {
  // Add environment variables here when needed
  // RESEND_API_KEY: string
}

interface ContactRequest {
  name: string
  email: string
  phone?: string
  message: string
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as ContactRequest

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    }

    // In production, integrate with Resend or another email service
    // For now, log the contact request
    console.log('Contact form submission:', {
      name: body.name,
      email: body.email,
      phone: body.phone || 'Not provided',
      message: body.message,
      timestamp: new Date().toISOString(),
    })

    // Example Resend integration (uncomment when ready):
    /*
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${context.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'noreply@yourdomain.com',
        to: 'admin@yourdomain.com',
        subject: `פנייה חדשה מ-${body.name}`,
        html: `
          <h2>פנייה חדשה מהאתר</h2>
          <p><strong>שם:</strong> ${body.name}</p>
          <p><strong>מייל:</strong> ${body.email}</p>
          <p><strong>טלפון:</strong> ${body.phone || 'לא צוין'}</p>
          <p><strong>הודעה:</strong></p>
          <p>${body.message}</p>
        `,
      }),
    })
    */

    return new Response(
      JSON.stringify({ success: true, message: 'Contact form submitted successfully' }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }
}
