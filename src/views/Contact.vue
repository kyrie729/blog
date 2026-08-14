<template>
  <div class="contact-page">
    <!-- 返回首页按钮 -->
    <div class="back-home-fixed">
      <el-button circle size="large" @click="$router.push('/')">
        <el-icon><HomeFilled /></el-icon>
      </el-button>
    </div>

    <!-- 页面标题 -->
    <section class="page-header">
      <h1>联系我</h1>
      <p>有任何问题或合作意向，欢迎随时联系</p>
    </section>

    <!-- 联系方式卡片 -->
    <section class="contact-cards">
      <el-row :gutter="24" justify="center">
        <el-col :xs="24" :sm="8">
          <el-card class="contact-card" shadow="hover">
            <div class="contact-icon">
              <el-icon :size="40" color="#409eff"><Message /></el-icon>
            </div>
            <h3>邮箱</h3>
            <p>1458745985@qq.com</p> 
            <el-button type="primary" text>发送邮件 →</el-button>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="8">
          <el-card class="contact-card" shadow="hover">
            <div class="contact-icon">
              <el-icon :size="40" color="#67c23a"><Link /></el-icon>
            </div>
            <h3>GitHub</h3>
            <p>github.com/kuromi</p>
            <el-button type="success" text>访问主页 →</el-button>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="8">
          <el-card class="contact-card" shadow="hover">
            <div class="contact-icon">
              <el-icon :size="40" color="#e6a23c"><Share /></el-icon>
            </div>
            <h3>微信</h3>
            <p>Irving-Kuromi</p>
            <el-button type="warning" text>添加好友 →</el-button>
          </el-card>
        </el-col>
      </el-row>
    </section>

    <!-- 留言表单 -->
    <section class="form-section">
      <div class="section-header">
        <h2>给我留言</h2>
        <p>填写下方表单，我会尽快回复你</p>
      </div>
      <el-card class="form-card" shadow="never">
        <el-form :model="form" label-position="top" class="contact-form">
          <el-row :gutter="24">
            <el-col :xs="24" :sm="12">
              <el-form-item label="你的姓名">
                <el-input v-model="form.name" placeholder="请输入姓名" />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :sm="12">
              <el-form-item label="你的邮箱">
                <el-input v-model="form.email" placeholder="请输入邮箱" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="留言内容">
            <el-input
              v-model="form.message"
              type="textarea"
              :rows="5"
              placeholder="请输入你想说的话..."
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="large" round>发送留言</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </section>

    <!-- 位置信息 -->
    <section class="location-section">
      <div class="section-header light">
        <h2>所在城市</h2>
        <p>中国 · 深圳</p>
      </div>
      <div class="location-content">
        <el-icon :size="48" color="#fff"><Location /></el-icon>
        <p class="location-text">期待与你线下交流</p>
      </div>
    </section>
  </div>
</template>

<script>
import { Link, Message, Share, Location, HomeFilled } from '@element-plus/icons-vue'

export default {
  name: 'Contact',
  components: {
    Link,
    Message,
    Share,
    Location,
    HomeFilled,
  },
  data() {
    return {
      form: {
        name: '',
        email: '',
        message: '',
      },
    }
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

/* 联系方式卡片 */
.contact-cards {
  max-width: 1000px;
  margin: -30px auto 0;
  padding: 0 24px;
  position: relative;
  z-index: 10;
}

.contact-card {
  text-align: center;
  padding: 40px 24px;
  border-radius: 12px;
  margin-bottom: 16px;
}

.contact-icon {
  margin-bottom: 16px;
}

.contact-card h3 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.contact-card p {
  font-size: 14px;
  color: #606266;
  margin-bottom: 16px;
}

/* 表单区域 */
.form-section {
  max-width: 800px;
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

.form-card {
  border-radius: 12px;
}

.contact-form {
  padding: 16px;
}

/* 位置区域 */
.location-section {
  background: linear-gradient(135deg, #0f3460 0%, #16213e 100%);
  padding: 80px 24px;
  text-align: center;
}

.section-header.light h2 {
  color: #fff;
}

.section-header.light p {
  color: #a0c4ff;
}

.location-content {
  margin-top: 32px;
}

.location-text {
  font-size: 18px;
  color: #a0c4ff;
  margin-top: 16px;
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

/* 响应式 */
@media (max-width: 768px) {
  .page-header h1 {
    font-size: 28px;
  }
  .section-header h2 {
    font-size: 26px;
  }
}
</style>