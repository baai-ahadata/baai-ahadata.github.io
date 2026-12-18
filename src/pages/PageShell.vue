<script setup lang="ts">
import { UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SiteNav from '@/components/SiteNav.vue'
import SiteFooter from '@/sections/SiteFooter.vue'
import '@/styles/editorial.css'

defineProps<{ active: string; editorial?: boolean }>()
const { t } = useI18n()
</script>

<template>
  <div class="page-shell" :class="{ 'editorial-surface': editorial }">
    <a class="skip-link" href="#main">{{ t(UI.skip) }}</a>
    <SiteNav :active="active" :overlay="editorial" />
    <main id="main" class="page-main">
      <slot />
    </main>
    <SiteFooter :compact="editorial" />
  </div>
</template>

<style scoped>
.page-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.page-main {
  flex: 1;
}
/* A trace of colour under the masthead; the content sits on plain paper. */
.editorial-surface {
  background-color: var(--paper);
  background-image: linear-gradient(transparent 60%, var(--paper)), var(--editorial-canvas);
  background-position: top;
  background-size: 100% min(100svh, 58rem);
  background-repeat: no-repeat;
  color: var(--ink-body);
}
html:not([data-theme='dark']) .editorial-surface {
  background-image: linear-gradient(180deg, transparent, var(--paper)), var(--editorial-canvas);
  background-size: 100% clamp(12rem, 23vw, 21rem);
}
.editorial-surface :deep(.section__title), .editorial-surface :deep(.work__name) {
  font-family: var(--ff-editorial);
  font-weight: 400;
}
</style>
