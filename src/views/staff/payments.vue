<script setup>
import { onMounted, ref } from 'vue'
import { requireSupabase } from '../../supabase/supabase.js'

const payments = ref([])
const errorMessage = ref('')

async function refresh() {
  const supabase = requireSupabase()
  const { data, error } = await supabase
    .from('payments')
    .select('id,client_id,application_type,application_id,amount,method,status,provider_reference,receipt_reference,proof_path,created_at')
    .order('created_at', { ascending: false })
  if (error) throw error
  payments.value = data || []
}

onMounted(async () => { try { await refresh() } catch (error) { errorMessage.value = error.message } })

async function verify(payment) {
  const supabase = requireSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  const { error } = await supabase
    .from('payments')
    .update({ status: 'paid', verified_by: user.id, verified_at: new Date().toISOString() })
    .eq('id', payment.id)
  if (error) errorMessage.value = error.message
  else await refresh()
}
</script>

<template>
  <main>
    <header>
      <p class="text-sm font-semibold text-[#2d6a4f]">Staff workspace</p>
      <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Verify payments</h1>
      <p class="mt-2 max-w-2xl leading-7 text-slate-600">Verify GCash and cash records only after checking official records.</p>
    </header>
    <p v-if="errorMessage" role="alert" class="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ errorMessage }}</p>
    <section v-if="payments.length" class="mt-8 grid gap-4 xl:grid-cols-2">
      <article v-for="payment in payments" :key="payment.id" class="border border-slate-200/80 bg-white p-5">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="font-DM text-lg font-bold text-[#0c2340]">{{ payment.application_type }} — {{ payment.method }}</p>
            <p class="mt-2 text-sm text-slate-600">Client {{ payment.client_id }}</p>
            <p v-if="payment.provider_reference" class="mt-1 text-xs text-slate-400">Reference: {{ payment.provider_reference }}</p>
            <p v-if="payment.receipt_reference" class="mt-1 text-xs text-slate-400">Receipt: {{ payment.receipt_reference }}</p>
          </div>
          <span class="rounded-full bg-[#edf6f1] px-3 py-1 text-xs font-bold capitalize text-[#2d6a4f]">{{ payment.status }}</span>
        </div>
        <button v-if="payment.status !== 'paid' && payment.method !== 'paymongo'" type="button" @click="verify(payment)" class="mt-5 rounded-xl bg-[#2d6a4f] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#24563f]">Verify payment</button>
      </article>
    </section>
    <section v-else class="mt-8 grid min-h-72 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white text-center">
      <div><p class="font-semibold text-slate-700">No payments</p><p class="mt-1 text-sm text-slate-500">Payment records will appear here.</p></div>
    </section>
  </main>
</template>
