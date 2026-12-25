<!-- Design lang: wala pang authentication -->
<template>
  <main class="grid min-h-screen items-center bg-[#081c15] px-4 py-10 font-sans text-slate-800 sm:px-6 lg:px-8">
    <div class="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <section class="text-white">
        <a href="/" class="font-serif text-3xl font-semibold">eBail</a>
        <p class="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-[#e0ac47]">Administrator portal</p>
        <h1 class="mt-4 max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
          Manage service requests in one place.
        </h1>
        <p class="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
          This sign-in is for authorized eBail administrators.
        </p>
      </section>

      <section class="rounded-2xl border-t-8 border-[#e0ac47] bg-white p-7 shadow-2xl sm:p-10">
        <h2 class="font-serif text-2xl font-semibold text-[#0c2340]">Admin log in</h2>
        <p class="mt-1 text-slate-600">Sign in with your administrator credentials.</p>

        <form class="mt-6 grid gap-4" @submit.prevent>
          <label class="grid gap-1 text-sm font-semibold">Admin email<input type="email" autocomplete="username"
              class="w-full rounded-md border border-slate-300 p-3 font-normal" required></label>
          <label class="grid gap-1 text-sm font-semibold">Password<input type="password" autocomplete="current-password"
              class="w-full rounded-md border border-slate-300 p-3 font-normal" required></label>
          <button type="submit"
            class="rounded-md bg-[#e0ac47] py-3.5 font-bold text-[#0c2340] hover:brightness-110">Log in as admin</button>
        </form>
      </section>
    </div>
  </main>
</template>
