import { requireSupabase } from '../supabase/supabase.js'

export async function listClientAppointments() {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  const { data, error } = await supabase
    .from('schedules')
    .select('id,starts_at,ends_at,status,appointment_type,notes,assigned_staff_id')
    .eq('client_id', user.id)
    .order('starts_at', { ascending: true })
  if (error) throw error
  return data || []
}

export async function requestAppointment({ startsAt, endsAt, appointmentType, notes }) {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  const { data, error } = await supabase
    .from('schedules')
    .insert({
      client_id: user.id,
      starts_at: startsAt,
      ends_at: endsAt,
      appointment_type: appointmentType,
      notes,
      status: 'pending'
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function listStaffAppointments() {
  const supabase = requireSupabase()
  const { data, error } = await supabase
    .from('schedules')
    .select('id,client_id,assigned_staff_id,starts_at,ends_at,status,appointment_type,notes')
    .order('starts_at', { ascending: true })
  if (error) throw error
  return data || []
}
