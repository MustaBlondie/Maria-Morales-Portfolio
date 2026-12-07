<script setup lang="ts">
import { useThemeBorder } from '@/composables/useThemeBorder.ts'
import { Icon } from '@iconify/vue'
const { borderClass } = useThemeBorder()
</script>
<template>
  <div class="flex flex-col gap-1 my-6">
    <div class="flex gap-2 mb-4">
      <Icon icon="jam:world" class="text-3xl" />
      <h2 class="text-2xl font-semibold">
        {{ $t(`about.techStack.languagesTitle`) }}
      </h2>
    </div>

    <div class="flex flex-wrap gap-2">
      <span
        class="rounded-full border px-3 py-1 text-[14px] font-medium text-center tracking-[0.5px]"
        :class="borderClass"
      >
        {{ $t(`about.techStack.spanish`) }}
      </span>
      <span
        class="rounded-full border px-3 py-1 text-[14px] font-medium text-center tracking-[0.5px]"
        :class="borderClass"
      >
        {{ $t(`about.techStack.english`) }}
      </span>
    </div>
  </div>
</template>
