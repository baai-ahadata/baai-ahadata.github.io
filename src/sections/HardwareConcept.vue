<script setup lang="ts">
/**
 * The idea, at full width: one lead paragraph, then the body copy in a single
 * column that runs to the right edge.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'
import CompareTable from '@/components/CompareTable.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.concept
</script>

<template>
  <section id="concept" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" />

      <p class="concept__lead">{{ t(copy.lead) }}</p>

      <div class="concept__body">
        <p v-for="paragraph in copy.body" :key="paragraph.en">{{ t(paragraph) }}</p>
      </div>

      <div class="ease">
        <p class="ease__label">{{ t(copy.ease.label) }}</p>
        <ul class="ease__list">
          <li v-for="(item, index) in copy.ease.items" :key="item.title.en" class="ease__item">
            <span class="ease__index">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3 class="ease__title">{{ t(item.title) }}</h3>
            <p class="ease__note">{{ t(item.note) }}</p>
          </li>
        </ul>
      </div>

      <p class="concept__compare-lead">{{ t(copy.compareLead) }}</p>
      <CompareTable :comparison="copy.comparison" />
      <p class="concept__closing">{{ t(copy.closing) }}</p>
    </div>
  </section>
</template>

<style scoped>
.concept__lead {
  max-width: none;
  font-size: clamp(1.12rem, 1rem + 0.45vw, 1.34rem);
  line-height: 1.6;
  letter-spacing: -0.012em;
  color: var(--ink);
}

.ease {
  margin-top: clamp(1.6rem, 3.4vw, 2.4rem);
  padding-block: clamp(1.1rem, 2.4vw, 1.5rem);
  border-block: 1px solid var(--line-strong);
}

.ease__label {
  margin: 0 0 0.9rem;
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.ease__list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1rem, 2.4vw, 2rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.ease__item {
  display: grid;
  gap: 0.25rem;
  align-content: start;
  padding-left: clamp(0.8rem, 1.8vw, 1.3rem);
  border-left: 1px solid var(--line);
}

.ease__item:first-child {
  padding-left: 0;
  border-left: 0;
}

.ease__index {
  font-family: var(--ff-mono);
  font-size: 0.52rem;
  letter-spacing: 0.1em;
  color: var(--ink-mute);
}

.ease__title {
  font-family: var(--ff-display);
  font-size: clamp(1.2rem, 1rem + 0.55vw, 1.5rem);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: var(--ink);
}

.ease__note {
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.concept__body {
  margin-top: clamp(1.4rem, 3vw, 2rem);
  max-width: none;
}

.concept__body p {
  margin: 0 0 0.95rem;
  font-size: 0.95rem;
  line-height: 1.78;
  color: var(--ink-body);
}

.concept__body p:last-child {
  margin-bottom: 0;
}

.concept__compare-lead {
  margin-top: clamp(1.4rem, 3vw, 2rem);
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ink-body);
}

.concept__closing {
  margin-top: clamp(1.4rem, 3vw, 2rem);
  font-size: 0.95rem;
  line-height: 1.78;
  color: var(--ink-body);
}

@media (max-width: 900px) {
  .ease__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem 1.4rem;
  }

  .ease__item:nth-child(odd) {
    padding-left: 0;
    border-left: 0;
  }
}

@media (max-width: 560px) {
  .ease__list {
    grid-template-columns: minmax(0, 1fr);
  }

  .ease__item {
    padding: 0.9rem 0 0;
    border-left: 0;
    border-top: 1px solid var(--line);
  }

  .ease__item:first-child {
    padding-top: 0;
    border-top: 0;
  }
}
</style>
