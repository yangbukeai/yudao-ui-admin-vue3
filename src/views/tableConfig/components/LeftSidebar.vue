<template>
  <!-- 左侧配置分类栏 - 垂直 Tab 导航 -->
  <div class="left-sidebar">
    <div class="sidebar-title">配置模块</div>
    <div class="sidebar-nav">
      <div
        v-for="tab in tabs"
        :key="tab.value"
        class="nav-item"
        :class="{ active: activeTab === tab.value }"
        @click="handleTabClick(tab.value)"
      >
        <Icon :icon="tab.icon" :size="20" />
        <span class="nav-label">{{ tab.label }}</span>
        <span v-if="tab.badge" class="nav-badge">{{ tab.badge }}</span>
      </div>
    </div>

    <!-- 底部快捷操作 -->
    <div class="sidebar-footer">
      <el-tooltip content="快捷键提示" placement="right">
        <div class="footer-item" @click="showShortcuts = true">
          <Icon icon="ep:key" :size="16" />
          <span>快捷键</span>
        </div>
      </el-tooltip>
    </div>

    <!-- 快捷键弹窗 -->
    <el-dialog v-model="showShortcuts" title="快捷键说明" width="400px" destroy-on-close>
      <div class="shortcut-list">
        <div class="shortcut-item">
          <span class="shortcut-key">Ctrl + Z</span>
          <span class="shortcut-desc">撤销</span>
        </div>
        <div class="shortcut-item">
          <span class="shortcut-key">Ctrl + Y</span>
          <span class="shortcut-desc">重做</span>
        </div>
        <div class="shortcut-item">
          <span class="shortcut-key">Ctrl + S</span>
          <span class="shortcut-desc">保存草稿</span>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
/**
 * 左侧配置分类栏
 * 垂直 Tab 导航，按配置流程排序，切换 Tab 时联动右侧面板和预览区
 */
import { ref, computed } from 'vue'
import { useTableConfigInject } from '../composables/useTableConfig'
import type { SidebarTab } from '../types'

const { activeTab, setActiveTab, config } = useTableConfigInject()

/** 快捷键弹窗 */
const showShortcuts = ref(false)

/** Tab 配置列表 */
const tabs = computed(() => [
  { label: '基础设置', value: 'basic' as SidebarTab, icon: 'ep:setting' },
  { label: '列配置', value: 'column' as SidebarTab, icon: 'ep:grid', badge: config.value.columns.length },
  { label: '按钮配置', value: 'button' as SidebarTab, icon: 'ep:mouse', badge: getTotalButtonCount() },
  { label: '表格全局设置', value: 'globalSettings' as SidebarTab, icon: 'ep:operation' },
  { label: '使用权限', value: 'permission' as SidebarTab, icon: 'ep:lock' }
])

/** 获取按钮总数 */
function getTotalButtonCount(): number {
  const { global: g, batch, row } = config.value.buttons
  return g.length + batch.length + row.length
}

/** 点击 Tab */
const handleTabClick = (tab: SidebarTab) => {
  setActiveTab(tab)
}
</script>

<style lang="scss" scoped>
.left-sidebar {
  display: flex;
  flex-direction: column;
  width: 200px;
  background-color: #fff;
  border-right: 1px solid #e4e7ed;
  flex-shrink: 0;
  overflow: hidden;
}

.sidebar-title {
  padding: 16px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  border-bottom: 1px solid #f0f0f0;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  margin-bottom: 4px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #606266;
  position: relative;

  &:hover {
    background-color: #f5f7fa;
    color: #409eff;
  }

  &.active {
    background-color: #ecf5ff;
    color: #409eff;
    font-weight: 500;
  }

  .nav-label {
    font-size: 14px;
    flex: 1;
  }

  .nav-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    font-size: 12px;
    font-weight: 500;
    color: #909399;
    background-color: #f0f2f5;
    border-radius: 10px;
  }

  &.active .nav-badge {
    color: #409eff;
    background-color: #d9ecff;
  }
}

.sidebar-footer {
  padding: 8px;
  border-top: 1px solid #f0f0f0;
}

.footer-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 6px;
  cursor: pointer;
  color: #909399;
  font-size: 13px;
  transition: all 0.2s;

  &:hover {
    background-color: #f5f7fa;
    color: #606266;
  }
}

.shortcut-list {
  .shortcut-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }
  }

  .shortcut-key {
    display: inline-block;
    padding: 2px 8px;
    font-size: 13px;
    font-family: monospace;
    color: #606266;
    background-color: #f5f7fa;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
  }

  .shortcut-desc {
    font-size: 14px;
    color: #303133;
  }
}
</style>
