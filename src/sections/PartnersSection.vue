<script setup lang="ts">
import EditorialSectionHead from '@/components/EditorialSectionHead.vue'
import { PARTNERS } from '@/content'
import { sitePath } from '@/composables/useSitePath'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="partners" class="section">
    <div class="shell">
      <div class="partners">
        <section
          v-for="group in PARTNERS.groups"
          :key="group.id"
          class="partners__group"
          :aria-labelledby="group.id"
        >
          <EditorialSectionHead :id="group.id" :title="group.label" :count="group.items.length" />

          <ul class="partner-grid">
            <li v-for="item in group.items" :key="item.name" class="partner">
              <span class="partner__logo" aria-hidden="true">
                <img v-if="item.logo" :src="sitePath(item.logo)" alt="" loading="lazy" decoding="async" />
                <span v-else class="partner__mark">{{ item.mark }}</span>
              </span>
              <span class="partner__name">{{ item.name }}</span>
            </li>
          </ul>
        </section>
      </div>

      <div class="partners__foot">
        <span>{{ t(PARTNERS.host) }}</span>
        <span>{{ t(PARTNERS.source) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { border: 0; padding-top: 0; }

.partners__group { padding-bottom: var(--editorial-section-gap); }

.partner-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--editorial-column-gap);
}

.partner {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-height: 4.2rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--line);
}

.partner__logo {
  display: flex;
  flex: 0 0 72px;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 36px;
}

.partner__logo img {
  display: block;
  max-width: 72px;
  max-height: 34px;
  width: auto;
  height: auto;
  object-fit: contain;
  opacity: 1;
}

.partner__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 28px;
  border: 1px solid var(--line-strong);
  border-radius: 3px;
  font-family: var(--ff-mono);
  font-size: 0.46rem;
  letter-spacing: 0.03em;
  color: var(--ink-soft);
}

.partner__name {
  min-width: 0;
  margin-top: 0;
  font-size: 0.94rem;
  line-height: 1.35;
  color: var(--ink-body);
}

:global(html[data-theme='dark'] .partner__logo) {
  border-radius: 3px;
  background: var(--logo-plate);
}

.partners__foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  padding-top: 0.9rem;
  font-family: var(--ff-mono);
  font-size: 0.71rem;
  line-height: 1.6;
  color: var(--ink-mute);
}

.partners__foot span:last-child {
  max-width: 34rem;
  text-align: right;
}

@media (max-width: 760px) {
  .partner-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .partner {
    min-height: 3.8rem;
    gap: 0.7rem;
  }

  .partner__logo {
    flex-basis: 64px;
    width: 64px;
  }

  .partner__logo img {
    max-width: 64px;
    max-height: 30px;
  }

  .partner__name {
    font-size: 0.88rem;
  }

  .partners__foot {
    flex-direction: column;
  }

  .partners__foot span:last-child {
    max-width: none;
    text-align: left;
  }
}

@media (max-width: 560px) {
  .partner-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
