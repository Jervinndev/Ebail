<template>
    <main class="bg-[#faf8f4] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div class="mx-auto grid min-h-[65vh] w-full max-w-6xl items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
            <section
                class="relative isolate flex flex-col justify-between overflow-hidden bg-[#081c15] p-8 text-white sm:p-10 lg:p-12">
                <div class="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-[#2d6a4f]/60 blur-3xl"></div>
                <div>
                    <a href="/" class="font-Archivo text-2xl font-semibold tracking-tight">
                        Eb<span class="text-[#b7e4c7]">a</span>il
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

            <section class="flex flex-col justify-center border border-slate-200 bg-white p-7 sm:p-10 lg:p-12">
                <div class="mb-7">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Your eBail account</p>
                    <h2 class="mt-3 font-DM text-3xl font-bold tracking-tight text-[#0c2340]">Create your account</h2>
                    <p class="mt-2 text-slate-600">Fill in your details to get started.</p>
                </div>

                <form class="grid gap-4" @submit.prevent>
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                        Full name
                        <input type="text" autocomplete="name" placeholder="Your full name" required
                            class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                    </label>
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                        Mobile number
                        <input type="tel" autocomplete="tel" placeholder="Your mobile number" required
                            class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                    </label>
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                        Email
                        <input type="email" autocomplete="email" placeholder="you@example.com" required
                            class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                    </label>
                    <div class="grid gap-4 sm:grid-cols-2">
                        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                            Password
                            <input type="password" autocomplete="new-password" placeholder="Create a password" required
                                class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                        </label>
                        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
                            Confirm password
                            <input type="password" autocomplete="new-password" placeholder="Repeat password" required
                                class="w-full  border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
                        </label>
                    </div>
                    <label class="mt-1 flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                        <input type="checkbox" class="mt-1 size-4 shrink-0 accent-[#2d6a4f]" required>
                        <span>I agree to the <a href="/terms"
                                class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">Terms of
                                Service</a> and <a href="/privacy"
                                class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">Privacy
                                Policy</a>.</span>
                    </label>
                    <button type="submit"
                        class="mt-2  bg-[#081c15] px-5 py-3.5 font-bold text-white transition hover:bg-[#1b4332] focus:outline-none focus:ring-4 focus:ring-[#2d6a4f]/20">
                        Create account
                    </button>
                </form>

                <p class="mt-7 border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
                    May account ka na?
                    <a href="/login" class="font-bold text-[#2d6a4f] underline-offset-4 hover:underline">Log in</a>
                </p>
            </section>
        </div>
    </main>
</template>
