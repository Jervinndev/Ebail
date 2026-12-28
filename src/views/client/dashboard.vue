<script setup>
import { onMounted, ref } from 'vue'
import { requireSupabase } from '../../supabase/supabase.js'

const summary = ref([
  ['Active applications', '—'],
  ['Documents', '—'],
  ['Appointments', '—'],
  ['Pending payments', '—']
])
const profile = ref(null)

onMounted(async () => {
  try {
    const supabase = requireSupabase()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data: profileRow } = await supabase
      .from('profiles')
      .select('full_name,email,phone')
      .eq('id', user.id)
      .maybeSingle()
    profile.value = profileRow
    const [applications, documents, appointments, payments] = await Promise.all([
      supabase.from('bail_applications').select('id', { count: 'exact', head: true }).eq('client_id', user.id),
      supabase.from('uploaded_documents').select('id', { count: 'exact', head: true }).eq('client_id', user.id),
      supabase.from('schedules').select('id', { count: 'exact', head: true }).eq('client_id', user.id),
      supabase.from('payments').select('id', { count: 'exact', head: true }).eq('client_id', user.id).eq('status', 'pending')
    ])
    summary.value = [
      ['Active applications', String(applications.count ?? 0)],
      ['Documents', String(documents.count ?? 0)],
      ['Appointments', String(appointments.count ?? 0)],
      ['Pending payments', String(payments.count ?? 0)]
    ]
  } catch {
    summary.value = summary.value.map(([label]) => [label, '—'])
  }
})
</script>

<template>
  <main>
    <header class="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p class="text-sm font-semibold text-[#2d6a4f]">Client portal</p>
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Your dashboard</h1>
        <p class="mt-2 max-w-2xl text-base leading-7 text-slate-600">Keep track of applications, documents, appointments, and the next step in your request.</p>
      </div>
      <div class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 pr-4 shadow-sm">
        <div class="grid size-12 place-items-center rounded-full bg-[#b7e4c7] font-DM text-lg font-bold text-[#081c15]">C</div>
        <div>
          <p class="text-sm font-bold text-[#081c15]">{{ profile?.full_name || 'Client account' }}</p>
          <p class="max-w-52 truncate text-xs text-slate-500">{{ profile?.email || 'iBail member' }}</p>
          <p v-if="profile?.phone" class="text-xs text-slate-400">{{ profile.phone }}</p>
        </div>
      </div>
    </header>

    <section class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Client overview statistics">
      <article v-for="(card, index) in summary" :key="card[0]"
        class="border border-slate-200/80 bg-white p-5">
        <div class="grid size-10 place-items-center rounded-xl bg-[#edf6f1] text-sm font-bold text-[#2d6a4f]">{{ index + 1 }}</div>
        <p class="mt-5 text-sm font-semibold text-slate-500">{{ card[0] }}</p>
        <p class="mt-1 font-DM text-4xl font-bold text-[#0c2340]">{{ card[1] }}</p>
        <p class="mt-2 text-xs text-slate-400">Updated now</p>
      </article>
    </section>

    <section class="mt-6 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
      <article class="border border-slate-200/80 bg-white p-6">
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">System feed</p>
        <h2 class="mt-1 font-DM text-xl font-bold text-[#0c2340]">Recent activity</h2>
        <div class="mt-5 grid min-h-48 place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-5 text-center">
          <div><p class="font-semibold text-slate-700">No recent activity</p><p class="mt-1 text-sm text-slate-500">Updates on your applications will appear here.</p></div>
        </div>
      </article>
      <article class="border border-slate-200/80 bg-white p-6">
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Shortcuts</p>
        <h2 class="mt-1 font-DM text-xl font-bold text-[#0c2340]">Quick actions</h2>
        <div class="mt-5 grid gap-2">
          <RouterLink to="/client/applications/new" class="rounded-xl bg-[#081c15] px-4 py-3 text-center text-sm font-bold text-white hover:bg-[#1b4332]">New application</RouterLink>
          <RouterLink to="/client/documents" class="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-[#0c2340] hover:bg-slate-50">Upload documents</RouterLink>
          <RouterLink to="/client/tracking" class="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-[#0c2340] hover:bg-slate-50">View progress</RouterLink>
        </div>
      </article>
    </section>
  </main>
</template>
