<script setup lang="ts">
import { Icon } from '@iconify/vue'
import TechSkills from './TechSkills.vue'
</script>
<template>
  <div>
    <div class="flex gap-4">
      <Icon icon="hugeicons:ai-programming" class="text-3xl" />
      <h2 class="text-xl font-semibold">{{ $t('about.techStack.title') }}</h2>
    </div>
    <div>
      <TechSkills category="frontend" />
      <TechSkills category="tools" />
      <TechSkills category="currentlyLearning" />
    </div>
  </div>
</template>
