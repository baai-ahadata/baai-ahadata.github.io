<script setup lang="ts">
import PageShell from './PageShell.vue'
import PageIntro from '@/components/PageIntro.vue'
import PeopleSection from '@/sections/PeopleSection.vue'
</script>

<template>
  <PageShell active="member" editorial>
    <PageIntro
      :label="{ en: 'Member', zh: '成员' }"
      :title="{ en: 'The people behind the data.', zh: '数据背后的团队。' }"
      :intro="{ en: 'Researchers, engineers, and students building the datasets, instruments, and infrastructure behind AhaData.', zh: '研究人员、工程师与学生一起建设 AhaData 的数据集、采集设备和数据基础设施。' }"
    />
    <PeopleSection />
  </PageShell>
</template>
