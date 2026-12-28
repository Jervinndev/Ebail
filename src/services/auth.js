import { requireSupabase } from '../supabase/supabase.js'

export async function getSessionProfile() {
  const supabase = requireSupabase()
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) throw error
  if (!session) return null

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, role, status, full_name, email, phone')
    .eq('id', session.user.id)
    .maybeSingle()
  if (profileError) throw profileError
  return { session, profile }
}

