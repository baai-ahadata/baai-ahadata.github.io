<script setup lang="ts">
import { HOME } from '@/content'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="belief" class="home-belief" aria-labelledby="belief-title">
    <div class="shell home-belief__inner">
      <h2 id="belief-title">{{ t(HOME.belief.title) }}</h2>
      <ul>
        <li v-for="tenet in HOME.belief.tenets" :key="tenet.no">{{ t(tenet.title) }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.home-belief { padding-block: 0 clamp(1.4rem, 5svh, 3.5rem); }
.home-belief__inner { display: grid; gap: 0.55rem; }
.home-belief h2 {
  font: 400 0.67rem/1.3 var(--ff-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-soft);
}
.home-belief ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.85rem;
  padding: 0;
  list-style: none;
  font: 400 clamp(0.88rem, 1.1vw, 1.08rem)/1.35 var(--ff-editorial);
  color: var(--ink-body);
}
</style>
