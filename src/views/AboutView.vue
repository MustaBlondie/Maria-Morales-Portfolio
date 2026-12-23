<script setup lang="ts">
import AboutTitle from '@/components/AboutTitle.vue'
import Container from '@/components/Container.vue'
import TechStack from '@/components/TechStack.vue'
</script>

<template>
  <Container>
    <section
      id="about"
      class="w-full max-w-[1100px] px-3 mb-14 sm:pt-[50px] md:pt-[100px] flex flex-col md:flex-row md:items-start gap-12 md:gap-16 scroll-mt-24"
    >
      <div class="w-full md:flex-1 md:min-w-0">
        <AboutTitle />
        <div>
          <p
            class="mb-4 text-[16px] md:text-[18px] tracking-[0.15em] text-text-secondary-light dark:text-text-secondary-dark"
          >
            {{ $t('about.descriptionOne') }}
          </p>
          <p
            class="hidden md:block text-[16px] md:text-[18px] tracking-[0.15em] text-text-secondary-light dark:text-text-secondary-dark"
          >
            {{ $t('about.descriptionTwo') }}
          </p>
        </div>
      </div>

      <div class="w-full md:flex-1 md:min-w-0">
        <TechStack />
      </div>
    </section>
  </Container>
</template>
