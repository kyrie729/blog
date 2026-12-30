<template>
  <div class="site">
    <a class="skip-link" href="#main-content" @click.prevent="skipToContent">跳到正文</a>
    <header class="topbar">
      <div class="shell topbar-inner">
        <div class="brand">
          <router-link class="avatar-link" :to="{ name: 'About' }" title="关于我" aria-label="查看关于我和这个博客">
            <img :src="avatar" alt="" class="brand-avatar" width="35" height="35" />
          </router-link>
          <router-link class="wordmark" :to="{ name: 'Home' }" aria-label="Kuromi 的技术笔记，首页">
            <span>Kuromi<span class="wordmark-tail"> / dev notes</span></span>
          </router-link>
        </div>
        <nav class="nav" aria-label="主导航">
          <router-link :to="{ name: 'Home' }" class="nav-link">首页</router-link>
          <router-link :to="{ name: 'Articles' }" class="nav-link" :class="{ current: $route.name === 'ArticleDetail' }">文章</router-link>
        </nav>
        <button class="icon-button theme-button" type="button" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.7 14.8A9 9 0 019.2 3.3a9 9 0 1011.5 11.5Z"/>
          </svg>
        </button>
      </div>
    </header>

    <main id="main-content" ref="mainContent" class="main-content" tabindex="-1">
      <router-view />
    </main>

    <footer class="footer">
      <div class="shell footer-inner">
        <div><span class="footer-mark" aria-hidden="true">&gt;_</span> Kuromi 的技术笔记</div>
        <router-link :to="{ name: 'About' }">关于与统计说明</router-link>
      </div>
    </footer>
  </div>
</template>

<script>
/* eslint-env browser */
import avatar from './img/head.jpg'

const themeKey = 'kuromi-blog-theme'

