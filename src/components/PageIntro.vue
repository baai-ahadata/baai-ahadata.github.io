<script setup lang="ts">
import type { Bi } from '@/types'
import { useI18n } from '@/composables/useI18n'

defineProps<{ label: Bi; title: Bi; intro: Bi }>()
const { t } = useI18n()
</script>

<template>
  <header class="shell page-intro">
    <p class="page-intro__label">BAAI · AHADATA GROUP <span aria-hidden="true">/</span> {{ t(label) }}</p>
    <h1>{{ t(title) }}</h1>
    <p class="page-intro__lede">{{ t(intro) }}</p>
    <slot />
  </header>
</template>

<style scoped>
.page-intro { padding-block: clamp(2.75rem, 6vw, 6rem) clamp(2rem, 4.1vw, 4rem); }
.page-intro__label {
  font: var(--editorial-label);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
}
.page-intro__label span { margin-inline: 0.3em; opacity: 0.55; }
.page-intro h1 {
  margin-block-start: var(--editorial-title-gap);
  font: 400 var(--editorial-display)/0.95 var(--ff-editorial);
  letter-spacing: -0.045em;
  max-inline-size: 24ch;
  text-wrap: pretty;
}
.page-intro__lede {
  margin-top: clamp(0.8rem, 1.6vw, 1.25rem);
  color: var(--ink-body);
  font: 400 clamp(1.02rem, 1.35vw, 1.24rem)/1.45 var(--ff-editorial);
}
</style>
