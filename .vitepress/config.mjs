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
const SUBMISSION_URL =
  'https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml'

const CARD_META = {
  insight: { label: '行业洞察' },
  tutorial: { label: '精选教程' },
  opensource: { label: '开源案例' },
  practice: { label: '工程实战' },
  review: { label: '硬件测评' },
  lounge: { label: '极客茶水间' },
  paper: { label: '顶会前沿' },
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function detectSourceBadge(url) {
  if (!url) return ''
  try {
    const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase()
    if (host === 'github.com') return 'GitHub'
    if (host === 'arxiv.org') return 'arXiv'
    if (host === 'bilibili.com' || host === 'b23.tv') return 'B站视频'
    if (host === 'mp.weixin.qq.com') return '公众号'
    if (host.includes('nvidia.')) return 'NVIDIA'
    if (host === 'huggingface.co') return 'Hugging Face'
    if (host.endsWith('.github.io')) return '项目主页'
    if (host === 'youtube.com' || host === 'youtu.be') return 'YouTube'
    if (host.includes('zhihu.com')) return '知乎'
    if (host.includes('agibot.com')) return 'AGIBOT'
    if (host.includes('x2robot.com')) return 'X2Robot'
    if (host.includes('einsia.ai')) return '项目主页'
    if (host.includes('sina.com.cn')) return '行业报道'
    if (host.includes('qq.com')) return '行业报道'
    if (host.includes('163.com')) return '行业报道'
    if (host.includes('leiphone.com')) return '雷峰网'
    if (host.includes('36kr.com')) return '36氪'
    return host
  } catch {
    return ''
  }
}

function extractLinksFromInline(inlineToken) {
  const links = []
  const children = inlineToken?.children || []
  for (let i = 0; i < children.length; i++) {
    const child = children[i]
    if (child.type === 'link_open') {
      const href = child.attrGet('href') || ''
      let text = ''
      for (let j = i + 1; j < children.length && children[j].type !== 'link_close'; j++) {
        if (children[j].type === 'text' || children[j].type === 'code_inline') {
          text += children[j].content
        }
      }
      if (href) {
        links.push({ href, text: text.trim() })
      }
    }
  }
  return links
}

function getFirstImageToken(inlineToken) {
  const children = inlineToken?.children || []
  const meaningful = children.filter(
    (c) => !(c.type === 'text' && c.content.trim() === '') && c.type !== 'softbreak',
  )
  if (meaningful.length === 1 && meaningful[0].type === 'image') {
    return meaningful[0]
  }
  return null
}

function getLeadingStrongText(inlineToken) {
  const children = inlineToken?.children || []
  for (let i = 0; i < children.length; i++) {
    if (children[i].type === 'text' && children[i].content.trim() === '') continue
    if (children[i].type === 'strong_open') {
      let text = ''
      for (let j = i + 1; j < children.length && children[j].type !== 'strong_close'; j++) {
        text += children[j].content || ''
      }
      return text.trim()
    }
    break
  }
  return ''
}

function enhanceWeeklyCards(md) {
  // 给普通 Markdown 图片补齐原生懒加载和异步解码，保持 VitePress 原有 base 重写逻辑
  const defaultImageRule =
    md.renderer.rules.image ||
    ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))

  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    if (!token.attrGet('loading')) token.attrSet('loading', 'lazy')
    if (!token.attrGet('decoding')) token.attrSet('decoding', 'async')
    return defaultImageRule(tokens, idx, options, env, self)
  }

  md.core.ruler.after('inline', 'enhance_weekly_cards', (state) => {
    const tokens = state.tokens
    const out = []

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i]
      if (token.type !== 'container_card_open') {
        out.push(token)
        continue
      }

      // 找到对应的 container_card_close
      let closeIdx = i + 1
      let depth = 1
      while (closeIdx < tokens.length && depth > 0) {
        if (tokens[closeIdx].type === 'container_card_open') depth++
        else if (tokens[closeIdx].type === 'container_card_close') depth--
        if (depth > 0) closeIdx++
      }

      const rawKind = token.info.trim().split(/\s+/)[1] || ''
      const kind = CARD_KIND_RE.test(rawKind) ? rawKind : ''
      const meta = CARD_META[kind] || { label: '精选条目' }
      const inner = tokens.slice(i + 1, closeIdx)

      let primaryLink = null
      let extraLinks = []
      const mediaBlocks = []
      const mainTokens = []

      for (let j = 0; j < inner.length; j++) {
        const t = inner[j]

        // 抓取 h3 中的主链接与附加链接（如拆解视频）
        if (t.type === 'heading_open' && t.tag === 'h3' && inner[j + 1]?.type === 'inline') {
          const links = extractLinksFromInline(inner[j + 1])
          if (links.length > 0 && !primaryLink) {
            primaryLink = links[0]
            extraLinks = links.slice(1)
          }
          mainTokens.push(t)
          continue
        }

        // 检测独立图片段落，将其抽离到右侧图文区域
        if (
          t.type === 'paragraph_open' &&
          inner[j + 1]?.type === 'inline' &&
          inner[j + 2]?.type === 'paragraph_close'
        ) {
          const imgToken = getFirstImageToken(inner[j + 1])
          if (imgToken) {
            const caption = imgToken.content || imgToken.attrGet('alt') || ''
            mediaBlocks.push({
              inlineToken: inner[j + 1],
              caption,
            })
            j += 2
            continue
          }
        }

        // 识别列表项里的「核心亮点 / 团队参考 / 载体」并赋予语义样式类
        if (t.type === 'list_item_open') {
          let label = ''
          for (let k = j + 1; k < Math.min(j + 5, inner.length); k++) {
            if (inner[k].type === 'inline') {
              label = getLeadingStrongText(inner[k])
              break
            }
            if (inner[k].type === 'list_item_close') break
          }
          if (label.startsWith('团队参考')) {
            t.attrJoin('class', 'card-team-ref')
          } else if (label.startsWith('核心亮点') || label.startsWith('核心创新')) {
            t.attrJoin('class', 'card-highlight')
          } else if (label.startsWith('载体')) {
            t.attrJoin('class', 'card-carrier')
          }
        }

        mainTokens.push(t)
      }

      const hasMedia = mediaBlocks.length > 0
      const sourceBadge = primaryLink ? detectSourceBadge(primaryLink.href) : ''

      // 替换外层打开标签，注入完整杂志化结构
      const openHtml = new state.Token('html_block', '', 0)
      openHtml.content =
        `<article class="news-card${kind ? ` card-${kind}` : ''}${hasMedia ? ' has-media' : ''}" data-kind="${kind}">\n` +
        `<div class="card-eyebrow">` +
        `<span class="card-kind-pill">${escapeHtml(meta.label)}</span>` +
        (sourceBadge ? `<span class="card-source-pill">${escapeHtml(sourceBadge)}</span>` : '') +
        `</div>\n` +
        `<div class="card-layout">\n` +
        `<div class="card-main">\n`

      out.push(openHtml)
      out.push(...mainTokens)

      const closeMainHtml = new state.Token('html_block', '', 0)
      closeMainHtml.content = `</div>\n`
      out.push(closeMainHtml)

      if (hasMedia) {
        const media = mediaBlocks[0]
        const figOpen = new state.Token('html_block', '', 0)
        figOpen.content = `<figure class="card-media"><div class="card-media-frame">`
        out.push(figOpen)
        out.push(media.inlineToken)
        const figClose = new state.Token('html_block', '', 0)
        figClose.content =
          `</div>` +
          (media.caption ? `<figcaption>${escapeHtml(media.caption)}</figcaption>` : '') +
          `</figure>\n`
        out.push(figClose)
      }

      let footerHtml = ''
      if (primaryLink) {
        const extraBtns = extraLinks
          .slice(0, 2)
          .map(
            (l) =>
              `<a class="card-cta card-cta-secondary" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.text || '相关链接')} ↗</a>`,
          )
          .join('')
        footerHtml =
          `<div class="card-footer">` +
          `<a class="card-cta" href="${escapeHtml(primaryLink.href)}" target="_blank" rel="noopener noreferrer">阅读原文 ↗</a>` +
          extraBtns +
          `</div>\n`
      }

      const closeHtml = new state.Token('html_block', '', 0)
      closeHtml.content = `</div>\n${footerHtml}</article>\n`
      out.push(closeHtml)

      i = closeIdx
    }

    state.tokens = out
  })
}

