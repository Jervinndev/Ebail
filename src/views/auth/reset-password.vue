<script setup>
import { ref } from 'vue'
import { Eye, EyeOff } from '@lucide/vue'
import { useRouter } from 'vue-router'
import { requireSupabase } from '../../supabase/supabase.js'

const router = useRouter()
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const errorMessage = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)

async function submit() {
  errorMessage.value = ''
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.'
    return
  }
  loading.value = true
  try {
    const supabase = requireSupabase()
    const { error } = await supabase.auth.updateUser({ password: password.value })
    if (error) throw error
    await router.replace({ name: 'login', query: { passwordReset: 'true' } })
  } catch (error) {
    errorMessage.value = error.message || 'Unable to reset password.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="grid min-h-[65vh] place-items-center bg-[#faf8f4] px-4 py-10">
    <section class="w-full max-w-md border border-slate-200 bg-white p-7 sm:p-10">
      <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Account recovery</p>
      <h1 class="mt-3 font-DM text-3xl font-bold text-[#0c2340]">Set a new password</h1>
      <form class="mt-6 grid gap-4" @submit.prevent="submit">
        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">New password
          <div class="relative">
            <input v-model="password" :type="showPassword ? 'text' : 'password'" autocomplete="new-password" minlength="8" required
              class="w-full border border-slate-300 px-4 py-3 pr-12 font-normal outline-none focus:border-[#2d6a4f]">
            <button type="button" class="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-slate-500" @click="showPassword = !showPassword" :aria-label="showPassword ? 'Hide password' : 'Show password'">
              <EyeOff v-if="showPassword" class="size-5" /><Eye v-else class="size-5" />
            </button>
          </div>
        </label>
        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Confirm password
          <div class="relative">
            <input v-model="confirmPassword" :type="showConfirmPassword ? 'text' : 'password'" autocomplete="new-password" minlength="8" required
              class="w-full border border-slate-300 px-4 py-3 pr-12 font-normal outline-none focus:border-[#2d6a4f]">
            <button type="button" class="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-slate-500" @click="showConfirmPassword = !showConfirmPassword" :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'">
              <EyeOff v-if="showConfirmPassword" class="size-5" /><Eye v-else class="size-5" />
            </button>
          </div>
        </label>
        <p v-if="errorMessage" role="alert" class="text-sm font-semibold text-red-700">{{ errorMessage }}</p>
        <button :disabled="loading" type="submit"
          class="bg-[#081c15] px-5 py-3.5 font-bold text-white disabled:opacity-60">
          {{ loading ? 'Saving...' : 'Reset password' }}
        </button>
      </form>
    </section>
  </main>
</template>
