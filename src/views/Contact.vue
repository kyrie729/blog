<template>
  <div class="shell fallback">
    <section class="empty-panel">
      <p class="kicker">{{ missing ? 'NOT FOUND' : 'CONTACT' }}</p>
      <h1>{{ missing ? '没有找到这个页面' : '暂未开放联系渠道' }}</h1>
      <p>{{ missing ? '链接可能已失效，可以回到文章索引查找需要的内容。' : '你可以继续浏览博客里的技术文章。' }}</p>
      <router-link class="button button-primary" :to="{ name: 'Articles' }">前往文章索引 <span aria-hidden="true">→</span></router-link>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Contact',
  computed: { missing() { return this.$route.name === 'NotFound' } },
}
</script>

<style scoped>
.fallback { max-width: 760px; padding-top: clamp(34px, 7vw, 76px); }
</style>
