<script setup lang="ts">
import PageShell from './PageShell.vue'
import HardwareCover from '@/sections/HardwareCover.vue'
import HardwareFacts from '@/sections/HardwareFacts.vue'
import HardwareConcept from '@/sections/HardwareConcept.vue'
import HardwareBuild from '@/sections/HardwareBuild.vue'
import HardwareSoftware from '@/sections/HardwareSoftware.vue'
import HardwareSpecs from '@/sections/HardwareSpecs.vue'
import HardwareKit from '@/sections/HardwareKit.vue'
</script>

<template>
  <PageShell active="research">
    <HardwareCover />
    <HardwareFacts />
    <HardwareConcept />
    <HardwareBuild />
    <HardwareSoftware />
    <HardwareSpecs />
    <HardwareKit />
  </PageShell>
</template>
