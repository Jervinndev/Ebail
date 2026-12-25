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

      <section class="flex flex-col justify-center border border-slate-200 bg-white p-7 sm:p-10 lg:p-12">
        <div class="mb-8">
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#2d6a4f]">Your eBail account</p>
          <h2 class="mt-3 font-DM text-3xl font-bold tracking-tight text-[#0c2340]">Log in</h2>
          <p class="mt-2 text-slate-600">Enter your account details to continue.</p>
        </div>

        <form class="grid gap-5" @submit.prevent>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
            Email
            <input type="email" autocomplete="email" placeholder="you@example.com" required
              class="w-full border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
          </label>
          <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">
            Password
            <input type="password" autocomplete="current-password" placeholder="Enter your password" required
              class="w-full border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/10">
          </label>

          <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label class="flex items-center gap-2 text-slate-600">
              <input type="checkbox" class="size-4 accent-[#2d6a4f]">
              Remember me
            </label>
            <a href="/forgot-password" class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">
              Forgot password?
            </a>
          </div>

          <button type="submit"
            class="mt-1 bg-[#081c15] px-5 py-3.5 font-bold text-white transition hover:bg-[#1b4332] focus:outline-none focus:ring-4 focus:ring-[#2d6a4f]/20">
            Log in
          </button>
        </form>

        <p class="mt-7 border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
          Wala ka pang account?
          <a href="/register" class="font-bold text-[#2d6a4f] underline-offset-4 hover:underline">Register</a>
        </p>
        <p class="mt-5 text-center text-sm text-slate-500">
          Need help? <a href="/#contact" class="font-semibold text-[#2d6a4f] underline-offset-4 hover:underline">Contact
            our team</a>.
        </p>
      </section>
    </div>
  </main>
</template>
