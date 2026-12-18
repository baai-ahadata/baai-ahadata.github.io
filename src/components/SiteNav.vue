<script setup lang="ts">
/**
 * The masthead.
 *
 * Research, Member and Partners are standalone pages; the current page marker
 * is passed in by the page shell. A hairline still fills as the page is read.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { NAV, SITE, UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { useScrollSpy } from '@/composables/useScrollSpy'
import { useTheme } from '@/composables/useTheme'
import { sitePath } from '@/composables/useSitePath'

const { t, isZh, toggle: toggleLang } = useI18n()
const { resolved, toggle: toggleTheme } = useTheme()
const props = withDefaults(defineProps<{ active?: string; overlay?: boolean }>(), {
  active: '',
  overlay: false,
})
const { progress, atTop } = useScrollSpy([])
const active = computed(() => props.active)
const navEl = ref<HTMLElement | null>(null)
const navSurface = ref('var(--paper)')
let surfaceFrame = 0

function updateNavSurface() {
  cancelAnimationFrame(surfaceFrame)
  surfaceFrame = requestAnimationFrame(() => {
    const cover = document.querySelector<HTMLElement>('#top')
    if (!cover) {
      navSurface.value = 'var(--paper)'
      return
    }

    const navHeight = navEl.value?.offsetHeight ?? 68
    const sampleY = navHeight * 0.5
    const rect = cover.getBoundingClientRect()

    if (rect.bottom <= sampleY) {
      navSurface.value = 'var(--paper)'
      return
    }

    const progress = Math.min(1, Math.max(0, (sampleY - rect.top) / rect.height))
    const blue = Math.round((1 - progress) * 100)
    navSurface.value = blue > 0
      ? `color-mix(in srgb, var(--cover-flow-top) ${blue}%, var(--paper))`
      : 'var(--paper)'
  })
}

const BAAI_MARK = 'img/baai-mark.png'
const GITHUB = SITE.github

const menuOpen = ref(false)
let navigating = false

function onInternalNav(event: MouseEvent, href: string) {
  if (navigating) return
  if (event.defaultPrevented || event.button !== 0) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (!href || href.startsWith('#')) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  event.preventDefault()
  navigating = true
  menuOpen.value = false
  document.documentElement.classList.add('is-navigating')
  window.setTimeout(() => {
    window.location.href = href
  }, 170)
}

const themeLabel = computed(() =>
  t(resolved.value === 'dark' ? UI.themeToLight : UI.themeToDark),
)
const langLabel = computed(() => (isZh.value ? 'EN' : '中文'))

function closeMenu() {
  menuOpen.value = false
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

function resetNavigation() {
  navigating = false
  document.documentElement.classList.remove('is-navigating')
}

onMounted(() => {
  document.addEventListener('keydown', onKey)
  window.addEventListener('pageshow', resetNavigation)
  window.addEventListener('scroll', updateNavSurface, { passive: true })
  window.addEventListener('resize', updateNavSurface)
  updateNavSurface()
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('pageshow', resetNavigation)
  window.removeEventListener('scroll', updateNavSurface)
  window.removeEventListener('resize', updateNavSurface)
  cancelAnimationFrame(surfaceFrame)
})
</script>

<template>
  <header
    ref="navEl"
    class="nav"
    :class="{ 'is-scrolled': !atTop, 'is-overlay': overlay }"
    :style="{ '--nav-surface': navSurface }"
  >
    <div class="nav__inner">
      <a class="nav__brand" :href="sitePath('./')" :aria-label="`${SITE.group} home`" @click="onInternalNav($event, sitePath('./'))">
        <img class="nav__logo" :src="sitePath(BAAI_MARK)" alt="BAAI" />
        <span class="nav__rule" aria-hidden="true" />
        <span class="nav__name">AhaData</span>
        <span class="nav__group">GROUP</span>
      </a>

      <nav class="nav__links" :aria-label="t(UI.sections)">
        <a
          v-for="item in NAV"
          :key="item.id"
          :href="sitePath(item.href)"
          :class="{ 'is-active': active === item.id }"
          @click="onInternalNav($event, sitePath(item.href))"
          :aria-current="active === item.id ? 'true' : undefined"
        >{{ t(item.label) }}</a>
      </nav>

      <div class="nav__actions">
        <a
          class="nav__icon nav__icon--github"
          :href="GITHUB"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t(UI.github)"
        >
          <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
            />
          </svg>
        </a>

        <button class="nav__icon" type="button" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
          <svg v-if="resolved === 'dark'" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
            <circle cx="8" cy="8" r="3.1" />
            <path d="M8 1.4v1.7M8 12.9v1.7M1.4 8h1.7M12.9 8h1.7M3.3 3.3l1.2 1.2M11.5 11.5l1.2 1.2M3.3 12.7l1.2-1.2M11.5 4.5l1.2-1.2" />
          </svg>
          <svg v-else viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
            <path d="M13.2 9.8A5.6 5.6 0 0 1 6.2 2.8a5.6 5.6 0 1 0 7 7z" />
          </svg>
        </button>

        <button class="nav__lang" type="button" :aria-label="t(UI.language)" @click="toggleLang">
          {{ langLabel }}
        </button>

        <button
          class="nav__icon nav__menu"
          type="button"
          :aria-label="menuOpen ? t(UI.closeMenu) : t(UI.menu)"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <transition name="menu">
      <div v-if="menuOpen" id="mobile-menu" class="nav__mobile">
        <a
          v-for="item in NAV"
          :key="item.id"
          :href="sitePath(item.href)"
          :aria-current="active === item.id ? 'true' : undefined"
          @click="onInternalNav($event, sitePath(item.href)); closeMenu()"
        >{{ t(item.label) }}</a>
      </div>
    </transition>

    <div class="nav__progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true" />
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 60;
  background: var(--nav-surface, var(--paper));
  border-bottom: 1px solid transparent;
  transition: border-color var(--dur-2) var(--ease);
}

.nav.is-scrolled {
  border-bottom-color: var(--line);
}

/* Homepage: let the masthead sit on the cover, then settle onto paper
   once the cover has scrolled away. */
