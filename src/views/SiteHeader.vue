```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useThemeBorder } from '@/composables/useThemeBorder.ts'
import { useScrollLock } from '@/composables/useScrollLock.ts'

import Container from '@/components/Container.vue'
import LanguageToggle from '@/components/LanguageToggle.vue'
import MenuDesktop from '@/components/MenuDesktop.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import MobileMenu from '@/components/MobileMenu.vue'

import { Icon } from '@iconify/vue'

const { borderClass } = useThemeBorder()

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

useScrollLock(isMenuOpen)
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full bg-bg-light dark:bg-bg-dark transition-colors duration-300"
  >
    <Container>
      <div
        class="w-full max-w-[1100px] mx-auto flex items-center justify-between pt-5 md:pt-9 px-3 border-b"
        :class="borderClass"
      >
        <div class="max-[900px]:hidden">
          <LanguageToggle />
        </div>

        <div class="flex items-center">
          <MenuDesktop />

          <div class="max-[900px]:hidden flex items-center">
            <ThemeToggle />
          </div>

          <div class="min-[901px]:hidden">
            <button @click="toggleMenu">
              <Icon icon="ic:sharp-menu" class="text-[35px]" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu v-if="isMenuOpen" @close="isMenuOpen = false" />
    </Container>
  </header>
</template>
```
