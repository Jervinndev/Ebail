<!-- Design lang: wala pang authentication -->
<template>
    <main class="grid min-h-screen place-items-center bg-[#081c15] px-4 py-10 font-sans text-slate-800">
        <div class="w-full max-w-md rounded-lg border-t-8 border-[#e0ac47] bg-white p-7 sm:p-10">
            <a href="/" class="font-serif text-3xl font-semibold text-[#0c2340]">eBail</a>
            <h1 class="mt-6 font-serif text-2xl font-semibold">Create your account</h1>
            <p class="mt-1 text-slate-600">Para masubaybayan ang iyong mga request.</p>

            <form class="mt-6 grid gap-4" @submit.prevent>
                <label class="grid gap-1 text-sm font-semibold">Full name<input type="text" autocomplete="name"
                        class="w-full rounded-md border border-slate-300 p-3 font-normal" required></label>
                <label class="grid gap-1 text-sm font-semibold">Mobile number<input type="tel" autocomplete="tel"
                        class="w-full rounded-md border border-slate-300 p-3 font-normal" required></label>
                <label class="grid gap-1 text-sm font-semibold">Email<input type="email" autocomplete="email"
                        class="w-full rounded-md border border-slate-300 p-3 font-normal" required></label>
                <label class="grid gap-1 text-sm font-semibold">Password<input type="password"
                        autocomplete="new-password" class="w-full rounded-md border border-slate-300 p-3 font-normal"
                        required></label>
                <label class="grid gap-1 text-sm font-semibold">Confirm password<input type="password"
                        autocomplete="new-password" class="w-full rounded-md border border-slate-300 p-3 font-normal"
                        required></label>
                <label class="flex items-start gap-2 text-sm"><input type="checkbox" class="mt-1" required>
                    <span>I agree to the <a href="/terms" class="underline">Terms of Service</a> and <a href="/privacy"
                            class="underline">Privacy Policy</a>.</span>
                </label>
                <button type="submit"
                    class="rounded-md bg-[#e0ac47] py-3.5 font-bold text-[#0c2340] hover:brightness-110">Create
                    account</button>
            </form>

            <p class="mt-6 text-center text-sm text-slate-600">May account ka na? <a href="/login"
                    class="font-bold text-amber-700 underline">Log in</a></p>
        </div>
    </main>
</template>