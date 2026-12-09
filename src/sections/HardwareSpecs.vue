<script setup lang="ts">
/**
 * The product sheet, then the comparison. Specs are grouped in threes and the
 * comparison keeps the same column order as the facts band: phone, commercial
 * rig, Ego-Capture.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.specs
</script>

<template>
  <section id="specs" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" />

      <p class="specs__intro">{{ t(copy.intro) }}</p>

      <div class="specs__sheet">
        <section v-for="group in copy.groups" :key="group.label.en" class="specs__group">
          <h3 class="specs__group-label">{{ t(group.label) }}</h3>
          <dl class="specs__list">
            <div v-for="item in group.items" :key="item.label.en" class="specs__row">
              <dt>{{ t(item.label) }}</dt>
              <dd>{{ t(item.value) }}</dd>
            </div>
          </dl>
        </section>
      </div>

      <p class="specs__note">{{ t(copy.note) }}</p>
    </div>
  </section>
</template>

<style scoped>
.specs__intro {
  margin-bottom: clamp(1.5rem, 3vw, 2.1rem);
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ink-body);
}

/* ---- spec sheet ---- */
.specs__sheet {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.5rem, 4vw, 3.2rem);
}

.specs__group-label {
  margin: 0 0 0.7rem;
  padding-bottom: 0.55rem;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.specs__list {
  margin: 0;
}

.specs__row {
  display: grid;
  gap: 0.1rem;
  padding-block: 0.55rem;
  border-bottom: 1px solid var(--line);
}

.specs__row dt {
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.specs__row dd {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--ink);
}

.specs__note {
  margin-top: 1.4rem;
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--ink-mute);
}

@media (max-width: 900px) {
  .specs__sheet {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.6rem;
  }
}

</style>
