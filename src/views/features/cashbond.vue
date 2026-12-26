<script setup>
import { ref, computed } from 'vue'
import data from '../../data/cashbond.json'
import { t } from '../../i18n.js'

const active = ref(0)
const current = computed(() => data.sections[active.value])
</script>

<template>
    <div class=" font-sans leading-relaxed text-slate-800">
        <section class="relative isolate overflow-hidden bg-[#081c15] py-16 text-center text-white lg:py-24">
            <div class="absolute -right-20 -top-24 -z-10 size-80 rounded-full bg-green-800/20 blur-3xl"></div>
            <div class="mx-auto w-[92%] max-w-4xl">
                <p class="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#b7e4c7]">{{ t('eBail service guide')
                    }}</p>
                <h1
                    class="mb-5 text-balance font-DM text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                    {{ t(data.title) }}</h1>
                <p class="mx-auto max-w-2xl text-lg leading-relaxed text-white/60">{{ t(data.subtitle) }}</p>
                <div class="mt-8 flex flex-wrap justify-center gap-3">
                    <a href="/#contact"
                        class="rounded-lg bg-[#fefae0] px-6 py-3.5 font-bold text-[#0c2340] transition hover:brightness-110">{{
                            t('Start a request') }}</a>
                    <a href="#details"
                        class="rounded-lg border border-white/30 px-6 py-3.5 font-bold transition hover:bg-white/10"
                        @click="active = 1">{{ t('Explore the guide') }} <span aria-hidden="true">↓</span></a>
                </div>
            </div>
        </section>

        <main id="details" class="scroll-mt-24 mx-auto min-h-[70vh] w-[92%] max-w-6xl py-10 lg:py-16">
            <div class="grid items-start gap-5 md:grid-cols-[250px_1fr] lg:gap-8">
                <aside class=" border border-slate-200 bg-white p-3 md:sticky md:top-24 md:p-4">
                    <div class="flex items-center justify-between px-2 pb-3 pt-1">
                        <p class="text-xs font-bold uppercase tracking-[0.16em] text-[#2d6a4f]">{{ t('Your guide') }}
                        </p>
                        <p class="text-xs font-semibold text-slate-500">{{ String(active + 1).padStart(2, '0') }} / {{
                            String(data.sections.length).padStart(2, '0') }}</p>
                    </div>
                    <nav :aria-label="t('Cash bond guide sections')"
                        class="flex flex-wrap gap-1 md:flex-nowrap md:flex-col md:gap-0">
                        <div v-for="(s, i) in data.sections" :key="s.label" class="relative">
                            <button type="button"
                                class="flex min-w-max items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition md:w-full"
                                :class="active === i ? 'bg-[#081c15] font-bold text-white' : 'text-slate-600 hover:bg-slate-100'"
                                :aria-current="active === i ? 'step' : undefined" @click="active = i">
                                <span class="grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold"
                                    :class="active === i ? 'bg-[#b7e4c7] text-[#081c15]' : i < active ? 'bg-[#e0ac47]/15 text-[#2d6a4f]' : 'bg-slate-100 text-slate-500'">
                                    {{ String(i + 1).padStart(2, '0') }}
                                </span>
                                <span>{{ t(s.label) }}</span>
                            </button>
                            <span v-if="i < data.sections.length - 1"
                                class="absolute bottom-0 left-[27px] hidden h-2 w-px bg-slate-200 md:block"></span>
                        </div>
                    </nav>
                </aside>

                <article class="overflow-hidden  border border-slate-200 bg-white">
                    <div class="h-1.5 bg-slate-100" role="progressbar" :aria-label="t('Guide progress')"
                        :aria-valuemin="1" :aria-valuemax="data.sections.length" :aria-valuenow="active + 1">
                        <div class="h-full bg-[#2d6a4f] transition-all duration-300"
                            :style="{ width: `${((active + 1) / data.sections.length) * 100}%` }"></div>
                    </div>
                    <div class="p-6 sm:p-8 lg:p-10">
                        <p class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2d6a4f]">
                            {{ t('Section') }} {{ String(active + 1).padStart(2, '0') }}
                        </p>
                        <h2 class="font-DM text-3xl font-bold tracking-tight text-[#0c2340] md:text-4xl">{{
                            t(current.label)
                        }}</h2>
                        <div
                            class="mt-6 max-w-3xl space-y-5 text-base leading-7 text-slate-600 md:text-lg md:leading-8">
                            <p v-for="p in current.paragraphs" :key="p">{{ t(p) }}</p>
                        </div>
                        <aside class="mt-8 rounded-xl border border-[#2d6a4f]/15 bg-[#f4f8f5] p-5">
                            <h3 class="font-bold text-[#0c2340]">{{ t('A helpful reminder') }}</h3>
                            <p class="mt-1 text-sm leading-relaxed text-slate-600">
                                {{ t('This guide is general information, not legal advice. The court decides bail andits conditions; confirm current instructions with the court or your lawyer.') }}
                            </p>
                        </aside>
                        <div class="mt-8 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
                            <button type="button" :disabled="active === 0"
                                class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0c2340] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                @click="active--">{{ t('← Previous') }}</button>
                            <button v-if="active < data.sections.length - 1" type="button"
                                class="rounded-lg bg-[#081c15] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1b4332]"
                                @click="active++">{{ t('Next section →') }}</button>
                            <a v-else href="/#contact"
                                class="rounded-lg bg-[#081c15] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1b4332]">Start
                                {{ t('Start a request →') }}</a>
                        </div>
                    </div>
                </article>
            </div>
        </main>
    </div>
</template>
