<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { HOME } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'

const { t } = useI18n()

const heroEl = ref<HTMLElement | null>(null)
const artReady = ref(false)

const handLeftSrc = sitePath('img/home-v6-diagonal-human.webp')
const handRightSrc = sitePath('img/home-v6-diagonal-robot.webp')

/**
 * The hands are only revealed once both transparent layers have fully decoded,
 * so a slow connection never shows half an arm or a half-loaded hand.
 */
onMounted(async () => {
  const images = Array.from(heroEl.value?.querySelectorAll<HTMLImageElement>('.home-hero__hand') ?? [])
  if (!images.length) return

  const loaded = await Promise.all(
    images.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true })
          img.addEventListener('error', () => resolve(), { once: true })
        })
      }
      try {
        await img.decode()
        return img.naturalWidth > 0
      } catch {
        return false
      }
    }),
  )

  if (loaded.every(Boolean)) {
    window.requestAnimationFrame(() => {
      artReady.value = true
    })
  }
})

function canMagnetize() {
  if (typeof window === 'undefined') return false
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return fine && !calm
}

/**
 * Button motion: a small magnetic drift and a soft light that follows the
 * pointer across the surface. The hands and light have their own intro.
 */
function trackButton(event: PointerEvent) {
  if (!canMagnetize()) return
  const el = event.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  el.style.setProperty('--home-mx', `${(x / rect.width - 0.5) * 9}px`)
  el.style.setProperty('--home-my', `${(y / rect.height - 0.5) * 7}px`)
  el.style.setProperty('--home-px', `${(x / rect.width) * 100}%`)
  el.style.setProperty('--home-py', `${(y / rect.height) * 100}%`)
}

function resetButton(event: PointerEvent | FocusEvent) {
  const el = event.currentTarget as HTMLElement | null
  if (!el) return
  el.style.setProperty('--home-mx', '0px')
  el.style.setProperty('--home-my', '0px')
}
</script>

<template>
  <section ref="heroEl" id="top" class="home-hero">
    <div class="shell home-hero__inner">
      <div class="home-hero__head">
        <p class="home-hero__kicker">{{ HOME.kicker }}</p>
        <h1 class="home-hero__title">
          <span>{{ HOME.titleLines[0] }}</span>{{ ' ' }}<span>{{ HOME.titleLines[1] }}</span>
        </h1>
        <p class="home-hero__statement">{{ t(HOME.statement) }}</p>
      </div>

      <div
        class="home-hero__hands"
        :class="{ 'is-ready': artReady }"
        role="img"
        :aria-label="t(HOME.artAlt)"
      >
        <div class="home-hero__hands-clip" aria-hidden="true">
          <img class="home-hero__hand home-hero__hand--left" :src="handLeftSrc"
            width="1232" height="685" alt="" fetchpriority="high" decoding="async" draggable="false" />
          <img class="home-hero__hand home-hero__hand--right" :src="handRightSrc"
            width="816" height="685" alt="" fetchpriority="high" decoding="async" draggable="false" />
        </div>
        <svg class="home-hero__light" viewBox="0 0 2048 685" aria-hidden="true">
          <path class="home-hero__thread" d="M1170 92 H1297" pathLength="1" fill="none" />
        </svg>
        <span class="home-hero__glow" aria-hidden="true"><span /></span>
      </div>

      <div class="home-hero__actions">
        <a
          class="home-btn home-btn--primary"
          :href="sitePath('research.html')"
          @pointermove="trackButton"
          @pointerleave="resetButton"
          @blur="resetButton"
        >
          <span class="home-btn__spark" aria-hidden="true" />
          <span class="home-btn__label">{{ t(HOME.cta.research) }}</span>
          <span class="home-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.25">
              <path d="M4.4 11.6 11.6 4.4M5.4 4.4h6.2v6.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </a>

        <a
          class="home-btn home-btn--ghost"
          :href="sitePath('member.html')"
          @pointermove="trackButton"
          @pointerleave="resetButton"
          @blur="resetButton"
        >
          <span class="home-btn__label">{{ t(HOME.cta.member) }}</span>
          <span class="home-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.25">
              <path d="M4.4 11.6 11.6 4.4M5.4 4.4h6.2v6.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  display: flex;
  flex: 1;
}

.home-hero__inner {
  display: grid;
  grid-template-rows: auto minmax(min-content, 1fr) auto;
  justify-items: start;
  row-gap: clamp(0.9rem, 2svh, 1.6rem);
  padding-block: clamp(1.8rem, 9svh, 7rem) clamp(0.85rem, 2.5svh, 2rem);
}

.home-hero__head {
  position: relative;
  z-index: 1;
}

.home-hero__kicker {
  font: 400 0.69rem/1.3 var(--ff-mono);
  letter-spacing: 0.16em;
  color: var(--ink-soft);
}

.home-hero__title {
  margin-block-start: var(--editorial-title-gap);
  font: 400 clamp(2.6rem, min(5.7vw, 9.1svh), 6rem)/0.92 var(--ff-editorial);
  letter-spacing: -0.048em;
  font-optical-sizing: auto;
}

.home-hero__title span { display: block; }

