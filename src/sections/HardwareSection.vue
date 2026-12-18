<script setup lang="ts">
/**
 * The hardware work, on the research page.
 *
 * Same anatomy as a corpus row — figure left, copy right — so the page reads
 * as one list of works rather than a data section with an appendix. The
 * fuller story lives on hardware/ego-capture.html.
 */
import { HARDWARE, HARDWARE_HEAD } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'
import EditorialSectionHead from '@/components/EditorialSectionHead.vue'
import WorkText from '@/components/WorkText.vue'

const { t } = useI18n()
</script>

<template>
  <section id="hardware" class="section hardware editorial-work" aria-labelledby="hardware-title">
    <div class="shell">
      <EditorialSectionHead id="hardware-title" :title="HARDWARE_HEAD.kicker" />
      <p class="editorial-work__intro">{{ t(HARDWARE_HEAD.aside) }}</p>

      <article class="work-row">
        <figure class="work-row__figure">
          <div class="work-row__media">
            <img
              :src="sitePath(HARDWARE.src)"
              :alt="t(HARDWARE.figure.alt)"
              width="1200"
              height="800"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>{{ t(HARDWARE.figure.caption) }}</span>
            <span>{{ HARDWARE.figure.meta }}</span>
          </figcaption>
        </figure>
        <WorkText :work="HARDWARE" />
      </article>
    </div>
  </section>
</template>
