<script setup lang="ts">
import PageShell from './PageShell.vue'
import PageIntro from '@/components/PageIntro.vue'
import PartnersSection from '@/sections/PartnersSection.vue'
</script>

<template>
  <PageShell active="partners" editorial>
    <PageIntro
      :label="{ en: 'Partners', zh: '合作' }"
      :title="{ en: 'Built together.', zh: '共同建设。' }"
      :intro="{ en: 'Universities and industry partners working with AhaData to collect, share, and learn from real-world manipulation data.', zh: '我们与高校和产业伙伴一起采集、开放真实世界的操作数据，并探索如何用这些数据训练机器人。' }"
    />
    <PartnersSection />
  </PageShell>
</template>
