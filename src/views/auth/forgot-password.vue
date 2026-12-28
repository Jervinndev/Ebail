<script setup>
import { ref } from 'vue'
import { requireSupabase } from '../../supabase/supabase.js'

const email = ref('')
const loading = ref(false)
const message = ref('')
const errorMessage = ref('')

async function submit() {
  loading.value = true
  message.value = ''
  errorMessage.value = ''
  try {
    const supabase = requireSupabase()
    const { error } = await supabase.auth.resetPasswordForEmail(email.value.trim(), {
      redirectTo: `${window.location.origin}/reset-password`
    })
    if (error) throw error
    message.value = 'If an account exists for that email, a password reset link has been sent.'
  } catch (error) {
    errorMessage.value = error.message || 'Unable to send reset email.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="grid min-h-[65vh] place-items-center bg-[#faf8f4] px-4 py-10">
    <section class="w-full max-w-md border border-slate-200 bg-white p-7 sm:p-10">
      <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Account recovery</p>
      <h1 class="mt-3 font-DM text-3xl font-bold text-[#0c2340]">Forgot password?</h1>
      <p class="mt-2 text-slate-600">Enter your email and we’ll send you a reset link.</p>
      <form class="mt-6 grid gap-4" @submit.prevent="submit">
        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Email
          <input v-model="email" type="email" autocomplete="email" required
            class="border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
        </label>
        <p v-if="message" role="status" class="text-sm font-semibold text-[#2d6a4f]">{{ message }}</p>
        <p v-if="errorMessage" role="alert" class="text-sm font-semibold text-red-700">{{ errorMessage }}</p>
        <button :disabled="loading" type="submit"
          class="bg-[#081c15] px-5 py-3.5 font-bold text-white disabled:opacity-60">
          {{ loading ? 'Sending...' : 'Send reset link' }}
        </button>
      </form>
      <RouterLink to="/login" class="mt-6 block text-center text-sm font-bold text-[#2d6a4f]">Back to log in</RouterLink>
    </section>
  </main>
</template>
