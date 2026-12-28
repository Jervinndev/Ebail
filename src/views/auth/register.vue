<script setup>
import { ref } from 'vue'
import { Eye, EyeOff, LoaderCircle } from '@lucide/vue'
import { requireSupabase } from '../../supabase/supabase.js'

const fullName = ref('')
const mobile = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const accepted = ref(false)
const loading = ref(false)
const message = ref('')
const errorMessage = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)

async function register() {
    errorMessage.value = ''
    message.value = ''
    if (password.value !== confirmPassword.value) {
        errorMessage.value = 'Passwords do not match.'
        return
    }
    if (!accepted.value) {
        errorMessage.value = 'Please agree to the Terms of Service and Privacy Policy.'
        return
    }
    loading.value = true
    try {
        const supabase = requireSupabase()
        const { data, error } = await supabase.auth.signUp({
            email: email.value.trim(),
            password: password.value,
            options: {
                emailRedirectTo: `${window.location.origin}/login`,
                data: {
                    full_name: fullName.value.trim(),
                    phone: mobile.value.trim()
                }
            }
        })
        if (error) throw error
        if (data.session) {
            message.value = 'Account created. Email verification is complete; you may log in.'
        } else {
            message.value = 'Account created. Check your email to verify your account before logging in.'
        }
    } catch (error) {
        errorMessage.value = error.message || 'Unable to create account.'
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <main class="min-h-dvh bg-[#faf8f4]">
        <div class="grid min-h-dvh w-full grid-cols-1 items-stretch lg:grid-cols-2">
            <section
                class="relative isolate hidden min-h-dvh flex-col justify-between overflow-hidden bg-[#081c15] p-8 text-white sm:p-10 lg:flex lg:p-12">
                <div class="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-[#2d6a4f]/60 blur-3xl"></div>
                <div>
                    <a href="/" class="font-Archivo text-2xl font-semibold tracking-tight">
                        Ib<span class="text-[#b7e4c7]">a</span>il
                    </a>
                    <p class="mt-12 text-xs font-bold uppercase tracking-[0.22em] text-[#b7e4c7]">Create an account</p>
                    <h1 class="mt-4 max-w-lg font-DM text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                        Start with a clearer plan.
                    </h1>
                    <p class="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                        Set up your eBail account to continue. You can review the service guides to learn what to
                        prepare for your request.
                    </p>
                </div>

                <div class="mt-10 rounded-2xl border border-white/15 bg-white/5 p-5">
                    <p class="text-sm font-bold text-white">Before you begin</p>
                    <ul class="mt-3 space-y-3 text-sm text-slate-300">
                        <li class="flex gap-3"><span class="font-bold text-[#b7e4c7]">01</span> Use contact details you
                            can access.</li>
                        <li class="flex gap-3"><span class="font-bold text-[#b7e4c7]">02</span> Choose a strong, private
                            password.</li>
                        <li class="flex gap-3"><span class="font-bold text-[#b7e4c7]">03</span> Read the terms and
                            privacy policy.</li>
                    </ul>
                </div>
            </section>

            <section class="flex min-h-dvh flex-col justify-center border-l border-slate-200 bg-white px-5 py-8 sm:px-10 lg:px-12">
                <div class="mx-auto w-full max-w-xl">
                    <div class="mb-7">
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Your eBail account</p>
                        <h2 class="mt-3 font-DM text-3xl font-bold tracking-tight text-[#0c2340]">Create your account</h2>
                        <p class="mt-2 text-slate-600">Fill in your details to get started.</p>
                    </div>

                    <form class="grid gap-4" @submit.prevent="register">
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                        Full name
                        <input v-model="fullName" type="text" autocomplete="name" placeholder="Your full name" required
                            class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                    </label>
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                        Mobile number
                        <input v-model="mobile" type="tel" autocomplete="tel" placeholder="Your mobile number" required
                            class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                    </label>
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                        Email
                        <input v-model="email" type="email" autocomplete="email" placeholder="you@example.com" required
                            class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                    </label>
                    <div class="grid gap-4 sm:grid-cols-2">
                        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                            Password
                            <div class="relative">
                                <input v-model="password" :type="showPassword ? 'text' : 'password'"
                                    autocomplete="new-password" minlength="8" placeholder="Create a password" required
                                    class="w-full border border-slate-300 bg-white px-4 py-3 pr-12 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                                <button type="button"
                                    class="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-slate-500"
                                    :aria-label="showPassword ? 'Hide password' : 'Show password'"
                                    @click="showPassword = !showPassword">
                                    <EyeOff v-if="showPassword" class="size-5" />
                                    <Eye v-else class="size-5" />
                                </button>
                            </div>
                        </label>
                        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                            Confirm password
                            <div class="relative">
                                <input v-model="confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
                                    autocomplete="new-password" minlength="8" placeholder="Repeat password" required
                                    class="w-full border border-slate-300 bg-white px-4 py-3 pr-12 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                                <button type="button"
                                    class="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-slate-500"
                                    :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'"
                                    @click="showConfirmPassword = !showConfirmPassword">
                                    <EyeOff v-if="showConfirmPassword" class="size-5" />
                                    <Eye v-else class="size-5" />
                                </button>
                            </div>
                        </label>
                    </div>
                    <label class="mt-1 flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                        <input v-model="accepted" type="checkbox" class="mt-1 size-4 shrink-0 accent-[#2d6a4f]"
                            required>
                        <span>I agree to the <a href="/terms"
                                class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">Terms of
                                Service</a> and <a href="/privacy"
                                class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">Privacy
                                Policy</a>.</span>
                    </label>
                    <p v-if="message" role="status" class="text-sm font-semibold text-[#2d6a4f]">{{ message }}</p>
                    <p v-if="errorMessage" role="alert" class="text-sm font-semibold text-red-700">{{ errorMessage }}
                    </p>
                    <button :disabled="loading" type="submit"
                        class="mt-2 inline-flex items-center justify-center gap-2 bg-[#081c15] px-5 py-3.5 font-bold text-white transition hover:bg-[#1b4332] focus:outline-none focus:ring-4 focus:ring-[#2d6a4f]/20 disabled:cursor-not-allowed disabled:opacity-60">
                        <LoaderCircle v-if="loading" class="size-5 animate-spin" aria-hidden="true" />
                        {{ loading ? 'Creating account...' : 'Create account' }}
                    </button>
                    </form>

                    <p class="mt-7 border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
                        May account ka na?
                        <router-link to="/login" class="font-bold text-[#2d6a4f] underline-offset-4 hover:underline">Log
                            in</router-link>
                    </p>
                </div>
            </section>
        </div>
    </main>
</template>
