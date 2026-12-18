<script setup lang="ts">
import { CORPORA, DATA_HEAD } from '@/content'
import { useI18n } from '@/composables/useI18n'
import EditorialSectionHead from '@/components/EditorialSectionHead.vue'
import WorkText from '@/components/WorkText.vue'

const { t } = useI18n()
</script>

<template>
  <section id="data" class="section data editorial-work" aria-labelledby="datasets-title">
    <div class="shell">
      <EditorialSectionHead id="datasets-title" :title="{ en: 'Datasets', zh: '数据集' }" />
      <p class="editorial-work__intro">{{ t(DATA_HEAD.aside) }}</p>

      <article v-for="corpus in CORPORA" :key="corpus.id" class="work-row">
        <figure class="work-row__figure">
          <div class="work-row__media">
            <img
              :src="corpus.src"
              :alt="t(corpus.figure.alt)"
              width="2071"
              height="747"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>{{ t(corpus.figure.caption) }}</span>
            <span>{{ corpus.figure.meta }}</span>
          </figcaption>
        </figure>
        <WorkText :work="corpus" />
      </article>
    </div>
  </section>
</template>

<style scoped>
.data {
  padding-top: 0;
  border-top: 0;
}
</style>
