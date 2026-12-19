<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from '../issues.data'
import IssueCover from './IssueCover.vue'

const SUBMISSION_URL =
  'https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml'

const latest = computed(() => posts[0])
const recentIssues = computed(() => posts.slice(1, 7))
const totalItems = computed(() =>
  posts.reduce((sum, item) => sum + (item.itemCount || 0), 0),
)

const topTopics = computed(() => {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) {
      if (!tag || tag === '具身智能') continue
      counts.set(tag, (counts.get(tag) || 0) + 1)
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'))
    .slice(0, 12)
    .map(([name, count]) => ({ name, count }))
})

function fmtDotDate(iso: string) {
  return iso ? iso.replace(/-/g, '.') : ''
}
</script>

<template>
  <div class="weekly-home">
    <!-- 1. 首屏杂志主视觉 + 最新一期焦点大卡 -->
    <section class="home-hero-band">
      <div class="home-shell home-hero-grid">
        <div class="hero-copy">
          <div class="hero-kicker">
            <span class="kicker-dot" aria-hidden="true"></span>
            每周更新 · 具身智能工程与前沿策展
          </div>

          <div class="hero-brand-row">
            <div class="hero-avatar-wrap">
              <img
                :src="withBase('/images/brand-robot-avatar.webp')"
                alt="具身智能周刊机器人头像"
                width="86"
                height="86"
                loading="eager"
                decoding="async"
                class="hero-avatar-img"
              />
            </div>
            <div class="hero-brand-text">
              <h1 class="hero-title">具身智能周刊</h1>
              <p class="hero-subtitle">Embodied AI Weekly</p>
            </div>
          </div>

          <p class="hero-lead">
            聚焦人形机器人、灵巧操作、VLA 与世界模型、仿真到真机及核心硬件。每条精选均附团队一线工程视角，帮你用 10 分钟把握一周真进展。
          </p>

          <div class="hero-stats" aria-label="周刊统计">
            <div class="stat-item">
              <span class="stat-val">{{ posts.length }}</span>
              <span class="stat-label">已发布期数</span>
            </div>
            <div class="stat-divider" aria-hidden="true"></div>
            <div class="stat-item">
              <span class="stat-val">{{ totalItems }}+</span>
              <span class="stat-label">精选条目</span>
            </div>
            <div class="stat-divider" aria-hidden="true"></div>
            <div class="stat-item">
              <span class="stat-val">每周一</span>
              <span class="stat-label">固定发刊</span>
            </div>
          </div>

          <div class="hero-actions">
            <a v-if="latest" :href="withBase(latest.url)" class="btn-primary">
              阅读最新{{ latest.shortTitle }}
              <span aria-hidden="true">→</span>
            </a>
            <a :href="withBase('/issues/')" class="btn-secondary">
              全部往期归档
            </a>
            <a
              :href="SUBMISSION_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-ghost"
            >
              我要投稿 ↗
            </a>
          </div>
        </div>

        <!-- 最新一期焦点大卡 -->
        <a v-if="latest" :href="withBase(latest.url)" class="spotlight-card">
          <IssueCover
            :cover="latest.cover"
            :title="latest.title"
            :issue-number="latest.issueNumber"
            :date="latest.date"
            :tags="latest.tags"
            :item-count="latest.itemCount"
            :eager="true"
            badge="LATEST"
          />

          <div class="spotlight-body">
            <div class="spotlight-meta">
              <time :datetime="latest.date">{{ fmtDotDate(latest.date) }}</time>
              <span class="meta-sep">·</span>
              <span>{{ latest.itemCount }} 篇精选</span>
              <span class="meta-sep">·</span>
              <span>约 {{ latest.readingMinutes }} 分钟</span>
            </div>

            <h2 class="spotlight-title">{{ latest.title }}</h2>
            <p class="spotlight-desc">{{ latest.description }}</p>

            <div v-if="latest.highlights.length" class="spotlight-highlights">
              <div class="highlights-label">本期看点</div>
              <ul>
                <li v-for="(item, idx) in latest.highlights" :key="idx">
                  {{ item }}
                </li>
              </ul>
            </div>

            <div class="spotlight-footer">
              <div class="card-tags">
                <span v-for="t in latest.tags.slice(0, 3)" :key="t" class="mag-tag">
                  {{ t }}
                </span>
              </div>
              <span class="spotlight-cta">进入本期阅读 →</span>
            </div>
          </div>
        </a>
      </div>
    </section>

    <!-- 2. 近期周刊（精选 6 期，不无限堆积） -->
    <section class="home-section">
      <div class="home-shell">
        <div class="section-head">
          <div>
            <p class="section-kicker">RECENT ISSUES</p>
            <h2 class="section-title">近期周刊</h2>
          </div>
          <a :href="withBase('/issues/')" class="section-more">
            查看全部 {{ posts.length }} 期归档 <span aria-hidden="true">→</span>
          </a>
        </div>

        <div class="mag-grid">
          <a
            v-for="post in recentIssues"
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

        <div class="section-bottom-action">
          <a :href="withBase('/issues/')" class="btn-archive-all">
            浏览全部 {{ posts.length }} 期往期归档（支持标签筛选与目录视图）
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 3. 按方向快速浏览 + 投稿共建栏 -->
    <section class="home-section home-section-muted">
      <div class="home-shell home-bottom-grid">
        <div class="topics-panel">
          <p class="section-kicker">EXPLORE BY TOPIC</p>
          <h2 class="section-title">按技术方向浏览</h2>
          <p class="panel-desc">
            点击任意主题标签，直接跳转到归档页查看对应期次与专题内容。
          </p>
          <div class="topic-cloud">
            <a
              v-for="topic in topTopics"
              :key="topic.name"
              :href="withBase(`/issues/?tag=${encodeURIComponent(topic.name)}`)"
              class="topic-chip"
            >
              <span>{{ topic.name }}</span>
              <span class="topic-count">{{ topic.count }}</span>
            </a>
          </div>
        </div>

        <div class="contribute-panel">
          <p class="section-kicker">CONTRIBUTE</p>
          <h2 class="section-title">发现好论文、好项目？</h2>
          <p class="panel-desc">
            周刊由团队每周共同策展维护，支持通过 GitHub Issue 表单提交公开链接、核心亮点与团队参考建议。每周六 15:00 截稿，审核后收录进下周周刊。
          </p>
          <div class="contribute-actions">
            <a
              :href="SUBMISSION_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              提交一条推荐 ↗
            </a>
            <a :href="withBase('/issues/')" class="btn-secondary">
              按目录检索历史
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
