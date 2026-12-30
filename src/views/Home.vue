<template>
  <div class="shell home">
    <section class="hero">
      <div class="hero-copy">
        <p class="kicker">KUROMI / DEVELOPER NOTES</p>
        <h1>Kuromi 的<span>技术笔记</span></h1>
        <p class="hero-description">写 Vue、TypeScript 和前端工程化，也记录 Node.js、容器与算法里的具体问题。尽量把原理讲清楚，把代码和验证方法留下来。</p>
        <div class="hero-actions">
          <router-link class="button button-primary" :to="{ name: 'Articles' }">浏览文章 <span aria-hidden="true">→</span></router-link>
          <router-link class="button button-secondary" :to="{ name: 'About' }">关于博客</router-link>
        </div>
      </div>
      <div class="editor" aria-hidden="true">
        <div class="editor-top">
          <span class="editor-dots"><i></i><i></i><i></i></span>
          <span class="editor-file">notes.config.ts</span>
          <span class="editor-format">TS</span>
        </div>
        <div class="editor-body">
          <div><span class="ln">01</span><span class="code-keyword">const</span> notes = {</div>
          <div><span class="ln">02</span><span class="indent">topics: [</span><span class="code-string">'Vue'</span>, <span class="code-string">'TypeScript'</span>],</div>
          <div><span class="ln">03</span><span class="indent">includeExamples: </span><span class="code-keyword">true</span>,</div>
          <div><span class="ln">04</span><span class="indent">verifyBeforePublish: </span><span class="code-keyword">true</span>,</div>
          <div><span class="ln">05</span>} <span class="code-keyword">as const</span></div>
        </div>
        <div class="editor-bottom"><span class="prompt" aria-hidden="true">&gt;_</span><span>从一个问题开始。</span></div>
      </div>
    </section>

    <div class="home-grid">
      <div class="feed">
        <section v-if="featured" aria-labelledby="featured-heading">
          <div class="section-top">
            <div><p class="kicker">01 / FEATURED</p><h2 id="featured-heading">精选笔记</h2></div>
          </div>
          <router-link class="featured-card" :to="articleLink(featured)" aria-labelledby="featured-title">
            <div class="post-meta"><span class="post-topic">{{ featured.category }}</span><time :datetime="articleDate(featured)">{{ articleDate(featured) }}</time><span>约 {{ estimateReadingMinutes(featured.content) }} 分钟</span></div>
            <h3 id="featured-title">{{ featured.title }}</h3>
            <p>{{ featured.summary }}</p>
            <div class="featured-foot">
              <ul class="tags" aria-label="标签"><li v-for="tag in featured.tags" :key="tag" class="tag">{{ tag }}</li></ul>
              <span class="feature-arrow" aria-hidden="true">↗</span>
            </div>
          </router-link>
        </section>

        <section class="recent" aria-labelledby="recent-heading">
          <div class="section-top">
            <div><p class="kicker">02 / RECENT</p><h2 id="recent-heading">最近更新</h2></div>
            <router-link class="text-link" :to="{ name: 'Articles' }">全部文章 <span aria-hidden="true">→</span></router-link>
          </div>
          <ul v-if="recentArticles.length" class="post-list">
            <li v-for="post in recentArticles" :key="post.id" class="post-row recent-row">
              <div class="post-meta"><span class="post-topic">{{ post.category }}</span><time :datetime="articleDate(post)">{{ articleDate(post) }}</time><span>约 {{ estimateReadingMinutes(post.content) }} 分钟</span></div>
              <h3><router-link class="post-title" :to="articleLink(post)">{{ post.title }}</router-link></h3>
              <p class="post-description">{{ post.summary }}</p>
            </li>
          </ul>
          <p v-else class="post-description">暂时没有更多文章。</p>
        </section>
      </div>

      <aside class="sidebar" aria-label="博客索引与统计">
        <section class="sidebar-card" aria-labelledby="topics-heading">
          <p class="kicker">TOPICS</p>
          <h2 id="topics-heading">按主题浏览</h2>
          <ul class="topic-list">
            <li v-for="topic in topics" :key="topic.name">
              <router-link :to="{ name: 'Articles', query: { topic: topic.name } }" :aria-label="`${topic.name}，${topic.count} 篇文章`">
                <div><span class="topic-name">{{ topic.name }}</span><p v-if="topic.description">{{ topic.description }}</p></div>
                <span class="topic-count" aria-hidden="true">{{ topic.count }}</span>
              </router-link>
            </li>
          </ul>
        </section>
        <section class="sidebar-card" aria-labelledby="stats-heading">
          <p class="kicker">SITE STATS</p>
          <h2 id="stats-heading">站点统计</h2>
          <dl class="stats">
            <div v-for="stat in stats" :key="stat.label"><dt>{{ stat.label }}</dt><dd>{{ stat.value }}</dd></div>
          </dl>
          <p class="stats-note" role="status">{{ statsHint }}</p>
        </section>
      </aside>
    </div>
  </div>
</template>

<script>
import { articleDate, articleLink, estimateReadingMinutes, featuredArticle, publishedArticles, publishedArticleCount, topics } from '../articleCatalog'
import { analytics, displayCount } from '../analytics'

const statsHints = {
  disabled: '浏览量统计尚未启用。',
  loading: '正在读取浏览量…',
  unavailable: '暂时无法读取浏览量。',
  ready: '浏览量按页面访问次数累计。',
}

