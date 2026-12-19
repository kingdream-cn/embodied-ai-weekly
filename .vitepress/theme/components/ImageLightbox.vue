<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const isOpen = ref(false)
const activeSrc = ref('')
const activeAlt = ref('')

function close() {
  isOpen.value = false
  document.documentElement.style.overflow = ''
}

function handleClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (!target || target.tagName !== 'IMG') return
  const img = target as HTMLImageElement
  if (!img.closest('.card-media, .issue-hero-cover')) return

  event.preventDefault()
  activeSrc.value = img.currentSrc || img.src
  const fig = img.closest('figure')
  const cap = fig?.querySelector('figcaption')?.textContent?.trim()
  activeAlt.value = cap || img.alt || ''
  isOpen.value = true
  document.documentElement.style.overflow = 'hidden'
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    close()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClick)
  document.removeEventListener('keydown', handleKeydown)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox-fade">
      <div
        v-if="isOpen"
        class="weekly-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="activeAlt || '查看大图'"
        @click.self="close"
      >
        <button type="button" class="lightbox-close" aria-label="关闭大图" @click="close">
          ✕
        </button>
        <div class="lightbox-stage" @click.self="close">
          <img :src="activeSrc" :alt="activeAlt" class="lightbox-img" />
          <p v-if="activeAlt" class="lightbox-caption">{{ activeAlt }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
