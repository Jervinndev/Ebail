<script setup>
import BaseModal from './BaseModal.vue'

defineProps({
  open: Boolean,
  application: { type: Object, default: null }
})

defineEmits(['close'])
</script>

<template>
  <BaseModal :open="open" :title="application?.table || 'Application details'" description="Staff review summary" @close="$emit('close')">
    <dl v-if="application" class="grid gap-3">
      <div class="rounded-xl border border-slate-200 p-4">
        <dt class="text-xs font-bold uppercase tracking-wide text-slate-400">Application ID</dt>
        <dd class="mt-1 break-all font-mono text-sm font-bold text-[#0c2340]">{{ application.id }}</dd>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div class="rounded-xl bg-slate-50 p-4">
          <dt class="text-xs font-bold uppercase tracking-wide text-slate-400">Status</dt>
          <dd class="mt-1 font-bold capitalize text-[#0c2340]">{{ application.status }}</dd>
        </div>
        <div class="rounded-xl bg-slate-50 p-4">
          <dt class="text-xs font-bold uppercase tracking-wide text-slate-400">Client ID</dt>
          <dd class="mt-1 break-all text-sm font-bold text-[#0c2340]">{{ application.client_id }}</dd>
        </div>
      </div>
    </dl>
  </BaseModal>
</template>
