<script setup lang="ts">
/**
 * The title page of the work: name, one paragraph, the way out, and the two
 * finished builds side by side — the pair is the point of the enclosure.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'

const { t } = useI18n()
const meta = HARDWARE_PAGE.meta
</script>

<template>
  <header class="hw-cover">
    <div class="shell">
      <p class="kicker">{{ t(meta.kicker) }}</p>
      <h1 class="hw-cover__title">{{ meta.title }}</h1>
      <p class="hw-cover__hook">{{ t(meta.hook) }}</p>

      <div class="hw-cover__lead">
        <p class="hw-cover__lede">{{ t(meta.lede) }}</p>

        <div class="hw-cover__side">
          <div class="hw-cover__actions">
            <template v-for="action in meta.actions" :key="action.href">
              <a
                v-if="action.primary"
                class="btn btn--primary"
                :href="action.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t(action.label) }}<span class="btn__arrow" aria-hidden="true">↗</span>
              </a>
              <a
                v-else
                class="tlink"
                :href="action.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t(action.label) }}<span aria-hidden="true">↗</span>
              </a>
            </template>
          </div>

          <p class="hw-cover__meta">{{ t(meta.meta) }}</p>
        </div>
      </div>

      <figure class="hw-shots">
        <div class="hw-shots__row">
          <div v-for="shot in meta.shots" :key="shot.src" class="hw-shots__item">
            <img :src="sitePath(shot.src)" :alt="t(shot.alt)" width="1774" height="887" />
            <p class="hw-shots__label">
              <span class="hw-shots__name">{{ t(shot.label) }}</span>
              <span class="hw-shots__meta">{{ t(shot.meta) }}</span>
            </p>
          </div>
        </div>
        <figcaption>
          <span>{{ t(meta.shotsCaption) }}</span>
        </figcaption>
      </figure>
    </div>
  </header>
</template>

<style scoped>
.hw-cover {
  padding-block: clamp(2.1rem, 1.5rem + 2.6vw, 3.4rem) var(--section-y);
  border-bottom: 1px solid var(--line);
}

.hw-cover__title {
  margin-top: clamp(0.7rem, 1.6vw, 1.1rem);
  font-family: var(--ff-display);
  font-weight: 400;
  font-size: clamp(2.4rem, 1.7rem + 2.8vw, 3.5rem);
  letter-spacing: -0.05em;
  line-height: 1;
  color: var(--ink);
}

.hw-cover__hook {
  margin-top: clamp(0.9rem, 1.8vw, 1.2rem);
  font-size: clamp(1.3rem, 1.05rem + 0.9vw, 1.7rem);
  line-height: 1.45;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.hw-cover__lead {
  display: grid;
  gap: clamp(1.1rem, 2.4vw, 1.6rem);
  margin-top: clamp(1.05rem, 2.4vw, 1.7rem);
}

.hw-cover__lede {
  font-size: 0.98rem;
  line-height: 1.7;
  color: var(--ink-soft);
}

.hw-cover__side {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.8rem 2rem;
}

.hw-cover__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 1.35rem;
}

.hw-cover__meta {
  font-family: var(--ff-mono);
  font-size: var(--fs-tick);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

/* ---- the two finished builds ---- */
.hw-shots {
  margin: clamp(1.5rem, 3.2vw, 2.5rem) 0 0;
}

.hw-shots__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.7rem, 1.8vw, 1.1rem);
}

.hw-shots__item {
  min-width: 0;
}

.hw-shots__item img {
  width: 100%;
  border: 1px solid var(--line);
  background: #fff;
  filter: var(--cover-filter);
}

.hw-shots__label {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.2rem 0.9rem;
  margin-top: 0.55rem;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.hw-shots__name {
  color: var(--ink-soft);
}

.hw-shots figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.4rem 1rem;
  margin-top: 0.9rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--line);
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

@media (max-width: 720px) {
  .hw-shots__row {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
