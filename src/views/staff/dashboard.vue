<script setup>
import { onMounted, ref } from 'vue'
import { requireSupabase } from '../../supabase/supabase.js'

const summary = ref([['Pending applications', '—'], ['Documents to verify', '—'], ['Appointments today', '—']])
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
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Staff overview</h1>
        <p class="mt-2 text-base leading-7 text-slate-600">Review assigned work and keep client records moving.</p>
      </div>
      <div class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 pr-4 shadow-sm">
        <div class="relative grid size-12 place-items-center rounded-xl bg-[#e0ac47] font-DM text-lg font-bold text-[#0c2340]">S</div>
        <div><p class="text-sm font-bold text-[#0c2340]">Staff workspace</p><p class="text-xs text-slate-500">Available</p></div>
      </div>
    </header>
    <section class="mt-8 grid gap-4 sm:grid-cols-3" aria-label="Staff overview statistics">
      <article v-for="(card, index) in summary" :key="card[0]"
        class="border border-slate-200/80 bg-white p-5">
        <div class="grid size-10 place-items-center rounded-xl bg-[#edf6f1] text-sm font-bold text-[#2d6a4f]">{{ index + 1 }}</div>
        <p class="mt-5 text-sm font-semibold text-slate-500">{{ card[0] }}</p>
        <p class="mt-1 font-DM text-4xl font-bold text-[#0c2340]">{{ card[1] }}</p>
        <p class="mt-2 text-xs text-slate-400">Needs attention</p>
      </article>
    </section>
    <section class="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Work queue</p>
          <h2 class="font-DM text-xl font-bold text-[#0c2340]">Pending tasks</h2>
          <p class="mt-1 text-sm text-slate-500">Applications and documents that need attention.</p>
        </div>
        <RouterLink to="/staff/applications" class="rounded-xl bg-[#081c15] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1b4332]">Open queue</RouterLink>
      </div>
      <div class="mt-5 grid min-h-48 place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-5 text-center">
        <div><p class="font-semibold text-slate-700">No pending tasks</p><p class="mt-1 text-sm text-slate-400">Assigned work will appear here.</p></div>
      </div>
    </section>
  </main>
</template>
