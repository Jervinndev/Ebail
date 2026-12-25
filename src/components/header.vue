<script setup>
import { ref, computed } from 'vue'
import { ChevronDown, Menu, Search, X } from '@lucide/vue'

const menu = ref(false)
const dropdown = ref(false)
const links = [['Home', '/'], ['Services', '/#services'], ['How it works', '/#steps'], ['FAQ', '/#faq'], ['Contact', '/#contact']]
const services = [['Notarization', '/notary'], ['Cash bond', '/cashbond'], ['Surety bond', '/suretybond']]
const wrap = 'mx-auto w-[92%] max-w-6xl'

const query = ref('')
const searching = ref(false)
const results = computed(() =>
    services.filter(([name]) => name.toLowerCase().includes(query.value.trim().toLowerCase())))

function close() {
    searching.value = false
    query.value = ''
    menu.value = false
    dropdown.value = false
}
</script>

<template>
    <header class="sticky top-0 z-30 bg-[#faf8f4]/90 backdrop-blur-2xl text-[#1b4332]/80" @keydown.esc="close">
        <div :class="wrap"
            class="flex min-h-[70px] flex-wrap items-center justify-between gap-x-4 gap-y-2 2xl:pt-0 pt-2">
            <RouterLink to="/" class=" font-Archivo text-2xl font-semibold" @click="close">Eb<span
                    class="text-[#40916c]">a</span>il</RouterLink>

            <!-- Mobile: buong linya sa ilalim ng logo. Tablet pataas: nasa gitna -->
            <div class="relative order-last mb-3 w-full sm:order-none sm:mb-0 sm:w-auto sm:max-w-sm sm:flex-1 lg:max-w-72"
                @focusout="!$event.currentTarget.contains($event.relatedTarget) && (searching = false)">
                <div
                    class="flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2 focus-within:border-[#e0ac47]">
                    <Search class="size-4 shrink-0 text-[#081c15]/70" aria-hidden="true" />
                    <input v-model="query" type="search" placeholder="Search services" aria-label="Search services"
                        class="w-full min-w-0 bg-transparent text-base text-[#081c15] placeholder:text-[#081c15]/70 focus:outline-none sm:text-sm"
                        @focus="searching = true; menu = false" @input="searching = true">
                </div>
                <div v-show="searching" @mousedown.prevent
                    class="absolute left-0 top-full z-20 mt-2 w-full rounded-xl border border-slate-200 bg-white py-2 text-sm text-[#0c2340]">
                    <RouterLink v-for="[name, to] in results" :key="to" :to="to"
                        class="block px-4 py-2.5 hover:bg-slate-100 font-bold text-md" @click="close">{{ name }}
                    </RouterLink>
                    <p v-if="!results.length" class="px-4 py-2 text-slate-500">No services found.</p>
                </div>
            </div>

            <button type="button" class="grid size-8 place-items-center rounded-md  lg:hidden" :aria-expanded="menu"
                :aria-label="menu ? 'Close menu' : 'Open menu'" @click="menu = !menu">
                <component :is="menu ? X : Menu" class="size-6" aria-hidden="true" />
            </button>

            <nav :class="menu ? 'flex' : 'hidden'"
                class="order-last max-h-[calc(100dvh-140px)] w-full flex-col overflow-y-auto border-t border-white/15 py-3 font-semibold text-sm lg:order-none lg:flex lg:max-h-none lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:border-0 lg:py-0">
                <template v-for="[label, href] in links" :key="href">
                    <div v-if="label === 'Services'" class="relative">
                        <button type="button" class="flex w-full items-center justify-between gap-1 py-3 lg:py-2"
                            :aria-expanded="dropdown" @click="dropdown = !dropdown">
                            {{ label }}
                            <ChevronDown class="size-4 transition" :class="{ 'rotate-180': dropdown }"
                                aria-hidden="true" />
                        </button>
                        <div v-show="dropdown"
                            class="rounded-xl bg-white/10 py-1 lg:absolute lg:left-0 lg:top-full lg:mt-2 lg:w-48 lg:border lg:border-slate-200 lg:bg-white lg:py-2 lg:text-[#0c2340]">
                            <RouterLink v-for="[name, to] in services" :key="to" :to="to"
                                class="block px-4 py-2.5 hover:bg-white/10 lg:hover:bg-slate-100" @click="close">{{ name
                                }}</RouterLink>
                        </div>
                    </div>
                    <a v-else :href="href" class="py-3 lg:py-2" @click="close">{{ label }}</a>
                </template>
                <a href="/#contact" class="mt-2 bg-[#081c15] px-4 py-3 text-center text-[#ffff] lg:mt-0 lg:py-2"
                    @click="close">Get
                    assistance</a>
                <a href="/#contact" class="mt-2 bg-[#ffff] px-4 py-3 text-center text-[#081c15] lg:mt-0 lg:py-2"
                    @click="close">Sign
                    Up</a>
            </nav>
        </div>
    </header>
</template>