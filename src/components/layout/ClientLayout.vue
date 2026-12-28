<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Sidebar from '../sidebar.vue'
import MobileBottomNav from '../MobileBottomNav.vue'

const currentTime = ref('')
const currentDateTime = ref('')
let timeInterval

const updateTime = () => {
  const now = new Date()
  currentDateTime.value = now.toISOString()
  currentTime.value = new Intl.DateTimeFormat('en-PH', {
    timeZone: 'Asia/Manila',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(now)
}

onMounted(() => {
  updateTime()
  timeInterval = window.setInterval(updateTime, 1000)
})

onBeforeUnmount(() => {
  window.clearInterval(timeInterval)
})
</script>

<template>
  <div class="portal-shell flex min-h-screen w-full">
    <Sidebar role="client" />
    <main class="min-w-0 flex-1 overflow-y-auto pb-[78px] md:pb-0">
      <div
        class="flex items-center justify-between gap-3 bg-[#faf8f4] px-[4%] py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#081c15]/70">
        <span>iBail Client Services Portal · Official online service</span>
        <time v-if="currentTime" class="shrink-0 tabular-nums normal-case tracking-normal" :datetime="currentDateTime">
          {{ currentTime }}
        </time>
      </div>
      <div class="mx-auto w-[94%] max-w-[1440px] py-7 sm:py-9 lg:w-[92%] lg:py-10 px-2 2xl:px-0">
        <router-view />
      </div>
    </main>
    <MobileBottomNav role="client" />
  </div>
</template>
