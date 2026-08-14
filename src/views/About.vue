<template>
  <div class="about-page">
    <!-- 返回首页按钮 -->
    <div class="back-home-fixed no-print">
      <el-button circle size="large" @click="$router.push('/')">
        <el-icon><HomeFilled /></el-icon>
      </el-button>
    </div>

    <!-- 页面标题 -->
    <section class="page-header no-print">
      <h1>关于我</h1>
      <p>了解我的技术旅程与成长故事</p>
    </section>

    <!-- 个人简介 -->
    <section class="about-section no-print">
      <div class="about-container">
        <div class="about-left">
          <el-avatar :size="160" :src="headImg" class="about-avatar" />
          <h2>Kuromi</h2>
          <p class="about-role">前端开发工程师 / 技术博主 / 省标打野</p>
          <div class="about-social">
            <el-button circle><el-icon><Link /></el-icon></el-button>
            <el-button circle><el-icon><Message /></el-icon></el-button>
            <el-button circle><el-icon><Share /></el-icon></el-button>
          </div>
        </div>
        <div class="about-right">
          <h3>个人简介</h3>
          <p>
            我是一名热衷于探索技术的前端开发者，拥有1年以上的前端开发经验。
            擅长使用 Vue 生态构建高性能 Web 应用，对工程化、性能优化和用户体验有一定理解。
          </p>
          <p>
            我相信技术应该服务于人，好的代码不仅是能运行的，更应该是优雅且易于维护的。
          </p>
          <p>
            除了编程，我还热爱游戏、阅读和篮球。我喜欢打磨自己，持续学习，保持耐心，每天进步一点点是我的人生信条。
          </p>
          <div class="about-actions">
            <el-button type="primary" round @click="printResume">
              <el-icon><Printer /></el-icon> 下载简历
            </el-button>
          </div>
        </div>
      </div>
    </section>

    <!-- 技术栈 -->
    <section class="tech-section no-print">
      <div class="section-header light">
        <h2>技术栈</h2>
        <p>持续学习，不断进化</p>
      </div>
      <div class="tech-container">
        <el-row :gutter="24" justify="center">
          <el-col :xs="24" :sm="12" :md="6" v-for="group in techGroups" :key="group.title">
            <div class="tech-group" :style="{ '--group-color': group.color }">
              <div class="tech-group-icon">
                <el-icon :size="32" :color="group.color"><component :is="group.icon" /></el-icon>
              </div>
              <h4 class="tech-group-title">{{ group.title }}</h4>
              <div class="tech-group-tags">
                <span
                  v-for="tag in group.items"
                  :key="tag"
                  class="tech-group-tag"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </section>

    <!-- 工作经历时间线 -->
    <section class="timeline-section no-print">
      <div class="section-header">
        <h2>工作经历</h2>
        <p>每一步都是成长的印记</p>
      </div>
      <div class="timeline-container">
        <el-timeline>
          <el-timeline-item
            v-for="item in experiences"
            :key="item.id"
            :timestamp="item.time"
            placement="top"
            :type="item.type"
          >
            <el-card class="exp-card" @click="openDetail(item)">
              <h4>{{ item.company }}</h4>
              <p class="timeline-role">{{ item.role }}</p>
              <p class="timeline-desc">{{ item.project }}</p>
              <div class="exp-tags">
                <el-tag
                  v-for="tag in item.techStack.slice(0, 4)"
                  :key="tag"
                  size="small"
                  effect="plain"
                  class="exp-tag"
                >
                  {{ tag }}
                </el-tag>
                <el-tag v-if="item.techStack.length > 4" size="small" effect="plain">+{{ item.techStack.length - 4 }}</el-tag>
              </div>
              <el-link type="primary" :underline="false" class="exp-more">查看详情 →</el-link>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
    </section>

    <!-- 工作经历详情弹窗 -->
    <el-dialog
      v-model="detailVisible"
      :title="selectedExp?.company"
      width="700px"
      destroy-on-close
      class="no-print"
    >
      <div v-if="selectedExp" class="exp-detail">
        <div class="exp-detail-header">
          <el-tag :type="selectedExp.type" effect="dark" round>{{ selectedExp.time }}</el-tag>
          <span class="exp-detail-role">{{ selectedExp.role }}</span>
        </div>
        <h4 class="exp-detail-project">{{ selectedExp.project }}</h4>
        <div class="exp-detail-tech">
          <span>技术栈：</span>
          <el-tag
            v-for="tag in selectedExp.techStack"
            :key="tag"
            size="small"
            effect="plain"
            class="exp-tag"
          >
            {{ tag }}
          </el-tag>
        </div>
        <div class="exp-detail-content">
          <div
            v-for="(point, index) in selectedExp.details"
            :key="index"
            class="exp-detail-item"
          >
            <el-icon class="exp-detail-dot" :size="8" color="#409eff"><CircleFilled /></el-icon>
            <p>{{ point }}</p>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 所在位置 -->
    <section class="location-section no-print">
      <div class="section-header light">
        <h2>当前位置</h2>
        <p v-if="locationLoading">正在定位中...</p>
        <p v-else-if="locationError">无法获取位置，请检查网络或授权</p>
        <p v-else>{{ locationText }}</p>
      </div>
      <div class="location-content">
        <el-icon :size="48" color="#fff"><Location /></el-icon>
        <p class="location-text">期待与你线下交流</p>
      </div>
    </section>

    <!-- 打印专用简历区域 -->
    <div class="print-resume" id="print-resume">
      <div class="resume-header">
        <h1>Kuromi</h1>
        <p class="resume-title">前端开发工程师</p>
        <div class="resume-contact">
          <span>邮箱：1458745985@qq.com</span>
          <span>电话：158-892-51625</span>
          <span>GitHub：github.com/kuromi</span>
        </div>
      </div>

      <div class="resume-section">
        <h2>个人简介</h2>
        <p>我是一名热衷于探索技术的前端开发者，拥有1年以上的前端开发经验。擅长使用 Vue 生态构建高性能 Web 应用，对工程化、性能优化和用户体验有一定理解。</p>
      </div>

      <div class="resume-section">
        <h2>技术栈</h2>
        <div class="resume-skills">
          <div v-for="group in techGroups" :key="group.title" class="resume-skill-group">
            <strong>{{ group.title }}：</strong>
            <span>{{ group.items.join('、') }}</span>
          </div>
        </div>
      </div>

      <div class="resume-section">
        <h2>工作经历</h2>
        <div v-for="item in experiences" :key="item.id" class="resume-exp">
          <div class="resume-exp-header">
            <h3>{{ item.company }}</h3>
            <span class="resume-exp-time">{{ item.time }}</span>
          </div>
          <p class="resume-exp-role">{{ item.role }} | {{ item.project }}</p>
          <p class="resume-exp-tech"><strong>技术栈：</strong>{{ item.techStack.join('、') }}</p>
          <ul>
            <li v-for="(point, index) in item.details" :key="index">{{ point }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Link, Message, Share, HomeFilled, Location, CircleFilled, Cpu, Monitor, Tools, Connection, Printer } from '@element-plus/icons-vue'
