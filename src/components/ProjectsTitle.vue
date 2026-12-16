<script setup lang="ts">
import Title from './Title.vue'
</script>

<template>
  <Title :greeting="$t('projects.title')" :role="$t('projects.subtitle')" />
</template>
