<template>
  <div class="article-detail-page">
    <!-- 返回首页按钮 -->
    <div class="back-home-fixed">
      <el-button circle size="large" @click="$router.push('/')">
        <el-icon><HomeFilled /></el-icon>
      </el-button>
    </div>

    <!-- 返回文章列表 -->
    <div class="back-list-fixed">
      <el-button circle size="large" @click="$router.push('/articles')">
        <el-icon><Back /></el-icon>
      </el-button>
    </div>

    <!-- 文章头部 -->
    <section class="article-header">
      <div class="article-header-content">
        <el-tag size="large" effect="dark" round>{{ article.category }}</el-tag>
        <h1 class="article-title">{{ article.title }}</h1>
        <div class="article-info">
          <span><el-icon><Calendar /></el-icon> {{ article.date }}</span>
          <span><el-icon><View /></el-icon> {{ article.views }} 阅读</span>
          <span><el-icon><Timer /></el-icon> {{ article.readTime }} 分钟</span>
        </div>
      </div>
    </section>

    <!-- 文章内容 -->
    <section class="article-body-section">
      <div class="article-content">
        <div class="markdown-body" v-html="article.content"></div>
      </div>
    </section>

    <!-- 文章底部 -->
    <section class="article-footer-section">
      <el-divider />
      <div class="article-tags">
        <span>标签：</span>
        <el-tag
          v-for="tag in article.tags"
          :key="tag"
          class="article-tag"
          effect="plain"
          round
        >
          {{ tag }}
        </el-tag>
      </div>
      <div class="article-nav">
        <el-button text @click="$router.push('/articles')">
          <el-icon><ArrowLeft /></el-icon> 返回文章列表
        </el-button>
      </div>
    </section>
  </div>
</template>

<script>
import { HomeFilled, Back, Calendar, View, Timer, ArrowLeft } from '@element-plus/icons-vue'

export default {
  name: 'ArticleDetail',
  components: {
    HomeFilled,
    Back,
    Calendar,
    View,
    Timer,
    ArrowLeft,
  },
  data() {
    return {
      article: {
        id: 1,
        title: 'Vue 3 组合式 API 最佳实践',
        category: 'Vue',
        date: '2026-08-10',
        views: 2340,
        readTime: 15,
        tags: ['Vue 3', 'Composition API', '前端框架'],
        content: `
          <h2>引言</h2>
          <p>Vue 3 的组合式 API（Composition API）是 Vue 生态系统中最重大的变革之一。它提供了一种更灵活、更强大的方式来组织和复用逻辑。</p>
          
          <h2>为什么需要 Composition API</h2>
          <p>在 Vue 2 的 Options API 中，随着组件复杂度增加，代码会逐渐分散在不同的选项中（data、methods、computed 等），导致相关逻辑难以维护。</p>
          
          <h2>核心概念</h2>
          <h3>ref 和 reactive</h3>
          <p>ref 用于创建基本类型的响应式数据，而 reactive 用于创建对象的响应式数据。理解它们的区别和适用场景至关重要。</p>
          
          <h3>computed</h3>
          <p>computed 用于创建计算属性，它会根据依赖的响应式数据自动更新，并且具有缓存机制。</p>
          
          <h3>watch 和 watchEffect</h3>
          <p>watch 用于监听特定数据的变化，而 watchEffect 会自动追踪其内部使用的响应式数据。</p>
          
          <h2>最佳实践</h2>
          <p>1. 使用 composable 函数封装可复用逻辑</p>
          <p>2. 合理拆分组件，保持单一职责</p>
          <p>3. 使用 TypeScript 增强类型安全</p>
          
          <h2>总结</h2>
          <p>Composition API 让 Vue 3 的代码组织更加灵活，但也需要开发者有更好的代码架构能力。希望本文能帮助你更好地掌握这一强大特性。</p>
        `,
      },
    }
  },
}
</script>

<style scoped>
/* 文章头部 */
.article-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #fff;
  text-align: center;
  padding: 100px 24px 60px;
}

.article-header-content {
  max-width: 800px;
  margin: 0 auto;
}

.article-title {
  font-size: 36px;
  font-weight: 700;
  margin: 20px 0;
  line-height: 1.4;
}

.article-info {
  display: flex;
  justify-content: center;
  gap: 24px;
  font-size: 14px;
  color: #a0c4ff;
}

.article-info .el-icon {
  margin-right: 4px;
  vertical-align: middle;
}

/* 固定返回按钮 */
.back-home-fixed {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1000;
}

.back-home-fixed .el-button {
  background-color: rgba(255, 255, 255, 0.9);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.back-home-fixed .el-button:hover {
  background-color: #fff;
  transform: scale(1.1);
}

.back-list-fixed {
  position: fixed;
  top: 24px;
  right: 72px;
  z-index: 1000;
}

.back-list-fixed .el-button {
  background-color: rgba(255, 255, 255, 0.9);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.back-list-fixed .el-button:hover {
  background-color: #fff;
  transform: scale(1.1);
}

/* 文章内容 */
.article-body-section {
  max-width: 800px;
  margin: 0 auto;
  padding: 60px 24px;
}

.article-content {
  font-size: 16px;
  line-height: 1.8;
  color: #303133;
}

.markdown-body >>> h2 {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 40px 0 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #ebeef5;
}

.markdown-body >>> h3 {
  font-size: 22px;
  font-weight: 600;
  color: #303133;
  margin: 30px 0 15px;
}

.markdown-body >>> p {
  margin-bottom: 16px;
  color: #606266;
}

/* 文章底部 */
.article-footer-section {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 24px 80px;
}

.article-tags {
  margin-bottom: 24px;
}

.article-tag {
  margin: 0 6px;
}

.article-nav {
  text-align: center;
}

/* 响应式 */
@media (max-width: 768px) {
  .article-title {
    font-size: 26px;
  }
  .article-info {
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>