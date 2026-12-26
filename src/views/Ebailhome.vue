<script setup>
import { ref, reactive, computed } from 'vue'
import { MoveRight, Search } from '@lucide/vue'
import { t } from '../i18n.js'

const EMAIL = 'hello@ebail.example' // palitan ng totoong email
const open = ref(0)
const form = reactive({ name: '', contact: '', service: 'Notary', message: '' })


const serviceslinks = [
    ['Notarization', '/notary'],
    ['Cash bond', '/cashbond'],
    ['Surety bond', '/suretybond'],
]

const query = ref('')
const searching = ref(false)

const results = computed(() =>
    serviceslinks.filter(
        ([name]) =>
            name.toLowerCase().includes(query.value.trim().toLowerCase()) ||
            t(name).toLowerCase().includes(query.value.trim().toLowerCase())
    )
)

function close() {
    searching.value = false
    query.value = ''
}

function onFocusOut(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
        searching.value = false
    }
}


const services = [
    { key: 'Notary', title: 'Notarization', route: '/notary', text: 'Affidavits, SPA, deeds, and other documents prepared and checked before you see the notary.', items: ['Valid government ID', 'Unsigned document', 'Personal appearance'] },
    { key: 'Cash Bond', title: 'Cash bond', route: '/cashbond', text: 'Guidance on posting bail in cash with the proper court, from the order to the official receipt.', items: ['Court order or bail amount', 'Case number', 'ID of the depositor'] },
    { key: 'Surety Bond', title: 'Surety bond', route: '/suretybond', text: 'Assistance in applying through an accredited surety company when paying the full amount is not practical.', items: ['Case details', 'IDs of accused and guarantor', 'Photos and proof of address'] },
]

const values = [
    ['Malinaw na requirements', 'Alam mo kung ano ang dadalhin bago ka pumunta.'],
    ['Tapat na paliwanag', 'Ang korte, surety company, at notary public pa rin ang nagdedesisyon.'],
    ['Gabay sa bawat serbisyo', 'Notaryo, cash bond, at surety bond sa iisang lugar.'],
]

const steps = [
    { number: '01', title: 'Piliin ang serbisyo', text: 'Tukuyin kung kailangan mo ng notarization, cash bond, o surety bond.' },
    { number: '02', title: 'Ihanda ang detalye', text: 'Tingnan ang checklist at ihanda ang mga dokumentong may kaugnayan sa request mo.' },
    { number: '03', title: 'Ipadala ang request', text: 'Ibahagi ang iyong contact details at mensahe para masimulan ang pakikipag-ugnayan.' },
]

const faqs = [
    ['Ano ang pagkakaiba ng cash bond at surety bond?', 'Sa cash bond, ang buong halaga ng piyansa ang idinedeposito. Sa surety bond, isang accredited surety company ang gumagarantiya kapalit ng premium.'],
    ['Lahat ba ng kaso ay puwedeng magpiyansa?', 'Hindi. Depende ito sa kaso at sa desisyon ng korte. Magpakonsulta muna sa abogado.'],
    ['Puwede bang magpa-notaryo kahit wala ako?', 'Kailangan ang pagharap ng pumipirma sa notary, personal man o sa paraang pinahihintulutan ng Supreme Court rules.'],
]

