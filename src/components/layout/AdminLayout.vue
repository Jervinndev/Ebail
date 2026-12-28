<script setup>
import Sidebar from '../sidebar.vue'
import MobileBottomNav from '../MobileBottomNav.vue'
</script>

<template>
  <div class="portal-shell flex min-h-screen w-full">
    <Sidebar role="admin" />
    <main class="min-w-0 flex-1 overflow-y-auto pb-[78px] md:pb-0">
      <div class="bg-[#faf8f4] px-[4%] py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#081c15]/70">
        iBail Administration · Authorized government service operations
      </div>
      <div class="mx-auto w-[94%] max-w-[1440px] py-7 sm:py-9 lg:w-[92%] lg:py-10">
        <router-view />
      </div>
    </main>
    <MobileBottomNav role="admin" />
  </div>
</template>
