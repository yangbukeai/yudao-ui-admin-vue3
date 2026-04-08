<template>
  <!-- 右侧属性配置面板 - 根据左侧 Tab 和选中对象动态切换内容 -->
  <div class="right-panel">
    <div class="panel-header">
      <span class="panel-title">{{ panelTitle }}</span>
      <!-- 返回按钮（当编辑列/按钮详情时显示） -->
      <el-button
        v-if="editMode"
        link
        type="primary"
        @click="handleBack"
      >
        <Icon icon="ep:back" class="mr-4px" /> 返回列表
      </el-button>
    </div>

    <div class="panel-content">
      <!-- 基础设置 -->
      <BasicSettings v-if="activeTab === 'basic'" />

      <!-- 列配置 -->
      <template v-if="activeTab === 'column'">
        <ColumnDetail v-if="editMode === 'column' && selectedColumn" />
        <ColumnConfig v-else />
      </template>

      <!-- 按钮配置 -->
      <template v-if="activeTab === 'button'">
        <ButtonDetail v-if="editMode === 'button' && selectedButton" />
        <ButtonConfig v-else />
      </template>

      <!-- 表格全局设置 -->
      <TableGlobalSettings v-if="activeTab === 'globalSettings'" />

      <!-- 使用权限设置 -->
      <PermissionSettings v-if="activeTab === 'permission'" />
    </div>
  </div>
</template>

<script lang="ts" setup>
/**
 * 右侧属性配置面板
 * 根据左侧 Tab 和选中对象动态切换配置面板内容
 */
import { computed } from 'vue'
import { useTableConfigInject } from '../composables/useTableConfig'
import BasicSettings from './panels/BasicSettings.vue'
import ColumnConfig from './panels/ColumnConfig.vue'
import ColumnDetail from './panels/ColumnDetail.vue'
import ButtonConfig from './panels/ButtonConfig.vue'
import ButtonDetail from './panels/ButtonDetail.vue'
import TableGlobalSettings from './panels/TableGlobalSettings.vue'
import PermissionSettings from './panels/PermissionSettings.vue'

const { activeTab, editMode, selectedColumn, selectedButton, selectColumn, selectButton } = useTableConfigInject()

/** 面板标题 */
const panelTitle = computed(() => {
  if (editMode.value === 'column' && selectedColumn.value) {
    return `列属性 - ${selectedColumn.value.label}`
  }
  if (editMode.value === 'button' && selectedButton.value) {
    return `按钮属性 - ${selectedButton.value.label}`
  }
  const titleMap: Record<string, string> = {
    basic: '基础设置',
    column: '列配置',
    button: '按钮配置',
    globalSettings: '表格全局设置',
    permission: '使用权限设置'
  }
  return titleMap[activeTab.value] || '属性配置'
})

/** 返回列表 */
const handleBack = () => {
  if (editMode.value === 'column') {
    selectColumn(null)
  } else if (editMode.value === 'button') {
    selectButton(null)
  }
}
</script>

<style lang="scss" scoped>
.right-panel {
  display: flex;
  flex-direction: column;
  width: 380px;
  background-color: #fff;
  border-left: 1px solid #e4e7ed;
  flex-shrink: 0;
  overflow: hidden;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid #e4e7ed;
  flex-shrink: 0;

  .panel-title {
    font-size: 15px;
    font-weight: 600;
    color: #303133;
  }
}

.panel-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}
</style>
