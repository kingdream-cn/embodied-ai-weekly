<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { data as posts } from '../issues.data'

const route = useRoute()

const currentIssue = computed(() => {
  const normalized = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  return posts.find((p) => {
    const target = withBase(p.url).replace(/\.html$/, '').replace(/\/$/, '')
    const raw = p.url.replace(/\.html$/, '').replace(/\/$/, '')
    return normalized === target || normalized.endsWith(raw)
  })
})

function fmtZhDate(iso: string) {
  if (!iso) return ''
  const parts = iso.split('-')
  if (parts.length !== 3) return iso
  return `${parts[0]} 年 ${Number(parts[1])} 月 ${Number(parts[2])} 日`
}
</script>

<template>
  <header v-if="currentIssue" class="issue-masthead">
    <div class="issue-masthead-meta">
      <span v-if="currentIssue.issueNumber !== null" class="masthead-issue-pill">
        ISSUE #{{ currentIssue.issueNumber }}
      </span>
      <time v-if="currentIssue.date" :datetime="currentIssue.date" class="masthead-date">
        {{ fmtZhDate(currentIssue.date) }}
      </time>
      <span class="masthead-dot">·</span>
      <span class="masthead-stat">{{ currentIssue.itemCount }} 篇精选</span>
      <span class="masthead-dot">·</span>
      <span class="masthead-stat">约 {{ currentIssue.readingMinutes }} 分钟阅读</span>
    </div>

    <h1 class="issue-masthead-title">{{ currentIssue.title }}</h1>

    <p v-if="currentIssue.description" class="issue-masthead-desc">
      {{ currentIssue.description }}
    </p>

    <div v-if="currentIssue.tags.length" class="issue-masthead-tags">
      <a
        v-for="tag in currentIssue.tags"
        :key="tag"
        :href="withBase(`/issues/?tag=${encodeURIComponent(tag)}`)"
        class="masthead-tag"
      >
        # {{ tag }}
      </a>
    </div>

    <figure v-if="currentIssue.cover" class="issue-hero-cover">
      <img
        :src="withBase(currentIssue.cover)"
        :alt="currentIssue.title"
        loading="eager"
        decoding="async"
      />
    </figure>
  </header>
</template>
