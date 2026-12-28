<script setup>
import { onMounted, ref } from 'vue'
import { listMyDocuments, uploadApplicationDocument } from '../../services/documents.js'

const documents = ref([])
const file = ref(null)
const applicationType = ref('bail')
const applicationId = ref('')
const progress = ref('')
const errorMessage = ref('')

async function refresh() {
  documents.value = await listMyDocuments()
}
onMounted(refresh)

async function upload() {
  errorMessage.value = ''
  progress.value = ''
  if (!file.value || !applicationId.value.trim()) {
    errorMessage.value = 'Choose a file and enter the application ID.'
    return
  }
  try {
    progress.value = 'Uploading...'
    await uploadApplicationDocument({ file: file.value, applicationType: applicationType.value, applicationId: applicationId.value.trim() })
    progress.value = 'Upload complete.'
    await refresh()
  } catch (error) {
    errorMessage.value = error.message
  }
}
</script>

<template>
  <main>
    <header>
      <p class="text-sm font-semibold text-[#2d6a4f]">Client services</p>
      <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Documents</h1>
      <p class="mt-2 text-slate-600">Upload supporting files and review their verification status.</p>
    </header>
    <div class="mt-8 grid max-w-3xl gap-4 border border-slate-200/80 bg-white p-5 sm:p-7">
      <label class="grid gap-2 font-semibold">Application type
        <select v-model="applicationType" class="border border-slate-300 p-3 font-normal">
          <option value="bail">Bail</option><option value="surety">Surety</option>
          <option value="notary">Notary</option><option value="consultation">Consultation</option>
        </select>
      </label>
      <label class="grid gap-2 font-semibold">Application ID
        <input v-model="applicationId" class="border border-slate-300 p-3 font-normal">
      </label>
      <input type="file" accept=".pdf,image/jpeg,image/png" @change="file = $event.target.files[0]">
      <p v-if="progress" role="status" class="text-[#2d6a4f]">{{ progress }}</p>
      <p v-if="errorMessage" role="alert" class="text-red-700">{{ errorMessage }}</p>
      <button type="button" @click="upload" class="rounded-xl bg-[#081c15] px-5 py-3 font-bold text-white">Upload document</button>
    </div>
    <div class="mt-6 grid gap-3">
      <article v-for="document in documents" :key="document.id" class="border border-slate-200/80 bg-white p-5">
        <p class="font-bold text-[#0c2340]">{{ document.application_type }} — {{ document.status }}</p>
        <p v-if="document.rejection_reason" class="text-sm text-red-700">{{ document.rejection_reason }}</p>
      </article>
    </div>
  </main>
</template>
