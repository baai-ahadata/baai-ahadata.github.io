<script setup lang="ts">
/**
 * The copy half of a work row.
 *
 * A work is a corpus or a piece of hardware; both answer the same questions —
 * what it is, three numbers, and where to go next — so the research page can
 * print them with one component and one grid.
 */
import type { WorkCopy } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'

defineProps<{ work: WorkCopy }>()
const { t } = useI18n()
</script>

<template>
  <div class="work__text">
    <p class="work__kicker">{{ t(work.kicker) }}</p>
    <h3 class="work__name">{{ work.name }}</h3>
    <p class="work__lede">{{ t(work.lede) }}</p>

    <dl class="work__stats">
      <div v-for="stat in work.stats" :key="stat.value" class="work__stat">
        <dt>{{ t(stat.label) }}</dt>
        <dd>{{ stat.value }}</dd>
      </div>
    </dl>

    <div class="work__links">
      <template v-for="link in work.links" :key="link.href">
        <a
          v-if="link.primary"
          class="tlink work__primary"
          :href="link.external ? link.href : sitePath(link.href)"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
        >
          {{ t(link.label) }}<span class="btn__arrow" aria-hidden="true">↗</span>
        </a>
        <a
          v-else
          class="tlink"
          :href="link.external ? link.href : sitePath(link.href)"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
        >
          {{ t(link.label) }}<span aria-hidden="true">↗</span>
        </a>
      </template>
    </div>
  </div>
</template>

<style scoped>
.work__primary { color: var(--ink); font-weight: 500; }

.work__kicker {
  font-family: var(--ff-mono);
  font-size: 0.62rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.work__name {
  margin-top: 0.6rem;
  font-family: var(--ff-display);
  font-size: clamp(1.9rem, 1.5rem + 1.3vw, 2.5rem);
  font-weight: 400;
  letter-spacing: -0.045em;
  line-height: 1;
  color: var(--ink);
}

.work__lede {
  margin-top: 1.1rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--ink-soft);
}

.work__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem 2rem;
  margin-top: 1.6rem;
}

.work__stat dt {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.work__stat dd {
  margin: 0.2rem 0 0;
  font-size: 1.2rem;
  font-weight: 400;
  letter-spacing: -0.015em;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.work__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1.35rem;
  margin-top: 1.9rem;
}

@media (max-width: 640px) {
  .work__stats {
    gap: 0.9rem 1.5rem;
  }
}
</style>
