import { requireSupabase } from '../supabase/supabase.js'

export async function uploadApplicationDocument({ file, applicationType, applicationId }) {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  if (!user) throw new Error('Please log in.')

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const path = `${user.id}/${applicationType}/${applicationId}/${crypto.randomUUID()}-${safeName}`
  const { error: uploadError } = await supabase.storage
    .from('application-documents')
    .upload(path, file, { upsert: false })
  if (uploadError) throw uploadError

  const { data, error } = await supabase
    .from('uploaded_documents')
    .insert({
      client_id: user.id,
      application_type: applicationType,
      application_id: applicationId,
      storage_path: path,
      document_type: file.type
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function listMyDocuments() {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  const { data, error } = await supabase
    .from('uploaded_documents')
    .select('id,application_type,application_id,storage_path,status,rejection_reason,uploaded_at')
    .eq('client_id', user.id)
    .order('uploaded_at', { ascending: false })
  if (error) throw error
  return data || []
}
