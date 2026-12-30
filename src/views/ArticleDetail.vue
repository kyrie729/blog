<template>
  <div class="shell reading-page">
    <nav class="article-crumbs" aria-label="当前位置">
      <router-link :to="{ name: 'Articles' }" class="text-link"><span aria-hidden="true">←</span> 文章索引</router-link>
      <template v-if="article">
        <span class="crumb-separator" aria-hidden="true">/</span>
        <router-link class="text-link" :to="{ name: 'Articles', query: { topic: article.category } }">{{ article.category }}</router-link>
      </template>
    </nav>

    <article v-if="published" :key="article.id" aria-labelledby="article-title">
      <header class="article-heading">
        <p class="kicker">TECH NOTE / {{ String(article.id).padStart(2, '0') }}</p>
        <h1 id="article-title">{{ article.title }}</h1>
        <p class="article-summary">{{ article.summary }}</p>
        <div class="post-meta article-meta">
          <span>发布于 <time :datetime="article.date">{{ article.date }}</time></span>
          <span v-if="article.updatedAt && article.updatedAt !== article.date">更新于 <time :datetime="article.updatedAt">{{ article.updatedAt }}</time></span>
          <span>约 {{ readingMinutes }} 分钟</span>
          <span class="post-views">{{ readingCount }} 次阅读</span>
        </div>
        <ul v-if="article.tags?.length" class="tags article-tags" aria-label="文章标签">
          <li v-for="tag in article.tags" :key="tag">
            <router-link class="tag" :to="{ name: 'Articles', query: { tag } }">{{ tag }}</router-link>
          </li>
        </ul>
      </header>

      <div class="reading-grid">
        <nav class="article-toc" aria-label="文章目录">
          <p class="toc-heading">本文目录</p>
          <ol>
            <li v-for="section in article.content" :key="section.id">
              <router-link :to="sectionLink(section)" custom v-slot="{ href, navigate }">
                <a :href="href" :aria-current="$route.hash === '#' + section.id ? 'location' : null" @click="navigate">{{ section.title }}</a>
              </router-link>
            </li>
          </ol>
        </nav>

        <div class="article-body">
          <section v-for="section in article.content" :key="section.id" class="chapter" :aria-labelledby="section.id">
            <h2 :id="section.id" tabindex="-1">{{ section.title }}</h2>
            <template v-for="(block, index) in section.blocks" :key="index">
              <p v-if="block.type === 'p'" class="chapter-text">{{ block.text }}</p>
              <ul v-else-if="block.type === 'list'" class="chapter-list">
                <li v-for="(item, itemIndex) in block.items" :key="itemIndex">{{ item }}</li>
              </ul>
              <aside v-else-if="block.type === 'tip'" class="chapter-tip" aria-label="实践提示">
                <p><strong>实践提示</strong> {{ block.text }}</p>
              </aside>
              <figure v-else-if="block.type === 'code'" class="code-block">
                <figcaption class="code-bar">
                  <span class="code-caption"><span class="code-language">{{ block.language }}</span><span v-if="block.label">{{ block.label }}</span></span>
                  <button class="copy-button" type="button" :aria-label="`复制代码：${block.label || block.language}`" @click="copyCode(block.text, section.id, index)">复制</button>
                </figcaption>
                <pre tabindex="0" :aria-label="`${block.label || block.language} 代码`"><code>{{ block.text }}</code></pre>
                <p class="copy-status" role="status">{{ copyFeedback?.section === section.id && copyFeedback.index === index ? copyFeedback.message : '' }}</p>
              </figure>
            </template>
          </section>
        </div>
      </div>

      <footer class="reading-footer">
        <p class="kicker">KEEP READING</p>
        <h2>继续阅读</h2>
        <nav v-if="nearbyArticles.length" class="nearby-links" aria-label="相邻文章">
          <router-link v-for="item in nearbyArticles" :key="item.post.id" :to="articleLink(item.post)" class="nearby-link">
            <span>{{ item.label }}</span><strong>{{ item.post.title }}</strong>
          </router-link>
        </nav>
        <router-link class="text-link" :to="{ name: 'Articles' }">查看全部文章 <span aria-hidden="true">→</span></router-link>
      </footer>
    </article>

    <section v-else class="empty-panel">
      <p class="kicker">{{ article ? 'DRAFT' : 'NOT FOUND' }}</p>
      <h1>{{ article ? article.title : '未找到这篇文章' }}</h1>
      <p v-if="article">{{ article.summary }}</p>
      <p>{{ article ? '这篇文章还没有发布正文。' : '该链接可能已失效。你可以在文章索引查找其他技术笔记。' }}</p>
      <router-link class="button button-primary" :to="{ name: 'Articles' }">返回文章索引 <span aria-hidden="true">→</span></router-link>
    </section>
  </div>
</template>

<script>
/* eslint-env browser */
import { articleLink, estimateReadingMinutes, findArticle, isPublished, publishedArticles } from '../articleCatalog'
import { articleViewCount, displayCount } from '../analytics'

export default {
  name: 'ArticleDetail',
  data() { return { copyFeedback: null, copyRequest: 0 } },
  computed: {
    article() { return findArticle(this.$route.params.id) },
    published() { return isPublished(this.article) },
    readingCount() { return displayCount(articleViewCount(this.article?.id)) },
    readingMinutes() { return this.published ? estimateReadingMinutes(this.article.content) : null },
    nearbyArticles() {
      const index = publishedArticles.findIndex(post => post.id === this.article?.id)
      if (index < 0) return []
      return [
        { label: '← 上一篇', post: publishedArticles[index - 1] },
        { label: '下一篇 →', post: publishedArticles[index + 1] },
      ].filter(item => item.post)
    },
  },
  watch: {
    article() { this.copyFeedback = null; this.copyRequest += 1 },
  },
  methods: {
    articleLink,
    sectionLink(section) { return { ...articleLink(this.article), hash: `#${section.id}` } },
    async copyCode(text, section, index) {
      const request = ++this.copyRequest
      this.copyFeedback = null
      let message
      try {
        await navigator.clipboard.writeText(text)
        message = '已复制代码。'
      } catch {
        message = '无法访问剪贴板，请手动选择代码复制。'
      }
      if (request === this.copyRequest) this.copyFeedback = { section, index, message }
    },
  },
}
</script>

