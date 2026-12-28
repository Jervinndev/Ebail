<script setup>
import { onMounted, ref } from 'vue'
import { requireSupabase } from '../../supabase/supabase.js'

const profile = ref(null)
const errorMessage = ref('')

onMounted(async () => {
  try {
    const supabase = requireSupabase()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data, error } = await supabase
      .from('profiles')
      .select('id,full_name,email,phone,role,status')
      .eq('id', user.id)
      .maybeSingle()
    if (error) throw error
    profile.value = data
  } catch (error) {
    errorMessage.value = error.message
  }
})
</script>

<template>
  <main>
    <header>
      <p class="text-sm font-semibold text-[#2d6a4f]">Client account</p>
      <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#081c15] sm:text-4xl">Profile</h1>
      <p class="mt-2 text-slate-600">Review your registered account information.</p>
    </header>
    <p v-if="errorMessage" role="alert" class="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ errorMessage }}</p>
    <section v-if="profile" class="mt-8 overflow-hidden border border-slate-200/80 bg-white">
      <div class="border-b border-white/10 bg-[#081c15] px-6 py-5 text-white">
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#b7e4c7]">Registered client</p>
        <p class="mt-1 font-DM text-2xl font-bold">{{ profile.full_name || 'Client account' }}</p>
      </div>
      <dl class="grid gap-px bg-slate-200 sm:grid-cols-2">
        <div class="bg-white p-5"><dt class="text-xs font-bold uppercase tracking-wide text-slate-400">Full name</dt><dd class="mt-1 font-semibold text-[#081c15]">{{ profile.full_name || 'Not provided' }}</dd></div>
        <div class="bg-white p-5"><dt class="text-xs font-bold uppercase tracking-wide text-slate-400">Email</dt><dd class="mt-1 break-all font-semibold text-[#081c15]">{{ profile.email || 'Not provided' }}</dd></div>
        <div class="bg-white p-5"><dt class="text-xs font-bold uppercase tracking-wide text-slate-400">Phone</dt><dd class="mt-1 font-semibold text-[#081c15]">{{ profile.phone || 'Not provided' }}</dd></div>
        <div class="bg-white p-5"><dt class="text-xs font-bold uppercase tracking-wide text-slate-400">Account status</dt><dd class="mt-1 font-bold capitalize text-[#2d6a4f]">{{ profile.status || 'active' }}</dd></div>
      </dl>
    </section>
  </main>
</template>
