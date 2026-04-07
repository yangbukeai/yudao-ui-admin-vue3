<template>
  <div class="home-container">
    <el-card shadow="never" class="welcome-card">
      <el-skeleton :loading="loading" animated>
        <div class="welcome-content">
          <div class="welcome-left">
            <el-avatar :src="avatar" :size="72" class="welcome-avatar">
              <img src="@/assets/imgs/avatar.gif" alt="" />
            </el-avatar>
            <div class="welcome-info">
              <h1 class="welcome-title">
                {{ t('workplace.welcome') }} {{ username }} {{ t('workplace.happyDay') }}
              </h1>
              <p class="welcome-weather">{{ t('workplace.toady') }}，20℃ - 32℃！</p>
            </div>
          </div>
          <div class="welcome-stats">
            <div class="stat-item">
              <div class="stat-value">
                <CountTo :start-val="0" :end-val="totalSate.project" :duration="2600" />
              </div>
              <div class="stat-label">{{ t('workplace.project') }}</div>
            </div>
            <el-divider direction="vertical" class="stat-divider" />
            <div class="stat-item">
              <div class="stat-value">
                <CountTo :start-val="0" :end-val="totalSate.todo" :duration="2600" />
              </div>
              <div class="stat-label">{{ t('workplace.toDo') }}</div>
            </div>
            <el-divider direction="vertical" class="stat-divider" />
            <div class="stat-item">
              <div class="stat-value">
                <CountTo :start-val="0" :end-val="totalSate.access" :duration="2600" />
              </div>
              <div class="stat-label">{{ t('workplace.access') }}</div>
            </div>
          </div>
        </div>
      </el-skeleton>
    </el-card>

    <div class="home-content">
      <div class="main-content">
        <el-card shadow="never" class="content-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">{{ t('workplace.project') }}</span>
              <el-link
                type="primary"
                :underline="false"
                href="https://github.com/yudaocode"
                target="_blank"
              >
                {{ t('action.more') }}
              </el-link>
            </div>
          </template>
          <el-skeleton :loading="loading" animated>
            <div class="project-grid">
              <el-card
                v-for="(item, index) in projects"
                :key="`card-${index}`"
                shadow="hover"
                class="project-card"
                @click="handleProjectClick(item.message)"
              >
                <div class="project-icon">
                  <Icon :icon="item.icon" :size="28" :style="{ color: item.color }" />
                </div>
                <h4 class="project-name">{{ item.name }}</h4>
                <p class="project-desc">{{ t(item.message) }}</p>
                <div class="project-meta">
                  <span class="project-type">{{ item.personal }}</span>
                  <span class="project-time">{{ formatTime(item.time, 'yyyy-MM-dd') }}</span>
                </div>
              </el-card>
            </div>
          </el-skeleton>
        </el-card>

        <el-card shadow="never" class="content-card chart-card">
          <el-skeleton :loading="loading" animated>
            <div class="chart-grid">
              <div class="chart-item">
                <Echart :options="pieOptionsData" :height="300" />
              </div>
              <div class="chart-item">
                <Echart :options="barOptionsData" :height="300" />
              </div>
            </div>
          </el-skeleton>
        </el-card>
      </div>

      <div class="side-content">
        <el-card shadow="never" class="content-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">{{ t('workplace.shortcutOperation') }}</span>
            </div>
          </template>
          <el-skeleton :loading="loading" animated>
            <div class="shortcut-grid">
              <div
                v-for="item in shortcut"
                :key="`team-${item.name}`"
                class="shortcut-item"
                @click="handleShortcutClick(item.url)"
              >
                <Icon :icon="item.icon" :size="22" :style="{ color: item.color }" />
                <span class="shortcut-name">{{ item.name }}</span>
              </div>
            </div>
          </el-skeleton>
        </el-card>

        <el-card shadow="never" class="content-card notice-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">{{ t('workplace.notice') }}</span>
              <el-link type="primary" :underline="false">{{ t('action.more') }}</el-link>
            </div>
          </template>
          <el-skeleton :loading="loading" animated>
            <div class="notice-list">
              <div v-for="(item, index) in notice" :key="`dynamics-${index}`" class="notice-item">
                <el-avatar :src="avatar" :size="40" class="notice-avatar">
                  <img src="@/assets/imgs/avatar.gif" alt="" />
                </el-avatar>
                <div class="notice-content">
                  <p class="notice-title">
                    <Highlight :keys="item.keys.map((v) => t(v))">
                      {{ item.type }} : {{ item.title }}
                    </Highlight>
                  </p>
                  <span class="notice-date">{{ formatTime(item.date, 'yyyy-MM-dd') }}</span>
                </div>
              </div>
            </div>
          </el-skeleton>
        </el-card>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { set } from 'lodash-es'
import { EChartsOption } from 'echarts'
import { formatTime } from '@/utils'

