// Shared guard for the admin-* edge functions. They use the service role key,
// so every request must present the `x-admin-secret` header matching the
// ADMIN_FUNCTIONS_SECRET function secret. If that secret is not configured,
// all requests are rejected.

export const corsHeaders = {
  'Access-Control-Allow-Origin': Deno.env.get('ADMIN_ALLOWED_ORIGIN') ?? 'https://admin.nexdrak.com',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-admin-secret',
  'Vary': 'Origin',
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return diff === 0
}

export function isAuthorized(req: Request): boolean {
  const expected = Deno.env.get('ADMIN_FUNCTIONS_SECRET')
  const provided = req.headers.get('x-admin-secret')
  if (!expected || !provided) return false
  return timingSafeEqual(provided, expected)
}

export function unauthorized(): Response {
  return new Response(
    JSON.stringify({ error: 'Unauthorized' }),
    { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}

export function errorResponse(error: unknown): Response {
  console.error(error)
  return new Response(
    JSON.stringify({ error: 'Request failed' }),
    { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}