export default defineConfig({
  // 网站标题/描述
  title: '具身智能周刊',
  description: 'Embodied AI Weekly — 追踪具身智能、人形机器人、灵巧操作与自主导航的前沿进展',
  lang: 'zh-CN',
  lastUpdated: true,

  // 支持明暗切换，默认现代科技杂志风浅色模式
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
      { text: '最新一期', link: '/issues/issue-53' },
      { text: '往期归档', link: '/issues/' },
      {
        text: '我要投稿',
        link: SUBMISSION_URL,
        target: '_blank',
        rel: 'noopener noreferrer',
      },
    ],

    // 侧边栏（仅在往期归档与单期阅读页展示，保持首页全宽杂志布局）
    sidebar: {
      '/issues/': [
        {
          text: '导航',
          items: [
            { text: '首页', link: '/' },
            { text: '往期归档', link: '/issues/' },
          ],
        },
        {
          text: '2026 年',
          items: [
            { text: '第 53 期', link: '/issues/issue-53' },
            { text: '第 52 期', link: '/issues/issue-52' },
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
    },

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
      md.use(container, 'card', {
        render(tokens, idx) {
          const token = tokens[idx]
          if (token.nesting === 1) {
            const kind = token.info.trim().split(/\s+/)[1]
            const modifier = kind && CARD_KIND_RE.test(kind) ? ` card-${kind}` : ''
            return `<article class="news-card${modifier}">\n`
          }
          return '</article>\n'
        },
      })

      enhanceWeeklyCards(md)
    },
  },
})
