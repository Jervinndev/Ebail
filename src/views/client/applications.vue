<script setup>
import { onMounted, ref } from 'vue'
import { listMyApplications, applicationTypes } from '../../services/applications.js'
import ApplicationDetailsModal from '../../components/modal/ApplicationDetailsModal.vue'

const applications = ref([])
const errorMessage = ref('')
const selectedApplication = ref(null)
const detailsOpen = ref(false)

function openDetails(application) {
  selectedApplication.value = application
  detailsOpen.value = true
}

onMounted(async () => {
  try {
    applications.value = await listMyApplications()
  } catch (error) {
    errorMessage.value = error.message
  }
})
</script>

<template>
  <main>
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-sm font-semibold text-[#2d6a4f]">Client services</p>
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">My applications</h1>
        <p class="mt-2 text-slate-600">Review submitted requests and their current status.</p>
      </div>
      <RouterLink to="/client/applications/new" class="rounded-xl bg-[#081c15] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1b4332]">New application</RouterLink>
    </header>
    <p v-if="errorMessage" role="alert" class="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ errorMessage }}</p>
    <section v-if="applications.length" class="mt-8 grid gap-4 md:grid-cols-2">
      <article v-for="application in applications" :key="application.id"
        class="border border-slate-200/80 bg-white p-5">
        <div class="flex items-start justify-between gap-3">
          <p class="font-DM text-lg font-bold text-[#0c2340]">{{ applicationTypes[application.type]?.label }}</p>
          <span class="rounded-full bg-[#edf6f1] px-3 py-1 text-xs font-bold capitalize text-[#2d6a4f]">{{ application.status }}</span>
        </div>
        <dl class="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <dt class="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Application ID</dt>
          <dd class="mt-1 break-all font-mono text-sm font-bold text-[#0c2340]">{{ application.id }}</dd>
        </dl>
        <p class="mt-3 text-sm text-slate-500">Submitted {{ new Date(application.created_at).toLocaleString() }}</p>
        <button type="button" @click="openDetails(application)"
          class="mt-5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-[#0c2340] hover:border-[#2d6a4f]/30 hover:bg-[#f7faf8]">
          View details
        </button>
      </article>
    </section>
    <section v-else class="mt-8 grid min-h-72 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white text-center">
      <div><p class="font-semibold text-slate-700">No applications yet</p><p class="mt-1 text-sm text-slate-500">Start a request when you are ready.</p></div>
    </section>

    <ApplicationDetailsModal :open="detailsOpen" :application="selectedApplication" @close="detailsOpen = false" />
  </main>
</template>
