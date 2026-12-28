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
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#081c15] sm:text-4xl">Admin overview</h1>
        <p class="mt-2 text-base leading-7 text-slate-600">Monitor operations, collections, and recent system activity.</p>
      </div>
      <div class="flex items-center gap-3 bg-[#081c15] px-4 py-3 text-white">
        <div class="relative grid size-12 place-items-center rounded-full bg-[#b7e4c7] font-DM text-lg font-bold text-[#081c15]">A</div>
        <div>
          <p class="text-sm font-bold">Administrator</p>
          <p class="text-xs text-white/70">{{ demoPasswordOnly ? 'Password-only demo' : 'MFA enabled' }}</p>
        </div>
      </div>
    </header>
    <section class="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-label="Admin overview statistics">
      <article v-for="(card, index) in summary" :key="card[0]"
        :class="cardThemes[index]"
        class="group relative overflow-hidden p-5 transition hover:-translate-y-1">
        <div class="flex items-start justify-between">
          <div :class="iconThemes[index]" class="grid size-11 place-items-center">
            <component :is="summaryIcons[index]" class="size-5" aria-hidden="true" />
          </div>
          <ArrowUpRight :class="accentThemes[index]" class="size-4 opacity-70 transition group-hover:opacity-100" aria-hidden="true" />
        </div>
        <p :class="index === 0 ? 'text-white/70' : 'text-[#081c15]/70'" class="mt-5 text-sm font-semibold">{{ card[0] }}</p>
        <p class="mt-1 font-DM text-4xl font-bold">{{ card[1] }}</p>
        <p :class="accentThemes[index]" class="mt-2 text-xs">Live overview</p>
      </article>
    </section>
    <section class="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
      <article>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">System feed</p>
            <h2 class="mt-1 font-DM text-2xl font-bold text-[#081c15]">Recent activity</h2>
          </div>
          <Activity class="size-5 text-slate-400" aria-hidden="true" />
        </div>
        <div class="mt-5 grid min-h-36 place-items-center bg-[#f4f1ea] py-8 text-center">
          <div>
            <p class="font-semibold text-slate-700">No recent activity</p>
            <p class="mt-1 text-sm text-slate-400">New system events will appear here.</p>
          </div>
        </div>
      </article>
      <article>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Shortcuts</p>
        <h2 class="mt-1 font-DM text-2xl font-bold text-[#081c15]">Operations</h2>
        <div class="mt-5 grid">
          <RouterLink to="/admin/accounts" class="flex items-center justify-between py-4 text-sm font-semibold text-[#081c15] transition hover:text-[#2d6a4f]">
            Manage accounts <ArrowUpRight class="size-4" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/admin/collections" class="flex items-center justify-between py-4 text-sm font-semibold text-[#081c15] transition hover:text-[#2d6a4f]">
            View collections <ArrowUpRight class="size-4" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/admin/reports" class="flex items-center justify-between py-4 text-sm font-semibold text-[#081c15] transition hover:text-[#2d6a4f]">
            Open reports <ArrowUpRight class="size-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </article>
    </section>
  </main>
</template>
