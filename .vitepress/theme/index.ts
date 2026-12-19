import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './style.css'
import WeeklyHome from './components/WeeklyHome.vue'
import IssuesArchive from './components/IssuesArchive.vue'

const theme: Theme = {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('WeeklyHome', WeeklyHome)
    app.component('IssuesArchive', IssuesArchive)
    // 兼容历史页面里可能存在的 <IssuesGrid /> 引用
    app.component('IssuesGrid', IssuesArchive)
  },
}

export default theme
