<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as posts, type WeeklyIssue } from '../issues.data'
import IssueCover from './IssueCover.vue'

const selectedTag = ref<string>('')
const viewMode = ref<'grid' | 'list'>('grid')
const showAllTags = ref(false)

const allTags = computed(() => {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) {
      if (!tag) continue
      counts.set(tag, (counts.get(tag) || 0) + 1)
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'))
    .map(([name, count]) => ({ name, count }))
})

const visibleTags = computed(() => {
  const baseList = showAllTags.value ? allTags.value : allTags.value.slice(0, 10)
  if (
    selectedTag.value &&
    !baseList.some((t) => t.name === selectedTag.value)
  ) {
    const found = allTags.value.find((t) => t.name === selectedTag.value)
    if (found) return [found, ...baseList]
  }
  return baseList
})

const filteredPosts = computed(() => {
  if (!selectedTag.value) return posts
  return posts.filter((p) => p.tags.includes(selectedTag.value))
})

const groupedByYear = computed(() => {
  const map = new Map<string, WeeklyIssue[]>()
  for (const post of filteredPosts.value) {
    const list = map.get(post.year) || []
    list.push(post)
    map.set(post.year, list)
  }
  return Array.from(map.entries()).map(([year, items]) => ({ year, items }))
})

function selectTag(tag: string) {
  selectedTag.value = selectedTag.value === tag ? '' : tag
  syncUrl()
}

function resetFilter() {
  selectedTag.value = ''
  syncUrl()
}

function syncUrl() {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (selectedTag.value) {
    url.searchParams.set('tag', selectedTag.value)
  } else {
    url.searchParams.delete('tag')
  }
  window.history.replaceState({}, '', url.toString())
}

function fmtDotDate(iso: string) {
  return iso ? iso.replace(/-/g, '.') : ''
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const tag = params.get('tag')
  if (tag && allTags.value.some((t) => t.name === tag)) {
    selectedTag.value = tag
  }
})
</script>

<template>
  <div class="archive-wrap">
    <!-- 顶部工具条：标签筛选 + 视图切换 -->
    <div class="archive-toolbar">
      <div class="archive-summary">
        <span class="archive-count">
          共 <strong>{{ filteredPosts.length }}</strong> 期
        </span>
        <span v-if="selectedTag" class="archive-active-filter">
          当前筛选：<strong>{{ selectedTag }}</strong>
          <button type="button" class="filter-reset-btn" @click="resetFilter">
            清除
          </button>
        </span>
      </div>

      <div class="view-switcher" role="group" aria-label="切换归档视图">
        <button
          type="button"
          class="view-btn"
          :class="{ active: viewMode === 'grid' }"
          @click="viewMode = 'grid'"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.2" />
            <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.2" />
            <rect x="1.5" y="9" width="5.5" height="5.5" rx="1.2" />
            <rect x="9" y="9" width="5.5" height="5.5" rx="1.2" />
          </svg>
          <span>卡片视图</span>
        </button>
        <button
          type="button"
          class="view-btn"
          :class="{ active: viewMode === 'list' }"
          @click="viewMode = 'list'"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <rect x="1.5" y="2.2" width="13" height="2" rx="1" />
            <rect x="1.5" y="7" width="13" height="2" rx="1" />
            <rect x="1.5" y="11.8" width="13" height="2" rx="1" />
          </svg>
          <span>紧凑目录</span>
        </button>
      </div>
    </div>

    <!-- 标签筛选区 -->
    <div class="archive-filters" role="region" aria-label="按标签筛选">
      <button
        type="button"
        class="filter-pill"
        :class="{ active: !selectedTag }"
        @click="resetFilter"
      >
        全部
        <span class="pill-count">{{ posts.length }}</span>
      </button>

      <button
        v-for="tag in visibleTags"
        :key="tag.name"
        type="button"
        class="filter-pill"
        :class="{ active: selectedTag === tag.name }"
        @click="selectTag(tag.name)"
      >
        {{ tag.name }}
        <span class="pill-count">{{ tag.count }}</span>
      </button>

      <button
        v-if="allTags.length > 10"
        type="button"
        class="filter-pill filter-pill-toggle"
        @click="showAllTags = !showAllTags"
      >
        {{ showAllTags ? '收起标签' : `展开全部 (${allTags.length})` }}
      </button>
    </div>

    <!-- 空状态 -->
    <div v-if="!filteredPosts.length" class="archive-empty">
      <p>当前标签下暂无匹配期次。</p>
      <button type="button" class="btn-secondary" @click="resetFilter">
        查看全部往期
      </button>
    </div>

    <!-- 按年份分组展示 -->
    <div v-for="group in groupedByYear" :key="group.year" class="archive-year-group">
      <div class="year-heading">
        <h2>{{ group.year }} 年</h2>
        <span class="year-count">{{ group.items.length }} 期</span>
      </div>

      <!-- 卡片视图 -->
      <div v-if="viewMode === 'grid'" class="mag-grid">
        <a
          v-for="post in group.items"
          :key="post.url"
          :href="withBase(post.url)"
          class="mag-card"
        >
          <IssueCover
            :cover="post.cover"
            :title="post.title"
            :issue-number="post.issueNumber"
            :date="post.date"
            :tags="post.tags"
            :item-count="post.itemCount"
          />
          <div class="mag-card-body">
            <div class="mag-card-meta">
              <time :datetime="post.date">{{ fmtDotDate(post.date) }}</time>
              <span class="meta-sep">·</span>
              <span>{{ post.itemCount }} 篇</span>
              <span class="meta-sep">·</span>
              <span>约 {{ post.readingMinutes }} 分钟</span>
            </div>
            <h3 class="mag-card-title">{{ post.title }}</h3>
            <p class="mag-card-desc">{{ post.description }}</p>
            <div v-if="post.tags.length" class="card-tags">
              <span v-for="t in post.tags.slice(0, 3)" :key="t" class="mag-tag">
                {{ t }}
              </span>
              <span v-if="post.tags.length > 3" class="mag-tag mag-tag-more">
                +{{ post.tags.length - 3 }}
              </span>
            </div>
          </div>
        </a>
      </div>

      <!-- 紧凑目录视图 -->
      <div v-else class="archive-list">
        <a
          v-for="post in group.items"
          :key="post.url"
          :href="withBase(post.url)"
          class="archive-row"
        >
          <span class="row-num">
            {{ post.issueNumber !== null ? `#${post.issueNumber}` : '期' }}
          </span>
          <time class="row-date" :datetime="post.date">{{ fmtDotDate(post.date) }}</time>
          <div class="row-main">
            <div class="row-title-line">
              <span class="row-title">{{ post.title }}</span>
              <span class="row-count">{{ post.itemCount }} 篇</span>
            </div>
            <p class="row-desc">{{ post.description }}</p>
          </div>
          <div class="row-tags">
            <span v-for="t in post.tags.slice(0, 2)" :key="t" class="mag-tag">
              {{ t }}
            </span>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>
