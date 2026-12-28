import { buildEmail } from '../_shared/emailTemplates.js'

const corsHeaders = (origin) => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
})

Deno.serve(async (request) => {
  const allowedOrigin = Deno.env.get('APP_ORIGIN') || ''
  const requestOrigin = request.headers.get('Origin') || ''
  const headers = corsHeaders(requestOrigin && requestOrigin === allowedOrigin ? allowedOrigin : 'null')

  if (request.method === 'OPTIONS') return new Response('ok', { headers })
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers })
  if (!allowedOrigin || requestOrigin !== allowedOrigin) {
    return new Response('Origin not allowed', { status: 403, headers })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
  const resendKey = Deno.env.get('RESEND_API_KEY')
  const emailFrom = Deno.env.get('EMAIL_FROM')
  if (!supabaseUrl || !anonKey || !resendKey || !emailFrom) {
    return new Response('Email function is not configured', { status: 500, headers })
  }

  const authorization = request.headers.get('Authorization') || ''
  if (!authorization.startsWith('Bearer ')) {
    return new Response('Unauthorized', { status: 401, headers })
  }

  const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { apikey: anonKey, Authorization: authorization }
  })
  if (!userResponse.ok) return new Response('Unauthorized', { status: 401, headers })
  const user = await userResponse.json()

  const profileResponse = await fetch(
    `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=role,status`,
    { headers: { apikey: anonKey, Authorization: authorization } }
  )
  const profiles = await profileResponse.json()
  const profile = profiles?.[0]
  if (!profile || profile.status !== 'active' || !['staff', 'admin'].includes(profile.role)) {
    return new Response('Forbidden', { status: 403, headers })
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return new Response('Invalid JSON', { status: 400, headers })
  }

  if (!payload.to || !payload.type) {
    return new Response('to and type are required', { status: 400, headers })
  }

  let email
  try {
    email = buildEmail(payload.type, payload.data)
  } catch (error) {
    return new Response(error.message, { status: 400, headers })
  }

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: emailFrom,
      to: [payload.to],
      subject: email.subject,
      html: email.html
    })
  })

  if (!resendResponse.ok) {
    const detail = await resendResponse.text()
    console.error('Email provider rejected request', resendResponse.status, detail)
    return new Response('Email provider rejected request', { status: 502, headers })
  }

  return new Response(JSON.stringify({ sent: true }), {
    status: 200,
    headers: { ...headers, 'Content-Type': 'application/json' }
  })
})
