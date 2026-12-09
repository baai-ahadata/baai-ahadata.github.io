<script setup lang="ts">
/**
 * The 30-second summary under the hero: what it is, what it costs, what is
 * published, and how to start — the last card links down to the kit.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const facts = HARDWARE_PAGE.facts
</script>

<template>
  <section class="facts" :aria-label="t({ en: 'Ego-Capture at a glance', zh: 'Ego-Capture 一览' })">
    <div class="shell">
      <div class="facts__row">
        <component
          :is="fact.href ? 'a' : 'div'"
          v-for="(fact, index) in facts"
          :key="fact.key.en"
          :href="fact.href"
          class="facts__item"
          :class="{ 'facts__item--link': fact.href }"
        >
          <span class="facts__key">
            <span class="facts__index">{{ String(index + 1).padStart(2, '0') }}</span>
            {{ t(fact.key) }}
          </span>
          <span class="facts__value">{{ t(fact.value) }}</span>
          <span class="facts__note">{{ t(fact.note) }}</span>
          <span v-if="fact.href" class="facts__arrow" aria-hidden="true">↓</span>
        </component>
      </div>
    </div>
  </section>
</template>

<style scoped>
.facts {
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}

.facts__row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-block: clamp(1.5rem, 3vw, 2.3rem);
}

.facts__item {
  display: grid;
  gap: 0.35rem;
  align-content: start;
  padding-inline: clamp(0.9rem, 2.2vw, 1.9rem);
  border-left: 1px solid var(--line);
  color: inherit;
  text-decoration: none;
}

.facts__item:first-child {
  padding-left: 0;
  border-left: 0;
}

.facts__item:last-child {
  padding-right: 0;
}

.facts__item--link {
  position: relative;
  transition: background-color var(--dur-1) var(--ease);
}

.facts__item--link:hover {
  background: var(--card-bg);
}

.facts__key {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.facts__index {
  opacity: 0.65;
}

.facts__value {
  font-family: var(--ff-display);
  font-size: clamp(1.35rem, 1rem + 1.1vw, 1.85rem);
  font-weight: 400;
  letter-spacing: -0.04em;
  line-height: 1.1;
  color: var(--ink);
}

.facts__note {
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.facts__arrow {
  margin-top: 0.15rem;
  font-size: 0.8rem;
  color: var(--c-blue);
}

@media (max-width: 1100px) {
  .facts__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.3rem 0;
  }

  .facts__item:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
}

@media (max-width: 640px) {
  .facts__row {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.1rem;
  }

  .facts__item {
    padding-inline: 0;
    padding-top: 1.1rem;
    border-left: 0;
    border-top: 1px solid var(--line);
  }

  .facts__item:first-child {
    padding-top: 0;
    border-top: 0;
  }
}
</style>
