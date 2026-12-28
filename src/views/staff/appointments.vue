<script setup>
import { onMounted, ref } from 'vue'
import { listStaffAppointments } from '../../services/appointments.js'
import { requireSupabase } from '../../supabase/supabase.js'

const appointments = ref([])
const errorMessage = ref('')

async function refresh() {
  appointments.value = await listStaffAppointments()
}

onMounted(async () => {
  try { await refresh() } catch (error) { errorMessage.value = error.message }
})

async function reschedule(appointment) {
  const startsAt = window.prompt('New start (YYYY-MM-DDTHH:mm)', appointment.starts_at.slice(0, 16))
  const endsAt = window.prompt('New end (YYYY-MM-DDTHH:mm)', appointment.ends_at.slice(0, 16))
  if (!startsAt || !endsAt) return
  try {
    const supabase = requireSupabase()
    const { error } = await supabase.from('schedules')
      .update({ starts_at: new Date(startsAt).toISOString(), ends_at: new Date(endsAt).toISOString(), status: 'rescheduled' })
      .eq('id', appointment.id)
    if (error) throw error
    await refresh()
  } catch (error) {
    errorMessage.value = error.message
  }
}
</script>

<template>
  <main>
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-sm font-semibold text-[#2d6a4f]">Staff workspace</p>
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">Appointments</h1>
        <p class="mt-2 max-w-2xl leading-7 text-slate-600">Assign and reschedule appointments based on availability.</p>
      </div>
      <span class="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-500">{{ appointments.length }} scheduled</span>
    </header>
    <p v-if="errorMessage" role="alert" class="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ errorMessage }}</p>
    <section v-if="appointments.length" class="mt-8 grid gap-4 xl:grid-cols-2">
      <article v-for="appointment in appointments" :key="appointment.id" class="border border-slate-200/80 bg-white p-5">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="font-DM text-lg font-bold text-[#0c2340]">{{ appointment.appointment_type }}</p>
            <p class="mt-2 text-sm text-slate-600">{{ new Date(appointment.starts_at).toLocaleString() }} – {{ new Date(appointment.ends_at).toLocaleString() }}</p>
            <p class="mt-2 text-xs text-slate-400">Client {{ appointment.client_id }}</p>
          </div>
          <span class="rounded-full bg-[#edf6f1] px-3 py-1 text-xs font-bold text-[#2d6a4f]">{{ appointment.status }}</span>
        </div>
        <button type="button" @click="reschedule(appointment)" class="mt-5 rounded-xl border border-[#2d6a4f]/30 px-4 py-2.5 text-sm font-bold text-[#2d6a4f] hover:bg-[#edf6f1]">Reschedule</button>
      </article>
    </section>
    <section v-else class="mt-8 grid min-h-72 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white text-center">
      <div><p class="font-semibold text-slate-700">No appointments</p><p class="mt-1 text-sm text-slate-500">Scheduled appointments will appear here.</p></div>
    </section>
  </main>
</template>
