<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { requireSupabase } from '../../supabase/supabase.js'

const router = useRouter()
const code = ref('')
const factors = ref([])
const errorMessage = ref('')
const loading = ref(false)

async function loadFactors() {
  const supabase = requireSupabase()
  const { data, error } = await supabase.auth.mfa.listFactors()
  if (error) throw error
  factors.value = data.totp.filter((factor) => factor.status === 'verified')
}

onMounted(async () => {
  try {
    await loadFactors()
  } catch (error) {
    errorMessage.value = error.message || 'Unable to load MFA factors.'
  }
})

async function verify() {
  errorMessage.value = ''
  loading.value = true
  try {
    const supabase = requireSupabase()
    if (!factors.value.length) throw new Error('No verified MFA factor is enrolled.')
    const factor = factors.value[0]
    const challenge = await supabase.auth.mfa.challenge({ factorId: factor.id })
    if (challenge.error) throw challenge.error
    const verified = await supabase.auth.mfa.verify({
      factorId: factor.id,
      challengeId: challenge.data.id,
      code: code.value
    })
    if (verified.error) throw verified.error
    const { data: { session } } = await supabase.auth.getSession()
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .maybeSingle()
    await router.replace({ name: profile?.role || 'login' })
  } catch (error) {
    errorMessage.value = error.message || 'MFA verification failed.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="grid min-h-[65vh] place-items-center bg-[#faf8f4] px-4 py-10">
    <section class="w-full max-w-md border border-slate-200 bg-white p-7 sm:p-10">
      <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Security check</p>
      <h1 class="mt-3 font-DM text-3xl font-bold text-[#0c2340]">Verify MFA</h1>
      <p class="mt-2 text-slate-600">Enter the code from your authenticator app.</p>
      <form class="mt-6 grid gap-4" @submit.prevent="verify">
        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Authenticator code
          <input v-model="code" inputmode="numeric" autocomplete="one-time-code" required
            class="border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#2d6a4f]">
        </label>
        <p v-if="errorMessage" role="alert" class="text-sm font-semibold text-red-700">{{ errorMessage }}</p>
        <button :disabled="loading" type="submit" class="bg-[#081c15] px-5 py-3.5 font-bold text-white disabled:opacity-60">
          {{ loading ? 'Verifying...' : 'Verify' }}
        </button>
      </form>
    </section>
  </main>
</template>
