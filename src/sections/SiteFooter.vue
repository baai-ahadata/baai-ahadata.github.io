<script setup lang="ts">
import { FOOTER, SITE, UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'

defineProps<{ compact?: boolean }>()

const { t } = useI18n()
const year = new Date().getFullYear()
const BAAI_MARK = 'img/baai-mark.png'

function toTop() {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
</script>

<template>
  <footer class="footer" :class="{ 'footer--compact': compact }">
    <div class="shell">
      <div class="footer__main">
        <div v-if="!compact" class="footer__brand-col">
          <div class="footer__brand">
            <img :src="sitePath(BAAI_MARK)" alt="BAAI" />
            <span>AhaData</span>
          </div>
          <p class="footer__tagline">{{ t(FOOTER.tagline) }}</p>
        </div>

        <nav class="footer__links" :aria-label="t(FOOTER.linksLabel)">
          <a
            v-for="link in FOOTER.links"
            :key="link.href"
            :href="link.external ? link.href : sitePath(link.href)"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
          >{{ t(link.label) }}<span v-if="link.external" aria-hidden="true"> ↗</span></a>
        </nav>
      </div>

      <div class="footer__bottom">
        <span>© {{ year }} {{ SITE.group }} · BAAI</span>
        <span>{{ t(FOOTER.rights) }}</span>
        <button class="footer__top" type="button" @click="toTop">{{ t(UI.toTop) }} ↑</button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: 2.25rem 1.4rem;
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.footer__main {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 2rem;
}

.footer__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.footer__brand img {
  height: 19px;
  width: auto;
  filter: var(--logo-filter);
}

.footer__brand span {
  font-family: var(--ff-display);
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.footer__tagline {
  margin-top: 0.9rem;
  max-width: 17rem;
  font-size: 0.8rem;
  line-height: 1.6;
  color: var(--ink-mute);
}

.footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem 1.5rem;
  padding-top: 0.15rem;
}

.footer__links a {
  font-size: 0.8rem;
  color: var(--ink-soft);
  transition: color var(--dur-1) var(--ease);
}

.footer__links a:hover {
  color: var(--ink);
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 1.75rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
  font-size: 0.72rem;
  color: var(--ink-mute);
}

.footer__top {
  padding: 0;
  border: 0;
  background: none;
  font-size: 0.72rem;
  color: var(--ink-soft);
  cursor: pointer;
}

.footer__top:hover {
  color: var(--ink);
}

@media (max-width: 760px) {
  .footer__main {
    flex-direction: column;
    gap: 1.25rem;
  }

  .footer__links {
    padding-top: 0;
  }
}

@media (max-width: 560px) {
  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
.footer--compact {
  background: transparent;
  border-top: 0;
  padding-block: 0 clamp(1.5rem, 4vw, 3rem);
}
.footer--compact .shell::before {
  content: '';
  display: block;
  border-top: 1px solid var(--line-strong);
  margin-bottom: 1.15rem;
}
.footer--compact .footer__links a { font: 400 1rem/1.4 var(--ff-editorial); }
.footer--compact .footer__bottom { margin-top: 0.9rem; border: 0; padding: 0; }
</style>
