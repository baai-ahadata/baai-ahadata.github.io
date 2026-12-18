<script setup lang="ts">
import EditorialSectionHead from '@/components/EditorialSectionHead.vue'
import { MEMBER_GROUPS } from '@/members'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'

const { t } = useI18n()
</script>

<template>
  <div class="shell roster">
    <section v-for="group in MEMBER_GROUPS" :key="group.id" class="roster__group" :aria-labelledby="group.id">
      <EditorialSectionHead :id="group.id" :title="group.title" :count="group.members.length" />
      <div class="roster__members">
        <article v-for="person in group.members" :key="person.id" class="person">
          <div class="person__portrait" aria-hidden="true">
            <img v-if="person.photo" :src="sitePath(`img/members/${person.id}.webp`)" alt="" width="208" height="260" loading="lazy" decoding="async" />
            <span v-else>{{ person.name.en.split(' ').map((part) => part[0]).join('') }}</span>
          </div>
          <div class="person__info">
            <h3>{{ t(person.name) }}</h3>
            <p class="person__role">{{ t(person.role) }}</p>
            <p v-if="person.school && (group.id === 'interns' || group.id === 'collaborating-students')" class="person__school">{{ t(person.school) }}</p>
            <div class="person__bio">
              <p v-for="paragraph in t(person.bio).split('\n\n')" :key="paragraph">{{ paragraph }}</p>
            </div>
            <ul v-if="person.links?.length" class="person__links">
              <li v-for="link in person.links" :key="link.href">
                <a class="tlink" :href="link.href" target="_blank" rel="noopener noreferrer">{{ t(link.label) }} <span aria-hidden="true">↗</span></a>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.roster__group { padding-bottom: var(--editorial-section-gap); }
.person {
  display: grid;
  grid-template-columns: clamp(9rem, 15vw, 13rem) minmax(0, 1fr);
  align-items: start;
  gap: clamp(1rem, 3.2vw, 3rem);
  padding-block: clamp(1.2rem, 2.4vw, 2.15rem);
}
.person:first-child { padding-top: 0.45rem; }
.person + .person { border-top: 1px solid var(--line); }
.person__info { padding-top: 0.2rem; }
.person__portrait {
  display: grid;
  place-items: center;
  align-self: start;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: color-mix(in srgb, var(--ink) 6%, var(--paper));
  color: var(--ink-soft);
  font: 400 clamp(1.35rem, 3vw, 2.2rem) var(--ff-editorial);
  border-radius: 0.15rem;
}
.person__portrait img { width: 100%; height: 100%; object-fit: cover; object-position: center 36%; }
.person h3 { font: 400 clamp(1.45rem, 2.35vw, 2.2rem)/1.05 var(--ff-editorial); text-wrap: wrap; }
.person__role { margin-top: 0.35rem; font-size: 0.9rem; color: var(--ink); }
.person__school { margin-top: 0.2rem; font-size: 0.83rem; color: var(--ink-soft); }
.person__bio { margin-top: 0.65rem; font-size: 0.94rem; line-height: 1.55; }
.person__bio p + p { margin-top: 0.6em; }
.person__links { display: flex; flex-wrap: wrap; gap: 0.35rem 1rem; margin-top: 0.65rem; }
@media (max-width: 640px) {
  .person { grid-template-columns: clamp(5.25rem, 24vw, 8rem) minmax(0, 1fr); }
}
</style>
