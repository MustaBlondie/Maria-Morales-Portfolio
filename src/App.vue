<script setup lang="ts">
import AboutView from './views/AboutView.vue'
import ContactView from './views/ContactView.vue'
import FooterView from './views/FooterView.vue'
import HomeView from './views/HomeView.vue'
import ProjectsView from './views/ProjectsView.vue'
</script>

<template>
  <div
    class="min-h-screen bg-bg-light text-text-light dark:bg-bg-dark dark:text-text-dark transition-colors duration-300 font-roboto"
  >
    <HomeView />
    <main>
      <AboutView />
      <ProjectsView />
      <ContactView />
    </main>

    <FooterView />
  </div>
</template>
