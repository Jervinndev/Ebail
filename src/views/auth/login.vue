<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Eye, EyeOff, LoaderCircle } from '@lucide/vue'
import { requireSupabase } from '../../supabase/supabase.js'
import { getSessionProfile } from '../../services/auth.js'

const route = useRoute()
const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')
const loggedIn = ref(false)
const showPassword = ref(false)
const rememberMe = ref(document.cookie
  .split('; ')
  .find((item) => item.startsWith('ibail_remember_me='))
  ?.split('=')[1] === 'true')

function setRememberMePreference() {
  document.cookie = `ibail_remember_me=${rememberMe.value}; Max-Age=31536000; Path=/; SameSite=Lax`
}

async function login() {
  errorMessage.value = ''
  loading.value = true
  try {
    setRememberMePreference()
    const supabase = requireSupabase()
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value
    })
    if (error) throw error

    const authState = await getSessionProfile()
    const profile = authState?.profile
    if (!profile) throw new Error('Profile not found.')
    if (profile.status !== 'active') {
      await supabase.auth.signOut()
      throw new Error('This account is inactive.')
    }
    if (profile.role === 'client') await router.replace({ name: 'client' })
    else if (profile.role === 'staff') {
      if (import.meta.env.VITE_DEMO_SKIP_MFA === 'true') await router.replace({ name: 'staff' })
      else await router.replace({ name: 'mfa' })
    }
    else {
      await supabase.auth.signOut()
      throw new Error('Use the authorized administrator sign-in page.')
    }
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
  <main class="min-h-dvh bg-[#eef3ef]">
    <div v-if="loading" class="fixed inset-0 z-[100] grid place-items-center bg-[#081c15]/70 px-6 backdrop-blur-sm"
      role="status" aria-live="polite">
      <div class="flex flex-col items-center rounded-2xl bg-white px-8 py-7 text-center shadow-2xl">
        <LoaderCircle class="size-9 animate-spin text-[#2d6a4f]" aria-hidden="true" />
        <p class="mt-3 font-DM text-lg font-bold text-[#081c15]">Signing you in</p>
        <p class="mt-1 text-sm text-slate-500">Checking your account and permissions...</p>
      </div>
    </div>
    <div
      class="grid min-h-dvh w-full grid-cols-1 items-stretch bg-white lg:grid-cols-2 lg:shadow-[0_24px_80px_rgba(15,23,42,.16)]">
      <section
        class="relative isolate hidden min-h-dvh flex-col justify-between overflow-hidden bg-[#081c15] p-8 text-white sm:p-10 lg:flex lg:p-12">
        <div class="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-[#2d6a4f]/60 blur-3xl"></div>
        <div>
          <a href="/" class="font-Archivo text-2xl font-semibold tracking-tight">
            Ib<span class="text-[#b7e4c7]">a</span>il
          </a>
          <p class="mt-12 text-xs font-bold uppercase tracking-[0.22em] text-[#b7e4c7]">Welcome back</p>
          <h1 class="mt-4 max-w-lg font-DM text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Your next step, made clearer.
          </h1>
          <p class="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Sign in to continue to your eBail account. Need to check what to prepare? Explore the service guides
            anytime.
          </p>
        </div>

        <div class="mt-10 rounded-2xl border border-white/15 bg-white/5 p-5">
          <p class="text-sm font-bold text-white">Service guides</p>
          <p class="mt-2 text-sm leading-relaxed text-slate-300">
            Notarization, cash bond, and surety bond information—organized to help you understand the next steps.
          </p>
          <a href="/#services"
            class="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#b7e4c7] transition hover:text-white">
            Browse services <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section class="flex min-h-dvh flex-col justify-center bg-white px-5 py-8 sm:px-10 lg:px-14">
        <div class="mx-auto w-full max-w-md">
          <div class="mb-8">
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Your eBail account</p>
          <h2 class="mt-3 font-DM text-3xl font-bold tracking-tight text-[#0c2340]">Log in</h2>
          <p class="mt-2 text-slate-600">Enter your account details to continue.</p>
          </div>

          <p v-if="route.query.passwordReset === 'true'" role="status" class="mb-5 text-sm font-semibold text-[#2d6a4f]">
            Your password was reset. You can log in.
          </p>
          <form class="grid gap-5" @submit.prevent="login">
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
            Email
            <input v-model="email" type="email" autocomplete="email" placeholder="you@example.com" required
              class="w-full border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
            Password
            <div class="relative">
              <input v-model="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password"
                placeholder="Enter your password" required
                class="w-full border border-slate-300 bg-white px-4 py-3 pr-12 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
              <button type="button"
                class="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-slate-500 hover:text-[#2d6a4f]"
                :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword">
                <EyeOff v-if="showPassword" class="size-5" />
                <Eye v-else class="size-5" />
              </button>
            </div>
          </label>

          <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label class="flex items-center gap-2 text-slate-600">
              <input v-model="rememberMe" type="checkbox" class="size-4 accent-[#2d6a4f]">
              Remember me
            </label>
            <a href="/forgot-password" class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">
              Forgot password?
            </a>
          </div>

          <p v-if="errorMessage" role="alert" class="text-sm font-semibold text-red-700">{{ errorMessage }}</p>
          <p v-if="loggedIn" role="status" class="text-sm font-semibold text-[#2d6a4f]">Logged in successfully.</p>
          <button :disabled="loading" type="submit"
            class="mt-1 inline-flex items-center justify-center gap-2 bg-[#081c15] px-5 py-3.5 font-bold text-white transition hover:bg-[#1b4332] focus:outline-none focus:ring-4 focus:ring-[#2d6a4f]/20 disabled:cursor-not-allowed disabled:opacity-60">
            <LoaderCircle v-if="loading" class="size-5 animate-spin" aria-hidden="true" />
            {{ loading ? 'Logging in...' : 'Log in' }}
          </button>
          </form>
          <button v-if="loggedIn" type="button" @click="logout"
            class="mt-4 border border-slate-300 px-5 py-3 font-bold text-[#0c2340]">Log out</button>

          <p class="mt-7 border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
            Wala ka pang account?
            <router-link to="/register"
              class="font-bold text-[#2d6a4f] underline-offset-4 hover:underline">Register</router-link>
          </p>
          <p class="mt-5 text-center text-sm text-slate-500">
            Need help? <a href="/#contact" class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">Contact
              our team</a>.
          </p>
        </div>
      </section>
    </div>
  </main>
</template>
