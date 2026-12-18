<script setup lang="ts">
import Container from '@/components/Container.vue'
import { Icon } from '@iconify/vue'
import { useThemeBorder } from '@/composables/useThemeBorder.ts'

const { borderClass } = useThemeBorder()
</script>

<template>
  <Container>
    <div class="w-full max-w-[1100px] px-3 border-t-2" :class="borderClass">
      <div class="flex flex-col md:flex-row pt-20 px-3 pb-8 mb-4 border-b-2" :class="borderClass">
        <div class="flex flex-col gap-2">
          <div class="flex self-start gap-3 items-center pb-2 border-b-2" :class="borderClass">
            <Icon icon="jam:world" class="text-[20px] md:text-[30px]" />
            <p class="text-[20px] font-semibold">{{ $t('footer.initials') }}</p>
          </div>
          <p
            class="font-medium whitespace-pre-line text-text-secondary-light dark:text-text-secondary-dark"
          >
            {{ $t('footer.footerPhraseHome') }}
          </p>
        </div>
      </div>
    </div>
  </Container>
</template>
