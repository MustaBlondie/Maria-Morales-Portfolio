<script setup lang="ts">
import Container from '@/components/Container.vue'
import ContactTitle from '@/components/ContactTitle.vue'
</script>

<template>
  <Container>
    <div id="contact" class="w-full max-w-[1100px] px-3 mt-9">
      <div class="md:w-[550px]">
        <ContactTitle />
        <div>
          <p
            class="mb-4 text-[16px] md:text-[18px] tracking-[0.15em] text-text-secondary-light dark:text-text-secondary-dark"
          >
            {{ $t('contact.description') }}
          </p>
        </div>
      </div>
      <div></div>
    </div>
  </Container>
</template>
