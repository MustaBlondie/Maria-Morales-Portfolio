<script setup lang="ts">
import type { Project } from '@/data/projects'
import { Icon } from '@iconify/vue'
import { useThemeBorder } from '@/composables/useThemeBorder.ts'

const { borderClass } = useThemeBorder()

defineProps<{
  project: Project
}>()
</script>

<template>
  <div class="md:w-[500px] p-5 border rounded flex flex-col" :class="borderClass">
    <div class="md:h-56 w-full overflow-hidden">
      <img
        :src="project.image"
        :alt="$t(`projects.ProjectCard.${project.id}.imageAlt`)"
        class="h-full w-full object-cover"
      />
    </div>
    <div class="flex flex-col gap-2 border-b pb-3" :class="borderClass">
      <div class="pt-3">
        <h3 class="font-extrabold text-[20px]">
          {{ $t(`projects.ProjectCard.${project.id}.title`) }}
        </h3>
      </div>
      <p
        class="text-[14px] md:text-[16px] tracking-[0.15em] text-text-secondary-light dark:text-text-secondary-dark"
      >
        {{ $t(`projects.ProjectCard.${project.id}.description`) }}
      </p>

      <div class="flex flex-wrap gap-2">
        <span
          v-for="technology in project.technologies"
          :key="technology"
          class="rounded-full border px-3 py-1 text-[14px] font-medium text-center tracking-[0.5px]"
          :class="borderClass"
        >
          {{ technology }}
        </span>
      </div>
    </div>
    <div class="flex gap-4 pt-3">
      <a
        v-if="project.github"
        :href="project.github"
        target="_blank"
        rel="noopener noreferrer"
        class="flex gap-2 font-extrabold hover:underline"
      >
        {{ $t('projects.linkCardGithub') }}
        <Icon icon="akar-icons:arrow-up-right" class="font-extrabold" />
      </a>

      <a
        v-if="project.demo"
        :href="project.demo"
        target="_blank"
        rel="noopener noreferrer"
        class="flex gap-2 font-extrabold hover:underline"
      >
        {{ $t('projects.linkCardLive') }}
        <Icon icon="akar-icons:arrow-up-right" class="font-extrabold" />
      </a>
    </div>
  </div>
</template>
