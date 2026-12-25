<!-- Design lang: wala pang authentication -->
<template>
  <main class="grid min-h-screen items-center bg-[#081c15] px-4 py-10 font-sans text-slate-800 sm:px-6 lg:px-8">
    <div class="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <section class="text-white">
        <a href="/" class="font-serif text-3xl font-semibold">eBail</a>
        <p class="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-[#e0ac47]">Welcome back</p>
        <h1 class="mt-4 max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
          Your next step, made easier.
        </h1>
        <p class="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
          Log in to keep track of your requests and review the requirements for your service.
        </p>
        <p class="mt-8 text-sm text-slate-400">Need help? <a href="/#contact"
            class="font-semibold text-[#e0ac47] underline underline-offset-4">Contact our team</a>.</p>
      </section>

      <section class="rounded-2xl border-t-8 border-[#e0ac47] bg-white p-7 shadow-2xl sm:p-10">
        <h2 class="font-serif text-2xl font-semibold text-[#0c2340]">Log in to your account</h2>
        <p class="mt-1 text-slate-600">Check your requests and requirements.</p>

        <form class="mt-6 grid gap-4" @submit.prevent>
          <label class="grid gap-1 text-sm font-semibold">Email<input type="email" autocomplete="email"
              class="w-full rounded-md border border-slate-300 p-3 font-normal" required></label>
          <label class="grid gap-1 text-sm font-semibold">Password<input type="password" autocomplete="current-password"
              class="w-full rounded-md border border-slate-300 p-3 font-normal" required></label>
          <div class="flex flex-wrap justify-between gap-3 text-sm">
            <label class="flex items-center gap-2"><input type="checkbox"> Remember me</label>
            <a href="/forgot-password" class="font-semibold text-amber-700">Forgot password?</a>
          </div>
          <button type="submit"
            class="rounded-md bg-[#e0ac47] py-3.5 font-bold text-[#0c2340] hover:brightness-110">Log in</button>
        </form>

        <p class="mt-6 text-center text-sm text-slate-600">Wala ka pang account? <a href="/register"
            class="font-bold text-amber-700 underline">Register</a></p>
      </section>
    </div>
  </main>
</template>
