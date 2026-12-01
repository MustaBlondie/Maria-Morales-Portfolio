<script setup lang="ts">
import { useThemeBorder } from '@/composables/useThemeBorder.ts'
const { borderClass } = useThemeBorder()

defineProps<{
  category: 'frontend' | 'tools' | 'currentlyLearning'
}>()
</script>
<template>
  <div class="flex flex-col gap-1 my-6">
    <div>
      <h2
        class="text-xl font-semibold tracking-[0.8px] text-text-secondary-light dark:text-text-secondary-dark"
      >
        {{ $t(`about.techStack.skills.${category}.title`) }}
      </h2>
    </div>

    <div class="flex flex-wrap gap-2">
      <span
        v-for="skill in $tm(`about.techStack.skills.${category}.items`)"
        :key="skill"
        class="rounded-full border px-3 py-1 text-[14px] font-medium text-center tracking-[0.5px]"
        :class="borderClass"
      >
        {{ $rt(skill) }}
      </span>
    </div>
  </div>
</template>
