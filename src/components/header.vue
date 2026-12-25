<script setup>
import { ref, computed } from 'vue'
import { Check, ChevronDown, Languages, Menu, Search, X } from '@lucide/vue'
import { language, setLanguage, t } from '../i18n.js'

const menu = ref(false)
const dropdown = ref(false)
const languageMenu = ref(false)
const links = [['Home', '/'], ['Services', '/#services'], ['How it works', '/#steps'], ['FAQ', '/#faq'], ['Contact', '/#contact']]
const services = [['Notarization', '/notary'], ['Cash bond', '/cashbond'], ['Surety bond', '/suretybond']]
const languageOptions = [{ value: 'en', label: 'English' }, { value: 'tl', label: 'Tagalog' }]
const wrap = 'mx-auto w-[92%] max-w-6xl'

const query = ref('')
const searching = ref(false)
const results = computed(() =>
    services.filter(([name]) =>
        name.toLowerCase().includes(query.value.trim().toLowerCase()) ||
        t(name).toLowerCase().includes(query.value.trim().toLowerCase())))

function close() {
    searching.value = false
    query.value = ''
    menu.value = false
    dropdown.value = false
    languageMenu.value = false
}

function chooseLanguage(value) {
    setLanguage(value)
    languageMenu.value = false
}
</script>

<template>
    <header class="sticky top-0 z-30 bg-[#faf8f4]/90 backdrop-blur-2xl text-[#081c15]/70" @keydown.esc="close">
        <div :class="wrap"
            class="flex min-h-[70px] flex-wrap items-center justify-between gap-x-4 gap-y-2 2xl:pt-0 pt-2">
            <RouterLink to="/" class=" font-Archivo text-2xl font-semibold" @click="close"><img
                    src="/src/assets/Gemini_Generated_Image_b214e70467c7814e.png" alt="Logo"
                    class="size-15 object-contain" />
            </RouterLink>

            <!-- Mobile: buong linya sa ilalim ng logo. Tablet pataas: nasa gitna -->
            <div class="relative order-last mb-3 w-full sm:order-none sm:mb-0 sm:w-auto sm:max-w-sm sm:flex-1 lg:max-w-72"
                @focusout="!$event.currentTarget.contains($event.relatedTarget) && (searching = false)">
                <div
                    class="flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2 focus-within:border-[#e0ac47]">
                    <Search class="size-4 shrink-0 text-[#081c15]/70" aria-hidden="true" />
                    <input v-model="query" type="search" :placeholder="t('Search services')"
                        :aria-label="t('Search services')"
                        class="w-full min-w-0 bg-transparent text-base text-[#081c15] placeholder:text-[#081c15]/70 focus:outline-none sm:text-sm"
                        @focus="searching = true; menu = false; languageMenu = false" @input="searching = true">
                </div>
                <div v-show="searching" @mousedown.prevent
                    class="absolute left-0 top-full z-20 mt-2 w-full rounded-xl border border-slate-200 bg-white py-2 text-sm text-[#0c2340]">
                    <RouterLink v-for="[name, to] in results" :key="to" :to="to"
                        class="block px-4 py-2.5 hover:bg-slate-100 font-bold text-md" @click="close">{{ t(name) }}
                    </RouterLink>
                    <p v-if="!results.length" class="px-4 py-2 text-slate-500">{{ t('No services found.') }}</p>
                </div>
            </div>

            <div class="flex items-center gap-2">
 <div class="relative">
                <button type="button"
                    class="flex h-9 items-center gap-1.5 rounded-lg px-2 text-[#081c15] transition hover:bg-[#081c15]/5"
                    :aria-expanded="languageMenu" aria-haspopup="menu" :aria-label="t('Change language')"
                    @click="languageMenu = !languageMenu; searching = false">
                    <Languages class="size-5" aria-hidden="true" />
                    <span class="text-xs font-bold uppercase">{{ language }}</span>
                </button>
                <div v-if="languageMenu" role="menu" :aria-label="t('Choose language')"
                    class="absolute right-0 top-full z-30 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-2 text-sm text-[#0c2340] shadow-lg">
                    <p class="px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                        {{ t('Choose language') }}
                    </p>
                    <button v-for="option in languageOptions" :key="option.value" type="button" role="menuitemradio"
                        :aria-checked="language === option.value" @click="chooseLanguage(option.value)"
                        class="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition hover:bg-slate-100"
                        :class="language === option.value ? 'font-bold text-[#2d6a4f]' : 'text-slate-700'">
                        {{ option.label }}
                        <Check v-if="language === option.value" class="size-4" aria-hidden="true" />
                    </button>
                </div>
            </div>

            <button type="button" class="grid size-8 place-items-center rounded-md lg:hidden" :aria-expanded="menu"
                :aria-label="menu ? t('Close menu') : t('Open menu')" @click="menu = !menu">
                <component :is="menu ? X : Menu" class="size-6" aria-hidden="true" />
            </button>
            </div>
        

            <nav :class="menu ? 'flex' : 'hidden'"
                class="order-last max-h-[calc(100dvh-140px)] w-full flex-col overflow-y-auto border-t border-white/15 py-3 font-semibold text-sm lg:order-none lg:flex lg:max-h-none lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:border-0 lg:py-0">
                <template v-for="[label, href] in links" :key="href">
                    <div v-if="label === 'Services'" class="relative">
                        <button type="button" class="flex w-full items-center justify-between gap-1 py-3 lg:py-2"
                            :aria-expanded="dropdown" @click="dropdown = !dropdown">
                            {{ t(label) }}
                            <ChevronDown class="size-4 transition" :class="{ 'rotate-180': dropdown }"
                                aria-hidden="true" />
                        </button>
                        <div v-show="dropdown"
                            class="rounded-xl bg-white/10 py-1 lg:absolute lg:left-0 lg:top-full lg:mt-2 lg:w-48 lg:border lg:border-slate-200 lg:bg-white lg:py-2 lg:text-[#0c2340]">
                            <RouterLink v-for="[name, to] in services" :key="to" :to="to"
                                class="block px-4 py-2.5 hover:bg-white/10 lg:hover:bg-slate-100" @click="close">{{ t(name)
                                }}</RouterLink>
                        </div>
                    </div>
                    <a v-else :href="href" class="py-3 lg:py-2" @click="close">{{ t(label) }}</a>
                </template>
                <a href="/#contact" class="mt-2 bg-[#081c15] px-4 py-3 text-center text-[#ffff] lg:mt-0 lg:py-2"
                    @click="close">{{ t('Get assistance') }}</a>
                <router-link to="/register" class="mt-2 bg-[#ffff] px-4 py-3 text-center text-[#081c15] lg:mt-0 lg:py-2"
                    @click="close">{{ t('Sign Up') }}</router-link>
            </nav>
        </div>
    </header>
</template>