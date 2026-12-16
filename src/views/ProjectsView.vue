<script setup lang="ts">
import Container from '@/components/Container.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects } from '@/data/projects'
import ProjectsTitle from '@/components/ProjectsTitle.vue'
</script>
<template>
  <Container>
    <div
      id="projects"
      class="w-full max-w-[1100px] px-3 pb-5 sm:pt-[50px] md:pt-[100px] flex flex-col gap-5"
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
      <div class="flex flex-col gap-5 md:flex-row md:flex-wrap md:gap-8">
        <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
      </div>
    </div>
  </Container>
</template>
