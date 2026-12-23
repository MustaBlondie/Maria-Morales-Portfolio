<script setup lang="ts">
import Container from '@/components/Container.vue'
import { Icon } from '@iconify/vue'
import { useThemeBorder } from '@/composables/useThemeBorder.ts'

const { borderClass } = useThemeBorder()

const currentYear: number = new Date().getFullYear()
</script>

<template>
  <Container>
    <footer class="w-full max-w-[1100px] px-3 pb-7">
      <div
        class="flex flex-col md:justify-between md:items-stretch md:flex-row pt-6 md:pt-20 px-3 pb-8 mt-10 border-y-2"
        :class="borderClass"
      >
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

        <div
          class="hidden md:flex md:items-center md:justify-center md:border-l-2 pl-9"
          :class="borderClass"
        >
          <nav
            :aria-label="$t('footer.navigationLabel')"
            class="flex flex-col md:gap-2 text-[14px] font-semibold tracking-[0.09em]"
          >
            <a href="#home">{{ $t('footer.footerHome') }}</a>
            <a href="#about">{{ $t('footer.footerAbout') }}</a>
            <a href="#projects">{{ $t('footer.footerProjects') }}</a>
            <a href="#contact">{{ $t('footer.footerContact') }}</a>
          </nav>
        </div>

        <div class="flex flex-col gap-4 md:border-l-2 md:px-5" :class="borderClass">
          <h3 class="hidden md:block text-[20px] font-semibold">
            {{ $t('footer.mediaLinksTitle') }}
          </h3>
          <div class="flex md:justify-center md:items-center gap-4 pt-3">
            <a href="https://github.com/MustaBlondie" target="_blank" rel="noopener noreferrer">
              <Icon icon="ant-design:github-filled" class="text-[30px]" />
            </a>
            <a href="#contact">
              <Icon icon="mdi:email-outline" class="text-[30px]" />
            </a>
          </div>
        </div>

        <div class="hidden md:flex justify-end md:border-l-2 px-5" :class="borderClass">
          <div class="flex flex-col items-end text-right -rotate-3 origin-right">
            <h3 class="font-hand text-3xl font-medium tracking-[0.05em] whitespace-pre-line">
              {{ $t('footer.thankPhrase') }}
            </h3>
            <Icon icon="dinkie-icons:heart-black-suit" class="text-[20px]" />
          </div>
        </div>
      </div>
      <div>
        <p class="text-sm pt-2">
          <span class="block sm:inline"> © {{ currentYear }} {{ $t('footer.rights') }} </span>
          <span class="block sm:inline">
            {{ $t('footer.name') }}
          </span>
        </p>
      </div>
    </footer>
  </Container>
</template>
