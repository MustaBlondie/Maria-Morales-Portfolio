<script setup lang="ts">
import Container from '@/components/Container.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects } from '@/data/projects'
import ProjectsTitle from '@/components/ProjectsTitle.vue'
import { Icon } from '@iconify/vue'
</script>
<template>
  <Container>
    <section
      id="projects"
      class="w-full max-w-[1100px] px-3 mb-20 sm:pt-[50px] md:pt-[100px] flex flex-col gap-5 scroll-mt-24"
    >
      <div>
        <ProjectsTitle />
        <div class="md:w-[600px]">
          <p
            class="mb-4 text-[16px] md:text-[18px] tracking-[0.15em] text-text-secondary-light dark:text-text-secondary-dark"
          >
            {{ $t('projects.description') }}
          </p>
        </div>
      </div>
      <div
        class="flex flex-col items-center justify-center gap-5 md:flex-row md:flex-wrap md:gap-8"
      >
        <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
      </div>

      <div class="flex items-center justify-center gap-3 pt-6 md:gap-4">
        <Icon icon="boxicons:sparkle-filled" class="shrink-0 text-[20px] md:text-[30px]" />

        <p class="whitespace-nowrap text-center">{{ $t('projects.moreProjects') }}</p>

        <div
          class="hidden h-px flex-1 bg-text-secondary-light dark:bg-text-secondary-dark md:block"
        ></div>

        <Icon icon="boxicons:sparkle-filled" class="shrink-0 text-[20px] md:text-[30px]" />
      </div>
    </section>
  </Container>
</template>