<style scoped>
.reading-page { max-width: 1050px; padding-top: clamp(24px, 4.6vw, 52px); }
.article-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-bottom: 19px; }
.crumb-separator { color: var(--muted); font: 13px var(--mono); }
.article-heading { padding-bottom: clamp(20px, 4vw, 29px); border-bottom: 1px solid var(--line); }
.article-heading h1 { margin: 10px 0 12px; font-size: clamp(29px, 5.2vw, 47px); line-height: 1.22; letter-spacing: -.033em; overflow-wrap: anywhere; }
.article-summary { max-width: 740px; color: var(--text); font-size: clamp(16px, 2.6vw, 19px); line-height: 1.75; }
.article-meta { margin-top: 15px; font-size: 13px; }
.article-tags { margin-top: 12px; }
.article-tags .tag { display: inline-block; text-decoration: none; }
.article-tags .tag:hover { color: var(--brand); background: var(--brand-soft); }
.reading-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(180px, 235px); align-items: start; gap: clamp(17px, 4.7vw, 52px); margin-top: 27px; }
.article-toc { position: sticky; top: calc(var(--header-height) + 24px); grid-column: 2; grid-row: 1; padding: 14px 15px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--surface); }
.toc-heading { margin-bottom: 9px; font-size: 14px; font-weight: 730; }
.article-toc ol { display: grid; gap: 2px; margin: 0; padding-left: 21px; color: var(--muted); font-size: 13px; line-height: 1.55; }
.article-toc a { display: block; padding: 5px 4px; border-radius: 4px; color: var(--text); text-decoration: none; overflow-wrap: anywhere; }
.article-toc a:hover, .article-toc a[aria-current='location'] { color: var(--brand); background: var(--brand-soft); }
.article-toc a[aria-current='location'] { font-weight: 670; }
.article-body { grid-column: 1; grid-row: 1; min-width: 0; color: var(--text); font-size: clamp(15px, 1.8vw, 17px); line-height: 1.85; overflow-wrap: anywhere; }
.chapter + .chapter { margin-top: clamp(26px, 5vw, 44px); }
.chapter h2 { scroll-margin-top: calc(var(--header-height) + 23px); margin: 0 0 13px; padding-bottom: 8px; border-bottom: 1px solid var(--line); color: var(--ink); font-size: clamp(21px, 3.1vw, 27px); line-height: 1.4; }
.chapter-text + .chapter-text, .chapter-text + .chapter-list, .chapter-list + .chapter-text { margin-top: 11px; }
.chapter-list { margin: 0; padding-left: 1.55em; }
.chapter-list li + li { margin-top: 5px; }
.chapter-list li::marker { color: var(--brand); }
.chapter-tip { margin-top: 15px; padding: 11px 14px; border-left: 3px solid var(--focus); border-radius: 4px 8px 8px 4px; background: var(--brand-soft); font-size: .93em; }
.chapter-tip strong { margin-right: 4px; color: var(--brand); }
.code-block { min-width: 0; margin: 16px 0; border: 1px solid var(--panel-line); border-radius: 10px; color: var(--code-ink); background: var(--code-bg); }
.code-bar { display: flex; align-items: center; justify-content: space-between; gap: 7px 12px; padding: 7px 10px 7px 13px; border-bottom: 1px solid var(--panel-line); border-radius: 9px 9px 0 0; background: var(--panel-soft); }
.code-caption { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 9px; color: var(--panel-muted); font: 12px/1.55 var(--mono); }
.code-language { color: var(--panel-accent); font-weight: 700; }
.copy-button { flex: 0 0 auto; min-height: 30px; padding: 3px 9px; border: 1px solid var(--panel-line); border-radius: 5px; color: var(--panel-ink); background: var(--panel); font-size: 12px; cursor: pointer; }
.copy-button:hover { color: var(--panel-accent); border-color: var(--panel-accent); }
.code-block pre { margin: 0; padding: 14px 15px; overflow-x: auto; white-space: pre; overflow-wrap: normal; border-radius: 0 0 9px 9px; }
.code-block pre:focus-visible { outline-offset: -3px; }
.code-block code { font: 13px/1.65 var(--mono); }
.copy-status { color: var(--panel-muted); font-size: 12px; }
.copy-status:not(:empty) { padding: 6px 14px; border-top: 1px solid var(--panel-line); }
.reading-footer { margin-top: 42px; padding-top: 20px; border-top: 1px solid var(--line); }
.reading-footer h2 { margin: 6px 0 12px; font-size: 22px; }
.nearby-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 10px; margin-bottom: 13px; }
.nearby-link { display: grid; align-content: start; gap: 5px; padding: 13px 15px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); text-decoration: none; }
.nearby-link span { color: var(--muted); font-size: 12px; }
.nearby-link strong { font-size: 15px; line-height: 1.55; }
.nearby-link:hover { border-color: var(--focus); color: var(--brand); }
@media (max-width: 720px) {
  .reading-grid { grid-template-columns: minmax(0, 1fr); gap: 19px; margin-top: 17px; }
  .article-toc, .article-body { grid-area: auto; }
  .article-toc { position: static; }
  .reading-footer { margin-top: 33px; }
}
</style>
