<template>
  <div class="shell archive">
    <header class="archive-heading">
      <p class="kicker">ARTICLE INDEX</p>
      <h1>文章索引</h1>
      <p>按关键词、主题或标签查找技术笔记。</p>
    </header>

    <section class="filter-panel" aria-label="查找文章">
      <form class="search-form" role="search" @submit.prevent="applySearch">
        <label class="sr-only" for="post-search">搜索标题、摘要或标签</label>
        <div class="search-input">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.2"/><path d="m15.5 15.5 4 4" stroke-linecap="round"/></svg>
          <input id="post-search" v-model="searchInput" type="search" maxlength="100" placeholder="搜索标题、摘要或标签…" />
        </div>
        <button class="button button-primary" type="submit">搜索</button>
      </form>
      <div class="topic-filter" aria-label="主题过滤">
        <button type="button" class="filter-chip" :aria-pressed="!selectedTopic" @click="applyFilters({ topic: null })">全部主题</button>
        <button v-for="topic in topics" :key="topic.name" type="button" class="filter-chip" :aria-pressed="selectedTopic === topic.name" @click="applyFilters({ topic: topic.name })">{{ topic.name }}</button>
      </div>
    </section>

    <section class="results" aria-labelledby="results-heading">
      <div class="results-bar">
        <div class="results-summary">
          <h2 id="results-heading">文章</h2>
          <p class="results-count" role="status">{{ filteredPosts.length }} 篇</p>
        </div>
        <label class="sort-control"><span>排序</span><select :value="order" @change="applyFilters({ sort: $event.target.value })"><option value="recent">最近更新</option><option value="oldest">最早更新</option></select></label>
      </div>
      <div v-if="activeTag || keyword" class="active-filters">
        <button v-if="keyword" type="button" class="filter-chip selected" @click="clearSearch">关键词：{{ keyword }} <span aria-hidden="true">×</span><span class="sr-only">，清除关键词</span></button>
        <button v-if="activeTag" type="button" class="filter-chip selected" @click="applyFilters({ tag: null })">标签：{{ activeTag }} <span aria-hidden="true">×</span><span class="sr-only">，清除标签</span></button>
      </div>
      <ul v-if="filteredPosts.length" class="post-list archive-list">
        <li v-for="post in filteredPosts" :key="post.id" class="post-row archive-row">
          <div class="post-meta">
            <span class="post-topic">{{ post.category }}</span>
            <time :datetime="articleDate(post)">{{ articleDate(post) }}</time>
            <span>约 {{ estimateReadingMinutes(post.content) }} 分钟</span>
            <span class="post-views">{{ readingCount(post.id) }} 次阅读</span>
          </div>
          <h3><router-link class="post-title" :to="articleLink(post)">{{ post.title }}</router-link></h3>
          <p class="post-description">{{ post.summary }}</p>
          <ul v-if="post.tags?.length" class="tags archive-tags" aria-label="文章标签">
            <li v-for="tag in post.tags" :key="tag"><button class="tag tag-link" type="button" :aria-pressed="activeTag === tag" @click="applyFilters({ tag: activeTag === tag ? null : tag })">{{ tag }}</button></li>
          </ul>
        </li>
      </ul>
      <div v-else class="empty-panel archive-empty">
        <h3>没有找到匹配的文章</h3>
        <p>试试缩短关键词，或换一个主题。</p>
        <button type="button" class="button button-secondary" @click="clearFilters">清除筛选</button>
      </div>
    </section>
  </div>
</template>

<script>
import { articleDate, articleLink, estimateReadingMinutes, publishedArticles, topics } from '../articleCatalog'
import { articleViewCount, displayCount } from '../analytics'

function queryText(value) {
  return typeof value === 'string' ? value.trim().slice(0, 100) : ''
}

