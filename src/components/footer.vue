<script setup>
import { t } from '../i18n.js'

const year = new Date().getFullYear()

const quickLinks = [['Home', '#top'], ['Services', '#services'], ['How it works', '#steps'], ['FAQ', '#faq'], ['Contact', '#contact']]

// Gumawa ng pages/routes para sa mga ito
const legal = [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Refund Policy', '/refunds'], ['Disclaimer', '/disclaimer']]

// Totoong detalye lang ang ilagay. Hindi lalabas ang blangko.
const business = [
    ['Registered name', ''],
    ['DTI / SEC registration no.', ''],
    ['BIR TIN', ''],
    ['Mayor’s permit no.', ''],
    ['Surety partner', ''],
    ['Office address', ''],
].filter(([, value]) => value)
</script>

<template>
    <footer class="bg-[#faf8f4] text-sm text-slate-600">
        <div class="mx-auto grid w-[92%] max-w-6xl gap-10 py-14 md:grid-cols-[1.3fr_0.7fr_1fr_1.3fr]">
            <div>
                <strong class="font-serif text-3xl text-[#081c15]">eBail</strong>
                <p class="mt-3">{{ t('Assistance for notarization, cash bond, and surety bond requests.') }}</p>
            </div>

            <nav :aria-label="t('Quick links')">
                <h2 class="mb-4 text-base font-bold text-[#081c15]">{{ t('Quick links') }}</h2>
                <ul class="space-y-2">
                    <li v-for="[label, href] in quickLinks" :key="href"><a :href="href"
                            class="hover:text-[#2d6a4f]">{{ t(label) }}</a></li>
                </ul>
            </nav>

            <nav :aria-label="t('Legal compliance')">
                <h2 class="mb-4 text-base font-bold text-[#081c15]">{{ t('Legal compliance') }}</h2>
                <ul class="space-y-2">
                    <li v-for="[label, href] in legal" :key="href"><a :href="href"
                            class="hover:text-[#2d6a4f]">{{ t(label) }}</a></li>
                </ul>
            </nav>

            <div>
                <h2 class="mb-4 text-base font-bold text-[#081c15]">{{ t('Business legitimacy') }}</h2>
                <dl v-if="business.length" class="space-y-2">
                    <div v-for="[label, value] in business" :key="label">
                        <dt class="text-slate-500">{{ t(label) }}</dt>
                        <dd class="text-[#081c15]">{{ value }}</dd>
                    </div>
                </dl>
                <p v-else>{{ t('Business registration details available upon request.') }}</p>
            </div>
        </div>

        <div class="border-t border-slate-200">
            <div class="mx-auto w-[92%] max-w-6xl space-y-2 py-6">
                <p>{{ t('eBail is not a court. Bail approval and notarization remain subject to the court, the surety company, and a commissioned notary public.') }}
                </p>
                <p>© {{ year }} eBail</p>
            </div>
        </div>
    </footer>
</template>