function pick(key) {
    form.service = key
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

function send() {
    const subject = encodeURIComponent(`${form.service} request: ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nContact: ${form.contact}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
}
const wrap = 'mx-auto w-[92%] max-w-6xl'
const block = 'py-14 lg:py-24'
const h2 = 'font-DM text-3xl font-bold leading-tight tracking-tight text-[#10002b] md:text-4xl'
const field = 'w-full rounded-md border border-slate-300 bg-white p-3 font-normal text-slate-800'
</script>

<template>
    <div class="font-sans leading-relaxed text-slate-800 antialiased">

        <section id="top" class="bg-[#faf8f4] py-12 text-[#081c15] lg:py-28">
            <div :class="wrap" class="grid items-center justify-center text-center gap-10 grid-cols-1 lg:gap-20">
                <div class="flex flex-col items-center">
                    <h1
                        class="mb-6 text-balance font-DM text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                        Bail bonds and notary, <span class="text-[#40916c]">made clear from the start</span>.</h1>
                    <p class="max-w-prose text-lg text-[#081c15]">Know your requirements, your options, and your next
                        step for notarization, cash bond, and surety bond.</p>
                    <div class="mt-8 flex flex-wrap gap-3">
                        <a href="#contact"
                            class="inline-block bg-[#081c15] px-6 py-3 font-bold text-[#ffff] transition hover:brightness-110">Start
                            a request</a>
                        <a href="#services" class="border border-white/40 px-6 py-3 font-bold bg-white">See
                            services</a>
                    </div>
                    <div class="relative w-full max-w-sm mt-6" @keydown.esc="close" @focusout="onFocusOut">
                        <div
                            class="flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2 focus-within:border-[#e0ac47]">
                            <Search class="size-4 shrink-0 text-[#081c15]/70" aria-hidden="true" />
                            <input v-model="query" type="search" :placeholder="t('Search services')"
                                :aria-label="t('Search services')"
                                class="w-full min-w-0 bg-transparent text-base text-[#081c15] placeholder:text-[#081c15]/70 focus:outline-none sm:text-sm"
                                @focus="searching = true" @input="searching = true" />
                        </div>

                        <div v-show="searching" @mousedown.prevent
                            class="absolute left-0 top-full z-20 mt-2 w-full rounded-xl border border-slate-200 bg-white py-2 text-sm text-[#0c2340]">
                            <RouterLink v-for="[name, to] in results" :key="to" :to="to"
                                class="block px-4 py-2.5 text-md font-bold hover:bg-slate-100" @click="close">
                                {{ t(name) }}
                            </RouterLink>
                            <p v-if="!results.length" class="px-4 py-2 text-slate-500">
                                {{ t('No services found.') }}
                            </p>
                        </div>
                    </div>
                </div>
                <aside class=" bg-[#081c15] 2xl:p-8 p-4 text-slate-800">
                    <div class="bg-white 2xl:h-150 h-full">
                        <img src="/src/assets/Give Big Ideas an Organized Place to Grow with Free Project Management UI Kits.jpg"
                            alt="" " class=" h-full w-full object-fit">
                    </div>
                </aside>
            </div>
        </section>

        <!-- <section class="bg-[#081c15] text-white">
            <div :class="wrap"
                class="grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-center md:py-12">
                <div>
                    <p class="text-sm font-bold uppercase tracking-[0.2em] text-[#b7e4c7]">eBail service guide</p>
                    <h2 class="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight md:text-4xl">
                        Mas malinaw na paghahanda para sa susunod mong hakbang.
                    </h2>
                    <p class="mt-3 max-w-2xl text-slate-300">
                        Ihambing ang mga serbisyo at tingnan ang mga pangunahing requirements bago magpadala ng request.
                    </p>
                </div>
                <a href="#services"
                    class="inline-flex items-center justify-center border border-white/50 px-5 py-3 font-bold transition hover:bg-white hover:text-[#081c15]">
                    Tingnan ang services <span class="ml-3" aria-hidden="true">→</span>
                </a>
            </div>
        </section> -->

        <section id="services" :class="block" class="scroll-mt-[70px] p-2">
            <div :class="wrap">
                <div class="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 :class="h2">Popular services</h2>
                        <p class="mt-3 text-lg text-slate-600">Piliin ang kailangan mo at tingnan kung ano ang dapat
                            ihanda.</p>
                    </div>
                </div>
                <div class="grid gap-6 md:grid-cols-3">
                    <article v-for="s in services" :key="s.key"
                        class="relative overflow-hidden rounded flex h-full flex-col justify-between bg-[#081c15] pt-6 pl-6 transition duration-300 hover:-translate-y-1">
                        <div>
                            <h3 class="font-DM text-2xl font-bold text-[#ffff]">{{ s.title }}</h3>
                            <p class="mt-3 text-white/80 pr-4">{{ s.text }}</p>
                            <button @click="pick(s.key)"
                                class="flex items-center gap-2 mt-6 bg-transparent border border-white/50 text-sm p-2 px-4 font-medium text-white hover:brightness-110">See
                                requirements
                                <MoveRight />
                            </button>

                        </div>
                        <div class="flex items-end justify-end rounded">
                            <div class="rounded-tl h-50 w-full bg-white mt-4 flex items-end justify-end">
                                <img src="/src/assets/Free Loan Agreement Template _ Loan Contract  _ Lawdistrict.jpg"
                                    alt="" class="h-full w-full object-cover rounded">
                            </div>
                        </div>
                        <div class="absolute -top-25 -right-23 h-54 w-54 rounded-full bg-green-800/35 blur-[80px] ">
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <section id="steps" class="scroll-mt-[70px] bg-[#faf8f4] p-2">
            <div :class="[wrap, block]">
                <div class="grid gap-6 border-b border-[#081c15]/15 pb-10 md:grid-cols-[1fr_0.8fr] md:items-start">
                    <div>
                        <p class="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">How it works</p>
                        <h2 :class="h2" class="max-w-2xl">Tatlong hakbang. Mas malinaw na susunod na gagawin.</h2>
                    </div>
                    <p class="max-w-xl text-lg text-right leading-relaxed text-slate-600">
                        Magsimula sa serbisyong kailangan mo, maghanda ng mahahalagang detalye, at ipadala ang request.
                    </p>
                </div>
                <div class="grid md:grid-cols-3">
                    <article v-for="(step, index) in steps" :key="step.number"
                        class="border-b border-[#081c15]/15 py-7 md:border-b-0 md:py-10 md:pr-8"
                        :class="{ 'md:border-l md:pl-8': index > 0 }">
                        <span class="font-DM text-sm font-bold tracking-[0.15em] text-[#2d6a4f]">{{ step.number
                            }}</span>
                        <h3 class="mt-5 font-DM text-2xl font-bold text-[#0c2340]">{{ step.title }}</h3>
                        <p class="mt-3 leading-relaxed text-slate-600">{{ step.text }}</p>
                    </article>
                </div>
            </div>
        </section>

        <section id="about" class="scroll-mt-[70px] overflow-hidden p-2">
            <div :class="[wrap, block]" class="grid items-center gap-14 md:grid-cols-2 lg:gap-20">
                <div class="relative pb-5 pl-5">
                    <div class="absolute bottom-0 left-0 h-2/3 w-2/3 bg-[#1b4332]"></div>
                    <img src="/src/assets/notary.jpg" alt="About eBail"
                        class="relative aspect-[4/5] w-full object-cover md:max-h-[520px]">
                </div>
                <div>
                    <h2 :class="h2">Piyansa at notaryo, ipinaliwanag nang simple</h2>
                    <p class="mt-5 text-lg text-slate-700">Nakakalito ang proseso, lalo na kung unang beses. Nandito ang
                        eBail para tulungan kang maghanda bago ka kumilos.</p>
                    <ul class="mt-8 space-y-5">
                        <li v-for="[title, text] in values" :key="title" class="flex gap-4">
                            <span class="grid h-9 w-9 shrink-0 place-items-center bg-[#1b4332] font-bold text-[#b7e4c7]"
                                aria-hidden="true">✓</span>
                            <div>
                                <h3 class="font-bold text-[#0c2340]">{{ title }}</h3>
                                <p class="text-slate-600">{{ text }}</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        <section id="faq" class="scroll-mt-[70px] bg-[#faf8f4] p-2">
            <div :class="[wrap, block]" class="grid gap-10 grid-cols-1 md:gap-16">
                <div class="text-center">
                    <p class="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Frequently asked</p>
                    <h2 id="faq-title" :class="h2">Frequently Asked Questions.</h2>
                </div>
                <div class="border-t border-[#081c15]/20">
                    <article v-for="([q, a], i) in faqs" :key="q" class="border-b border-[#081c15]/20">
                        <button :id="`faq-question-${i}`" type="button"
                            class="grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-6 text-left"
                            :aria-expanded="open === i" :aria-controls="`faq-answer-${i}`"
                            @click="open = open === i ? -1 : i">
                            <span class="font-DM text-sm font-semibold text-[#2d6a4f]">{{ String(i + 1).padStart(2, '0')
                                }}</span>
                            <span class="font-serif text-xl font-semibold leading-snug text-[#0c2340] md:text-2xl">{{
                                q }}</span>
                            <span class="text-xl text-[#2d6a4f]" aria-hidden="true">{{ open === i ? '−' : '+' }}</span>
                        </button>
                        <div v-show="open === i" :id="`faq-answer-${i}`" role="region"
                            :aria-labelledby="`faq-question-${i}`"
                            class="pb-6 pl-[2.5rem] pr-8 leading-relaxed text-slate-600">
                            {{ a }}
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <section id="contact" class="scroll-mt-[70px] bg-white P-2">
            <div :class="[wrap, block]" class="grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
                <div>
                    <p class="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#2d6a4f]">Contact</p>
                    <h2 id="contact-title" :class="h2">Simulan natin ang request mo.</h2>
                    <p class="mt-5 text-lg leading-relaxed text-slate-600">
                        Ibahagi kung anong serbisyo ang kailangan mo. Ihanda ang mga detalye para mas malinaw ang
                        susunod na hakbang.
                    </p>
                    <aside class="mt-8 border-l-4 border-[#2d6a4f] bg-[#faf8f4] p-5">
                        <h3 class="font-bold text-[#0c2340]">Bago magpadala</h3>
                        <p class="mt-2 text-sm leading-relaxed text-slate-600">
                            Bubuksan ng form ang email app mo para ipadala ang mensahe. Huwag isama ang sensitibong
                            detalye ng kaso.
                        </p>
                    </aside>
                </div>

                <form aria-labelledby="contact-title"
                    class="grid gap-5 border border-[#081c15]/15 bg-[#faf8f4] p-6 sm:p-8" @submit.prevent="send">
                    <div class="grid gap-5 sm:grid-cols-2">
                        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Name
                            <input v-model.trim="form.name" :class="field" autocomplete="name" required>
                        </label>
                        <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Mobile or email
                            <input v-model.trim="form.contact" :class="field" required>
                        </label>
                    </div>
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">Service
                        <select v-model="form.service" :class="field">
                            <option v-for="s in services" :key="s.key">{{ s.key }}</option>
                        </select>
                    </label>
                    <label class="grid gap-2 text-sm font-semibold text-[#0c2340]">How can we help?
                        <textarea v-model.trim="form.message" :class="field" rows="5" required></textarea>
                    </label>
                    <button :class="gold" class="justify-self-start text-base" type="submit">Send request by
                        email</button>
                </form>
            </div>
        </section>

        <section class="bg-[#081c15] px-4 py-20 text-center text-white sm:px-6 lg:py-28">
            <div class="mx-auto max-w-3xl">
                <p class="text-sm font-bold uppercase tracking-[0.2em] text-[#b7e4c7]">Your next step</p>
                <h2 class="mt-5 font-DM text-4xl font-semibold leading-tight sm:text-5xl">
                    Simulan sa tamang serbisyo. Ihanda ang kailangan.
                </h2>
                <p class="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
                    Tingnan ang service details at requirements, o ipadala ang request mo kung handa ka nang magtanong.
                </p>
                <div class="mt-8 flex flex-wrap justify-center gap-3">
                    <a href="#contact"
                        class="inline-flex items-center justify-center bg-white px-6 py-3.5 font-bold text-[#081c15] transition hover:bg-[#b7e4c7]">
                        Start a request
                    </a>
                    <a href="#services"
                        class="inline-flex items-center justify-center border border-white/40 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">
                        View services
                    </a>
                </div>
            </div>
        </section>
    </div>
</template>