export default {
  name: 'Articles',
  data() { return { searchInput: '', topics } },
  computed: {
    keyword() { return queryText(this.$route.query.q) },
    selectedTopic() { return topics.find(topic => topic.name === this.$route.query.topic)?.name || null },
    activeTag() { return queryText(this.$route.query.tag) || null },
    order() { return this.$route.query.sort === 'oldest' ? 'oldest' : 'recent' },
    filteredPosts() {
      const terms = this.keyword.toLowerCase().split(/\s+/).filter(Boolean)
      const posts = publishedArticles.filter(post => {
        if (this.selectedTopic && post.category !== this.selectedTopic) return false
        if (this.activeTag && !post.tags?.includes(this.activeTag)) return false
        const haystack = [post.title, post.summary, post.category, ...(post.tags || [])].join(' ').toLowerCase()
        return terms.every(term => haystack.includes(term))
      })
      return this.order === 'oldest' ? posts.reverse() : posts
    },
  },
  watch: {
    keyword: { immediate: true, handler(value) { this.searchInput = value } },
  },
  methods: {
    articleDate,
    articleLink,
    estimateReadingMinutes,
    readingCount(id) { return displayCount(articleViewCount(id)) },
    applyFilters(changes) {
      const next = { q: this.keyword, topic: this.selectedTopic, tag: this.activeTag, sort: this.order, ...changes }
      const query = {}
      if (next.q) query.q = next.q
      if (next.topic) query.topic = next.topic
      if (next.tag) query.tag = next.tag
      if (next.sort === 'oldest') query.sort = 'oldest'
      return this.$router.push({ name: 'Articles', query })
    },
    applySearch() { this.searchInput = queryText(this.searchInput); return this.applyFilters({ q: this.searchInput }) },
    clearSearch() { this.searchInput = ''; return this.applyFilters({ q: null }) },
    clearFilters() { this.searchInput = ''; return this.$router.push({ name: 'Articles' }) },
  },
}
</script>

<style scoped>
.archive { max-width: 922px; padding-top: clamp(30px, 6vw, 63px); }
.archive-heading h1 { margin: 9px 0 11px; font-size: clamp(34px, 6vw, 53px); line-height: 1.16; letter-spacing: -.035em; }
.archive-heading > p:last-child { color: var(--text); line-height: 1.7; }
.filter-panel { margin-top: 25px; padding: clamp(13px, 3vw, 22px); border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.search-form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 9px; }
.search-input { min-width: 0; position: relative; }
.search-input svg { position: absolute; inset: 12px auto auto 12px; width: 18px; height: 18px; color: var(--muted); pointer-events: none; }
.search-input input, .sort-control select { width: 100%; min-height: 42px; border: 1px solid var(--control-line); border-radius: 8px; background: var(--page); color: var(--ink); font-size: 14px; }
.search-input input { padding: 8px 12px 8px 39px; }
.search-input input::placeholder { color: var(--muted); }
.topic-filter, .active-filters { display: flex; flex-wrap: wrap; gap: 7px; }
.topic-filter { margin-top: 14px; }
.filter-chip { min-height: 31px; max-width: 100%; padding: 4px 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--surface); color: var(--text); font-size: 13px; overflow-wrap: anywhere; cursor: pointer; }
.filter-chip:hover, .filter-chip.selected, .filter-chip[aria-pressed='true'] { color: var(--brand); background: var(--brand-soft); }
.filter-chip[aria-pressed='true'] { border-color: var(--focus); font-weight: 650; }
.results { margin-top: 23px; }
.results-bar, .results-summary, .sort-control { display: flex; align-items: center; gap: 9px; }
.results-bar { justify-content: space-between; padding-bottom: 11px; border-bottom: 1px solid var(--line); }
.results-summary h2 { font-size: 21px; }
.results-count, .sort-control { color: var(--muted); font-size: 13px; }
.sort-control select { width: auto; min-height: 36px; padding: 5px 8px; font-family: inherit; }
.active-filters { margin-top: 12px; }
.archive-row { padding: 19px 0; }
.archive-row h3 { margin: 7px 0 6px; font-size: clamp(18px, 3vw, 22px); line-height: 1.42; }
.archive-tags { margin-top: 11px; }
.tag-link { display: inline-block; border: 1px solid transparent; cursor: pointer; }
.tag-link:hover, .tag-link[aria-pressed='true'] { color: var(--brand); background: var(--brand-soft); border-color: var(--line); }
.archive-empty { margin-top: 16px; }
.archive-empty h3 { margin-bottom: 9px; }
@media (max-width: 500px) {
  .archive-row { padding-block: 17px; }
  .results-summary h2 { font-size: 19px; }
}
</style>
