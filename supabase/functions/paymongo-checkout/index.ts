const corsHeaders = (origin: string) => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'authorization,x-client-info,apikey,content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
})

Deno.serve(async (request) => {
  const appOrigin = Deno.env.get('APP_ORIGIN') || ''
  const requestOrigin = request.headers.get('Origin') || ''
  const headers = corsHeaders(requestOrigin === appOrigin ? appOrigin : 'null')
  if (request.method === 'OPTIONS') return new Response('ok', { headers })
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers })
  if (!appOrigin || requestOrigin !== appOrigin) return new Response('Origin not allowed', { status: 403, headers })

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const secretKey = Deno.env.get('PAYMONGO_SECRET_KEY_TEST')!
  const authorization = request.headers.get('Authorization') || ''
  if (!authorization.startsWith('Bearer ') || !serviceKey || !secretKey) {
    return new Response('Unauthorized', { status: 401, headers })
  }

  const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { apikey: anonKey, Authorization: authorization }
  })
  if (!userResponse.ok) return new Response('Unauthorized', { status: 401, headers })
  const user = await userResponse.json()

  let payload: { paymentId?: string }
  try { payload = await request.json() } catch { return new Response('Invalid JSON', { status: 400, headers }) }
  if (!payload.paymentId) return new Response('paymentId is required', { status: 400, headers })

  const paymentResponse = await fetch(
    `${supabaseUrl}/rest/v1/payments?id=eq.${payload.paymentId}&client_id=eq.${user.id}&select=id,amount,application_type,application_id,status`,
    { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } }
  )
  const payments = await paymentResponse.json()
  const payment = payments?.[0]
  if (!payment || payment.status !== 'pending') return new Response('Payment unavailable', { status: 404, headers })

  const settingResponse = await fetch(
    `${supabaseUrl}/rest/v1/system_settings?key=eq.paymongo_fees&select=value`,
    { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } }
  )
  const settings = await settingResponse.json()
  const serverAmount = Number(settings?.[0]?.value?.[payment.application_type])
  if (!Number.isFinite(serverAmount) || serverAmount <= 0) {
    return new Response('Approved fee not configured', { status: 409, headers })
  }

  const basic = btoa(`${secretKey}:`)
  const paymongoResponse = await fetch('https://api.paymongo.com/v1/checkout_sessions', {
    method: 'POST',
    headers: { Authorization: `Basic ${basic}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: {
        attributes: {
          billing: { name: user.user_metadata?.full_name || 'iBail Client' },
          line_items: [{
            currency: 'PHP',
            amount: Math.round(serverAmount * 100),
            name: `iBail ${payment.application_type} payment`,
            quantity: 1
          }],
          payment_method_types: ['gcash', 'card'],
          send_email_receipt: false,
          success_url: `${appOrigin}/client/payments?paymongo=success`,
          cancel_url: `${appOrigin}/client/payments?paymongo=cancelled`,
          statement_descriptor: 'iBAIL'
        }
      }
    })
  })
  const paymongoResult = await paymongoResponse.json()
  if (!paymongoResponse.ok) {
    console.error('PayMongo checkout failed', paymongoResponse.status)
    return new Response('Checkout provider rejected request', { status: 502, headers })
  }

  const checkout = paymongoResult.data
  await fetch(`${supabaseUrl}/rest/v1/payments?id=eq.${payment.id}`, {
    method: 'PATCH',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify({ amount: serverAmount, provider_reference: checkout.id })
  })

  return new Response(JSON.stringify({ checkoutUrl: checkout.attributes.checkout_url, checkoutId: checkout.id }), {
    status: 200,
    headers: { ...headers, 'Content-Type': 'application/json' }
  })
})
