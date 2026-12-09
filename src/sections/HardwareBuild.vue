<script setup lang="ts">
/**
 * The two designs, each as one row: name, archive, then every assembly step
 * side by side, joined by arrows. The steps share the row's width equally, so
 * six steps and four steps each fill exactly one line — no scrolling.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.hardware
</script>

<template>
  <section id="hardware" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" />

      <p class="build__intro">{{ t(copy.intro) }}</p>

      <article v-for="design in copy.designs" :key="design.id" class="build">
        <header class="build__head">
          <div class="build__title">
            <h3 class="build__name">{{ t(design.name) }}</h3>
            <p class="build__note">{{ t(design.note) }}</p>
          </div>
          <div class="build__actions">
            <span class="build__count">{{ design.steps.length }} {{ t({ en: 'steps', zh: '步' }) }}</span>
            <a class="build__dl" :href="design.href" target="_blank" rel="noopener noreferrer">
              <span>{{ t(design.file) }}</span>
              <span class="build__dl-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </header>

        <div class="build__row" :data-steps="Math.min(design.steps.length, 3)">
          <figure v-for="(step, index) in design.steps.slice(0, 3)" :key="step.src" class="step">
            <div class="step__fig">
              <div class="step__img">
                <img
                  :src="sitePath(step.src)"
                  :alt="t(step.alt)"
                  loading="lazy"
                  draggable="false"
                />
              </div>
              <span
                v-if="index < Math.min(design.steps.length, 3) - 1"
                class="step__arrow"
                aria-hidden="true"
              >→</span>
            </div>
            <figcaption class="step__cap">
              <span class="step__num">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="step__title">{{ t(step.title) }}</span>
              <span class="step__detail">{{ t(step.detail) }}</span>
            </figcaption>
          </figure>
        </div>

        <a class="build__all" :href="design.stepsHref" target="_blank" rel="noopener noreferrer">
          {{ t(design.stepsLabel) }}<span aria-hidden="true"> ↗</span>
        </a>
      </article>

    </div>
  </section>
</template>

<style scoped>
.build__intro {
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ink-body);
}

.build {
  margin-top: clamp(1.8rem, 4vw, 2.8rem);
}

.build__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.8rem 1.5rem;
  align-items: end;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid var(--line-strong);
}

.build__name {
  font-family: var(--ff-display);
  font-size: clamp(1.3rem, 1.05rem + 0.8vw, 1.7rem);
  font-weight: 400;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.build__note {
  margin-top: 0.3rem;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

.build__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
}

.build__count {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-mute);
  white-space: nowrap;
}

.build__dl {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.85rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-pill);
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;
  transition: border-color var(--dur-1) var(--ease), background-color var(--dur-1) var(--ease);
}

.build__dl:hover {
  border-color: var(--ink);
  background: var(--card-bg);
}

.build__dl-arrow {
  color: var(--c-blue);
}

/* ---- one row, steps sharing the full width ---- */
.build__row {
  --step-gap: 0.9rem;
  display: flex;
  gap: var(--step-gap);
  margin-top: 1.1rem;
}

.step {
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
}

.step__fig {
  position: relative;
}

.step__img {
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border: 1px solid var(--line);
  background: var(--surface);
}

.step__img img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: var(--cover-filter);
}

.step__arrow {
  position: absolute;
  top: 50%;
  right: calc(-1 * var(--step-gap) / 2 - 0.3rem);
  transform: translateY(-50%);
  font-size: 0.95rem;
  line-height: 1;
  color: var(--ink-mute);
  pointer-events: none;
}

.step__cap {
  display: block;
  margin-top: 0.5rem;
}

.step__num {
  margin-right: 0.4rem;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.08em;
  color: var(--ink-mute);
}

.step__title {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--ink);
}

.step__detail {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--ink-soft);
}

.build__all {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3em;
  margin-top: 0.9rem;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-blue);
  text-decoration: none;
  border-bottom: 1px solid var(--line-strong);
  padding-bottom: 1px;
}

.build__all:hover {
  color: var(--ink);
  border-color: var(--ink);
}

@media (max-width: 760px) {
  .build__row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 1.3rem;
  }

  .build__row .step__arrow {
    display: none;
  }

  .build__head {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
  }
}
</style>
