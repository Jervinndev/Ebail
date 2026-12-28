<script setup>
import { ref } from 'vue'
import { Eye, EyeOff, ShieldCheck } from '@lucide/vue'
import { useRouter } from 'vue-router'
import { requireSupabase } from '../../supabase/supabase.js'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')
const loggedIn = ref(false)
const showPassword = ref(false)
const demoSkipMfa = import.meta.env.VITE_DEMO_SKIP_MFA === 'true'

async function login() {
  errorMessage.value = ''
  loading.value = true
  try {
    const supabase = requireSupabase()
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value
    })
    if (error) throw error
    const { data: profiles, error: profileError } = await supabase
      .from('profiles')
      .select('role,status')
      .eq('id', data.user.id)
      .limit(2)
    if (profileError) throw new Error(`Profile lookup failed: ${profileError.message}`)
    if (!profiles || profiles.length === 0) {
      throw new Error('Profile row not found. Ask the administrator to create/link the profiles row.')
    }
    if (profiles.length > 1) {
      throw new Error('Multiple profile rows found for this account.')
    }
    const profile = profiles[0]
    if (profile.status !== 'active' || profile.role !== 'admin') {
      await supabase.auth.signOut()
      throw new Error('This account is not authorized for the administrator portal.')
    }
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
    if (!demoSkipMfa && (!aal || aal.currentLevel !== 'aal2')) {
      await router.replace({ name: 'mfa' })
      return
    }
    await router.replace({ name: 'admin' })
    loggedIn.value = true
  } catch (error) {
    errorMessage.value = error.message || 'Unable to log in.'
  } finally {
    loading.value = false
  }
}

async function logout() {
  await requireSupabase().auth.signOut()
  loggedIn.value = false
  password.value = ''
}
</script>

<template>
  <main class="relative grid min-h-screen place-items-center overflow-hidden bg-[#eef3ef] px-4 py-10 text-slate-800">
    <div class="absolute inset-0 opacity-40" aria-hidden="true">
      <div class="absolute -left-24 top-0 size-80 rounded-full bg-[#b7e4c7] blur-3xl"></div>
      <div class="absolute -right-24 bottom-0 size-96 rounded-full bg-[#e0ac47]/35 blur-3xl"></div>
    </div>
    <section
      class="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_30px_90px_rgba(8,28,21,.2)] lg:grid-cols-[0.9fr_1.1fr]">
      <div class="relative hidden overflow-hidden bg-[#081c15] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div class="absolute right-0 top-0 h-52 w-52 rounded-bl-full bg-[#2d6a4f]/70"></div>
        <RouterLink to="/" class="relative font-DM text-2xl font-bold">iBail <span class="text-[#b7e4c7]">Admin</span>
        </RouterLink>
        <div class="relative">
          <div class="grid size-14 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
            <ShieldCheck class="size-7 text-[#b7e4c7]" />
          </div>
          <p class="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-[#b7e4c7]">Secure operations</p>
          <h1 class="mt-3 font-DM text-4xl font-bold leading-tight">Administration workspace</h1>
          <p class="mt-4 max-w-sm leading-7 text-slate-300">Authorized access for system oversight, service operations,
            and protected records.</p>
        </div>
        <p class="relative text-xs text-slate-400">Protected by Supabase authentication and MFA.</p>
      </div>

      <div class="p-7 sm:p-10 lg:p-14">
        <div class="mb-8">
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Administrator access</p>
          <h2 class="mt-3 font-DM text-3xl font-bold text-[#0c2340]">Sign in securely</h2>
          <p class="mt-2 text-slate-500">Use your authorized administrator account.</p>
        </div>
        <form class="grid gap-5" @submit.prevent="login">
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Admin email
            <input v-model="email" type="email" autocomplete="username" required
              class="rounded-lg border border-slate-300 px-4 py-3.5 font-normal outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Password
            <div class="relative">
              <input v-model="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password"
                required
                class="w-full rounded-lg border border-slate-300 px-4 py-3.5 pr-12 font-normal outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
              <button type="button"
                class="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-slate-500"
                :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword">
                <EyeOff v-if="showPassword" class="size-5" />
                <Eye v-else class="size-5" />
              </button>
            </div>
          </label>
          <p v-if="errorMessage" role="alert" class="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {{ errorMessage }}</p>
          <p v-if="loggedIn" role="status" class="text-sm font-semibold text-[#2d6a4f]">Administrator logged in
            successfully.</p>
          <button :disabled="loading" type="submit"
            class="rounded-lg bg-[#081c15] px-5 py-3.5 font-bold text-white shadow-lg shadow-[#0c2340]/15 disabled:opacity-60">
            {{ loading ? 'Verifying...' : 'Enter admin portal' }}
          </button>
        </form>
        <button v-if="loggedIn" type="button" @click="logout"
          class="mt-4 w-full rounded-lg border border-slate-300 py-3 font-bold text-[#0c2340]">Log out</button>
      </div>
    </section>
  </main>
</template>
