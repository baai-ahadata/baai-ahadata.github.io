<script setup lang="ts">
/**
 * Section 03: what a take looks like, and the four stages around it.
 *
 * The phone recording sits on the left; the flow diagram and the copy share
 * the right column, so the video no longer leaves an empty gutter beside it.
 */
import { ref } from 'vue'
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'
import SectionHead from '@/components/SectionHead.vue'
import HardwareDiagram from '@/components/HardwareDiagram.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.software
const capture = copy.capture
const diagram = HARDWARE_PAGE.diagram

/** Autoplay is fine when muted; honour a user who asked for less motion. */
const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const videoEl = ref<HTMLVideoElement | null>(null)
const playing = ref(false)

function toggleVideo() {
  const video = videoEl.value
  if (!video) return
  if (video.paused) {
    void video.play()
  } else {
    video.pause()
  }
}
</script>

<template>
  <section id="how-it-works" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" />

      <div class="sw">
        <figure class="sw__capture">
          <div class="sw__phone">
            <video
              v-if="capture.figure.video"
              ref="videoEl"
              :poster="sitePath(capture.figure.video.poster)"
              :autoplay="!reducedMotion"
              :controls="reducedMotion"
              width="580"
              height="1140"
              muted
              loop
              playsinline
              preload="metadata"
              :aria-label="t(capture.figure.alt)"
              @play="playing = true"
              @pause="playing = false"
            >
              <source :src="sitePath(capture.figure.video.src)" type="video/mp4" />
            </video>
            <img
              v-else
              :src="sitePath(capture.figure.src)"
              :alt="t(capture.figure.alt)"
              width="580"
              height="1140"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>{{ t(capture.figure.caption) }}</span>
            <span>{{ t(capture.figure.meta) }}</span>
            <button
              v-if="capture.figure.video && !reducedMotion"
              type="button"
              class="sw__toggle"
              :aria-pressed="playing"
              @click="toggleVideo"
            >{{ playing ? t({ en: 'Pause clip', zh: '暂停' }) : t({ en: 'Play clip', zh: '播放' }) }}</button>
          </figcaption>
        </figure>

        <figure class="hw-figure">
          <div class="hw-figure__plate">
            <HardwareDiagram />
          </div>
          <figcaption>
            <span>{{ t(diagram.caption) }}</span>
            <span>{{ diagram.meta }}</span>
          </figcaption>
        </figure>

        <div class="sw__prose">
          <p v-for="paragraph in capture.body" :key="paragraph.en">{{ t(paragraph) }}</p>
        </div>

      </div>

      <div class="sw__session">
        <div class="sw__session-intro">
          <p class="sw__session-label">{{ t(capture.session.label) }}</p>
          <p class="sw__session-note">{{ t(capture.session.note) }}</p>
        </div>
        <ul class="sw__tree">
          <li v-for="row in capture.session.rows" :key="row">{{ row }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sw {
  display: grid;
  grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
  grid-template-areas:
    'video flow'
    'video prose';
  gap: 1.3rem clamp(1.6rem, 4vw, 3.2rem);
  align-items: start;
}

/* ---- the phone recording ---- */
.sw__capture {
  grid-area: video;
  margin: 0;
}

.sw__phone {
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface);
}

.sw__phone img,
.sw__phone video {
  display: block;
  width: 100%;
  height: auto;
  filter: var(--cover-filter);
}

.sw__capture figcaption {
  display: grid;
  gap: 0.25rem;
  margin-top: 0.6rem;
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  line-height: 1.5;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.sw__toggle {
  justify-self: start;
  margin-top: 0.2rem;
  padding: 0;
  border: 0;
  border-bottom: 1px solid var(--line-strong);
  background: none;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  color: var(--c-blue);
  cursor: pointer;
}

.sw__toggle:hover {
  color: var(--ink);
  border-color: var(--ink);
}

/* ---- the flow, beside the video ---- */
.hw-figure {
  grid-area: flow;
  margin: 0;
}

.hw-figure__plate {
  padding: clamp(1rem, 2vw, 1.4rem);
  border: 1px solid var(--line);
  background: var(--surface);
}

.hw-figure figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.4rem 1rem;
  margin-top: 0.7rem;
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

/* ---- copy ---- */
.sw__prose {
  grid-area: prose;
  display: grid;
  gap: 0.9rem;
}

.sw__prose p {
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ink-body);
}

/* ---- what one take leaves behind ---- */
.sw__session {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 0.5rem 2.4rem;
  align-items: start;
  margin-top: clamp(1.4rem, 3vw, 2rem);
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}

.sw__session-intro {
  display: grid;
  gap: 0.3rem;
}

.sw__session-label {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.sw__tree {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 1.2rem;
  justify-self: start;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--ff-mono);
  font-size: 0.7rem;
  color: var(--ink-soft);
}

.sw__tree li::before {
  content: '·';
  margin-right: 0.45em;
  color: var(--ink-mute);
}

.sw__session-note {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.55;
  color: var(--ink-mute);
}

@media (max-width: 900px) {
  .sw {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'video'
      'flow'
      'prose';
  }

  .sw__session {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.6rem;
  }

  .sw__capture {
    max-width: 320px;
  }
}
</style>
