<template>
  <div class="home-page">
    <!-- Hero 区域 -->
    <section class="hero-section">
      <div class="hero-content">
        <el-avatar
          :size="120"
          :src="headImg"
          class="hero-avatar"
        />
        <h1 class="hero-title">Kuromi</h1>
        <p class="hero-subtitle">前端开发工程师 / 技术博主 / 省标打野</p>
        <p class="hero-desc">
          热爱技术，专注于 Vue、Node.js等前端开发前沿技术。<br />
          在这里记录我的多元化，分享实战经验，与你共同成长。
        </p>
        <div class="hero-actions">
         <el-button type="primary" size="large" round @click="$router.push('/articles')">浏览文章</el-button>
          <el-button size="large" round @click="$router.push('/about')">关于我</el-button>
          <el-button size="large" round @click="$router.push('/contact')">联系我</el-button>
        </div>
      </div>
    </section>

    <!-- 数据统计 -->
    <section class="stats-section">
      <el-row :gutter="40" justify="center">
        <el-col :xs="12" :sm="6" class="stat-col">
          <div class="stat-number">128</div>
          <div class="stat-label">原创文章</div>
        </el-col>
        <el-col :xs="12" :sm="6" class="stat-col">
          <div class="stat-number">35k+</div>
          <div class="stat-label">总阅读量</div>
        </el-col>
        <el-col :xs="12" :sm="6" class="stat-col">
          <div class="stat-number">2.5k</div>
          <div class="stat-label">GitHub Stars</div>
        </el-col>
        <el-col :xs="12" :sm="6" class="stat-col">
          <div class="stat-number">5</div>
          <div class="stat-label">开源项目</div>
        </el-col>
      </el-row>
    </section>

    <!-- 精选项目 -->
    <section class="projects-section">
      <div class="section-header">
        <h2>精选项目</h2>
        <p>用代码创造价值，用开源连接世界</p>
      </div>
      <el-row :gutter="24" justify="center">
        <el-col
          v-for="project in projects"
          :key="project.id"
          :xs="24"
          :sm="12"
          :md="8"
          class="project-col"
        >
          <el-card class="project-card" shadow="hover">
            <div class="project-icon">
              <el-icon :size="40" color="#409eff"><Collection /></el-icon>
            </div>
            <h3 class="project-title">{{ project.name }}</h3>
            <p class="project-desc">{{ project.desc }}</p>
            <div class="project-tags">
              <el-tag
                v-for="tag in project.tags"
                :key="tag"
                size="small"
                effect="plain"
                class="project-tag"
              >
                {{ tag }}
              </el-tag>
            </div>
            <div class="project-meta">
              <span class="project-stars">
                <el-icon><Star /></el-icon> {{ project.stars }}
              </span>
              <el-link type="primary" :underline="false">查看详情 →</el-link>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </section>
  </div>
</template>

<script>
import { Collection, Star } from '@element-plus/icons-vue'
import headImg from '../img/head.jpg'

export default {
  name: 'Home',
  components: {
    Collection,
    Star,
  },
  data() {
    return {
      headImg: headImg,
      projects: [
        {
          id: 1,
          name: 'Vue-Admin-Pro',
          desc: '基于 Vue 3 + Element Plus 的中后台管理框架，内置权限管理、动态路由、数据可视化等模块。',
          tags: ['Vue 3', 'Element Plus', 'Pinia'],
          stars: 1280,
        },
        {
          id: 2,
          name: 'Fast-API-CLI',
          desc: 'Node.js 命令行工具，快速生成 RESTful API 项目骨架，支持多种数据库和中间件配置。',
          tags: ['Node.js', 'CLI', 'TypeScript'],
          stars: 856,
        },
        {
          id: 3,
          name: 'Mini-Chart',
          desc: '轻量级 Canvas 图表库，零依赖，支持折线图、柱状图、饼图等常见图表类型。',
          tags: ['Canvas', 'JavaScript', '零依赖'],
          stars: 642,
        },
      ],
    }
  },
}
</script>

<style scoped>
/* Hero 区域 */
.hero-section {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #fff;
  padding: 100px 24px 120px;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-avatar {
  border: 4px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 24px;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 12px;
  letter-spacing: 4px;
}

.hero-subtitle {
  font-size: 20px;
  color: #a0c4ff;
  margin-bottom: 20px;
  font-weight: 300;
}

.hero-desc {
  font-size: 16px;
  color: #b0c4de;
  line-height: 1.8;
  margin-bottom: 32px;
}

.hero-actions .el-button {
  margin: 0 8px;
  min-width: 140px;
}

/* 数据统计区域 */
.stats-section {
  max-width: 1000px;
  margin: -40px auto 0;
  padding: 40px 24px;
  background-color: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  position: relative;
  z-index: 10;
}

.stat-col {
  text-align: center;
  padding: 16px 0;
}

.stat-number {
  font-size: 36px;
  font-weight: 700;
  color: #409eff;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

/* 精选项目区域 */
.projects-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 24px;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-header h2 {
  font-size: 32px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.section-header p {
  font-size: 16px;
  color: #909399;
}

.project-col {
  margin-bottom: 24px;
}

.project-card {
  border-radius: 12px;
  text-align: center;
  padding: 32px 24px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-6px);
}

.project-icon {
  margin-bottom: 16px;
}

.project-title {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
}

.project-desc {
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
  margin-bottom: 16px;
  min-height: 66px;
}

.project-tags {
  margin-bottom: 20px;
}

.project-tag {
  margin: 0 4px;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #ebeef5;
}

.project-stars {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #e6a23c;
}

/* 响应式 */
@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  .hero-subtitle {
    font-size: 16px;
  }
  .section-header h2 {
    font-size: 26px;
  }
}
</style>