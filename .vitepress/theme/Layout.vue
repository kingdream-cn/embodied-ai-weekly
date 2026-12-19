<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import IssueHeader from './components/IssueHeader.vue'
import ImageLightbox from './components/ImageLightbox.vue'

const { Layout } = DefaultTheme
const route = useRoute()

const isIssueDetail = computed(() => /\/issues\/issue-\d+/i.test(route.path))
</script>

<template>
  <div :class="{ 'is-issue-page': isIssueDetail }">
    <Layout>
      <template #doc-before>
        <IssueHeader v-if="isIssueDetail" />
      </template>
      <template #layout-bottom>
        <ImageLightbox />
      </template>
    </Layout>
  </div>
</template>
