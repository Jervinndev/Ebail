async function hmacSha256(secret: string, payload: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function parseSignature(header: string) {
  const values = Object.fromEntries(
    header.split(',').map((part) => part.trim().split('=')).filter((part) => part.length === 2)
  )
  return values
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let index = 0; index < a.length; index++) mismatch |= a.charCodeAt(index) ^ b.charCodeAt(index)
  return mismatch === 0
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })
  const rawBody = await request.text()
  const webhookSecret = Deno.env.get('PAYMONGO_WEBHOOK_SECRET_TEST') || Deno.env.get('PAYMONGO_WEBHOOK_SECRET_LIVE')
  const signatureHeader = request.headers.get('paymongo-signature') || ''
  if (!webhookSecret || !signatureHeader) return new Response('Webhook not configured', { status: 401 })

  const signature = parseSignature(signatureHeader)
  const timestamp = signature.t
  const supplied = signature.te || signature.li
  if (!timestamp || !supplied) return new Response('Invalid signature', { status: 401 })
  const expected = await hmacSha256(webhookSecret, `${timestamp}.${rawBody}`)
  if (!safeEqual(expected, supplied)) return new Response('Invalid signature', { status: 401 })

  let event: any
  try { event = JSON.parse(rawBody) } catch { return new Response('Invalid JSON', { status: 400 }) }
  const eventId = event?.data?.id
  const eventType = event?.data?.attributes?.type
  if (!eventId || !eventType) return new Response('Invalid event', { status: 400 })

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const serviceHeaders = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json' }

  const existingResponse = await fetch(
    `${supabaseUrl}/rest/v1/payment_events?provider=eq.paymongo&event_id=eq.${encodeURIComponent(eventId)}&select=id`,
    { headers: serviceHeaders }
  )
  const existing = await existingResponse.json()
  if (existing?.length) return new Response(JSON.stringify({ received: true, duplicate: true }), { status: 200, headers: { 'Content-Type': 'application/json' } })

  await fetch(`${supabaseUrl}/rest/v1/payment_events`, {
    method: 'POST',
    headers: { ...serviceHeaders, Prefer: 'return=minimal' },
    body: JSON.stringify({ provider: 'paymongo', event_id: eventId, event_type: eventType })
  })

  if (eventType === 'checkout_session.payment.paid' || eventType === 'payment.paid') {
    const checkoutId = event?.data?.attributes?.data?.attributes?.checkout_session_id
      || event?.data?.attributes?.data?.id
    if (checkoutId) {
      await fetch(`${supabaseUrl}/rest/v1/payments?provider_reference=eq.${encodeURIComponent(checkoutId)}`, {
        method: 'PATCH',
        headers: { ...serviceHeaders, Prefer: 'return=minimal' },
        body: JSON.stringify({ status: 'paid', verified_at: new Date().toISOString() })
      })
    }
  }

  return new Response(JSON.stringify({ received: true }), { status: 200, headers: { 'Content-Type': 'application/json' } })
})