.nav.is-overlay {
  background: transparent;
}

.nav.is-overlay.is-scrolled {
  border-bottom-color: var(--line);
  background: var(--nav-sticky-bg, var(--paper));
  -webkit-backdrop-filter: blur(18px) saturate(1.12);
  backdrop-filter: blur(18px) saturate(1.12);
}

.nav.is-overlay .nav__progress {
  transition: transform 80ms linear, opacity var(--dur-2) var(--ease);
}

.nav.is-overlay:not(.is-scrolled) .nav__progress {
  opacity: 0;
}

.nav.is-overlay .nav__mobile {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  border-bottom: 1px solid var(--line);
  background: var(--nav-sticky-bg, var(--paper));
  -webkit-backdrop-filter: blur(18px) saturate(1.12);
  backdrop-filter: blur(18px) saturate(1.12);
}

.nav__inner {
  display: flex;
  align-items: center;
  width: 100%;
  max-width: var(--shell-max);
  margin-inline: auto;
  height: var(--nav-h);
  padding-inline: var(--page-gutter);
  gap: clamp(1.25rem, 2vw, 1.75rem);
}

.nav__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: none;
}

.nav__logo {
  height: 19px;
  width: auto;
  filter: var(--logo-filter);
  transition: filter var(--dur-2) var(--ease);
}

.nav__rule {
  width: 1px;
  height: 18px;
  background: var(--line-strong);
}

.nav__name {
  font-family: var(--ff-display);
  font-size: 1.18rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--ink);
}

.nav__group {
  font-family: var(--ff-mono);
  font-size: 0.53rem;
  letter-spacing: 0.18em;
  color: var(--ink-mute);
  margin-top: 1px;
}

.nav__links {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 1.5vw, 1.6rem);
}

@media (min-width: 901px) {
  .nav.is-overlay .nav__links { margin-left: auto; }
  .nav.is-overlay .nav__links a { font-family: var(--ff-editorial); font-size: 1rem; }
  .nav.is-overlay .nav__actions { margin-left: 0; }
}

.nav__links a {
  font-size: 0.84rem;
  color: var(--ink-soft);
  transition: color var(--dur-1) var(--ease);
}

.nav__links a:hover {
  color: var(--ink);
}

.nav__links a.is-active {
  color: var(--ink);
  font-weight: 500;
}

.nav__actions {
  display: flex;
  align-items: center;
  margin-left: auto;
  gap: 0.35rem;
  flex: none;
}

.nav__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.1rem;
  height: 2.1rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 50%;
  background: transparent;
  color: var(--ink-soft);
  cursor: pointer;
  transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease),
    background-color var(--dur-1) var(--ease);
}

.nav__icon:hover {
  color: var(--ink);
  border-color: var(--line-strong);
  background: var(--card-bg);
}

.nav__lang {
  height: 1.85rem;
  padding: 0 0.7rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-pill);
  background: transparent;
  font-family: var(--ff-mono);
  font-size: 0.66rem;
  letter-spacing: 0.1em;
  color: var(--ink-soft);
  cursor: pointer;
  transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease),
    background-color var(--dur-1) var(--ease);
}

.nav__lang:hover {
  color: var(--ink);
  border-color: var(--ink);
  background: var(--card-bg);
}

.nav__menu {
  display: none;
}

.nav__mobile {
  display: none;
  padding: 0.4rem var(--page-gutter) 1.1rem;
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.nav__mobile a {
  display: block;
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--line);
  font-size: 1rem;
  color: var(--ink-body);
}

.nav__mobile a:last-child {
  border-bottom: 0;
}

.nav__mobile a[aria-current='true'] {
  color: var(--c-blue);
}

.nav__progress {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background: var(--c-blue);
  transform-origin: left center;
  transition: transform 80ms linear;
  opacity: 0.7;
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity var(--dur-2) var(--ease);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {
  .nav__links {
    display: none;
  }
  .nav__menu {
    display: inline-flex;
  }
  .nav__mobile {
    display: block;
  }
  .nav__actions {
    margin-left: auto;
  }
}

@media (max-width: 640px) {
  .nav__icon--github {
    display: none;
  }
  .nav__group,
  .nav__rule {
    display: none;
  }
  .nav__name {
    font-size: 1.06rem;
  }
  .nav__inner {
    gap: 1rem;
  }
}

@media (max-width: 350px) {
  .nav__inner, .nav__brand { gap: 0.45rem; }
  .nav__actions { gap: 0.1rem; }
  .nav__logo { height: 16px; }
}
</style>
