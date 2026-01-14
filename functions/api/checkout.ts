interface Env {
  // Add environment variables here when needed
  // STRIPE_SECRET_KEY: string
  // PAYPLUS_API_KEY: string
}

interface CheckoutItem {
  productId: string
  name: string
  price: number
  quantity: number
}

interface CheckoutRequest {
  items: CheckoutItem[]
  customer: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    postalCode?: string
  }
  notes?: string
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body = (await context.request.json()) as CheckoutRequest

    // Validate required fields
    if (!body.items || body.items.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Cart is empty' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    }

    if (!body.customer?.email || !body.customer?.firstName) {
      return new Response(
        JSON.stringify({ error: 'Customer information is required' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    }

    // Calculate total
    const subtotal = body.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
    const shippingCost = subtotal >= 200 ? 0 : 30
    const total = subtotal + shippingCost

    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`

    // Log the order (in production, save to database)
    console.log('New order:', {
      orderId,
      items: body.items,
      customer: body.customer,
      subtotal,
      shippingCost,
      total,
      notes: body.notes,
      timestamp: new Date().toISOString(),
    })

    // In production, integrate with payment provider
    // Example with Stripe (uncomment when ready):
    /*
    const stripe = require('stripe')(context.env.STRIPE_SECRET_KEY)
    
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: body.items.map(item => ({
        price_data: {
          currency: 'ils',
          product_data: {
            name: item.name,
          },
          unit_amount: item.price * 100, // Convert to agorot
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${context.request.headers.get('origin')}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${context.request.headers.get('origin')}/cart`,
      customer_email: body.customer.email,
      metadata: {
        orderId,
        customerName: `${body.customer.firstName} ${body.customer.lastName}`,
        shippingAddress: `${body.customer.address}, ${body.customer.city}`,
      },
    })

    return new Response(
      JSON.stringify({
        success: true,
        checkoutUrl: session.url,
        orderId,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    )
    */

    // For now, return a pending status (no payment provider configured)
    return new Response(
      JSON.stringify({
        success: true,
        orderId,
        status: 'pending_payment',
        message: 'Order created. Payment integration pending.',
        total,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  } catch (error) {
    console.error('Checkout error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }
}
