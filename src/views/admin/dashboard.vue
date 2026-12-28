<script setup>
import { onMounted, ref } from 'vue'
import {
  ArrowUpRight,
  Activity,
  CreditCard,
  FileText,
  MessageSquareText,
  UsersRound
} from '@lucide/vue'
import { requireSupabase } from '../../supabase/supabase.js'

const summary = ref([['Applications', '—'], ['Profiles', '—'], ['Payments', '—'], ['Inquiries', '—']])
const demoPasswordOnly = import.meta.env.VITE_DEMO_SKIP_MFA === 'true'
const summaryIcons = [FileText, UsersRound, CreditCard, MessageSquareText]
onMounted(async () => {
  try {
    const supabase = requireSupabase()
    const [applications, profiles, payments, inquiries] = await Promise.all([
      supabase.from('bail_applications').select('id', { count: 'exact', head: true }),
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('payments').select('id', { count: 'exact', head: true }),
      supabase.from('inquiries').select('id', { count: 'exact', head: true })
    ])
    summary.value = [
      ['Applications', String(applications.count ?? 0)],
      ['Profiles', String(profiles.count ?? 0)],
      ['Payments', String(payments.count ?? 0)],
      ['Inquiries', String(inquiries.count ?? 0)]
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
        <p class="text-sm font-semibold text-[#2d6a4f]">Administrator portal</p>
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Admin overview</h1>
        <p class="mt-2 text-base leading-7 text-slate-600">Monitor operations, collections, and recent system activity.</p>
      </div>
      <div class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 pr-4 shadow-sm">
        <div class="relative grid size-12 place-items-center rounded-full bg-[#081c15] font-DM text-lg font-bold text-[#b7e4c7]">A<span class="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-emerald-500"></span></div>
        <div>
          <p class="text-sm font-bold text-[#0c2340]">Administrator</p>
          <p class="text-xs text-slate-500">{{ demoPasswordOnly ? 'Password-only demo' : 'MFA enabled' }}</p>
        </div>
      </div>
    </header>
    <section class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Admin overview statistics">
      <article v-for="(card, index) in summary" :key="card[0]"
        class="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,.06)] transition hover:-translate-y-0.5 hover:border-[#2d6a4f]/30 hover:shadow-[0_18px_45px_rgba(15,23,42,.1)]">
        <div class="flex items-start justify-between">
          <div class="grid size-11 place-items-center rounded-xl bg-[#edf6f1] text-[#2d6a4f]">
            <component :is="summaryIcons[index]" class="size-5" aria-hidden="true" />
          </div>
          <ArrowUpRight class="size-4 text-slate-300 transition group-hover:text-[#2d6a4f]" aria-hidden="true" />
        </div>
        <p class="mt-5 text-sm font-semibold text-slate-500">{{ card[0] }}</p>
        <p class="mt-1 font-DM text-4xl font-bold text-[#0c2340]">{{ card[1] }}</p>
        <p class="mt-2 text-xs text-slate-400">Live overview</p>
      </article>
    </section>
    <section class="mt-6 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
      <article class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,.05)]">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">System feed</p>
            <h2 class="mt-1 font-DM text-xl font-bold text-[#0c2340]">Recent activity</h2>
          </div>
          <Activity class="size-5 text-slate-400" aria-hidden="true" />
        </div>
        <div class="mt-5 grid min-h-36 place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-5 text-center">
          <div>
            <p class="font-semibold text-slate-700">No recent activity</p>
            <p class="mt-1 text-sm text-slate-400">New system events will appear here.</p>
          </div>
        </div>
      </article>
      <article class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,.05)]">
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Shortcuts</p>
        <h2 class="mt-1 font-DM text-xl font-bold text-[#0c2340]">Operations</h2>
        <div class="mt-5 grid gap-2">
          <RouterLink to="/admin/accounts" class="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0c2340] transition hover:border-[#2d6a4f]/30 hover:bg-[#f7faf8]">
            Manage accounts <ArrowUpRight class="size-4" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/admin/collections" class="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0c2340] transition hover:border-[#2d6a4f]/30 hover:bg-[#f7faf8]">
            View collections <ArrowUpRight class="size-4" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/admin/reports" class="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0c2340] transition hover:border-[#2d6a4f]/30 hover:bg-[#f7faf8]">
            Open reports <ArrowUpRight class="size-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </article>
    </section>
  </main>
</template>