function savedTheme() {
  try {
    const value = window.localStorage.getItem(themeKey)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export default {
  name: 'App',
  data() {
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
    const preference = savedTheme()
    return { avatar, systemTheme, preference, theme: preference || (systemTheme.matches ? 'dark' : 'light') }
  },
  computed: {
    themeLabel() { return this.theme === 'dark' ? '切换浅色主题' : '切换深色主题' },
  },
  watch: {
    theme: {
      immediate: true,
      handler(value) { document.documentElement.dataset.theme = value },
    },
  },
  mounted() { this.systemTheme.addEventListener('change', this.followSystemTheme) },
  beforeUnmount() { this.systemTheme.removeEventListener('change', this.followSystemTheme) },
  methods: {
    followSystemTheme(event) {
      if (!this.preference) this.theme = event.matches ? 'dark' : 'light'
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark'
      this.preference = this.theme
      try {
        window.localStorage.setItem(themeKey, this.theme)
      } catch {
        // The theme still works for this tab if storage is blocked.
      }
    },
    skipToContent() {
      const main = this.$refs.mainContent
      main.focus()
      main.scrollIntoView({ block: 'start' })
    },
  },
}
</script>

<style>
:root {
  color-scheme: light;
  --page: #f7f7fb;
  --surface: #fff;
  --subtle: #f0eff8;
  --ink: #18192a;
  --text: #404561;
  --muted: #5e627e;
  --line: #e3e2ed;
  --control-line: #bcbacf;
  --brand: #593bb0;
  --brand-fill: #5b3bc0;
  --brand-hover: #48289e;
  --on-brand: #fff;
  --brand-soft: #eee9fb;
  --focus: #7650d7;
  --shadow: 0 14px 36px rgba(39, 27, 76, .09);
  --panel: #161528;
  --panel-ink: #fbf9ff;
  --panel-muted: #ccc8e1;
  --panel-accent: #cdbbff;
  --panel-line: #3c3a57;
  --panel-soft: #24223a;
  --code-bg: #151628;
  --code-ink: #eaebfa;
  --code-keyword: #d6bbff;
  --code-string: #a9e7c0;
  --code-number: #f8c68d;
  --code-comment: #a2a9c7;
  --mono: 'Cascadia Code', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  --header-height: 64px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

:root[data-theme='dark'] {
  color-scheme: dark;
  --page: #10111b;
  --surface: #181a27;
  --subtle: #212336;
  --ink: #f1efff;
  --text: #c6c7dc;
  --muted: #abb0cd;
  --line: #33364b;
  --control-line: #646983;
  --brand: #c4aeff;
  --brand-fill: #b79bff;
  --brand-hover: #cbb5ff;
  --on-brand: #19112f;
  --brand-soft: #2b2346;
  --focus: #bb9cff;
  --shadow: 0 14px 36px rgba(0, 0, 0, .27);
  --panel: #1c1931;
}

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--page); color: var(--ink); }
body, button, input { font-family: inherit; }
h1, h2, h3, p { margin: 0; }
a { color: inherit; }
img { display: block; max-width: 100%; }
button { font-size: inherit; }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }
::selection { background: var(--brand-soft); color: var(--brand); }
.main-content:focus { outline: none; }
.main-content { flex: 1; scroll-margin-top: var(--header-height); }
.site { min-height: 100vh; display: flex; flex-direction: column; }
.shell { width: min(1160px, calc(100% - 56px)); margin-inline: auto; }
.skip-link { position: fixed; z-index: 20; inset: 10px auto auto 10px; padding: 10px 14px; border-radius: 7px; background: var(--surface); color: var(--brand); transform: translateY(-150%); }
.skip-link:focus { transform: translateY(0); }
.topbar { position: sticky; top: 0; z-index: 10; border-bottom: 1px solid var(--line); background: var(--surface); }
.topbar-inner { min-height: var(--header-height); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; }
.brand { display: flex; align-items: center; gap: 10px; }
.wordmark { display: inline-flex; width: fit-content; align-items: center; text-decoration: none; font-size: 17px; font-weight: 760; white-space: nowrap; }
.avatar-link { display: inline-flex; border-radius: 9px; }
.avatar-link:hover .brand-avatar, .avatar-link:focus-visible .brand-avatar { border-color: var(--brand); box-shadow: 0 0 0 2px var(--brand-soft); }
.brand-avatar { border: 1px solid var(--line); border-radius: 9px; object-fit: cover; background: var(--subtle); transition: border-color .15s, box-shadow .15s; }
.wordmark-tail { color: var(--muted); font: 500 12px var(--mono); }
.nav { display: flex; gap: 5px; align-items: center; }
.nav-link { white-space: nowrap; padding: 9px 13px; border-radius: 7px; color: var(--muted); font-size: 14px; font-weight: 620; text-decoration: none; }
.nav-link:hover { color: var(--ink); background: var(--subtle); }
.nav-link.router-link-exact-active, .nav-link.current { background: var(--brand-soft); color: var(--brand); }
.icon-button { display: grid; place-items: center; width: 38px; height: 38px; padding: 0; border: 1px solid var(--line); border-radius: 8px; color: var(--text); background: var(--surface); cursor: pointer; }
.icon-button:hover { background: var(--subtle); color: var(--brand); }
.icon-button svg { width: 19px; height: 19px; }
.theme-button { justify-self: end; }
.footer { margin-top: 54px; border-top: 1px solid var(--line); color: var(--muted); font-size: 13px; }
.footer-inner { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.footer-inner a { text-decoration: none; }
.footer-inner a:hover { color: var(--brand); text-decoration: underline; }
.footer-mark { margin-right: 5px; font: 700 15px var(--mono); color: var(--brand); }
.kicker { font: 650 11px/1.4 var(--mono); letter-spacing: .14em; color: var(--brand); text-transform: uppercase; }
.section-top { display: flex; align-items: end; justify-content: space-between; gap: 14px; margin-bottom: 15px; }
.section-top h2 { margin-top: 6px; font-size: 25px; line-height: 1.35; }
.text-link { color: var(--brand); font-size: 14px; font-weight: 670; text-decoration: none; white-space: nowrap; }
.text-link:hover { text-decoration: underline; text-underline-offset: 3px; }
.button { display: inline-flex; min-height: 42px; justify-content: center; align-items: center; gap: 10px; padding: 9px 16px; border-radius: 8px; border: 1px solid transparent; font-size: 14px; font-weight: 670; text-decoration: none; cursor: pointer; }
.button-primary { background: var(--brand-fill); color: var(--on-brand); }
.button-primary:hover { background: var(--brand-hover); }
.button-secondary { border-color: var(--control-line); background: var(--surface); color: var(--ink); }
.button-secondary:hover { color: var(--brand); background: var(--brand-soft); }
.tags { display: flex; flex-wrap: wrap; gap: 7px; padding: 0; margin: 0; list-style: none; }
.tag { border-radius: 5px; padding: 4px 8px; color: var(--muted); background: var(--subtle); font-size: 12px; font-weight: 550; line-height: 1.3; }
.post-list { margin: 0; padding: 0; list-style: none; }
.post-row { position: relative; padding: 18px 0; border-bottom: 1px solid var(--line); }
.post-row:hover .post-title { color: var(--brand); }
.post-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; color: var(--muted); font-size: 12px; line-height: 1.6; }
.post-topic { padding: 2px 7px; border-radius: 5px; color: var(--brand); background: var(--brand-soft); font-size: 12px; font-weight: 680; }
.post-meta time, .post-views { font-variant-numeric: tabular-nums; }
.post-title { color: var(--ink); text-decoration: none; }
.post-title:hover { text-decoration: underline; text-underline-offset: 4px; }
.post-description { color: var(--text); line-height: 1.75; font-size: 14px; }
.empty-panel { padding: clamp(26px, 6vw, 60px); background: var(--surface); border: 1px solid var(--line); border-radius: 14px; }
.empty-panel h1 { margin: 8px 0 12px; font-size: clamp(29px, 5vw, 42px); }
.empty-panel p:not(.kicker) { color: var(--text); line-height: 1.8; }
.empty-panel .button { margin-top: 22px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

@media (max-width: 680px) {
  :root { --header-height: 58px; }
  .shell { width: calc(100% - 32px); }
  .topbar-inner { gap: 8px; grid-template-columns: 1fr auto auto; }
  .brand { gap: 7px; }
  .wordmark { font-size: 15px; }
  .brand-avatar { width: 30px; height: 30px; }
  .wordmark-tail { display: none; }
  .nav { gap: 1px; }
  .nav-link { padding: 8px 7px; font-size: 13px; }
  .icon-button { width: 34px; height: 34px; }
  .footer { margin-top: 38px; }
  .footer-inner { min-height: 72px; }
}
</style>