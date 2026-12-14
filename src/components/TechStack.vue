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

    <div class="mt-7">
      <a
        href="#contact"
        class="flex w-fit mx-auto md:mx-0 items-center gap-4 py-2 md:py-3 px-3 md:px-4 border rounded whitespace-pre-line text-sm md:text-base text-text-secondary-light dark:text-text-secondary-dark"
        :class="borderClass"
      >
        <Icon icon="bi:stars" class="text-xl md:text-3xl" />
        {{ $t('about.techStack.buttonContact') }}
        <Icon icon="akar-icons:arrow-right" class="text-base md:text-xl" />
      </a>
    </div>
  </div>
</template>
