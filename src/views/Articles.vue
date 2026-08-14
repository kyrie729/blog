<template>
  <div class="articles-page">
    <!-- 返回首页按钮 -->
    <div class="back-home-fixed">
      <el-button circle size="large" @click="$router.push('/')">
        <el-icon><HomeFilled /></el-icon>
      </el-button>
    </div>

    <!-- 页面标题 -->
    <section class="page-header">
      <h1>技术文章</h1>
      <p>记录学习历程，分享实战经验</p>
    </section>

    <!-- 搜索和筛选 -->
    <section class="filter-section">
      <div class="filter-container">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索文章标题..."
          prefix-icon="Search"
          clearable
          class="search-input"
        />
        <div class="category-tags">
          <el-tag
            v-for="cat in categories"
            :key="cat"
            :type="activeCategory === cat ? 'primary' : 'info'"
            class="category-tag"
            round
            @click="activeCategory = cat"
          >
            {{ cat }}
          </el-tag>
        </div>
      </div>
    </section>

    <!-- 文章列表 -->
    <section class="articles-list">
      <el-row :gutter="24" justify="center">
        <el-col
          v-for="article in filteredArticles"
          :key="article.id"
          :xs="24"
          :sm="12"
          :md="8"
          class="article-col"
        >
          <el-card class="article-card" shadow="hover" @click="goDetail(article.id)">
            <div class="article-cover">
              <img :src="article.cover" />
              <div class="article-category">{{ article.category }}</div>
            </div>
            <div class="article-body">
              <h3 class="article-title">{{ article.title }}</h3>
              <p class="article-summary">{{ article.summary }}</p>
              <div class="article-meta">
                <span class="article-date">
                  <el-icon><Calendar /></el-icon> {{ article.date }}
                </span>
                <span class="article-views">
                  <el-icon><View /></el-icon> {{ article.views }}
                </span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </section>

    <!-- 分页 -->
    <section class="pagination-section">
      <el-pagination
        background
        layout="prev, pager, next"
        :total="100"
        :page-size="9"
        class="center-pagination"
      />
    </section>
  </div>
</template>

<script>
import { HomeFilled, Calendar, View } from '@element-plus/icons-vue'

export default {
  name: 'Articles',
  components: {
    HomeFilled,
    Calendar,
    View,
  },
  data() {
    return {
      searchKeyword: '',
      activeCategory: '全部',
      categories: ['全部', 'Vue', 'Node.js', 'TypeScript', 'Docker', '算法', '随笔'],
      articles: [
        {
          id: 1,
          title: 'Vue 3 组合式 API 最佳实践',
          summary: '深入探讨 Composition API 的使用技巧，包括 ref、reactive、computed 等核心概念的实际应用场景。',
          category: 'Vue',
          date: '2026-08-10',
          views: 2340,
          cover: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png',
        },
        {
          id: 2,
          title: 'Node.js 性能优化实战指南',
          summary: '从事件循环到内存管理，全面解析 Node.js 应用性能瓶颈，并提供可落地的优化方案。',
          category: 'Node.js',
          date: '2026-08-05',
          views: 1890,
          cover: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png',
        },
        {
          id: 3,
          title: 'Docker 容器化部署全攻略',
          summary: '手把手教你将前端项目容器化，涵盖 Dockerfile 编写、多阶段构建与 CI/CD 集成。',
          category: 'Docker',
          date: '2026-07-28',
          views: 1560,
          cover: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png',
        },
        {
          id: 4,
          title: 'TypeScript 高级类型体操',
          summary: '掌握泛型、条件类型、映射类型等高级特性，让你的代码更加类型安全。',
          category: 'TypeScript',
          date: '2026-07-20',
          views: 3200,
          cover: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png',
        },
        {
          id: 5,
          title: '前端工程化实践之路',
          summary: '从 Webpack 到 Vite，从 ESLint 到 Husky，构建现代化的前端工程体系。',
          category: 'Vue',
          date: '2026-07-15',
          views: 2780,
          cover: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png',
        },
        {
          id: 6,
          title: 'LeetCode 刷题心得分享',
          summary: '算法学习不是死记硬背，分享我的刷题方法论和常见题型解题思路。',
          category: '算法',
          date: '2026-07-08',
          views: 4100,
          cover: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png',
        },
      ],
    }
  },
  computed: {
    filteredArticles() {
      let result = this.articles
      if (this.activeCategory !== '全部') {
        result = result.filter(a => a.category === this.activeCategory)
      }
      if (this.searchKeyword) {
        result = result.filter(a => a.title.includes(this.searchKeyword))
      }
      return result
    },
  },
  methods: {
    goDetail(id) {
      this.$router.push(`/article/${id}`)
    },
  },
}
</script>

<style scoped>
/* 页面标题 */
.page-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #fff;
  text-align: center;
  padding: 80px 24px 60px;
}

.page-header h1 {
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 12px;
}

.page-header p {
  font-size: 16px;
  color: #a0c4ff;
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

/* 筛选区域 */
.filter-section {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 24px 20px;
}

.filter-container {
  text-align: center;
}

.search-input {
  max-width: 500px;
  margin-bottom: 20px;
}

.category-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.category-tag {
  cursor: pointer;
  padding: 0 16px;
  height: 32px;
  line-height: 32px;
}

/* 文章列表 */
.articles-list {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px 60px;
}

.article-col {
  margin-bottom: 24px;
}

.article-card {
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

.article-cover {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.article-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.article-category {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: #409eff;
  color: #fff;
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 20px;
}

.article-body {
  padding: 20px;
}

.article-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 10px;
  line-height: 1.4;
}

.article-summary {
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #909399;
}

.article-meta .el-icon {
  margin-right: 4px;
  vertical-align: middle;
}

/* 分页 */
.pagination-section {
  display: flex;
  justify-content: center;
  padding-bottom: 80px;
}

.center-pagination {
  display: inline-flex;
}

/* 响应式 */
@media (max-width: 768px) {
  .page-header h1 {
    font-size: 28px;
  }
}
</style>