import headImg from '../img/head.jpg'

export default {
  name: 'About',
  components: {
    Link,
    Message,
    Share,
    HomeFilled,
    Location,
    CircleFilled,
    Cpu,
    Monitor,
    Tools,
    Connection,
    Printer,
  },
  mounted() {
    this.getLocation()
  },
  data() {
    return {
      headImg: headImg,
      locationText: '中国 · 深圳',
      locationLoading: true,
      locationError: false,
      detailVisible: false,
      selectedExp: null,
      techGroups: [
        {
          title: '基础',
          icon: 'Cpu',
          color: '#e6a23c',
          items: ['HTML5', 'CSS3 (Flex/Grid)', 'JavaScript', '异步编程', 'Node.js 基础'],
        },
        {
          title: '框架',
          icon: 'Monitor',
          color: '#409eff',
          items: ['Vue3 + Element Plus + Pinia', 'React + Umi + Dva', 'TypeScript', '微信小程序'],
        },
        {
          title: '工程化',
          icon: 'Tools',
          color: '#67c23a',
          items: ['Vite', 'Git', 'ESLint / Prettier'],
        },
        {
          title: '其他',
          icon: 'Connection',
          color: '#f56c6c',
          items: ['Axios', 'WebSocket', 'ECharts 可视化', 'RESTful 接口对接'],
        },
      ],
      experiences: [
        {
          id: 1,
          time: '2026.07 - 至今',
          company: '广州浩传网络科技有限公司',
          role: '前端开发实习生',
          project: '江西北斗数据中心项目',
          techStack: ['React', 'Umi', 'Dva', 'TypeScript', 'ECharts', 'Nginx'],
          details: [
            '负责可视化大屏业务模块开发，完成园区概览、设备巡检、人员管理、资产管理页面',
            '完成页面切图、UI 还原，对接后端接口实现图表数据渲染、10s 定时轮询刷新、电子围栏告警列表展示',
            '完成 2970×1080 超大分辨率屏幕适配',
            '参与大屏页面性能维护与问题排查：学习通过 useRef 管理 ECharts 实例，在组件销毁时销毁图表实例规避内存泄漏',
            '借助 useMemo/useCallback 减少不必要组件重渲染，保障大屏长时间稳定运行',
            '参与团队公共能力沉淀，参与封装流媒体播放器、请求拦截器等通用业务组件',
            '利用 React Context 实现告警状态全局共享，减少业务页面重复代码',
            '使用 TypeScript 约束类型，配合团队完成页面多环境调试，配合后端完成 Nginx 环境部署调试',
          ],
          type: 'primary',
        },
        {
          id: 2,
          time: '2025.11 - 2026.02',
          company: '广州芯蜂网络科技有限公司',
          role: '前端开发实习生',
          project: '海外社交软件 NADY',
          techStack: ['Vue', 'TypeScript', 'ESLint', 'Prettier', 'Node.js'],
          details: [
            '承担海外社交 H5、PC 后台管理系统页面开发，完成页面切图、样式还原，页面还原度 95% 以上',
            '基于 Flex 实现响应式布局，兼容多终端页面展示问题',
            '参与团队代码规范建设，落地 ESLint + Prettier 工具，统一团队编码风格，减少协作冲突',
            '封装通用请求方法，对接后端 RESTful 接口，统一处理接口报错、异常提示',
            '使用 Node 编写 mock 脚本，辅助前后端联调，提升调试效率',
            '参与管理端表格、筛选页面迭代，梳理渲染逻辑，优化交互体验，提升后台页面使用流畅度',
          ],
          type: 'success',
        },
        {
          id: 3,
          time: '2025.07 - 2025.09',
          company: '广州立源电子科技有限公司',
          role: '前端开发实习生',
          project: 'AI 作业批改系统',
          techStack: ['Vue3', 'TypeScript', 'Vite', 'Axios'],
          details: [
            '参与 AI 作业批改系统前端开发，负责页面搭建、切图还原',
            '对接 AI 后端接口，实现 AI 交互、结果可视化页面，处理加载状态、异常提示',
            '参与项目工程化基础配置，完成目录结构规划',
            '通过 Axios 封装请求，利用 Node 代理脚本解决开发环境跨域问题，配合后端高效联调',
            '学习高性能表格虚拟滚动方案，针对大批量批改数据渲染场景做页面优化',
            '参与落地数据脱敏逻辑，提升系统数据安全性',
          ],
          type: 'info',
        },
      ],
    }
  },
  methods: {
    openDetail(item) {
      this.selectedExp = item
      this.detailVisible = true
    },
    printResume() {
      const printContent = document.getElementById('print-resume')
      const originalContents = document.body.innerHTML
      document.body.innerHTML = printContent.innerHTML
      window.print()
      document.body.innerHTML = originalContents
      location.reload()
    },
    async getLocation() {
      try {
        const response = await fetch('https://ipapi.co/json/')
        const data = await response.json()
        if (data.city && data.country_name) {
          this.locationText = `${data.country_name} · ${data.city}`
        } else {
          this.locationText = '中国 · 深圳'
        }
        this.locationLoading = false
      } catch (error) {
        console.error('定位失败:', error)
        this.locationLoading = false
        this.locationError = true
        this.getBrowserLocation()
      }
    },
    async getBrowserLocation() {
      if (!navigator.geolocation) {
        this.locationText = '中国 · 深圳'
        this.locationError = false
        return
      }
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude
          const lng = position.coords.longitude
          try {
            const res = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=zh`
            )
            const data = await res.json()
            const city = data.city || data.locality || '未知城市'
            const country = data.countryName || '中国'
            this.locationText = `${country} · ${city}`
          } catch (e) {
            this.locationText = '中国 · 深圳'
          }
          this.locationError = false
        },
        (err) => {
          console.error('浏览器定位失败:', err)
          this.locationText = '中国 · 深圳'
          this.locationError = false
        }
      )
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

/* 个人简介区域 */
.about-section {
  max-width: 1100px;
  margin: 0 auto;
  padding: 80px 24px;
}

.about-container {
  display: flex;
  align-items: flex-start;
  gap: 60px;
}

.about-left {
  flex: 0 0 280px;
  text-align: center;
}

.about-avatar {
  border: 4px solid #e6f2ff;
  margin-bottom: 20px;
}

.about-left h2 {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 8px;
}

.about-role {
  font-size: 14px;
  color: #909399;
  margin-bottom: 20px;
}

.about-social .el-button {
  margin: 0 6px;
}

.about-right {
  flex: 1;
}

.about-right h3 {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 20px;
}

.about-right p {
  font-size: 15px;
  color: #606266;
  line-height: 1.8;
  margin-bottom: 16px;
}

.about-actions {
  margin-top: 32px;
}

.about-actions .el-button {
  margin-right: 12px;
  min-width: 120px;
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

/* 技术栈区域 */
.tech-section {
  background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f172a 100%);
  padding: 80px 24px 100px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.tech-section::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(64,158,255,0.03) 0%, transparent 70%);
  animation: rotate 30s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.tech-section .section-header {
  margin-bottom: 60px;
}

.section-header.light h2 {
  color: #fff;
}

.section-header.light p {
  color: #94a3b8;
}

.tech-container {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.tech-group {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 20px;
  padding: 32px 20px;
  margin-bottom: 24px;
  backdrop-filter: blur(10px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.tech-group::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--group-color), transparent);
  opacity: 0.6;
  transition: opacity 0.3s ease;
}

.tech-group:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), 0 0 60px rgba(64, 158, 255, 0.05);
}

.tech-group:hover::before {
  opacity: 1;
}

.tech-group-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
}

.tech-group:hover .tech-group-icon {
  transform: scale(1.1);
  background: linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04));
}

.tech-group-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

.tech-group-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.tech-group-tag {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  color: #cbd5e1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
  cursor: default;
}

.tech-group-tag:hover {
  background: rgba(64, 158, 255, 0.15);
  border-color: rgba(64, 158, 255, 0.3);
  color: #fff;
  transform: translateY(-2px);
}

/* 时间线区域 */
.timeline-section {
  max-width: 800px;
  margin: 0 auto;
  padding: 80px 24px;
}

.timeline-container {
  margin-top: 40px;
}

.timeline-role {
  font-size: 14px;
  color: #409eff;
  font-weight: 500;
  margin: 8px 0;
}

.timeline-desc {
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
  margin-bottom: 12px;
}

.exp-card {
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.exp-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.exp-tags {
  margin-bottom: 12px;
}

.exp-tag {
  margin: 0 4px 4px 0;
}

.exp-more {
  font-size: 13px;
}

/* 详情弹窗 */
.exp-detail-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.exp-detail-role {
  font-size: 16px;
  color: #303133;
  font-weight: 500;
}

.exp-detail-project {
  font-size: 18px;
  color: #409eff;
  margin-bottom: 16px;
}

.exp-detail-tech {
  margin-bottom: 20px;
  padding: 12px;
  background-color: #f5f7fa;
  border-radius: 8px;
}

.exp-detail-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.exp-detail-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.exp-detail-dot {
  margin-top: 8px;
  flex-shrink: 0;
}

.exp-detail-item p {
  font-size: 14px;
  color: #606266;
  line-height: 1.8;
  margin: 0;
}

/* 位置区域 */
.location-section {
  background: linear-gradient(135deg, #0f3460 0%, #16213e 100%);
  padding: 80px 24px;
  text-align: center;
}

.location-content {
  margin-top: 32px;
}

.location-text {
  font-size: 18px;
  color: #a0c4ff;
  margin-top: 16px;
}

/* 打印专用简历样式 */
.print-resume {
  display: none;
}

@media print {
  .no-print {
    display: none !important;
  }

  .print-resume {
    display: block;
    padding: 40px;
    font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Microsoft YaHei', sans-serif;
    color: #333;
    line-height: 1.6;
  }

  .resume-header {
    text-align: center;
    border-bottom: 2px solid #409eff;
    padding-bottom: 20px;
    margin-bottom: 30px;
  }

  .resume-header h1 {
    font-size: 32px;
    color: #1a1a2e;
    margin-bottom: 8px;
  }

  .resume-title {
    font-size: 16px;
    color: #409eff;
    margin-bottom: 12px;
  }

  .resume-contact {
    font-size: 13px;
    color: #666;
  }

  .resume-contact span {
    margin: 0 12px;
  }

  .resume-section {
    margin-bottom: 28px;
  }

  .resume-section h2 {
    font-size: 18px;
    color: #1a1a2e;
    border-left: 4px solid #409eff;
    padding-left: 12px;
    margin-bottom: 16px;
  }

  .resume-skill-group {
    margin-bottom: 8px;
    font-size: 14px;
  }

  .resume-exp {
    margin-bottom: 24px;
    page-break-inside: avoid;
  }

  .resume-exp-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  }

  .resume-exp-header h3 {
    font-size: 16px;
    color: #1a1a2e;
    margin: 0;
  }

  .resume-exp-time {
    font-size: 14px;
    color: #666;
  }

  .resume-exp-role {
    font-size: 14px;
    color: #409eff;
    margin-bottom: 6px;
  }

  .resume-exp-tech {
    font-size: 13px;
    color: #666;
    margin-bottom: 10px;
  }

  .resume-exp ul {
    margin: 0;
    padding-left: 20px;
  }

  .resume-exp li {
    font-size: 13px;
    color: #555;
    margin-bottom: 4px;
    line-height: 1.8;
  }
}

/* 响应式 */
@media (max-width: 768px) {
  .page-header h1 {
    font-size: 28px;
  }
  .about-container {
    flex-direction: column;
    align-items: center;
  }
  .about-left {
    flex: none;
  }
  .about-right {
    text-align: center;
  }
  .section-header h2 {
    font-size: 26px;
  }
}
</style>