export default {
  name: 'Home',
  data() {
    return {
      featured: featuredArticle,
      recentArticles: publishedArticles.filter(post => post.id !== featuredArticle?.id).slice(0, 5),
      topics,
    }
  },
  computed: {
    stats() {
      const ready = analytics.status === 'ready'
      return [
        { label: '已发布文章', value: displayCount(publishedArticleCount) },
        { label: '全站浏览量', value: displayCount(ready ? analytics.siteViews : null) },
        { label: '文章阅读量', value: displayCount(ready ? analytics.articleViews : null) },
      ]
    },
    statsHint() { return statsHints[analytics.status] },
  },
  methods: { articleDate, articleLink, estimateReadingMinutes },
}
</script>

<style scoped>
.hero { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); gap: clamp(24px, 6vw, 85px); align-items: center; padding: clamp(42px, 7vw, 86px) 0 clamp(38px, 6vw, 70px); border-bottom: 1px solid var(--line); }
.hero h1 { margin: 12px 0 20px; font-size: clamp(42px, 5.6vw, 72px); line-height: 1.1; letter-spacing: -.055em; }
.hero h1 span { display: block; color: var(--brand); }
.hero-description { max-width: 450px; color: var(--text); font-size: 16px; line-height: 1.88; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 11px; margin-top: 25px; }
.editor { min-width: 0; overflow: hidden; border: 1px solid var(--panel-line); border-radius: 15px; background: var(--panel); box-shadow: var(--shadow); color: var(--panel-ink); font-family: var(--mono); }
.editor-top { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center; min-height: 42px; padding: 0 17px; border-bottom: 1px solid var(--panel-line); background: var(--panel-soft); }
.editor-dots { display: flex; gap: 6px; }
.editor-dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--panel-muted); opacity: .62; }
.editor-dots i:first-child { background: var(--panel-accent); opacity: .95; }
.editor-file { color: var(--panel-muted); font-size: 12px; }
.editor-format { justify-self: end; color: var(--panel-accent); font-size: 11px; }
.editor-body { padding: 20px 13px 20px 19px; overflow: auto; font-size: clamp(10px, 1.25vw, 14px); line-height: 2.17; white-space: nowrap; }
.ln { display: inline-block; min-width: 2.8em; color: var(--panel-muted); opacity: .72; font-size: .9em; }
.indent { padding-left: 1.15em; }
.code-keyword { color: var(--code-keyword); }
.code-string { color: var(--code-string); }
.editor-bottom { display: flex; align-items: center; gap: 9px; padding: 11px 18px; border-top: 1px solid var(--panel-line); color: var(--panel-muted); font: 12px/1.5 var(--mono); }
.prompt { color: var(--panel-accent); }
.home-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(235px, 298px); gap: clamp(22px, 4.2vw, 56px); padding: 32px 0 8px; }
.recent { margin-top: 32px; }
.featured-card { display: block; padding: clamp(19px, 3.4vw, 32px); border: 1px solid var(--line); border-left: 3px solid var(--focus); border-radius: 12px; background: linear-gradient(130deg, var(--brand-soft), var(--surface) 70%); text-decoration: none; }
.featured-card:hover { border-color: var(--focus); }
.featured-card h3 { margin: 13px 0 8px; font-size: clamp(21px, 3.2vw, 29px); line-height: 1.35; letter-spacing: -.018em; }
.featured-card:hover h3 { color: var(--brand); }
.featured-card p { color: var(--text); font-size: 14px; line-height: 1.8; }
.featured-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 16px; }
.feature-arrow { color: var(--brand); font: 700 24px/1 var(--mono); }
.recent-row h3 { margin: 7px 0 4px; font-size: 18px; line-height: 1.45; }
.sidebar { display: grid; align-content: start; gap: 18px; }
.sidebar-card { padding: 19px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; }
.sidebar-card h2 { margin: 7px 0 11px; font-size: 18px; }
.topic-list { padding: 0; margin: 0; list-style: none; }
.topic-list li + li, .stats > div + div { border-top: 1px solid var(--line); }
.topic-list a { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 0; text-decoration: none; }
.topic-list a:hover .topic-name { color: var(--brand); text-decoration: underline; text-underline-offset: 3px; }
.topic-name { font-size: 14px; font-weight: 690; }
.topic-list p { margin-top: 3px; color: var(--muted); font-size: 12px; }
.topic-count { min-width: 24px; padding: 4px; text-align: center; background: var(--subtle); color: var(--muted); border-radius: 5px; font: 12px var(--mono); }
.stats { margin: 0; }
.stats > div { display: flex; justify-content: space-between; gap: 10px; padding: 9px 0; }
.stats dt { color: var(--muted); font-size: 13px; }
.stats dd { margin: 0; color: var(--ink); font: 600 14px var(--mono); overflow-wrap: anywhere; }
.stats-note { padding-top: 9px; color: var(--muted); font-size: 12px; line-height: 1.6; }
@media (max-width: 820px) {
  .hero { grid-template-columns: minmax(0, 1fr) minmax(0, .9fr); }
  .hero-description { font-size: 15px; }
  .home-grid { grid-template-columns: minmax(0, 1fr) minmax(205px, 245px); }
}
@media (max-width: 680px) {
  .hero, .home-grid { grid-template-columns: minmax(0, 1fr); }
  .hero { gap: 26px; }
  .hero h1 span { display: inline; margin-left: .15em; }
  .editor-body { font-size: clamp(11px, 3vw, 14px); }
  .home-grid { padding-top: 26px; }
  .sidebar { margin-top: 6px; }
}
</style>
