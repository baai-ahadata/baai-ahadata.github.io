<script setup lang="ts">
/**
 * The four stages as a 2 × 2 sheet, so the diagram fills its column instead
 * of leaving the right half empty. Icons are inline, so labels follow the
 * reader's language.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const diagram = HARDWARE_PAGE.diagram
</script>

<template>
  <div class="flow">
    <div class="flow__grid">
      <section v-for="(step, index) in diagram.steps" :key="step.num" class="flow__step">
        <p class="flow__head">
          <span class="flow__num">{{ step.num }}</span>
          <span class="flow__title">{{ t(step.title) }}</span>
        </p>

        <div class="flow__body">
          <div class="flow__art" aria-hidden="true">
            <svg v-if="index === 0" viewBox="0 0 64 44">
              <path d="M8 30C8 18 17 11 32 11s24 7 24 19" />
              <rect x="4" y="26" width="56" height="14" rx="4" />
              <circle cx="20" cy="33" r="3.2" />
              <circle cx="44" cy="33" r="3.2" />
            </svg>
            <svg v-else-if="index === 1" viewBox="0 0 48 48">
              <rect x="6" y="6" width="9" height="9" />
              <rect x="19.5" y="6" width="9" height="9" />
              <rect x="33" y="6" width="9" height="9" />
              <rect x="6" y="19.5" width="9" height="9" />
              <rect x="19.5" y="19.5" width="9" height="9" />
              <rect x="33" y="19.5" width="9" height="9" />
              <rect x="6" y="33" width="9" height="9" />
              <rect x="19.5" y="33" width="9" height="9" />
              <rect x="33" y="33" width="9" height="9" />
            </svg>
            <svg v-else-if="index === 2" viewBox="0 0 40 58">
              <rect x="5" y="2" width="30" height="54" rx="4" />
              <rect x="9" y="12" width="10" height="8" rx="1" />
              <rect x="21" y="12" width="10" height="8" rx="1" />
              <path d="M9 28h22M9 34h22M9 40h14" />
            </svg>
            <svg v-else viewBox="0 0 56 46">
              <path d="M4 10h17l4 5h27v27H4z" />
              <path d="M28 18v14m-5-5 5 5 5-5" />
            </svg>
          </div>

          <div class="flow__text">
            <p class="flow__value">{{ t(step.value) }}</p>
            <ul class="flow__lines">
              <li v-for="line in step.lines" :key="line.en">{{ t(line) }}</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.flow__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.3rem 1.8rem;
}

.flow__step {
  display: grid;
  gap: 0.45rem;
  align-content: start;
  padding-top: 0.75rem;
  border-top: 1px solid var(--line);
}

.flow__head {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.flow__num {
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.1em;
  color: var(--ink-mute);
}

.flow__title {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--ink);
}

.flow__body {
  display: grid;
  grid-template-columns: 2.3rem minmax(0, 1fr);
  gap: 0.6rem;
  align-items: start;
}

.flow__art {
  display: grid;
  place-items: center;
  width: 2.3rem;
  height: 2.3rem;
  color: var(--ink-soft);
}

.flow__art svg {
  width: 100%;
  height: 100%;
  max-height: 2.2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.flow__text {
  display: grid;
  gap: 0.1rem;
}

.flow__value {
  font-family: var(--ff-display);
  font-size: 1.02rem;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.flow__lines {
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  line-height: 1.65;
  color: var(--ink-mute);
}

.flow__lines li::before {
  content: '·';
  margin-right: 0.45em;
}

@media (max-width: 560px) {
  .flow__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
}
</style>
