<script setup>
import { X } from '@lucide/vue'

defineProps({
  open: Boolean,
  title: String,
  description: String
})

defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 grid place-items-center bg-[#081c15]/60 p-4 backdrop-blur-sm" @mousedown.self="$emit('close')">
      <section role="dialog" aria-modal="true" :aria-label="title"
        class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/50 bg-white shadow-2xl">
        <header class="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div>
            <h2 class="font-DM text-xl font-bold text-[#0c2340]">{{ title }}</h2>
            <p v-if="description" class="mt-1 text-sm leading-6 text-slate-500">{{ description }}</p>
          </div>
          <button type="button" class="grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Close" @click="$emit('close')">
            <X class="size-5" />
          </button>
        </header>
        <div class="px-6 py-5"><slot /></div>
      </section>
    </div>
  </Teleport>
</template>
