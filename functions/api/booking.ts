interface Env {
  // Add environment variables here when needed
  // RESEND_API_KEY: string
}

interface BookingRequest {
  serviceId: string
  date: string
  time: string
  clientName: string
  clientEmail: string
  clientPhone: string
  intakeForm: {
    age: string
    gender: string
    mainConcerns: string
    currentMedications: string
    allergies: string
    previousTreatments: string
    goals: string
    consent: boolean
  }
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as BookingRequest

    // Validate required fields
    if (
      !body.serviceId ||
      !body.date ||
      !body.time ||
      !body.clientName ||
      !body.clientEmail ||
      !body.clientPhone
    ) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    }

    // Validate consent
    if (!body.intakeForm?.consent) {
      return new Response(
        JSON.stringify({ error: 'Consent is required' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    }

    // Generate booking ID
    const bookingId = `BK-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`

    // In production, save to database and send confirmation emails
    console.log('New booking:', {
      bookingId,
      serviceId: body.serviceId,
      date: body.date,
      time: body.time,
      client: {
        name: body.clientName,
        email: body.clientEmail,
        phone: body.clientPhone,
      },
      intakeForm: body.intakeForm,
      timestamp: new Date().toISOString(),
    })

    // Example: Send confirmation email with Resend (uncomment when ready)
    /*
    // Email to client
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${context.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'noreply@yourdomain.com',
        to: body.clientEmail,
        subject: 'אישור הזמנת תור - בריאות טבעית',
        html: `
          <h2>שלום ${body.clientName},</h2>
          <p>התור שלך נקבע בהצלחה!</p>
          <p><strong>תאריך:</strong> ${body.date}</p>
          <p><strong>שעה:</strong> ${body.time}</p>
          <p><strong>מספר הזמנה:</strong> ${bookingId}</p>
          <p>קישור לזום יישלח אליך לפני הפגישה.</p>
        `,
      }),
    })

    // Email to admin
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${context.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'noreply@yourdomain.com',
        to: 'admin@yourdomain.com',
        subject: `הזמנה חדשה - ${body.clientName}`,
        html: `
          <h2>הזמנה חדשה</h2>
          <p><strong>מספר הזמנה:</strong> ${bookingId}</p>
          <p><strong>שירות:</strong> ${body.serviceId}</p>
          <p><strong>תאריך:</strong> ${body.date}</p>
          <p><strong>שעה:</strong> ${body.time}</p>
          <p><strong>שם הלקוח:</strong> ${body.clientName}</p>
          <p><strong>מייל:</strong> ${body.clientEmail}</p>
          <p><strong>טלפון:</strong> ${body.clientPhone}</p>
          <hr>
          <h3>שאלון היכרות:</h3>
          <p><strong>גיל:</strong> ${body.intakeForm.age}</p>
          <p><strong>מין:</strong> ${body.intakeForm.gender}</p>
          <p><strong>דאגות עיקריות:</strong> ${body.intakeForm.mainConcerns}</p>
          <p><strong>תרופות:</strong> ${body.intakeForm.currentMedications || 'לא צוין'}</p>
          <p><strong>אלרגיות:</strong> ${body.intakeForm.allergies || 'לא צוין'}</p>
          <p><strong>טיפולים קודמים:</strong> ${body.intakeForm.previousTreatments || 'לא צוין'}</p>
          <p><strong>מטרות:</strong> ${body.intakeForm.goals}</p>
        `,
      }),
    })
    */

    return new Response(
      JSON.stringify({
        success: true,
        bookingId,
        message: 'Booking created successfully',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  } catch (error) {
    console.error('Booking error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }
}
