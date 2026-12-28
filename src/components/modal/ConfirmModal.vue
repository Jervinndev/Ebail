<script setup>
import BaseModal from './BaseModal.vue'

defineProps({
  open: Boolean,
  title: String,
  description: String,
  confirmLabel: { type: String, default: 'Confirm' },
  destructive: Boolean
})

defineEmits(['close', 'confirm'])
</script>

<template>
  <BaseModal :open="open" :title="title" :description="description" @close="$emit('close')">
    <div class="flex justify-end gap-3">
      <button type="button" class="rounded-lg border border-slate-300 px-4 py-2.5 font-bold text-[#0c2340]" @click="$emit('close')">Cancel</button>
      <button type="button" :class="destructive ? 'bg-red-700 hover:bg-red-800' : 'bg-[#081c15] hover:bg-[#1b4332]'"
        class="rounded-lg px-4 py-2.5 font-bold text-white" @click="$emit('confirm')">{{ confirmLabel }}</button>
    </div>
  </BaseModal>
</template>
