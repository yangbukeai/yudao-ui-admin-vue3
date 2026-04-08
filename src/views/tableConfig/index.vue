<template>
  <!-- 表格配置工作台主入口 - 左中右三段式布局 -->
  <div class="table-config-workbench">
    <!-- 顶部全局操作栏 -->
    <TopToolbar />

    <!-- 主体区域 -->
    <div class="workbench-body">
      <!-- 左侧配置分类栏 -->
      <LeftSidebar />

      <!-- 中间实时预览区 -->
      <div class="workbench-center">
        <CenterPreview />
      </div>

      <!-- 右侧属性配置面板 -->
      <RightPanel />
    </div>
  </div>
</template>

<script lang="ts" setup>
/**
 * 表格配置工作台主入口
 * 采用 provide/inject 注入核心状态，子组件通过 useTableConfigInject() 获取
 */
import { onBeforeUnmount } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import { useTableConfig, provideTableConfig } from './composables/useTableConfig'
import TopToolbar from './components/TopToolbar.vue'
import LeftSidebar from './components/LeftSidebar.vue'
import RightPanel from './components/RightPanel.vue'
import CenterPreview from './components/CenterPreview.vue'

defineOptions({ name: 'TableConfigWorkbench' })

const message = useMessage()

// 初始化核心状态管理
const configState = useTableConfig()
// 注入状态给所有子组件
provideTableConfig(configState)

// 启动自动草稿保存
configState.saveDraft(configState.config.value)

// ============ 异常容错：未保存修改拦截 ============

/** 路由离开前拦截 */
onBeforeRouteLeave(async (_to, _from, next) => {
  if (configState.isDirty.value) {
    try {
      await message.confirm('您有未保存的配置修改，确定要离开吗？')
      next()
    } catch {
      next(false)
    }
  } else {
    next()
  }
})

/** 浏览器关闭/刷新拦截 */
const handleBeforeUnload = (e: BeforeUnloadEvent) => {
  if (configState.isDirty.value) {
    // 保存草稿
    configState.saveDraft(configState.config.value)
    e.preventDefault()
    e.returnValue = ''
  }
}

window.addEventListener('beforeunload', handleBeforeUnload)
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload)
})
</script>

<style lang="scss" scoped>
.table-config-workbench {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f7fa;
  overflow: hidden;
}

.workbench-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.workbench-center {
  flex: 1;
  overflow: auto;
  padding: 16px;
  background-color: #f0f2f5;
}
</style>
