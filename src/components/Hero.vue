<script setup lang="ts">
import BaseButton from './BaseButton.vue'
import HeroImage from './HeroImage.vue'
import HeroTitle from './HeroTitle.vue'
</script>

<template>
  <div
    id="home"
    class="w-full mx-auto pt-[30px] mb-[50px] sm:pt-[50px] md:pt-[150px] flex flex-wrap gap-14"
  >
    <div class="mx-[20px]">
      <HeroTitle />
      <div class="w-full max-w-[550px]">
        <p
          class="text-[16px] sm:text-[18px] md:text-[24px] tracking-[0.12em] text-text-secondary-light dark:text-text-secondary-dark"
        >
          {{ $t('hero.description') }}
        </p>
      </div>
      <div class="mt-3 md:mt-10">
        <ul
          class="flex flex-wrap md:items-center gap-x-4 text-[16px] text-text-secondary-light dark:text-text-secondary-dark"
        >
          <li
            v-for="(skill, index) in $tm('hero.codeLanguages')"
            :key="index"
            class="pb-2 flex items-center gap-x-5 before:content-['·'] before:text-text-secondary-light dark:before:text-text-secondary-dark"
            :class="{ 'before:hidden': index === 0 }"
          >
            {{ skill }}
          </li>
        </ul>
      </div>

      <div class="mt-[50px] flex gap-4 md:gap-8">
        <BaseButton :text="$t('buttons.viewProjects')" href="#projects" />
        <BaseButton :text="$t('buttons.contact')" href="#contact" variant="outline" />
      </div>
    </div>

    <div
      class="mx-[20px] basis-[min(372px,calc(100vw-80px))] shrink min-w-0 max-w-[calc(100%-40px)]"
    >
      <HeroImage />
    </div>
  </div>
</template>
