<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  BarChart3,
  ChartNoAxesCombined,
  CirclePlus,
  CreditCard,
  FileText,
  LayoutDashboard,
  ReceiptText,
  UserRound,
  UsersRound,
  CalendarDays,
  Ellipsis,
  FolderUp,
  Undo2,
  Bell,
  MessageSquareText,
  CircleHelp,
  ClipboardCheck,
  Search,
  Settings,
  Archive,
  FileChartColumn,
  X
} from '@lucide/vue'

const props = defineProps({
  role: { type: String, required: true }
})
const route = useRoute()
const moreOpen = ref(false)

const primaryMenus = {
  client: [
    { label: 'Home', to: '/client', icon: LayoutDashboard },
    { label: 'Applications', to: '/client/applications', icon: FileText },
    { label: 'Progress', to: '/client/tracking', icon: ChartNoAxesCombined }
  ],
  staff: [
    { label: 'Home', to: '/staff', icon: LayoutDashboard },
    { label: 'Applications', to: '/staff/applications', icon: FileText },
    { label: 'Appointments', to: '/staff/appointments', icon: CalendarDays },
    { label: 'Payments', to: '/staff/payments', icon: CreditCard }
  ],
  admin: [
    { label: 'Home', to: '/admin', icon: LayoutDashboard },
    { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
    { label: 'Collections', to: '/admin/collections', icon: ReceiptText },
    { label: 'Accounts', to: '/admin/accounts', icon: UsersRound }
  ]
}

const overflowMenus = {
  client: [
    { label: 'Documents', to: '/client/documents', icon: FolderUp },
    { label: 'Appointments', to: '/client/appointments', icon: CalendarDays },
    { label: 'Payments', to: '/client/payments', icon: CreditCard },
    { label: 'Refund requests', to: '/client/refunds', icon: Undo2 },
    { label: 'Notifications', to: '/client/notifications', icon: Bell },
    { label: 'Feedback', to: '/client/feedback', icon: MessageSquareText },
    { label: 'Profile', to: '/client/profile', icon: UserRound },
    { label: 'Support', to: '/client/support', icon: CircleHelp }
  ],
  staff: [
    { label: 'Client records', to: '/staff/client-records', icon: UsersRound },
    { label: 'Notifications', to: '/staff/notifications', icon: Bell }
  ],
  admin: [
    { label: 'Refunds', to: '/admin/refunds', icon: Undo2 },
    { label: 'Inquiries', to: '/admin/inquiries', icon: Search },
    { label: 'Feedback', to: '/admin/feedback', icon: MessageSquareText },
    { label: 'Audit logs', to: '/admin/audit-logs', icon: ClipboardCheck },
    { label: 'Settings', to: '/admin/settings', icon: Settings },
    { label: 'Backup', to: '/admin/backup', icon: Archive },
    { label: 'Reports', to: '/admin/reports', icon: FileChartColumn }
  ]
}

const navItems = computed(() => primaryMenus[props.role] || [])
const overflowItems = computed(() => overflowMenus[props.role] || [])

watch(() => route.fullPath, () => {
  moreOpen.value = false
})
</script>

<template>
  <template v-if="navItems.length">
    <button
      v-if="moreOpen"
      type="button"
      class="fixed inset-0 z-[55] bg-[#081c15]/25 md:hidden"
      aria-label="Close navigation menu"
      @click="moreOpen = false"
    />

    <section
      v-if="moreOpen"
      class="fixed inset-x-3 bottom-[calc(78px+env(safe-area-inset-bottom))] z-[60] max-h-[70vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_-16px_50px_rgba(7,23,17,.22)] md:hidden"
      aria-label="More navigation"
    >
      <div class="mb-3 flex items-center justify-between">
        <h2 class="font-DM text-lg font-bold text-[#081c15]">More</h2>
        <button type="button" class="grid size-9 place-items-center rounded-full bg-slate-100 text-slate-600" aria-label="Close" @click="moreOpen = false">
          <X class="size-5" aria-hidden="true" />
        </button>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <RouterLink
          v-for="item in overflowItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-700"
          active-class="border-[#2d6a4f]/30 bg-[#2d6a4f]/10 !text-[#2d6a4f]"
        >
          <component :is="item.icon" class="size-5 shrink-0" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </section>

    <nav
      class="fixed inset-x-0 bottom-0 z-[65] border-t border-slate-200 bg-white/95 px-1 backdrop-blur md:hidden"
      :aria-label="`${role} mobile navigation`"
    >
      <div class="mx-auto grid max-w-md grid-cols-5 items-end pb-[calc(.35rem+env(safe-area-inset-bottom))]">
        <template v-if="role === 'client'">
          <RouterLink
            v-for="item in [navItems[0], navItems[1]]"
            :key="item.to"
            :to="item.to"
            exact
            class="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500"
            active-class="!text-[#2d6a4f]"
          >
            <component :is="item.icon" class="size-[21px]" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </RouterLink>

          <RouterLink
            to="/client/applications/new"
            aria-label="New application"
            class="-mt-5 flex flex-col items-center justify-start"
          >
            <span class="flex size-14 items-center justify-center rounded-full border-4 border-white bg-[#2d6a4f] text-white shadow-[0_8px_22px_rgba(45,106,79,.35)]">
              <CirclePlus class="size-7" aria-hidden="true" />
            </span>
            <span class="mt-1 text-[10px] font-bold text-[#2d6a4f]">New</span>
          </RouterLink>

          <RouterLink
            :to="navItems[2].to"
            exact
            class="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500"
            active-class="!text-[#2d6a4f]"
          >
            <component :is="navItems[2].icon" class="size-[21px]" aria-hidden="true" />
            <span>{{ navItems[2].label }}</span>
          </RouterLink>

          <button type="button" class="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500" :class="{ '!text-[#2d6a4f]': moreOpen }" @click="moreOpen = !moreOpen">
            <Ellipsis class="size-[21px]" aria-hidden="true" />
            <span>More</span>
          </button>
        </template>

        <template v-else>
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            exact
            class="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500"
            active-class="!text-[#2d6a4f]"
          >
            <component :is="item.icon" class="size-[21px]" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </RouterLink>
          <button type="button" class="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500" :class="{ '!text-[#2d6a4f]': moreOpen }" @click="moreOpen = !moreOpen">
            <Ellipsis class="size-[21px]" aria-hidden="true" />
            <span>More</span>
          </button>
        </template>
      </div>
    </nav>
  </template>
</template>
