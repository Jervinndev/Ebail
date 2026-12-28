<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Scale, ShieldCheck, Stamp, Building2, ChevronRight, Check, FileText, ArrowLeft, Save, ClipboardCheck, LoaderCircle } from '@lucide/vue'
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
const detailsError = ref('')
const stepLabels = ['Service', 'Details', 'Review']
const canContinue = computed(() => Boolean(
  details.reference.trim() && details.contact.trim() && details.notes.trim()
))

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
  loading.value = true
  errorMessage.value = ''
  try {
    await createApplication(type.value, { ...details })
    localStorage.removeItem('ibail_application_draft')
    confirmOpen.value = false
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

function continueToDetails() {
  saveDraft()
  step.value = 2
}

function continueToReview() {
  if (!canContinue.value) {
    detailsError.value = 'Please complete the reference, contact, and details fields.'
    return
  }
  detailsError.value = ''
  saveDraft()
  step.value = 3
}
</script>

<template>
  <section class="mx-auto max-w-5xl">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-sm font-semibold text-primary">Client services</p>
        <h1 class="mt-1 font-heading text-3xl font-bold tracking-tight text-primary-dark sm:text-4xl">Start a new application</h1>
        <p class="mt-2 max-w-xl text-slate-600">Choose a service, provide the essentials, and review everything before submission.</p>
      </div>
      <button type="button" class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-primary-dark shadow-sm" @click="saveDraft">
        <Check v-if="savedLabel" class="size-4 text-primary" />
        <Save v-else class="size-4" />
        {{ savedLabel || 'Save draft' }}
      </button>
    </header>

    <nav class="mt-8 grid grid-cols-3 gap-2" aria-label="Application progress">
      <div v-for="(label, index) in stepLabels" :key="label" class="flex items-center gap-2">
        <div :class="step >= index + 1 ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'"
          class="grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold">
          <Check v-if="step > index + 1" class="size-4" />
          <span v-else>{{ index + 1 }}</span>
        </div>
        <span :class="step >= index + 1 ? 'text-primary-dark' : 'text-slate-400'" class="hidden text-sm font-bold sm:block">{{ label }}</span>
        <span v-if="index < 2" class="h-px flex-1 bg-slate-200"></span>
      </div>
    </nav>

    <div class="mt-5 overflow-hidden rounded border border-slate-200 bg-white shadow-[0_16px_50px_rgba(8,28,21,.08)]">
      <template v-if="step === 1">
        <div class="border-b border-slate-100 px-5 py-5 sm:px-7">
          <h2 class="font-heading text-xl font-bold text-primary-dark">What do you need help with?</h2>
          <p class="mt-1 text-sm text-slate-500">Select the service that most closely matches your request.</p>
        </div>
        <div class="p-5 sm:p-7">
          <div class="grid gap-3 sm:grid-cols-2">
            <button v-for="service in services" :key="service.value" type="button" @click="type = service.value"
              :class="type === service.value ? 'border-primary bg-primary-soft ring-2 ring-[#2d6a4f]/15' : 'border-slate-200 hover:border-primary/40 hover:bg-slate-50'"
              class="relative flex min-h-20 items-start gap-4 rounded-xl border p-4 text-left transition">
              <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><component :is="service.icon" class="size-5" /></span>
              <span class="min-w-0 pr-6"><span class="block font-bold text-primary-dark">{{ service.label }}</span><span class="mt-1 block text-sm leading-5 text-slate-500">{{ service.description }}</span></span>
              <Check v-if="type === service.value" class="absolute right-4 top-4 size-5 text-primary" />
            </button>
          </div>
        </div>
        <footer class="flex justify-end border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-7">
          <button type="button" @click="continueToDetails" class="flex items-center gap-2 rounded bg-primary-dark px-5 py-3 font-bold text-white shadow-sm">Continue <ChevronRight class="size-4" /></button>
        </footer>
      </template>

      <template v-else-if="step === 2">
        <div class="border-b border-slate-100 px-5 py-5 sm:px-7">
          <h2 class="font-heading text-xl font-bold text-primary-dark">Request details</h2>
          <p class="mt-1 text-sm text-slate-500">All fields are required for a complete request.</p>
        </div>
        <div class="p-5 sm:p-7">
          <div class="grid gap-5 sm:grid-cols-2">
            <label class="grid gap-2 text-sm font-semibold text-primary-dark">Case / reference <span class="text-xs font-normal text-slate-400">Court case, docket, or reference number</span>
              <input v-model="details.reference" required class="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-[#2d6a4f]/10">
            </label>
            <label class="grid gap-2 text-sm font-semibold text-primary-dark">Contact <span class="text-xs font-normal text-slate-400">Mobile number or email</span>
              <input v-model="details.contact" required class="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-[#2d6a4f]/10">
            </label>
            <label class="grid gap-2 text-sm font-semibold text-primary-dark sm:col-span-2">Request details
              <textarea v-model="details.notes" rows="5" required class="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-[#2d6a4f]/10" placeholder="Briefly describe what you need and any helpful context."></textarea>
            </label>
          </div>
          <p v-if="detailsError" role="alert" class="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{{ detailsError }}</p>
        </div>
        <footer class="flex justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-7">
          <button type="button" @click="step = 1" class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-primary-dark"><ArrowLeft class="size-4" /> Back</button>
          <button type="button" @click="continueToReview" class="flex items-center gap-2 rounded-xl bg-primary-dark px-5 py-3 font-bold text-white">Review <ChevronRight class="size-4" /></button>
        </footer>
      </template>

      <template v-else>
        <div class="border-b border-slate-100 px-5 py-5 sm:px-7">
          <h2 class="font-heading text-xl font-bold text-primary-dark">Review your request</h2>
          <p class="mt-1 text-sm text-slate-500">Confirm the information below before submitting.</p>
        </div>
        <div class="p-5 sm:p-7">
          <div class="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div class="flex items-start gap-3"><FileText class="mt-0.5 size-5 text-primary" /><div><p class="text-xs font-bold uppercase tracking-wide text-slate-400">Service</p><p class="font-semibold text-primary-dark">{{ services.find(item => item.value === type)?.label }}</p></div></div>
            <div class="grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2"><div><p class="text-xs font-bold uppercase tracking-wide text-slate-400">Reference</p><p class="mt-1 break-words text-slate-700">{{ details.reference }}</p></div><div><p class="text-xs font-bold uppercase tracking-wide text-slate-400">Contact</p><p class="mt-1 break-words text-slate-700">{{ details.contact }}</p></div></div>
            <div class="border-t border-slate-200 pt-4"><p class="text-xs font-bold uppercase tracking-wide text-slate-400">Request details</p><p class="mt-1 whitespace-pre-wrap text-slate-700">{{ details.notes }}</p></div>
          </div>
          <p v-if="errorMessage" role="alert" class="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{{ errorMessage }}</p>
        </div>
        <footer class="flex justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-7">
          <button type="button" @click="step = 2" class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-primary-dark"><ArrowLeft class="size-4" /> Back</button>
          <button type="button" :disabled="loading" @click="submitConfirmed" class="inline-flex items-center gap-2 rounded-xl bg-primary-dark px-5 py-3 font-bold text-white disabled:opacity-60"><LoaderCircle v-if="loading" class="size-4 animate-spin" /><ClipboardCheck v-else class="size-4" /> Submit application</button>
        </footer>
      </template>
    </div>

    <ConfirmModal :open="confirmOpen" :loading="loading" title="Submit application?" description="Please confirm that the details are complete and ready for review."
      confirm-label="Submit" @close="confirmOpen = false" @confirm="submit" />
  </section>
</template>
