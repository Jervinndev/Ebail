<script setup>
import { computed } from 'vue'
import {
  LayoutDashboard,
  FileText,
  CirclePlus,
  FolderUp,
  ChartNoAxesCombined,
  CalendarDays,
  CreditCard,
  Undo2,
  Bell,
  MessageSquareText,
  UserRound,
  CircleHelp,
  ClipboardCheck,
  UsersRound,
  BarChart3,
  ReceiptText,
  Search,
  Settings,
  Archive,
  FileChartColumn,
  LogOut
} from '@lucide/vue'

const props = defineProps({
  role: { type: String, required: true }
})

const menus = {
  client: [
    ['Dashboard', '/client', LayoutDashboard],
    ['Applications', '/client/applications', FileText],
    ['New application', '/client/applications/new', CirclePlus],
    ['Documents', '/client/documents', FolderUp],
    ['Progress', '/client/tracking', ChartNoAxesCombined],
    ['Appointments', '/client/appointments', CalendarDays],
    ['Payments', '/client/payments', CreditCard],
    ['Refund requests', '/client/refunds', Undo2],
    ['Notifications', '/client/notifications', Bell],
    ['Feedback', '/client/feedback', MessageSquareText],
    ['Profile', '/client/profile', UserRound],
    ['Support', '/client/support', CircleHelp],
  ],
  staff: [
    ['Dashboard', '/staff', LayoutDashboard],
    ['Review applications', '/staff/applications', ClipboardCheck],
    ['Appointments', '/staff/appointments', CalendarDays],
    ['Payments', '/staff/payments', CreditCard],
    ['Client records', '/staff/client-records', UsersRound],
    ['Notifications', '/staff/notifications', Bell],
  ],
  admin: [
    ['Dashboard', '/admin', LayoutDashboard],
    ['Analytics', '/admin/analytics', BarChart3],
    ['Collections', '/admin/collections', ReceiptText],
    ['Refunds', '/admin/refunds', Undo2],
    ['Accounts', '/admin/accounts', UsersRound],
    ['Inquiries', '/admin/inquiries', Search],
    ['Feedback', '/admin/feedback', MessageSquareText],
    ['Audit logs', '/admin/audit-logs', ClipboardCheck],
    ['Settings', '/admin/settings', Settings],
    ['Backup', '/admin/backup', Archive],
    ['Reports', '/admin/reports', FileChartColumn],
  ]
}

const title = computed(() => props.role.charAt(0).toUpperCase() + props.role.slice(1))
</script>

<template>
  <aside
    class="sticky top-0 hidden h-screen w-20 shrink-0 overflow-y-auto border-r border-white/10 bg-[#071711] p-3 text-white shadow-[12px_0_40px_rgba(7,23,17,.12)] md:block md:w-[260px] md:p-5">
    <RouterLink to="/" class="flex items-center justify-center gap-3 rounded-xl px-1 py-2 md:justify-start md:px-2"
      aria-label="eBail home">
      <img src="/src/assets/Gemini_Generated_Image_b214e70467c7814e.jpeg" alt="" class="h-11 w-11 rounded-xl object-cover ring-1 ring-white/15" />
      <div class="hidden md:block">
        <p class="font-DM text-lg font-bold leading-none">iBail</p>
        <p class="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-200/70">{{ title }} portal</p>
      </div>
    </RouterLink>

    <nav :aria-label="`${role} navigation`" class="mt-7 space-y-1 pb-24">
      <RouterLink v-for="[label, to, icon] in menus[role]" :key="to" :to="to"
        class="group flex items-center justify-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-300/80 transition hover:bg-white/[0.07] hover:text-white md:justify-start"
        active-class="bg-[#2d6a4f] !text-white shadow-[0_8px_24px_rgba(45,106,79,.28)]" exact-active-class="bg-[#2d6a4f] !text-white shadow-[0_8px_24px_rgba(45,106,79,.28)]">
        <component :is="icon" class="size-[19px] shrink-0" aria-hidden="true" />
        <span class="hidden md:inline">{{ label }}</span>
      </RouterLink>
    </nav>

    <div class="fixed bottom-4 left-3 w-14 border-t border-white/10 pt-4 md:left-5 md:w-[220px]">
      <RouterLink to="/login"
        class="block rounded-xl px-3 py-3 text-center text-sm font-semibold text-slate-300/80 hover:bg-white/[0.07] hover:text-white md:text-left">
        <span class="flex items-center justify-center gap-3 md:justify-start">
          <LogOut class="size-5 shrink-0" aria-hidden="true" />
          <span class="hidden md:inline">Sign out</span>
        </span>
      </RouterLink>
    </div>
  </aside>
</template>
