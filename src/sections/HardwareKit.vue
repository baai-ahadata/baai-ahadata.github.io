<script setup lang="ts">
/**
 * The kit, in order of importance: three essential parts, a short list of
 * extras, two files to download, then everything else as one quiet line.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.kit
const repo = copy.repo
</script>

<template>
  <section id="kit" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" />

      <p class="kit__intro">{{ t(copy.intro) }}</p>

      <h3 class="kit__label">{{ t(copy.partsLabel) }}</h3>
      <div class="kit__parts">
        <article v-for="part in copy.parts" :key="part.name.en" class="kit__part">
          <span class="kit__tag">{{ t(part.tag) }}</span>
          <h4 class="kit__part-name">{{ t(part.name) }}</h4>
          <p class="kit__part-note">{{ t(part.note) }}</p>
        </article>
      </div>

      <p class="kit__extras">
        <span class="kit__extras-label">{{ t(copy.extrasLabel) }}</span>
        <span v-for="extra in copy.extras" :key="extra.name.en" class="kit__extra">
          {{ t(extra.name) }}<span class="kit__extra-note"> — {{ t(extra.note) }}</span>
        </span>
      </p>

      <h3 class="kit__label kit__label--files">{{ t(copy.filesLabel) }}</h3>
      <div class="kit__downloads">
        <a
          v-for="download in copy.downloads"
          :key="download.label.en"
          class="kit__download"
          :href="download.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="kit__download-label">{{ t(download.label) }}</span>
          <span class="kit__download-meta">{{ t(download.meta) }}</span>
          <span class="kit__download-arrow" aria-hidden="true">↗</span>
        </a>
      </div>

      <a
        class="kit__repo"
        :href="repo.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="kit__repo-label">{{ t(repo.label) }}</span>
        <span class="kit__repo-meta">{{ repo.meta }} ↗</span>
      </a>

      <div class="kit__more">
        <span class="kit__more-label">{{ t(copy.moreLabel) }}</span>
        <a
          v-for="item in copy.more"
          :key="item.label.en"
          class="kit__more-link"
          :href="item.external ? item.href : sitePath(item.href)"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
        >
          {{ t(item.label) }}<span aria-hidden="true">{{ item.external ? '↗' : '↓' }}</span>
        </a>
      </div>

      <p class="kit__note">{{ t(copy.note) }}</p>

      <div class="kit__licenses">
        <span class="kit__licenses-label">{{ t(copy.licensesLabel) }}</span>
        <div class="kit__licenses-grid">
          <a
            v-for="item in copy.licenses"
            :key="item.label.en"
            class="kit__license"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="kit__license-name">{{ t(item.label) }}</span>
            <span class="kit__license-meta">{{ t(item.meta) }} ↗</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kit__intro {
  margin-bottom: clamp(1.5rem, 3vw, 2.1rem);
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ink-body);
}

.kit__label {
  margin: 0 0 1rem;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.kit__label--files {
  margin-top: clamp(1.8rem, 3.6vw, 2.6rem);
}

/* ---- three essential parts ---- */
.kit__parts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.2rem, 3vw, 2.6rem);
}

.kit__part {
  display: grid;
  gap: 0.3rem;
  align-content: start;
  padding-top: 0.9rem;
  border-top: 1px solid var(--line-strong);
}

.kit__tag {
  font-family: var(--ff-mono);
  font-size: 0.52rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.kit__part-name {
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--ink);
}

.kit__part-note {
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

/* ---- short extras line ---- */
.kit__extras {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 1.4rem;
  margin-top: 1.4rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
  font-size: 0.82rem;
  color: var(--ink-soft);
}

.kit__extras-label {
  font-family: var(--ff-mono);
  font-size: 0.52rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.kit__extra-note {
  color: var(--ink-mute);
}

/* ---- two downloads ---- */
.kit__downloads {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1rem, 2.4vw, 1.6rem);
}

.kit__download {
  display: grid;
  gap: 0.3rem;
  padding: clamp(1rem, 2vw, 1.3rem);
  border: 1px solid var(--line-strong);
  text-decoration: none;
  color: inherit;
  transition: border-color var(--dur-1) var(--ease), background-color var(--dur-1) var(--ease);
}

.kit__download:hover {
  border-color: var(--ink);
  background: var(--card-bg);
}

.kit__download-label {
  font-family: var(--ff-display);
  font-size: clamp(1.15rem, 1rem + 0.4vw, 1.35rem);
  letter-spacing: -0.02em;
  color: var(--ink);
}

.kit__download-meta {
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.kit__download-arrow {
  margin-top: 0.35rem;
  font-size: 0.95rem;
  color: var(--c-blue);
}

/* ---- the repository, as the last big door ---- */
.kit__repo {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.4rem 1.4rem;
  margin-top: 1.5rem;
  padding-block: 1rem;
  border-block: 1px solid var(--line-strong);
  text-decoration: none;
  color: inherit;
  transition: border-color var(--dur-1) var(--ease);
}

.kit__repo:hover {
  border-color: var(--ink);
}

.kit__repo-label {
  font-family: var(--ff-display);
  font-size: clamp(1.15rem, 1rem + 0.5vw, 1.4rem);
  letter-spacing: -0.02em;
  color: var(--ink);
}

.kit__repo-meta {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

/* ---- everything else ---- */
.kit__more {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 1.5rem;
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}

.kit__more-label {
  font-family: var(--ff-mono);
  font-size: 0.52rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.kit__more-link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3em;
  font-size: 0.84rem;
  color: var(--ink-soft);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease);
}

.kit__more-link:hover {
  color: var(--ink);
  border-bottom-color: var(--ink-mute);
}

.kit__note {
  margin-top: 1.2rem;
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--ink-mute);
}

@media (max-width: 760px) {
  .kit__parts {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.2rem;
  }

  .kit__downloads {
    grid-template-columns: minmax(0, 1fr);
  }
}

.kit__licenses {
  margin-top: clamp(1.8rem, 3.4vw, 2.6rem);
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}

.kit__licenses-label {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.kit__licenses-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem 1.6rem;
  margin-top: 0.7rem;
}

.kit__license {
  display: grid;
  gap: 0.12rem;
  color: inherit;
  text-decoration: none;
}

.kit__license-name {
  font-size: 0.9rem;
  color: var(--ink);
}

.kit__license-meta {
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.06em;
  color: var(--ink-mute);
}

@media (max-width: 640px) {
  .kit__licenses-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>