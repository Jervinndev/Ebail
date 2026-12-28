<script setup>
import { onMounted, ref } from 'vue'
import { listClientAppointments, requestAppointment } from '../../services/appointments.js'

const appointments = ref([])
const startsAt = ref('')
const endsAt = ref('')
const appointmentType = ref('office consultation')
const notes = ref('')
const errorMessage = ref('')
const successMessage = ref('')

async function refresh() {
  appointments.value = await listClientAppointments()
}

onMounted(async () => {
  try { await refresh() } catch (error) { errorMessage.value = error.message }
})

async function submit() {
  errorMessage.value = ''
  successMessage.value = ''
  try {
    await requestAppointment({
      startsAt: new Date(startsAt.value).toISOString(),
      endsAt: new Date(endsAt.value).toISOString(),
      appointmentType: appointmentType.value,
      notes: notes.value
    })
    successMessage.value = 'Appointment request submitted.'
    startsAt.value = ''
    endsAt.value = ''
    notes.value = ''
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
      <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Appointments</h1>
      <p class="mt-2 text-slate-600">Request an appointment and review upcoming or pending schedules.</p>
    </header>

    <div class="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <form class="h-fit border border-slate-200/80 bg-white p-5 sm:p-6" @submit.prevent="submit">
        <h2 class="font-DM text-xl font-bold text-[#0c2340]">Request appointment</h2>
        <div class="mt-5 grid gap-4">
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Service
            <select v-model="appointmentType" class="rounded-lg border border-slate-300 p-3 font-normal">
              <option>office consultation</option>
              <option>notary</option>
              <option>bail</option>
              <option>surety</option>
            </select>
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Starts
            <input v-model="startsAt" type="datetime-local" required class="rounded-lg border border-slate-300 p-3 font-normal">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Ends
            <input v-model="endsAt" type="datetime-local" required class="rounded-lg border border-slate-300 p-3 font-normal">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Notes
            <textarea v-model="notes" rows="3" class="rounded-lg border border-slate-300 p-3 font-normal"></textarea>
          </label>
          <p v-if="successMessage" role="status" class="text-sm font-semibold text-[#2d6a4f]">{{ successMessage }}</p>
          <p v-if="errorMessage" role="alert" class="text-sm font-semibold text-red-700">{{ errorMessage }}</p>
          <button type="submit" class="rounded-xl bg-[#081c15] px-5 py-3 font-bold text-white">Submit request</button>
        </div>
      </form>

      <div>
        <h2 class="font-DM text-xl font-bold text-[#0c2340]">My schedule</h2>
        <div v-if="!appointments.length" class="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">No appointments yet.</div>
        <div v-else class="mt-4 grid gap-3">
          <article v-for="appointment in appointments" :key="appointment.id" class="border border-slate-200/80 bg-white p-5">
            <div class="flex items-start justify-between gap-3">
              <p class="font-bold text-[#0c2340]">{{ appointment.appointment_type }}</p>
              <span class="rounded-full bg-[#2d6a4f]/10 px-3 py-1 text-xs font-bold text-[#2d6a4f]">{{ appointment.status }}</span>
            </div>
            <p class="mt-2 text-sm text-slate-600">{{ new Date(appointment.starts_at).toLocaleString() }}</p>
            <p v-if="appointment.notes" class="mt-2 text-sm text-slate-500">{{ appointment.notes }}</p>
          </article>
        </div>
      </div>
    </div>
  </main>
</template>
