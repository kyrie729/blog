/* eslint-env browser */
import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'
import Articles from '../views/Articles.vue'
import ArticleDetail from '../views/ArticleDetail.vue'
import { findArticle, isPublished } from '../articleCatalog'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/articles', name: 'Articles', component: Articles, meta: { title: '文章索引' } },
  { path: '/article/:id', name: 'ArticleDetail', component: ArticleDetail },
  { path: '/about', name: 'About', component: About, meta: { title: '关于博客' } },
  { path: '/contact', name: 'Contact', component: Contact, meta: { title: '联系' } },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: Contact, meta: { title: '页面不存在' } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.name === 'ArticleDetail' && to.hash) {
      const article = findArticle(to.params.id)
      if (isPublished(article) && article.content.some(section => `#${section.id}` === to.hash)) {
        const heading = document.getElementById(to.hash.slice(1))
        if (heading) {
          heading.focus({ preventScroll: true })
          heading.scrollIntoView({ block: 'start' })
          return false
        }
      }
    }
    if (to.path !== from.path) return { top: 0 }
  },
})

router.afterEach((to, from, failure) => {
  if (failure) return
  const title = to.name === 'ArticleDetail'
    ? findArticle(to.params.id)?.title || '文章不存在'
    : to.meta.title
  document.title = title ? `${title} · Kuromi 的技术笔记` : 'Kuromi 的技术笔记'
})

export default router
