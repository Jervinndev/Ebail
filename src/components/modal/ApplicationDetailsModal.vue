<script setup>
import { computed } from 'vue'
import BaseModal from './BaseModal.vue'
import { applicationTypes } from '../../services/applications.js'

const props = defineProps({
  open: Boolean,
  application: { type: Object, default: null }
})

defineEmits(['close'])

const title = computed(() => applicationTypes[props.application?.type]?.label || 'Application details')
</script>

<template>
  <BaseModal :open="open" :title="title" description="Application summary and current status" @close="$emit('close')">
    <div v-if="application" class="grid gap-4">
      <div class="grid grid-cols-2 gap-3">
        <div class="rounded-xl bg-slate-50 p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-slate-400">Status</p>
          <p class="mt-1 font-bold capitalize text-[#0c2340]">{{ application.status }}</p>
        </div>
        <div class="rounded-xl bg-slate-50 p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-slate-400">Submitted</p>
          <p class="mt-1 font-semibold text-[#0c2340]">{{ new Date(application.created_at).toLocaleDateString() }}</p>
        </div>
      </div>
      <div class="rounded-xl border border-slate-200 p-4">
        <p class="text-xs font-bold uppercase tracking-wide text-slate-400">Application ID</p>
        <p class="mt-1 break-all text-sm font-semibold text-[#0c2340]">{{ application.id }}</p>
      </div>
    </div>
  </BaseModal>
</template>
