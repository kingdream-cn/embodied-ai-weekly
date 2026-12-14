import { defineConfig } from 'vitepress'
import container from 'markdown-it-container'

// GitHub Pages 项目站点部署在 owner.github.io/<repo>/ 下，页面与静态资源链接都需带仓库名前缀。
// CI 通过 BASE 注入仓库名；本地默认与远程仓库保持一致，部署到根路径时将 BASE 设为 '/'。
function normalizeBase(value) {
  const path = value.replace(/^\/+|\/+$/g, '')
  return path ? `/${path}/` : '/'
}

const base = normalizeBase(process.env.BASE || '/embodied-ai-weekly/')
const CARD_KIND_RE = /^[a-z][a-z0-9-]*$/

export default defineConfig({
  // 网站标题/描述
  title: '具身智能周刊',
  description: 'Embodied AI Weekly — 追踪具身智能、人形机器人、灵巧操作与自主导航的前沿进展',
  lang: 'zh-CN',
  lastUpdated: true,

  // 支持明暗切换，默认明色（钉钉白底蓝链），可切到暗色模式
  appearance: { initialValue: 'light' },

  // GitHub Pages 项目站点部署路径（owner.github.io/embodied-ai-weekly/）
  base,

  // 显式指定构建输出目录，与 GitHub Actions 上传路径保持一致
  outDir: 'dist',

  // 排除仓库说明和 Agent 指引，避免生成站点页面或搜索条目
  srcExclude: ['README.md', 'AGENTS.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#1677ff' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: '具身智能周刊' }],
    ['meta', { property: 'og:description', content: 'Embodied AI Weekly — 每周追踪具身智能前沿进展' }],
  ],

  // 导航栏
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '往期周刊', link: '/issues/' },
    ],

    // 侧边栏
    sidebar: [
      {
        text: '导航',
        items: [
          { text: '首页', link: '/' },
          { text: '往期周刊', link: '/issues/' },
        ],
      },
      {
        text: '2026 年',
        items: [
          { text: '第 51 期', link: '/issues/issue-51' },
          { text: '第 50 期', link: '/issues/issue-50' },
          { text: '第 49 期', link: '/issues/issue-49' },
          { text: '第 48 期', link: '/issues/issue-48' },
          { text: '第 47 期', link: '/issues/issue-47' },
          { text: '第 46 期', link: '/issues/issue-46' },
          { text: '第 45 期', link: '/issues/issue-45' },
          { text: '第 44 期 · 机器鸭专刊', link: '/issues/issue-44' },
          { text: '第 43 期', link: '/issues/issue-43' },
          { text: '第 42 期', link: '/issues/issue-42' },
          { text: '第 41 期', link: '/issues/issue-41' },
          { text: '第 40 期', link: '/issues/issue-40' },
          { text: '第 39 期', link: '/issues/issue-39' },
          { text: '第 38 期', link: '/issues/issue-38' },
          { text: '第 37 期', link: '/issues/issue-37' },
        ],
      },
    ],

    // 站内全文搜索（本地索引）
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询',
            footer: { selectText: '选择', navigateText: '切换' },
          },
        },
      },
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdatedText: '最近更新',
  },

  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },

    // 允许容器内的标题进入右侧大纲（周刊条目标题写在 ::: card 内）
    headers: { shouldAllowNested: true },

    config(md) {
      // 「要点卡片」自定义容器：::: key-points
      md.use(container, 'key-points', {
        render(tokens, idx) {
          const token = tokens[idx]
          if (token.nesting === 1) {
            return '<div class="key-points">\n'
          }
          return '</div>\n'
        },
      })

      // 周刊条目卡片容器：::: card [板块标识]
      // 板块标识（insight / tutorial / opensource / practice / review / lounge / paper）决定卡片配色，
      // 仅接受小写字母、数字与连字符，避免异常标识被直接拼进 class 属性
      md.use(container, 'card', {
        render(tokens, idx) {
          const token = tokens[idx]
          if (token.nesting === 1) {
            const kind = token.info.trim().split(/\s+/)[1]
            const modifier = kind && CARD_KIND_RE.test(kind) ? ` card-${kind}` : ''
            return `<div class="news-card${modifier}">\n`
          }
          return '</div>\n'
        },
      })
    },
  },
})