<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  cover?: string
  title: string
  issueNumber: number | null
  date?: string
  tags?: string[]
  itemCount?: number
  eager?: boolean
  badge?: string
}>()

const issueCode = computed(() =>
  props.issueNumber !== null ? `#${props.issueNumber}` : 'WEEKLY',
)

const accentIndex = computed(() => {
  const n = props.issueNumber ?? 0
  return Math.abs(n) % 4
})

const primaryTag = computed(() => props.tags?.[0] || '具身智能')
</script>

<template>
  <div class="mag-cover" :class="{ 'has-photo': !!cover, [`fallback-${accentIndex}`]: !cover }">
    <img
      v-if="cover"
      :src="withBase(cover)"
      :alt="title"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="mag-cover-img"
    />
    <div v-else class="mag-cover-fallback" aria-hidden="true">
      <div class="fallback-grid"></div>
      <div class="fallback-content">
        <span class="fallback-kicker">EMBODIED AI WEEKLY</span>
        <span class="fallback-num">{{ issueCode }}</span>
        <span class="fallback-topic">{{ primaryTag }}</span>
      </div>
    </div>

    <div class="mag-cover-badges">
      <span v-if="badge" class="cover-pill cover-pill-latest">{{ badge }}</span>
      <span class="cover-pill cover-pill-num">{{ issueCode }}</span>
    </div>
  </div>
</template>
