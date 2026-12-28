<script setup>
import { onMounted, ref } from 'vue'
import { requireSupabase } from '../../supabase/supabase.js'
import StaffApplicationDetailsModal from '../../components/modal/StaffApplicationDetailsModal.vue'

const applications = ref([])
const documents = ref([])
const errorMessage = ref('')
const selectedApplication = ref(null)
const detailsOpen = ref(false)

function openDetails(application) {
  selectedApplication.value = application
  detailsOpen.value = true
}

async function load() {
  const supabase = requireSupabase()
  const tables = ['bail_applications', 'surety_applications', 'notary_requests', 'office_consultation_requests']
  const groups = await Promise.all(tables.map(async (table) => {
    const { data, error } = await supabase.from(table).select('id,client_id,status,created_at').order('created_at', { ascending: false })
    if (error) throw error
    return (data || []).map((item) => ({ ...item, table }))
  }))
  applications.value = groups.flat()
  const { data: documentRows, error: documentError } = await supabase
    .from('uploaded_documents')
    .select('id,client_id,application_type,application_id,status,rejection_reason')
    .order('uploaded_at', { ascending: false })
  if (documentError) throw documentError
  documents.value = documentRows || []
}

onMounted(async () => {
  try { await load() } catch (error) { errorMessage.value = error.message }
})

async function verifyDocument(document, status) {
  const supabase = requireSupabase()
  const updates = { status }
  if (status === 'rejected') updates.rejection_reason = window.prompt('Reason for rejection') || 'Document rejected'
  const { error } = await supabase.from('uploaded_documents').update(updates).eq('id', document.id)
  if (error) errorMessage.value = error.message
  else await load()
}
</script>

<template>
  <main>
    <header>
      <p class="text-sm font-semibold text-[#2d6a4f]">Staff workspace</p>
      <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Review applications</h1>
      <p class="mt-2 max-w-2xl leading-7 text-slate-600">Review requests and verify or return submitted documents.</p>
    </header>
    <p v-if="errorMessage" role="alert" class="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ errorMessage }}</p>
    <section class="mt-8 grid gap-5 xl:grid-cols-[1fr_1fr]">
      <article class="border border-slate-200/80 bg-white p-5">
        <div class="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 class="font-DM text-xl font-bold text-[#0c2340]">Applications</h2>
          <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">{{ applications.length }}</span>
        </div>
        <div class="mt-4 grid gap-3">
          <div v-for="application in applications" :key="application.id" class="rounded-xl border border-slate-200 p-4">
            <p class="font-bold text-[#0c2340]">{{ application.table }}</p>
            <p class="mt-1 font-mono text-xs text-slate-500">ID: {{ application.id }}</p>
            <p class="mt-1 text-sm text-slate-500">{{ application.status }}</p>
            <button type="button" @click="openDetails(application)" class="mt-3 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#0c2340]">View details</button>
          </div>
          <p v-if="!applications.length" class="grid min-h-48 place-items-center text-sm text-slate-500">No applications to review.</p>
        </div>
      </article>
      <article class="border border-slate-200/80 bg-white p-5">
        <div class="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 class="font-DM text-xl font-bold text-[#0c2340]">Documents</h2>
          <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">{{ documents.length }}</span>
        </div>
        <div class="mt-4 grid gap-3">
          <div v-for="document in documents" :key="document.id" class="rounded-xl border border-slate-200 p-4">
            <p class="font-bold text-[#0c2340]">{{ document.application_type }} · {{ document.status }}</p>
            <p class="mt-1 text-sm text-slate-500">{{ document.application_id }}</p>
            <div class="mt-4 flex gap-2">
              <button type="button" @click="verifyDocument(document, 'verified')" class="rounded-xl bg-[#2d6a4f] px-3 py-2 text-xs font-bold text-white">Verify</button>
              <button type="button" @click="verifyDocument(document, 'rejected')" class="rounded-xl border border-red-200 px-3 py-2 text-xs font-bold text-red-700">Reject</button>
            </div>
          </div>
          <p v-if="!documents.length" class="grid min-h-48 place-items-center text-sm text-slate-500">No documents to review.</p>
        </div>
      </article>
    </section>
    <StaffApplicationDetailsModal :open="detailsOpen" :application="selectedApplication" @close="detailsOpen = false" />
  </main>
</template>
