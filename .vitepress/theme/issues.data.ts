import { createContentLoader } from 'vitepress'

export interface WeeklyIssue {
  issueNumber: number | null
  title: string
  shortTitle: string
  date: string
  year: string
  description: string
  tags: string[]
  cover?: string
  url: string
  itemCount: number
  readingMinutes: number
  highlights: string[]
  categories: string[]
}

// 非法或缺失的日期统一按 0 处理，避免 NaN 参与比较导致排序结果不稳定
function toTimestamp(value: unknown): number {
  const time = new Date(value as string | number | Date).getTime()
  return Number.isNaN(time) ? 0 : time
}

function normalizeDate(value: unknown): string {
  if (!value) return ''
  const d = new Date(value as string | number | Date)
  if (Number.isNaN(d.getTime())) return String(value)
  return d.toISOString().slice(0, 10)
}

function parseIssueNumber(url: string, title: string): number | null {
  const fromUrl = url.match(/issue-(\d+)/i)
  if (fromUrl) return Number(fromUrl[1])
  const fromTitle = title.match(/第\s*(\d+)\s*期/)
  return fromTitle ? Number(fromTitle[1]) : null
}

function stripMarkdownHeading(raw: string): string {
  return raw
    .replace(/^###\s+/, '')
    .replace(/^\d+\.\s*/, '')
    .replace(/^\[[^\]]+\]\s*(?=\[)/, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/（\s*_?[^）]*_?\s*）\s*$/, '')
    .replace(/\*\*/g, '')
    .trim()
}

function extractBodyMetadata(src: string) {
  const body = src.replace(/^---[\s\S]*?---\s*/, '')
  const cardMatches = [...body.matchAll(/^:::\s*card(?:\s+([a-z0-9-]+))?/gm)]
  const itemCount = cardMatches.length
  const categories = Array.from(
    new Set(cardMatches.map((m) => m[1]).filter(Boolean) as string[]),
  )

  const headings = [...body.matchAll(/^###\s+.+$/gm)]
    .map((m) => stripMarkdownHeading(m[0]))
    .filter(Boolean)
    .slice(0, 3)

  const plainText = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*`:::_\-]/g, '')
    .replace(/\s+/g, '')
  const readingMinutes = Math.max(3, Math.round(plainText.length / 420))

  return { itemCount, categories, highlights: headings, readingMinutes }
}

function makeShortTitle(title: string, issueNumber: number | null): string {
  const special = title.match(/（([^）]+)）/)
  if (issueNumber !== null && special) {
    return `第 ${issueNumber} 期 · ${special[1]}`
  }
  if (issueNumber !== null) {
    return `第 ${issueNumber} 期`
  }
  return title
}

declare const data: WeeklyIssue[]
export { data }

export default createContentLoader('issues/*.md', {
  includeSrc: true,
  transform(raw): WeeklyIssue[] {
    return raw
      .filter((p) => p.url !== '/issues/')
      .map((p) => {
        const title = String(p.frontmatter.title || '')
        const date = normalizeDate(p.frontmatter.date)
        const year = date ? date.slice(0, 4) : '其他'
        const issueNumber = parseIssueNumber(p.url, title)
        const meta = extractBodyMetadata(p.src || '')

        return {
          issueNumber,
          title,
          shortTitle: makeShortTitle(title, issueNumber),
          date,
          year,
          description: String(p.frontmatter.description || ''),
          tags: Array.isArray(p.frontmatter.tags) ? p.frontmatter.tags : [],
          cover: p.frontmatter.cover ? String(p.frontmatter.cover) : undefined,
          url: p.url,
          itemCount: meta.itemCount,
          readingMinutes: meta.readingMinutes,
          highlights: meta.highlights,
          categories: meta.categories,
        }
      })
      .sort(
        (a, b) =>
          toTimestamp(b.date) - toTimestamp(a.date) || b.url.localeCompare(a.url),
      )
  },
})
