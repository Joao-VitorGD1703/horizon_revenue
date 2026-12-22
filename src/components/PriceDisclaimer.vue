<template>
  <div
    role="note"
    class="flex items-start gap-2.5 rounded-xl border border-gold-500/40 bg-gold-100/60 text-ink-2"
    :class="compact ? 'px-3 py-2 text-xs leading-snug' : 'px-4 py-3 text-sm leading-relaxed'"
  >
    <InfoIcon class="shrink-0 text-gold-700" :class="compact ? 'w-4 h-4 mt-px' : 'w-5 h-5 mt-0.5'" aria-hidden="true" />
    <p>
      <strong class="font-semibold text-ink">{{ PRICE_DISCLAIMER_TITLE }}.</strong>
      {{ PRICE_DISCLAIMER_TEXT }}
    </p>
  </div>
</template>

<script setup>
import { Info as InfoIcon } from 'lucide-vue-next'
import { PRICE_DISCLAIMER_TITLE, PRICE_DISCLAIMER_TEXT } from '@/lib/adjustedPrices'

defineProps({
  compact: { type: Boolean, default: false }
})
</script>
