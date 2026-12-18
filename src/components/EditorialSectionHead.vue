<script setup lang="ts">
import type { Bi } from '@/types'
import { useI18n } from '@/composables/useI18n'

defineProps<{ id?: string; title: Bi; count?: number }>()
const { t } = useI18n()
</script>

<template>
  <header class="editorial-section-head">
    <h2 :id="id">{{ t(title) }}</h2>
    <span v-if="count !== undefined" class="editorial-section-head__count" aria-hidden="true">{{ count }}</span>
  </header>
</template>