import { useUserStore } from '@/store/modules/user'
import type { WorkplaceTotal, Project, Notice, Shortcut } from './types'
import { pieOptions, barOptions } from './echarts-data'
import { useRouter } from 'vue-router'

defineOptions({ name: 'Index' })

const { t } = useI18n()
const router = useRouter()
const userStore = useUserStore()
const loading = ref(true)
const avatar = userStore.getUser.avatar
const username = userStore.getUser.nickname
const pieOptionsData = reactive<EChartsOption>(pieOptions) as EChartsOption

let totalSate = reactive<WorkplaceTotal>({
  project: 0,
  access: 0,
  todo: 0
})

const getCount = async () => {
  const data = {
    project: 40,
    access: 2340,
    todo: 10
  }
  totalSate = Object.assign(totalSate, data)
}

let projects = reactive<Project[]>([])
const getProject = async () => {
  const data = [
    {
      name: 'ruoyi-vue-pro',
      icon: 'simple-icons:springboot',
      message: 'github.com/YunaiV/ruoyi-vue-pro',
      personal: 'Spring Boot 单体架构',
      time: new Date('2025-01-02'),
      color: '#6DB33F'
    },
    {
      name: 'yudao-ui-admin-vue3',
      icon: 'ep:element-plus',
      message: 'github.com/yudaocode/yudao-ui-admin-vue3',
      personal: 'Vue3 + element-plus 管理后台',
      time: new Date('2025-02-03'),
      color: '#409EFF'
    },
    {
      name: 'yudao-ui-mall-uniapp',
      icon: 'icon-park-outline:mall-bag',
      message: 'github.com/yudaocode/yudao-ui-mall-uniapp',
      personal: 'Vue3 + uniapp 商城手机端',
      time: new Date('2025-03-04'),
      color: '#ff4d4f'
    },
    {
      name: 'yudao-cloud',
      icon: 'material-symbols:cloud-outline',
      message: 'github.com/YunaiV/yudao-cloud',
      personal: 'Spring Cloud 微服务架构',
      time: new Date('2025-04-05'),
      color: '#1890ff'
    },
    {
      name: 'yudao-ui-admin-vben',
      icon: 'devicon:antdesign',
      message: 'github.com/yudaocode/yudao-ui-admin-vben',
      personal: 'Vue3 + vben5(antd) 管理后台',
      time: new Date('2025-05-06'),
      color: '#e18525'
    },
    {
      name: 'yudao-ui-admin-uniapp',
      icon: 'ant-design:mobile',
      message: 'github.com/yudaocode/yudao-ui-admin-uniapp',
      personal: 'Vue3 + uniapp 管理手机端',
      time: new Date('2025-06-01'),
      color: '#2979ff'
    }
  ]
  projects = Object.assign(projects, data)
}

let notice = reactive<Notice[]>([])
const getNotice = async () => {
  const data = [
    {
      title: '系统支持 JDK 8/17/21，Vue 2/3',
      type: '技术兼容性',
      keys: ['JDK', 'Vue'],
      date: new Date()
    },
    {
      title: '后端提供 Spring Boot 2.7/3.2 + Cloud 双架构',
      type: '架构灵活性',
      keys: ['Boot', 'Cloud'],
      date: new Date()
    },
    {
      title: '全部开源，个人与企业可 100% 直接使用，无需授权',
      type: '开源免授权',
      keys: ['无需授权'],
      date: new Date()
    },
    {
      title: '国内使用最广泛的快速开发平台，远超 10w+ 企业使用',
      type: '广泛企业认可',
      keys: ['最广泛', '10w+'],
      date: new Date()
    }
  ]
  notice = Object.assign(notice, data)
}

let shortcut = reactive<Shortcut[]>([])

const getShortcut = async () => {
  const data = [
    {
      name: '首页',
      icon: 'ion:home-outline',
      url: '/',
      color: '#1fdaca'
    },
    {
      name: '商城中心',
      icon: 'ep:shop',
      url: '/mall/home',
      color: '#ff6b6b'
    },
    {
      name: 'AI 大模型',
      icon: 'tabler:ai',
      url: '/ai/chat',
      color: '#7c3aed'
    },
    {
      name: 'ERP 系统',
      icon: 'simple-icons:erpnext',
      url: '/erp/home',
      color: '#3fb27f'
    },
    {
      name: 'CRM 系统',
      icon: 'simple-icons:civicrm',
      url: '/crm/backlog',
      color: '#4daf1bc9'
    },
    {
      name: 'IoT 物联网',
      icon: 'fa-solid:hdd',
      url: '/iot/home',
      color: '#1a73e8'
    }
  ]
  shortcut = Object.assign(shortcut, data)
}

