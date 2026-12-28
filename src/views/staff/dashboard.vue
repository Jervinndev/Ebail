<script setup>
import { onMounted, ref } from 'vue'
import { requireSupabase } from '../../supabase/supabase.js'

const summary = ref([['Pending applications', '—'], ['Documents to verify', '—'], ['Appointments today', '—']])
const cardThemes = [
  'bg-[#081c15] text-white',
  'bg-[#b7e4c7] text-[#081c15]',
  'bg-[#e0ac47] text-[#081c15]'
]
const accentThemes = ['text-[#b7e4c7]', 'text-[#2d6a4f]', 'text-[#081c15]']
const iconThemes = [
  'bg-white/10 text-[#b7e4c7]',
  'bg-[#081c15]/10 text-[#081c15]',
  'bg-white/25 text-[#081c15]'
]
onMounted(async () => {
  try {
    const supabase = requireSupabase()
    const [applications, documents, appointments] = await Promise.all([
      supabase.from('bail_applications').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('uploaded_documents').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('schedules').select('id', { count: 'exact', head: true }).gte('starts_at', new Date().toISOString())
    ])
    summary.value = [
      ['Pending applications', String(applications.count ?? 0)],
      ['Documents to verify', String(documents.count ?? 0)],
      ['Appointments upcoming', String(appointments.count ?? 0)]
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
        <p class="text-sm font-semibold text-[#2d6a4f]">Staff portal</p>
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#081c15] sm:text-4xl">Staff overview</h1>
        <p class="mt-2 text-base leading-7 text-slate-600">Review assigned work and keep client records moving.</p>
      </div>
      <div class="flex items-center gap-3 bg-[#081c15] px-4 py-3 text-white">
        <div class="grid size-12 place-items-center rounded-full bg-[#b7e4c7] font-DM text-lg font-bold text-[#081c15]">S</div>
        <div><p class="text-sm font-bold">Staff workspace</p><p class="text-xs text-white/70">Available</p></div>
      </div>
    </header>
    <section class="mt-10 grid gap-5 sm:grid-cols-3" aria-label="Staff overview statistics">
      <article v-for="(card, index) in summary" :key="card[0]"
        :class="cardThemes[index]"
        class="p-5 transition hover:-translate-y-1">
        <div :class="iconThemes[index]" class="grid size-10 place-items-center text-sm font-bold">{{ String(index + 1).padStart(2, '0') }}</div>
        <p :class="index === 0 ? 'text-white/70' : 'text-[#081c15]/70'" class="mt-5 text-sm font-semibold">{{ card[0] }}</p>
        <p class="mt-1 font-DM text-4xl font-bold">{{ card[1] }}</p>
        <p :class="accentThemes[index]" class="mt-2 text-xs">Needs attention</p>
      </article>
    </section>
    <section class="mt-12">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Work queue</p>
          <h2 class="font-DM text-2xl font-bold text-[#081c15]">Pending tasks</h2>
          <p class="mt-1 text-sm text-slate-500">Applications and documents that need attention.</p>
        </div>
        <RouterLink to="/staff/applications" class="bg-[#081c15] px-5 py-3 text-sm font-bold text-white hover:bg-[#1b4332]">Open queue</RouterLink>
      </div>
      <div class="mt-5 grid min-h-48 place-items-center bg-[#f4f1ea] py-8 text-center">
        <div><p class="font-semibold text-slate-700">No pending tasks</p><p class="mt-1 text-sm text-slate-400">Assigned work will appear here.</p></div>
      </div>
    </section>
  </main>
</template>
