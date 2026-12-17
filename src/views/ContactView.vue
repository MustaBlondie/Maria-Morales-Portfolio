<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Container from '@/components/Container.vue'
import ContactTitle from '@/components/ContactTitle.vue'
import { useThemeBorder } from '@/composables/useThemeBorder.ts'
import Title from '@/components/Title.vue'
import { Icon } from '@iconify/vue'

const { t } = useI18n()
const { borderClass } = useThemeBorder()

interface ContactForm {
  name: string
  email: string
  message: string
}

const form = ref<ContactForm>({
  name: '',
  email: '',
  message: '',
})

const formElement = ref<HTMLFormElement | null>(null)
const isSubmitting = ref(false)
const feedback = ref('')

async function handleSubmit() {
  if (!formElement.value || isSubmitting.value) return

  isSubmitting.value = true
  feedback.value = ''

  try {
    const formData = new FormData(formElement.value)
    const body = new URLSearchParams()

    formData.forEach((value, key) => {
      body.append(key, String(value))
    })

    const response = await fetch('/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    })

    if (!response.ok) {
      throw new Error('Error sending message')
    }

    feedback.value = t('contact.formSuccess')

    form.value = {
      name: '',
      email: '',
      message: '',
    }
  } catch {
    feedback.value = t('contact.formError')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <Container>
    <div
      id="contact"
      class="w-full max-w-[1100px] px-3 mt-16 flex flex-col items-center md:flex-row gap-6 md:gap-12"
    >
      <div class="md:w-[550px]">
        <ContactTitle />
        <div>
          <p
            class="mb-4 text-[16px] md:text-[18px] tracking-[0.15em] text-text-secondary-light dark:text-text-secondary-dark"
          >
            {{ $t('contact.description') }}
          </p>
        </div>
        <div class="flex justify-end px-5 mt-4 md:mt-10">
          <h3
            class="whitespace-pre-line text-[40px] leading-[0.85] font-hand tracking-[0.07em] inline-block -rotate-[20deg]"
          >
            {{ $t('contact.phrase') }}
          </h3>
        </div>
      </div>
      <div
        class="w-[calc(100%-2rem)] max-w-[450px] border rounded mx-auto my-4 px-5 py-3 md:px-5 md:py-4"
        :class="borderClass"
      >
        <Title :greeting="$t('contact.formTitle')" class="[&_h2]:normal-case" />
        <form
          ref="formElement"
          name="contact"
          method="POST"
          data-netlify="true"
          @submit.prevent="handleSubmit"
          class="flex flex-col gap-5"
        >
          <input type="hidden" name="form-name" value="contact" />

          <div class="flex flex-col gap-2">
            <label for="contact-name" class="font-extrabold md:text-[20px] tracking-[0.12em]">{{
              $t('contact.formName')
            }}</label>
            <input
              id="contact-name"
              v-model.trim="form.name"
              type="text"
              name="name"
              autocomplete="name"
              required
              class="border rounded p-1 bg-transparent"
              :class="borderClass"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label for="contact-email" class="font-extrabold md:text-[20px] tracking-[0.12em]">
              {{ $t('contact.formEmail') }}
            </label>
            <input
              id="contact-email"
              v-model.trim="form.email"
              type="email"
              name="email"
              autocomplete="email"
              required
              class="border rounded p-1 bg-transparent"
              :class="borderClass"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label for="contact-message" class="font-extrabold md:text-[20px] tracking-[0.12em]">
              {{ $t('contact.formMessage') }}
            </label>
            <textarea
              id="contact-message"
              v-model.trim="form.message"
              name="message"
              rows="5"
              required
              class="border rounded p-1 bg-transparent"
              :class="borderClass"
            ></textarea>
          </div>

          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full inline-flex items-center justify-center gap-2 px-2 py-3 text-[16px] md:text-[20px] tracking-[0.05em] bg-btn-bg-light dark:bg-btn-bg-dark text-text-secondary-dark dark:text-text-secondary-light disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {{ isSubmitting ? $t('contact.formIsSubmitting') : $t('contact.formSubmit') }}
            <Icon icon="akar-icons:arrow-right" class="shrink-0" />
          </button>

          <p v-if="feedback" role="status" aria-live="polite">
            {{ feedback }}
          </p>
        </form>
      </div>
    </div>
  </Container>
</template>
