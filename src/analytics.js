/* eslint-env browser */
import { reactive, readonly } from 'vue'
import { findArticle, isPublished } from './articleCatalog'

const isDevelopment = process.env.NODE_ENV === 'development'
// Vue CLI only injects VUE_APP_* keys that are present at build time.
const analyticsUrl = process.env.VUE_APP_ANALYTICS_URL || ''
const configuredUrl = analyticsUrl.trim() || (isDevelopment ? 'http://127.0.0.1:8787' : '')
const localHosts = new Set(['localhost', '127.0.0.1', '[::1]'])
const simplePages = new Map([
  ['Home', 'home'],
  ['Articles', 'articles'],
  ['About', 'about'],
  ['Contact', 'contact'],
])
const numbers = new Intl.NumberFormat('zh-CN')

function resolveEndpoint() {
  if (!configuredUrl) return null
  try {
    const url = new URL(configuredUrl)
    const localHttp = isDevelopment && url.protocol === 'http:' && localHosts.has(url.hostname)
    if (!(url.protocol === 'https:' || localHttp)
      || url.username || url.password || url.pathname !== '/' || url.search || url.hash) return null
    return new URL('/v1/views', url).href
  } catch {
    return null
  }
}

const endpoint = resolveEndpoint()
const state = reactive({
  status: endpoint ? 'loading' : configuredUrl ? 'unavailable' : 'disabled',
  siteViews: null,
  articleViews: null,
  byArticle: {},
})
export const analytics = readonly(state)

export function displayCount(value) {
  return Number.isSafeInteger(value) && value >= 0 ? numbers.format(value) : '—'
}

export function articleViewCount(id) {
  return state.status === 'ready' ? state.byArticle[id] ?? 0 : null
}

function pageKey(route) {
  if (route.name === 'ArticleDetail') {
    const article = findArticle(route.params.id)
    return isPublished(article) ? `article:${article.id}` : null
  }
  return simplePages.get(route.name)
}

function validCount(value) {
  return Number.isSafeInteger(value) && value >= 0
}

function validateSnapshot(data) {
  if (!data || !validCount(data.siteViews) || !validCount(data.articleViews)
    || data.articleViews > data.siteViews || !data.byArticle
    || typeof data.byArticle !== 'object' || Array.isArray(data.byArticle)) return false

  const entries = Object.entries(data.byArticle)
  return entries.every(([key, value]) => /^\d+$/.test(key) && validCount(value))
    && entries.reduce((total, [, count]) => total + count, 0) === data.articleViews
}

let latestRequest = 0

async function recordView(page) {
  const requestId = ++latestRequest
  if (state.status !== 'ready') state.status = 'loading'
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 4500)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page }),
      signal: controller.signal,
    })
    if (!response.ok) throw new Error('Analytics request failed.')
    const data = await response.json()
    if (!validateSnapshot(data)) throw new Error('Invalid analytics response.')
    // Overlapping navigations can return snapshots out of order.
    if (state.siteViews === null || data.siteViews >= state.siteViews) {
      state.siteViews = data.siteViews
      state.articleViews = data.articleViews
      state.byArticle = data.byArticle
    }
    if (requestId === latestRequest) state.status = 'ready'
  } catch {
    if (requestId === latestRequest) state.status = 'unavailable'
  } finally {
    window.clearTimeout(timeout)
  }
}

export function attachAnalytics(router) {
  if (!endpoint) return
  router.afterEach((to, from, failure) => {
    if (failure) return
    const page = pageKey(to)
    if (page && page !== pageKey(from)) void recordView(page)
  })
}
