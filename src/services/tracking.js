import { requireSupabase } from '../supabase/supabase.js'

export async function listMyTrackers() {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  const { data, error } = await supabase
    .from('application_trackers')
    .select('id,application_type,application_id,status,note,created_at')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}
