import { requireSupabase } from '../supabase/supabase.js'

export const applicationTypes = {
  bail: { table: 'bail_applications', label: 'Bail application' },
  surety: { table: 'surety_applications', label: 'Surety application' },
  notary: { table: 'notary_requests', label: 'Notary request' },
  consultation: { table: 'office_consultation_requests', label: 'Office consultation' }
}

export async function createApplication(type, details) {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  if (!user) throw new Error('Please log in.')

  const config = applicationTypes[type]
  if (!config) throw new Error('Invalid application type.')
  const detailField = type === 'notary'
    ? 'request_details'
    : type === 'consultation'
      ? 'request_details'
      : 'case_details'

  const { data, error } = await supabase
    .from(config.table)
    .insert({ client_id: user.id, [detailField]: details })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function listMyApplications() {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  if (!user) return []

  const results = await Promise.all(
    Object.entries(applicationTypes).map(async ([type, config]) => {
      const { data, error } = await supabase
        .from(config.table)
        .select('id,status,created_at')
        .eq('client_id', user.id)
        .order('created_at', { ascending: false })
      if (error) throw error
      return (data || []).map((item) => ({ ...item, type }))
    })
  )
  return results.flat()
}
