<script setup>
import { onMounted, ref } from 'vue'
import { listMyTrackers } from '../../services/tracking.js'

const trackers = ref([])
const errorMessage = ref('')
onMounted(async () => {
  try { trackers.value = await listMyTrackers() } catch (error) { errorMessage.value = error.message }
})
</script>

<template>
  <main>
    <header>
      <p class="text-sm font-semibold text-[#2d6a4f]">Client services</p>
      <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Progress tracking</h1>
      <p class="mt-2 text-slate-600">Follow the latest updates on each request.</p>
    </header>
    <p v-if="errorMessage" role="alert" class="mt-4 text-red-700">{{ errorMessage }}</p>
    <div v-if="!trackers.length && !errorMessage" class="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">No progress updates yet.</div>
    <div class="mt-6 grid gap-4">
      <article v-for="tracker in trackers" :key="tracker.id" class="border border-slate-200/80 bg-white p-5">
        <p class="font-DM text-lg font-bold text-[#0c2340]">{{ tracker.status }}</p>
        <p class="text-sm text-slate-600">{{ tracker.application_type }} — {{ tracker.application_id }}</p>
        <p v-if="tracker.note" class="mt-2">{{ tracker.note }}</p>
      </article>
    </div>
  </main>
</template>
