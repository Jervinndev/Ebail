<script setup>
import { onMounted, ref } from 'vue'
import { createManualPayment, createPayMongoPayment, listMyPayments, startPayMongoCheckout } from '../../services/payments.js'

const payments = ref([])
const applicationType = ref('bail')
const applicationId = ref('')
const method = ref('gcash')
const reference = ref('')
const proof = ref(null)
const errorMessage = ref('')
const successMessage = ref('')

async function refresh() {
  payments.value = await listMyPayments()
}
onMounted(async () => { try { await refresh() } catch (error) { errorMessage.value = error.message } })

async function submitManual() {
  errorMessage.value = ''
  successMessage.value = ''
  if (!applicationId.value.trim()) {
    errorMessage.value = 'Application ID is required.'
    return
  }
  if (method.value === 'gcash' && (!reference.value.trim() || !proof.value)) {
    errorMessage.value = 'GCash reference and proof are required.'
    return
  }
  try {
    await createManualPayment({
      applicationType: applicationType.value,
      applicationId: applicationId.value.trim(),
      method: method.value,
      reference: reference.value,
      proof: proof.value
    })
    successMessage.value = 'Payment submitted for staff verification.'
    await refresh()
  } catch (error) {
    errorMessage.value = error.message
  }
}

async function checkout(payment) {
  try {
    const result = await startPayMongoCheckout(payment.id)
    if (result?.checkoutUrl) window.location.assign(result.checkoutUrl)
  } catch (error) {
    errorMessage.value = error.message
  }
}

async function createCheckout() {
  errorMessage.value = ''
  successMessage.value = ''
  if (!applicationId.value.trim()) {
    errorMessage.value = 'Application ID is required.'
    return
  }
  try {
    const payment = await createPayMongoPayment({
      applicationType: applicationType.value,
      applicationId: applicationId.value.trim()
    })
    const result = await startPayMongoCheckout(payment.id)
    if (result?.checkoutUrl) window.location.assign(result.checkoutUrl)
  } catch (error) {
    errorMessage.value = error.message
  }
}
</script>

<template>
  <main>
    <header>
      <p class="text-sm font-semibold text-[#2d6a4f]">Client services</p>
      <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Payments & receipts</h1>
      <p class="mt-2 text-slate-600">Submit manual payment details or start an approved PayMongo checkout.</p>
    </header>

    <div class="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <form class="h-fit border border-slate-200/80 bg-white p-5 sm:p-6" @submit.prevent="submitManual">
        <h2 class="font-DM text-xl font-bold text-[#0c2340]">Manual payment</h2>
        <div class="mt-5 grid gap-4">
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Application type
            <select v-model="applicationType" class="rounded-lg border border-slate-300 p-3 font-normal">
              <option value="bail">Bail</option><option value="surety">Surety</option>
              <option value="notary">Notary</option><option value="consultation">Consultation</option>
            </select>
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Application ID
            <input v-model="applicationId" required class="rounded-lg border border-slate-300 p-3 font-normal">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Method
            <select v-model="method" class="rounded-lg border border-slate-300 p-3 font-normal">
              <option value="gcash">GCash</option><option value="cash">Cash over the counter</option>
            </select>
          </label>
          <label v-if="method === 'gcash'" class="grid gap-2 text-sm font-semibold text-[#0c2340]">GCash reference
            <input v-model="reference" class="rounded-lg border border-slate-300 p-3 font-normal">
          </label>
          <label v-if="method === 'cash'" class="grid gap-2 text-sm font-semibold text-[#0c2340]">Receipt/reference
            <input v-model="reference" class="rounded-lg border border-slate-300 p-3 font-normal">
          </label>
          <input v-if="method === 'gcash'" type="file" accept=".pdf,image/jpeg,image/png" @change="proof = $event.target.files[0]">
          <p v-if="successMessage" role="status" class="text-sm font-semibold text-[#2d6a4f]">{{ successMessage }}</p>
          <p v-if="errorMessage" role="alert" class="text-sm font-semibold text-red-700">{{ errorMessage }}</p>
          <button type="submit" class="rounded-xl bg-[#081c15] px-5 py-3 font-bold text-white">Submit for verification</button>
          <button v-if="method === 'gcash'" type="button" @click="createCheckout" class="rounded-lg border border-[#2d6a4f] px-5 py-3 font-bold text-[#2d6a4f]">Start PayMongo GCash/Card checkout</button>
        </div>
      </form>

      <div>
        <h2 class="font-DM text-xl font-bold text-[#0c2340]">Payment history</h2>
        <div v-if="!payments.length" class="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">No payments yet.</div>
        <div v-else class="mt-4 grid gap-3">
          <article v-for="payment in payments" :key="payment.id" class="border border-slate-200/80 bg-white p-5">
            <div class="flex items-start justify-between gap-3">
              <div>
                <p class="font-bold text-[#0c2340]">{{ payment.application_type }} — {{ payment.method }}</p>
                <p class="mt-1 text-sm text-slate-500">{{ payment.amount ? `₱${Number(payment.amount).toFixed(2)}` : 'Amount pending' }}</p>
              </div>
              <span class="rounded-full bg-[#2d6a4f]/10 px-3 py-1 text-xs font-bold text-[#2d6a4f]">{{ payment.status }}</span>
            </div>
            <button v-if="payment.method === 'paymongo' && payment.status === 'pending'" type="button" @click="checkout(payment)" class="mt-4 rounded-lg border border-[#2d6a4f] px-4 py-2 font-bold text-[#2d6a4f]">Continue checkout</button>
          </article>
        </div>
      </div>
    </div>
  </main>
</template>
