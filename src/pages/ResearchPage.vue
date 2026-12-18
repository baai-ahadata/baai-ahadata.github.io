<script setup lang="ts">
import PageShell from './PageShell.vue'
import PageIntro from '@/components/PageIntro.vue'
import EditorialSectionHead from '@/components/EditorialSectionHead.vue'
import { SITE } from '@/content'
import CorporaSection from '@/sections/CorporaSection.vue'
import HardwareSection from '@/sections/HardwareSection.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const news = [
  {
    month: '2026-12',
    date: { en: 'Dec 2026', zh: '2026 年 12 月' },
    text: {
      en: 'RoboCOIN has surpassed 100 million downloads. More than 80 works spanning VLA, WAM, world models, and benchmarks use it for training or evaluation.',
      zh: 'RoboCOIN 下载量突破 1 亿次。涵盖 VLA、WAM、世界模型与基准测试的 80 多项研究成果使用该数据集进行训练或评估。',
    },
    name: 'RoboCOIN',
    href: SITE.robocoin,
  },
  {
    month: '2026-11',
    date: { en: 'Nov 2026', zh: '2026 年 11 月' },
    text: {
      en: 'We released HumanCOIN, a 12,500-hour egocentric manipulation dataset for studying human intent.',
      zh: '我们发布了 HumanCOIN，一个用于研究人类意图的 12,500 小时第一人称操作数据集。',
    },
    name: 'HumanCOIN',
    href: SITE.humancoin,
  },
]
</script>

<template>
  <PageShell active="research" editorial>
    <PageIntro
      :label="{ en: 'Research', zh: '研究' }"
      :title="{ en: 'From intent to action.', zh: '从意图到动作。' }"
      :intro="{ en: 'We build open datasets and instruments to study how people act and how robots learn those actions.', zh: '我们建设开放数据集和采集设备，研究人如何行动，以及机器人如何学习这些动作。' }"
    >
      <nav class="research-index" :aria-label="t({ en: 'Research sections', zh: '研究分类' })">
        <a class="tlink" href="#data">{{ t({ en: 'Datasets', zh: '数据集' }) }} <span aria-hidden="true">↓</span></a>
        <a class="tlink" href="#hardware">{{ t({ en: 'Hardware', zh: '硬件' }) }} <span aria-hidden="true">↓</span></a>
      </nav>
    </PageIntro>
    <section id="news" class="shell research-news" aria-labelledby="news-title">
      <EditorialSectionHead id="news-title" :title="{ en: 'News', zh: '动态' }" />
      <ul>
        <li v-for="item in news" :key="item.month">
          <time :datetime="item.month">{{ t(item.date) }}</time>
          <p>
            {{ t(item.text) }}
            <a class="tlink" :href="item.href">{{ item.name }} <span aria-hidden="true">↗</span></a>
          </p>
        </li>
      </ul>
    </section>
    <CorporaSection />
    <HardwareSection />
  </PageShell>
</template>

<style scoped>
.research-index { display: flex; flex-wrap: wrap; gap: 1.5rem; margin-top: 1.35rem; }
.research-news { margin-bottom: var(--editorial-section-gap); }
.research-news li {
  display: grid;
  grid-template-columns: 8.5rem minmax(0, 1fr);
  align-items: baseline;
  gap: 0.25rem 1rem;
  padding-block: 0.85rem;
  border-top: 1px solid var(--line);
}
.research-news time { font: var(--editorial-label); color: var(--ink-soft); }
.research-news .tlink { margin-inline-start: 0.35rem; }
@media (max-width: 560px) {
  .research-news li { grid-template-columns: minmax(0, 1fr); }
}
</style>