const getUserAccessSource = async () => {
  const data = [
    { value: 335, name: 'analysis.directAccess' },
    { value: 310, name: 'analysis.mailMarketing' },
    { value: 234, name: 'analysis.allianceAdvertising' },
    { value: 135, name: 'analysis.videoAdvertising' },
    { value: 1548, name: 'analysis.searchEngines' }
  ]
  set(
    pieOptionsData,
    'legend.data',
    data.map((v) => t(v.name))
  )
  pieOptionsData!.series![0].data = data.map((v) => {
    return {
      name: t(v.name),
      value: v.value
    }
  })
}
const barOptionsData = reactive<EChartsOption>(barOptions) as EChartsOption

const getWeeklyUserActivity = async () => {
  const data = [
    { value: 13253, name: 'analysis.monday' },
    { value: 34235, name: 'analysis.tuesday' },
    { value: 26321, name: 'analysis.wednesday' },
    { value: 12340, name: 'analysis.thursday' },
    { value: 24643, name: 'analysis.friday' },
    { value: 1322, name: 'analysis.saturday' },
    { value: 1324, name: 'analysis.sunday' }
  ]
  set(
    barOptionsData,
    'xAxis.data',
    data.map((v) => t(v.name))
  )
  set(barOptionsData, 'series', [
    {
      name: t('analysis.activeQuantity'),
      data: data.map((v) => v.value),
      type: 'bar'
    }
  ])
}

const getAllApi = async () => {
  await Promise.all([
    getCount(),
    getProject(),
    getNotice(),
    getShortcut(),
    getUserAccessSource(),
    getWeeklyUserActivity()
  ])
  loading.value = false
}

const handleProjectClick = (message: string) => {
  window.open(`https://${message}`, '_blank')
}

const handleShortcutClick = (url: string) => {
  router.push(url)
}

getAllApi()
</script>

<style lang="scss" scoped>
.home-container {
  padding: 20px;
  background: var(--el-bg-color-page);
  min-height: calc(100vh - 140px);
}

.welcome-card {
  margin-bottom: 16px;
  border-radius: 12px;

  :deep(.el-card__body) {
    padding: 24px;
  }
}

.welcome-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.welcome-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.welcome-avatar {
  border: 3px solid var(--el-color-primary-light-7);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.welcome-info {
  .welcome-title {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    color: var(--el-text-color-primary);
    line-height: 1.4;
  }

  .welcome-weather {
    margin: 8px 0 0;
    font-size: 14px;
    color: var(--el-text-color-secondary);
  }
}

.welcome-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 12px 24px;
  background: var(--el-fill-color-light);
  border-radius: 10px;
}

.stat-item {
  text-align: center;
  min-width: 80px;

  .stat-value {
    font-size: 26px;
    font-weight: 600;
    color: var(--el-color-primary);
    line-height: 1.2;
  }

  .stat-label {
    margin-top: 4px;
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }
}

.stat-divider {
  height: 40px;
  border-color: var(--el-border-color);
}

.home-content {
  display: flex;
  gap: 16px;

  @media (max-width: 1200px) {
    flex-direction: column;
  }
}

.main-content {
  flex: 1;
  min-width: 0;
}

.side-content {
  width: 360px;
  flex-shrink: 0;

  @media (max-width: 1200px) {
    width: 100%;
  }
}

.content-card {
  border-radius: 12px;
  margin-bottom: 16px;

  :deep(.el-card__header) {
    padding: 16px 20px;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  :deep(.el-card__body) {
    padding: 20px;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .card-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 1400px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.project-card {
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  :deep(.el-card__body) {
    padding: 20px;
  }

  .project-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 12px;
    background: var(--el-fill-color-light);
    margin-bottom: 16px;
  }

  .project-name {
    margin: 0 0 8px;
    font-size: 15px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .project-desc {
    margin: 0;
    font-size: 12px;
    color: var(--el-text-color-secondary);
    line-height: 1.5;
  }

  .project-meta {
    display: flex;
    justify-content: space-between;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--el-border-color-lighter);
    font-size: 12px;
    color: var(--el-text-color-secondary);
  }
}

.chart-card {
  :deep(.el-card__body) {
    padding: 16px 20px 20px;
  }
}

.chart-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 16px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
}

.chart-item {
  min-width: 0;
}

.shortcut-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.shortcut-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: var(--el-fill-color-light);
  }

  .shortcut-name {
    font-size: 12px;
    color: var(--el-text-color-primary);
    text-align: center;
  }
}

.notice-card {
  .notice-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
}

.notice-item {
  display: flex;
  gap: 12px;

  .notice-avatar {
    flex-shrink: 0;
    border: 2px solid var(--el-color-primary-light-7);
  }

  .notice-content {
    flex: 1;
    min-width: 0;

    .notice-title {
      margin: 0;
      font-size: 13px;
      color: var(--el-text-color-primary);
      line-height: 1.5;
    }

    .notice-date {
      font-size: 12px;
      color: var(--el-text-color-secondary);
    }
  }
}

:deep(.el-divider--horizontal) {
  margin: 0;
}
</style>