.home-hero__statement {
  margin-top: 0.95rem;
  font: 400 clamp(0.95rem, 1.28vw, 1.18rem)/1.45 var(--ff-editorial);
  color: var(--ink-body);
  text-wrap: pretty;
}

.home-hero__hands {
  /* Keep one coordinate system for the crops, thread and light on all screens. */
  position: relative;
  justify-self: center;
  align-self: center;
  width: min(100%, 1360px, 130svh);
  aspect-ratio: 2048 / 685;
  margin-block: -2.5svh -5svh;
  pointer-events: none;
  user-select: none;
  visibility: hidden;
}

.home-hero__hands.is-ready { visibility: visible; }

.home-hero__hands-clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
  /* Feather the arm ends without re-blurring the background each frame. */
  mask-image: linear-gradient(90deg, transparent, #0005 5%, #000 15%, #000 87%, #0005 96%, transparent);
}

.home-hero__hand {
  position: absolute;
  top: 0;
  height: 100%;
  width: auto;
  max-width: none;
  opacity: var(--hand-opacity, 0.88);
}

.home-hero__hand--left {
  left: 0;
  /* Shift each crop by 6 viewBox units so both tips meet y=92. */
  top: calc(100% * 6 / 685);
  --hand-entry: translate3d(-16%, 15%, 0) rotate(4deg);
  transform-origin: left center;
}

.home-hero__hand--right {
  right: 0;
  top: calc(-100% * 6 / 685);
  --hand-entry: translate3d(14%, -9%, 0) rotate(4deg);
  transform-origin: right center;
}

.home-hero__light {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.home-hero__thread {
  stroke: var(--home-thread, #70b6df);
  stroke-width: 1;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
  filter: drop-shadow(0 0 3px #7cccff);
}

.home-hero__glow {
  position: absolute;
  /* Midpoint of the fingertip anchors in the SVG viewBox. */
  left: 60.2295%;
  top: 13.4307%;
  width: clamp(4px, 0.48vw, 8px);
  aspect-ratio: 1;
  translate: -50% -50%;
}

.home-hero__glow > span {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 3px 1px #b7edff, 0 0 10px 3px #7dccf499, 0 0 26px 8px #77caff38;
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-self: end;
  gap: clamp(0.6rem, 2vw, 1.7rem);
}

.home-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  padding: 0.6rem 0.5rem;
  border-radius: 0.35rem;
  font: 400 clamp(0.95rem, 1.2vw, 1.12rem)/1.15 var(--ff-editorial);
  color: var(--ink);
  background: radial-gradient(4rem 2.3rem at var(--home-px, 50%) var(--home-py, 50%), transparent, transparent);
  transform: translate3d(var(--home-mx, 0px), var(--home-my, 0px), 0);
  transition: transform 180ms ease, color 180ms ease;
}

.home-btn:is(:hover, :focus-visible) {
  color: var(--c-blue);
  background: radial-gradient(4rem 2.3rem at var(--home-px, 50%) var(--home-py, 50%), color-mix(in srgb, var(--c-blue) 12%, transparent), transparent);
}

.home-btn__icon { display: inline-flex; transition: transform 180ms ease; }
.home-btn:is(:hover, :focus-visible) .home-btn__icon { transform: translate(2px, -2px); }

@media (prefers-reduced-motion: no-preference) {
  .is-ready .home-hero__hand { animation: home-reach 1.65s cubic-bezier(0.32, 0, 0.28, 1) both; }
  .is-ready .home-hero__hand--right { animation-delay: 0.12s; }
  .is-ready .home-hero__thread { animation: home-thread 0.55s 1.78s ease-out both; }
  .is-ready .home-hero__glow { animation: home-ignite 0.95s 2.33s ease-out both; }
  .is-ready .home-hero__glow > span { animation: home-breathe 4.5s 3.28s ease-in-out 2; }
}

@keyframes home-reach {
  from { opacity: 0; transform: var(--hand-entry); }
  to { opacity: var(--hand-opacity, 0.88); transform: translate3d(0, 0, 0) rotate(0deg); }
}

@keyframes home-thread {
  from { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
  to { stroke-dasharray: 1; stroke-dashoffset: 0; opacity: 1; }
}

@keyframes home-ignite {
  from { opacity: 0; scale: 0.15; }
  to { opacity: 1; scale: 1; }
}

@keyframes home-breathe {
  0%, 100% { scale: 1; }
  50% { scale: 1.28; }
}

@media (min-width: 641px) and (max-height: 820px) {
  .home-hero__inner { padding-block-start: clamp(1.6rem, 5.5svh, 3rem); }
}

@media (max-width: 640px) {
  .home-hero__inner { padding-block-start: clamp(1.5rem, 7svh, 4rem); }
  .home-hero__title { font-size: clamp(2.05rem, 10.7vw, 3.75rem); }
  .home-hero__hands { margin-block: 0; }
  .home-hero__actions { justify-self: start; }
  .home-btn { min-height: 44px; align-items: center; }
}

@media (prefers-reduced-motion: reduce) {
  .home-btn, .home-btn__icon { transition: none; }
  .home-btn:is(:hover, :focus-visible) .home-btn__icon { transform: none; }
}
</style>
