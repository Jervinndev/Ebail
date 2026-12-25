<script setup>
import { ref, computed } from 'vue'
import data from '../../data/cashbond.json'

const active = ref(0)
const current = computed(() => data.sections[active.value])
</script>

<template>
    <div class="bg-slate-50 font-sans leading-relaxed text-slate-800">
        <section class="bg-[#081c15] py-16 text-center text-white lg:py-28">
            <div class="mx-auto w-[92%] max-w-3xl">
                <h1
                    class="mb-6 text-balance font-DM text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                    {{ data.title }}</h1>
                <p class="mx-auto max-w-prose text-lg text-slate-300">{{ data.subtitle }}</p>
                <div class="mt-8 flex flex-wrap justify-center gap-3">
                    <a href="/#contact"
                        class="rounded-md bg-[#fefae0] px-6 py-3.5 font-bold text-[#0c2340] hover:brightness-110">Start
                        a request</a>
                    <a href="#details" class="rounded-md border border-white/40 px-6 py-3.5 font-bold hover:bg-white/10"
                        @click="active = 1">See requirements</a>
                </div>
            </div>
        </section>

        <main id="details" class="scroll-mt-24 mx-auto min-h-[70vh] w-[92%] max-w-6xl py-10 lg:py-16">
            <div class="grid items-start gap-6 md:grid-cols-[240px_1fr]">
                <aside class="space-y-2 rounded-lg border border-slate-200 p-4 md:sticky md:top-24">
                    <button v-for="(s, i) in data.sections" :key="s.label" type="button"
                        class="w-full rounded-md px-4 py-2 text-left transition"
                        :class="active === i ? 'bg-[#e0ac47]/10 font-bold text-[#e0ac47]' : 'text-slate-900 hover:bg-slate-100'"
                        :aria-current="active === i ? 'step' : undefined" @click="active = i">
                        {{ s.label }}
                    </button>
                </aside>

                <article class="rounded-lg border border-slate-200 bg-white p-6 md:p-10">
                    <h2 class="mb-4 font-serif text-2xl font-semibold text-[#0c2340]">{{ current.label }}</h2>
                    <p v-for="p in current.paragraphs" :key="p" class="mb-4 max-w-prose text-slate-600">{{ p }}</p>
                </article>
            </div>
        </main>
    </div>
</template>
