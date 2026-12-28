<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Scale, ShieldCheck, Stamp, Building2, ChevronRight, Check, FileText } from '@lucide/vue'
import { createApplication } from '../../services/applications.js'
import ConfirmModal from '../../components/modal/ConfirmModal.vue'

const router = useRouter()
const step = ref(1)
const type = ref('bail')
const details = reactive({ notes: '', reference: '', contact: '' })
const loading = ref(false)
const errorMessage = ref('')
const confirmOpen = ref(false)
const savedLabel = ref('')

const services = [
  { value: 'bail', label: 'Bail', description: 'Cash or court-related bail assistance', icon: Scale },
  { value: 'surety', label: 'Surety', description: 'Surety bond application support', icon: ShieldCheck },
  { value: 'notary', label: 'Notary', description: 'Document notarization request', icon: Stamp },
  { value: 'consultation', label: 'Consultation', description: 'Office consultation with the team', icon: Building2 }
]

onMounted(() => {
  const draft = JSON.parse(localStorage.getItem('ibail_application_draft') || 'null')
  if (draft) {
    type.value = draft.type || 'bail'
    Object.assign(details, draft.details || {})
  }
})

function saveDraft() {
  localStorage.setItem('ibail_application_draft', JSON.stringify({ type: type.value, details }))
  savedLabel.value = 'Draft saved'
  setTimeout(() => { savedLabel.value = '' }, 1800)
}

async function submit() {
  confirmOpen.value = false
  loading.value = true
  errorMessage.value = ''
  try {
    await createApplication(type.value, { ...details })
    localStorage.removeItem('ibail_application_draft')
    await router.replace('/client/applications')
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    loading.value = false
  }
}

function submitConfirmed() {
  confirmOpen.value = true
}
</script>

<template>
  <section class="mx-auto max-w-5xl">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-sm font-semibold text-[#2d6a4f]">Client services</p>
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Start a new application</h1>
        <p class="mt-2 text-slate-600">Choose a service, add the essentials, then review before sending.</p>
      </div>
      <button type="button" class="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#0c2340]" @click="saveDraft">
        {{ savedLabel || 'Save draft' }}
      </button>
    </header>

    <nav class="mt-7 flex items-center gap-2" aria-label="Application progress">
      <div v-for="item in 3" :key="item" class="flex items-center gap-2">
        <div :class="step >= item ? 'bg-[#2d6a4f] text-white' : 'bg-slate-200 text-slate-500'"
          class="grid size-8 place-items-center rounded-full text-sm font-bold">{{ step > item ? '✓' : item }}</div>
        <span v-if="item < 3" class="h-px w-8 bg-slate-200 sm:w-16"></span>
      </div>
    </nav>

    <div class="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <template v-if="step === 1">
        <h2 class="font-DM text-xl font-bold text-[#0c2340]">What do you need help with?</h2>
        <p class="mt-1 text-sm text-slate-500">Select the service that most closely matches your request.</p>
        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <button v-for="service in services" :key="service.value" type="button" @click="type = service.value"
            :class="type === service.value ? 'border-[#2d6a4f] ring-2 ring-[#2d6a4f]/15' : 'border-slate-200 hover:border-slate-300'"
            class="flex items-start gap-4 rounded-xl border bg-white p-4 text-left transition">
            <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf4ef] text-[#2d6a4f]"><component :is="service.icon" class="size-5" /></span>
            <span class="min-w-0"><span class="block font-bold text-[#0c2340]">{{ service.label }}</span><span class="mt-1 block text-sm leading-5 text-slate-500">{{ service.description }}</span></span>
            <Check v-if="type === service.value" class="ml-auto size-5 shrink-0 text-[#2d6a4f]" />
          </button>
        </div>
        <div class="mt-6 flex justify-end">
          <button type="button" @click="step = 2; saveDraft()" class="flex items-center gap-2 rounded-lg bg-[#081c15] px-5 py-3 font-bold text-white">Continue <ChevronRight class="size-4" /></button>
        </div>
      </template>

      <template v-else-if="step === 2">
        <h2 class="font-DM text-xl font-bold text-[#0c2340]">Request details</h2>
        <div class="mt-5 grid gap-5 sm:grid-cols-2">
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Case / reference
            <input v-model="details.reference" class="rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#2d6a4f]">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Contact
            <input v-model="details.contact" class="rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#2d6a4f]">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340] sm:col-span-2">Details
            <textarea v-model="details.notes" rows="5" class="rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#2d6a4f]"></textarea>
          </label>
        </div>
        <div class="mt-6 flex justify-between gap-3">
          <button type="button" @click="step = 1" class="rounded-lg border border-slate-300 px-5 py-3 font-bold text-[#0c2340]">Back</button>
          <button type="button" @click="step = 3" class="flex items-center gap-2 rounded-lg bg-[#081c15] px-5 py-3 font-bold text-white">Review <ChevronRight class="size-4" /></button>
        </div>
      </template>

      <template v-else>
        <h2 class="font-DM text-xl font-bold text-[#0c2340]">Review your request</h2>
        <div class="mt-5 grid gap-3 rounded-xl bg-slate-50 p-5">
          <div class="flex items-start gap-3"><FileText class="mt-0.5 size-5 text-[#2d6a4f]" /><div><p class="text-xs font-bold uppercase tracking-wide text-slate-400">Service</p><p class="font-semibold text-[#0c2340]">{{ services.find(item => item.value === type)?.label }}</p></div></div>
          <div class="border-t border-slate-200 pt-3"><p class="text-xs font-bold uppercase tracking-wide text-slate-400">Reference</p><p class="mt-1 text-slate-700">{{ details.reference || 'Not provided' }}</p></div>
          <div class="border-t border-slate-200 pt-3"><p class="text-xs font-bold uppercase tracking-wide text-slate-400">Contact</p><p class="mt-1 text-slate-700">{{ details.contact || 'Not provided' }}</p></div>
        </div>
        <p v-if="errorMessage" role="alert" class="mt-4 text-red-700">{{ errorMessage }}</p>
        <div class="mt-6 flex justify-between gap-3">
          <button type="button" @click="step = 2" class="rounded-lg border border-slate-300 px-5 py-3 font-bold text-[#0c2340]">Back</button>
          <button type="button" :disabled="loading" @click="submitConfirmed" class="rounded-lg bg-[#081c15] px-5 py-3 font-bold text-white">{{ loading ? 'Submitting...' : 'Submit application' }}</button>
        </div>
      </template>
    </div>

    <ConfirmModal :open="confirmOpen" title="Submit application?" description="Please confirm that the details are complete and ready for review."
      confirm-label="Submit" @close="confirmOpen = false" @confirm="submit" />
  </section>
</template>
