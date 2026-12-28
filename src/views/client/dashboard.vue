<script setup>
import { onMounted, ref } from 'vue'
import { ArrowRight } from '@lucide/vue'
import { requireSupabase } from '../../supabase/supabase.js'

const summary = ref([
  ['Active applications', '—'],
  ['Documents', '—'],
  ['Appointments', '—'],
  ['Pending payments', '—']
])
const profile = ref(null)
const cardThemes = [
  'bg-[#081c15] text-white',
  'bg-[#b7e4c7] text-[#081c15]',
  'bg-[#f4f1ea] text-[#081c15]',
  'bg-[#e0ac47] text-[#081c15]'
]
const iconThemes = [
  'bg-white/10 text-[#b7e4c7]',
  'bg-[#081c15]/10 text-[#081c15]',
  'bg-[#081c15]/10 text-[#081c15]',
  'bg-white/25 text-[#081c15]'
]
const accentThemes = [
  'text-[#b7e4c7]',
  'text-[#2d6a4f]',
  'text-[#2d6a4f]',
  'text-[#081c15]'
]

onMounted(async () => {
  try {
    const supabase = requireSupabase()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data: profileRow } = await supabase
      .from('profiles')
      .select('full_name,email')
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
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#081c15] sm:text-4xl">Your dashboard</h1>
        <p class="mt-2 max-w-2xl text-base leading-7 text-slate-600">Keep track of applications, documents,
          appointments, and the next step in your request.</p>
      </div>
      <div class="flex items-center gap-3 px-4 py-3 text-black">
        <div class="grid size-10 place-items-center rounded-full bg-[#b7e4c7] font-DM text-lg font-bold text-[#081c15]">
          C</div>
        <div>
          <p class="text-sm font-bold">{{ profile?.full_name || 'Client account' }}</p>
          <p class="max-w-52 truncate text-xs text-black/70">{{ profile?.email || 'iBail member' }}</p>
        </div>
      </div>
    </header>

    <section class="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 grid-cols-2" aria-label="Client overview statistics">
      <article v-for="(card, index) in summary" :key="card[0]" :class="cardThemes[index]"
        class="p-5 transition hover:-translate-y-1">
        <div :class="iconThemes[index]" class="grid size-10 place-items-center text-sm font-bold">
          {{ String(index + 1).padStart(2, '0') }}</div>
        <p :class="index === 0 ? 'text-white/70' : 'text-[#081c15]/70'" class="mt-5 text-sm font-semibold">{{ card[0] }}
        </p>
        <p class="mt-1 font-DM text-4xl font-bold">{{ card[1] }}</p>
        <p :class="accentThemes[index]" class="mt-2 text-xs">Updated now</p>
      </article>
    </section>

    <section class="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
      <article>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">System feed</p>
        <h2 class="mt-1 font-DM text-2xl font-bold text-[#081c15]">Recent activity</h2>
        <div class="mt-5 grid min-h-48 place-items-center bg-[#f4f1ea] py-8 text-center">
          <div>
            <p class="font-semibold text-slate-700">No recent activity</p>
            <p class="mt-1 text-sm text-slate-500">Updates on your applications will appear here.</p>
          </div>
        </div>
      </article>
      <article>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Shortcuts</p>
        <h2 class="mt-1 font-DM text-2xl font-bold text-[#081c15]">Quick actions</h2>
        <div class="mt-5 grid gap-3">
          <RouterLink to="/client/applications/new"
            class="flex items-center justify-between rounded-xl border border-[#081c15]/10 bg-white px-4 py-4 text-sm font-bold text-[#081c15] transition hover:border-[#2d6a4f]/30 hover:bg-[#f4f1ea] hover:text-[#2d6a4f]">
            <span>New application</span>
            <ArrowRight class="size-5 shrink-0" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/client/documents"
            class="flex items-center justify-between rounded-xl border border-[#081c15]/10 bg-white px-4 py-4 text-sm font-bold text-[#081c15] transition hover:border-[#2d6a4f]/30 hover:bg-[#f4f1ea] hover:text-[#2d6a4f]">
            <span>Upload documents</span>
            <ArrowRight class="size-5 shrink-0" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/client/tracking"
            class="flex items-center justify-between rounded-xl border border-[#081c15]/10 bg-white px-4 py-4 text-sm font-bold text-[#081c15] transition hover:border-[#2d6a4f]/30 hover:bg-[#f4f1ea] hover:text-[#2d6a4f]">
            <span>View progress</span>
            <ArrowRight class="size-5 shrink-0" aria-hidden="true" />
          </RouterLink>
        </div>
      </article>
    </section>
  </main>
</template>
