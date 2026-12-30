<template>
  <div class="shell about">
    <header class="about-hero">
      <div>
        <p class="kicker">ABOUT THIS BLOG</p>
        <h1>关于博客</h1>
        <p>这里是 Kuromi 的技术笔记。写前端开发中的判断和取舍，也记录在 Node.js、部署和算法里学到的方法。</p>
      </div>
      <div class="profile" aria-label="作者 Kuromi">
        <img :src="avatar" alt="Kuromi 的头像" width="68" height="68" />
        <div><p class="profile-name">Kuromi</p><p class="profile-caption">前端开发与技术写作</p></div>
      </div>
    </header>

    <div class="about-grid">
      <section class="about-card">
        <p class="kicker">01 / NOTES</p>
        <h2>这些文章怎么写</h2>
        <p>先说明遇到什么问题，再给出能看懂的代码，最后说明如何验证和哪些情况不适用。比起罗列 API，我更想记录为什么选一个做法，以及换了条件以后要怎么判断。</p>
        <router-link class="text-link" :to="{ name: 'Articles' }">查看文章索引 <span aria-hidden="true">→</span></router-link>
      </section>
      <section class="about-card">
        <p class="kicker">02 / TOPICS</p>
        <h2>目前写的主题</h2>
        <ul class="tags topic-tags">
          <li v-for="topic in topics" :key="topic.name"><router-link :to="{ name: 'Articles', query: { topic: topic.name } }" class="tag">{{ topic.name }}</router-link></li>
        </ul>
      </section>
      <section class="about-card about-stats">
        <p class="kicker">03 / SITE DATA</p>
        <h2>浏览量与隐私</h2>
        <p>浏览量是页面访问次数，不是独立访客数。启用统计时，博客的统计数据库只保存页面标识和累计次数，不记录访客 IP、不设置统计 Cookie，也不会请求定位。主题偏好只保存在当前浏览器。</p>
        <p>统计未启用或暂时不可用时，阅读量显示为「—」，不影响浏览文章。</p>
      </section>
    </div>
  </div>
</template>

<script>
import avatar from '../img/head.jpg'
import { topics } from '../articleCatalog'

export default {
  name: 'About',
  data() { return { avatar, topics } },
}
</script>

<style scoped>
.about { max-width: 960px; padding-top: clamp(32px, 6vw, 65px); }
.about-hero { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: clamp(24px, 8vw, 110px); padding-bottom: 27px; border-bottom: 1px solid var(--line); }
.about-hero h1 { margin: 10px 0; font-size: clamp(34px, 6vw, 54px); line-height: 1.14; letter-spacing: -.035em; }
.about-hero > div:first-child { grid-column: 2; grid-row: 1; justify-self: end; text-align: right; }
.about-hero > div:first-child > p:last-child { max-width: 550px; margin-left: auto; color: var(--text); line-height: 1.85; }
.profile { grid-column: 1; grid-row: 1; justify-self: start; display: flex; align-items: center; gap: 12px; padding: 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.profile img { flex: 0 0 68px; border-radius: 10px; border: 1px solid var(--line); background: var(--subtle); object-fit: cover; }
.profile-name { font-size: 17px; font-weight: 740; }
.profile-caption { margin-top: 4px; color: var(--muted); font-size: 12px; }
.about-grid { display: grid; grid-template-columns: 1.25fr 1fr; align-items: stretch; gap: 15px; margin-top: 21px; }
.about-card { min-width: 0; padding: clamp(17px, 4vw, 24px); border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.about-card h2 { margin: 7px 0 10px; font-size: 20px; }
.about-card p:not(.kicker) { color: var(--text); line-height: 1.8; }
.about-card p + p { margin-top: 8px; }
.about-card .text-link { display: inline-block; margin-top: 12px; }
.topic-tags { margin-top: 14px; }
.topic-tags .tag { display: inline-block; padding: 6px 9px; text-decoration: none; }
.topic-tags .tag:hover { background: var(--brand-soft); color: var(--brand); }
.about-stats { grid-column: 1 / -1; }
@media (max-width: 630px) {
  .about-hero, .about-grid { grid-template-columns: minmax(0, 1fr); }
  .profile { width: fit-content; margin-top: 2px; }
}
</style>