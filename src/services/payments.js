import { requireSupabase } from '../supabase/supabase.js'

export async function listMyPayments() {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  const { data, error } = await supabase
    .from('payments')
    .select('id,application_type,application_id,amount,method,status,provider_reference,receipt_reference,proof_path,created_at')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function createManualPayment({ applicationType, applicationId, method, reference, proof }) {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  let proofPath = null
  if (proof) {
    const safeName = proof.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    proofPath = `${user.id}/${crypto.randomUUID()}-${safeName}`
    const { error: uploadError } = await supabase.storage
      .from('payment-proofs')
      .upload(proofPath, proof)
    if (uploadError) throw uploadError
  }
  const { data, error } = await supabase
    .from('payments')
    .insert({
      client_id: user.id,
      application_type: applicationType,
      application_id: applicationId,
      method,
      status: 'pending',
      provider_reference: method === 'gcash' ? reference : null,
      proof_path: proofPath,
      receipt_reference: method === 'cash' ? reference : null
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function startPayMongoCheckout(paymentId) {
  const supabase = requireSupabase()
  const { data, error } = await supabase.functions.invoke('paymongo-checkout', { body: { paymentId } })
  if (error) throw error
  return data
}

export async function createPayMongoPayment({ applicationType, applicationId }) {
  const supabase = requireSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError) throw authError
  const { data, error } = await supabase
    .from('payments')
    .insert({
      client_id: user.id,
      application_type: applicationType,
      application_id: applicationId,
      method: 'paymongo',
      status: 'pending'
    })
    .select()
    .single()
  if (error) throw error
  return data
}
