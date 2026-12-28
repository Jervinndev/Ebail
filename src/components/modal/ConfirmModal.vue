<script setup>
import BaseModal from './BaseModal.vue'

defineProps({
  open: Boolean,
  title: String,
  description: String,
  confirmLabel: { type: String, default: 'Confirm' },
  destructive: Boolean,
  loading: Boolean
})

defineEmits(['close', 'confirm'])
</script>

<template>
  <BaseModal :open="open" :title="title" :description="description" @close="$emit('close')">
    <div class="flex justify-end gap-3">
      <button type="button" :disabled="loading" class="rounded-lg border border-slate-300 px-4 py-2.5 font-bold text-[#0c2340] disabled:cursor-not-allowed disabled:opacity-50" @click="$emit('close')">Cancel</button>
      <button type="button" :class="destructive ? 'bg-red-700 hover:bg-red-800' : 'bg-[#081c15] hover:bg-[#1b4332]'"
        :disabled="loading" class="inline-flex min-w-24 items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-bold text-white disabled:cursor-not-allowed disabled:opacity-70" @click="$emit('confirm')">
        <svg v-if="loading" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
        {{ loading ? 'Submitting...' : confirmLabel }}
      </button>
    </div>
  </BaseModal>
</template>
