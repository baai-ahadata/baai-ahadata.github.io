<script setup lang="ts">
import { UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SiteNav from '@/components/SiteNav.vue'
import HomeHero from '@/sections/HomeHero.vue'
import HomeBelief from '@/sections/HomeBelief.vue'

const { t } = useI18n()
</script>

<template>
  <a class="skip-link" href="#main">{{ t(UI.skip) }}</a>

  <div class="site site--home editorial-surface">
    <SiteNav active="home" overlay />

    <main id="main">
      <HomeHero />
      <HomeBelief />
    </main>

  </div>
</template>
