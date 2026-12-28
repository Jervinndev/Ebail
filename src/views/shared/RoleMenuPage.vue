<script setup>
import { computed, ref } from 'vue'
import { Download, Search, SlidersHorizontal } from '@lucide/vue'
import { useRoute } from 'vue-router'
import AdminDetailsModal from '../../components/modal/AdminDetailsModal.vue'

const route = useRoute()
const title = computed(() => route.meta.pageTitle || 'Page')
const description = computed(() => route.meta.pageDescription || '')
const items = computed(() => route.meta.pageItems || [])
const isAdmin = computed(() => route.path.startsWith('/admin'))
const query = ref('')
const activeFilter = ref('All')
const detailsOpen = ref(false)
const selectedItem = ref('')

function openDetails(item) {
  selectedItem.value = item
  detailsOpen.value = true
}

const filters = computed(() => ['All', ...items.value.slice(0, 4)])
const visibleItems = computed(() => {
  const needle = query.value.trim().toLowerCase()
  return items.value.filter((item) => {
    const matchesSearch = !needle || item.toLowerCase().includes(needle)
    const matchesFilter = activeFilter.value === 'All' || item === activeFilter.value
    return matchesSearch && matchesFilter
  })
})
</script>

<template>
  <main>
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-sm font-semibold text-[#2d6a4f]">{{ isAdmin ? 'Administration' : 'iBail portal' }}</p>
        <h1 class="mt-1 font-DM text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">{{ title }}</h1>
        <p v-if="description" class="mt-2 max-w-2xl leading-7 text-slate-600">{{ description }}</p>
      </div>
      <button v-if="isAdmin" type="button"
        class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0c2340] shadow-sm hover:border-[#2d6a4f]/30">
        <Download class="size-4" aria-hidden="true" /> Export
      </button>
    </header>

    <section v-if="isAdmin" class="mt-8">
      <div class="grid gap-3 lg:grid-cols-[1fr_auto]">
        <label class="relative">
          <span class="sr-only">Search {{ title }}</span>
          <Search class="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input v-model="query" type="search" :placeholder="`Search ${title.toLowerCase()}...`"
            class="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-[#0c2340] shadow-sm outline-none placeholder:text-slate-400 focus:border-[#2d6a4f]/50 focus:ring-4 focus:ring-[#2d6a4f]/10">
        </label>
        <button type="button" class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#0c2340] shadow-sm">
          <SlidersHorizontal class="size-4" aria-hidden="true" /> Filters
        </button>
      </div>

      <div v-if="items.length" class="mt-5 flex gap-2 overflow-x-auto pb-1">
        <button v-for="filter in filters" :key="filter" type="button" @click="activeFilter = filter"
          :class="activeFilter === filter ? 'border-[#0c2340] bg-[#0c2340] text-white' : 'border-slate-200 bg-white text-slate-600'"
          class="shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold">
          {{ filter }}
        </button>
      </div>

      <section v-if="items.length" class="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="(item, index) in visibleItems" :key="item" class="border border-slate-200/80 bg-white p-5">
          <div class="flex items-center justify-between">
            <span class="grid size-10 place-items-center rounded-xl bg-[#edf6f1] text-sm font-bold text-[#2d6a4f]">{{ index + 1 }}</span>
            <span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">0 records</span>
          </div>
          <p class="mt-5 font-DM text-lg font-bold text-[#0c2340]">{{ item }}</p>
          <p class="mt-2 text-sm text-slate-500">No records available in this view.</p>
          <button type="button" @click="openDetails(item)" class="mt-4 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#0c2340]">View details</button>
        </article>
      </section>

      <section class="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <p class="font-DM font-bold text-[#0c2340]">{{ title }} records</p>
            <p class="mt-0.5 text-xs text-slate-400">Latest entries appear here</p>
          </div>
          <span class="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500">0 items</span>
        </div>
        <div class="grid min-h-72 place-items-center px-5 text-center">
          <div>
            <div class="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <Search class="size-5" aria-hidden="true" />
            </div>
            <p class="mt-4 font-semibold text-slate-700">{{ query ? 'No matching records' : 'No records yet' }}</p>
            <p class="mt-1 text-sm text-slate-500">New {{ title.toLowerCase() }} entries will appear here.</p>
          </div>
        </div>
      </section>
      <AdminDetailsModal :open="detailsOpen" :title="selectedItem" :section="title" @close="detailsOpen = false" />
    </section>

    <section v-else class="mt-8">
      <div v-if="items.length" class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="item in items" :key="item" class="border border-slate-200/80 bg-white p-5">
          <p class="font-DM text-lg font-bold text-[#0c2340]">{{ item }}</p>
          <p class="mt-2 text-sm text-slate-500">No records to display yet.</p>
        </article>
      </div>
      <div v-else class="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p class="font-semibold text-slate-700">Nothing to show yet</p>
        <p class="mt-1 text-sm text-slate-500">Records for this section will appear here when available.</p>
      </div>
    </section>
  </main>
</template>
