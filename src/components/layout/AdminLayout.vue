<script setup>
import Sidebar from '../sidebar.vue'
</script>

<template>
  <div class="portal-shell flex min-h-screen w-full">
    <Sidebar role="admin" />
    <main class="min-w-0 flex-1 overflow-y-auto">
      <div class="border-b border-[#0c2340]/10 bg-white/80 px-[4%] py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0c2340]/70">
        iBail Administration · Authorized government service operations
      </div>
      <div class="mx-auto w-[94%] max-w-[1440px] py-7 sm:py-9 lg:w-[92%] lg:py-10">
        <router-view />
      </div>
    </main>
  </div>
</template>
