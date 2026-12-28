<script setup>
import BaseModal from './BaseModal.vue'

defineProps({
  open: Boolean,
  title: { type: String, default: 'Record details' },
  section: { type: String, default: '' }
})

defineEmits(['close'])
</script>

<template>
  <BaseModal :open="open" :title="title" :description="section" @close="$emit('close')">
    <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p class="text-xs font-bold uppercase tracking-wide text-slate-400">Record status</p>
      <p class="mt-1 font-bold text-[#0c2340]">No detailed record selected</p>
      <p class="mt-2 text-sm leading-6 text-slate-500">Connect this view to live {{ section.toLowerCase() }} data to show full record fields.</p>
    </div>
  </BaseModal>
</template>
