<script setup lang="ts">
import { Icon } from '@iconify/vue'
import TechSkills from './TechSkills.vue'
import { useThemeBorder } from '@/composables/useThemeBorder.ts'
import LanguagesSkills from './LanguagesSkills.vue'
const { borderClass } = useThemeBorder()
</script>
<template>
  <div>
    <div class="flex gap-2">
      <Icon icon="hugeicons:ai-programming" class="text-3xl" />
      <h2 class="text-2xl font-semibold">{{ $t('about.techStack.title') }}</h2>
    </div>
    <div>
      <TechSkills category="frontend" />
      <TechSkills category="tools" />
      <TechSkills category="currentlyLearning" />
    </div>
    <div class="w-full border-t" :class="borderClass"></div>
    <LanguagesSkills />
  </div>
</template>
