<template>
  <!-- 顶部全局操作栏 -->
  <div class="top-toolbar">
    <!-- 左侧：配置名称与状态 -->
    <div class="toolbar-left">
      <span class="config-name">{{ config.name || '未命名配置' }}</span>
      <el-tag :type="config.status === 'published' ? 'success' : 'info'" size="small" class="ml-8px">
        {{ config.status === 'published' ? '已发布' : '草稿' }}
      </el-tag>
      <el-tag v-if="config.scope === 'public'" type="warning" size="small" class="ml-4px">
        公共配置
      </el-tag>
      <el-tag v-if="isDirty" type="danger" size="small" class="ml-4px">
        未保存
      </el-tag>
    </div>

    <!-- 中间：撤销/重做 -->
    <div class="toolbar-center">
      <el-tooltip content="撤销 (Ctrl+Z)" placement="bottom">
        <el-button :icon="RefreshLeft" :disabled="!canUndo" circle size="small" @click="handleUndo" />
      </el-tooltip>
      <el-tooltip content="重做 (Ctrl+Y)" placement="bottom">
        <el-button :icon="RefreshRight" :disabled="!canRedo" circle size="small" @click="handleRedo" />
      </el-tooltip>
    </div>

    <!-- 右侧：操作按钮组 -->
    <div class="toolbar-right">
      <!-- 预览 -->
      <el-button @click="handlePreview">
        <Icon icon="ep:view" class="mr-4px" /> 预览
      </el-button>

      <!-- 保存（下拉） -->
      <el-dropdown split-button type="primary" @click="handleSaveDraft" @command="handleSaveCommand">
        <Icon icon="ep:check" class="mr-4px" /> 保存
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="draft">仅保存草稿</el-dropdown-item>
            <el-dropdown-item command="publish">保存并发布</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 导入导出 -->
      <el-dropdown @command="handleImportExport">
        <el-button>
          <Icon icon="ep:folder-opened" class="mr-4px" /> 导入/导出
          <Icon icon="ep:arrow-down" class="ml-4px" />
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="import">导入配置文件</el-dropdown-item>
            <el-dropdown-item command="export">导出当前配置</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 重置 -->
      <el-tooltip content="重置为默认配置" placement="bottom">
        <el-button @click="handleReset">
          <Icon icon="ep:refresh" class="mr-4px" /> 重置
        </el-button>
      </el-tooltip>

      <!-- 关闭 -->
      <el-tooltip content="关闭工作台" placement="bottom">
        <el-button @click="handleClose">
          <Icon icon="ep:close" />
        </el-button>
      </el-tooltip>
    </div>

    <!-- 全屏预览弹窗 -->
    <el-dialog v-model="previewVisible" title="配置预览" fullscreen destroy-on-close>
      <CenterPreview :fullscreen="true" />
    </el-dialog>

    <!-- 导入文件隐藏 input -->
    <input
      ref="importInputRef"
      type="file"
      accept=".json"
      style="display: none"
      @change="handleFileImport"
    />
  </div>
</template>

<script lang="ts" setup>
/**
 * 顶部全局操作栏
 * 承载配置名称展示、撤销/重做、保存/发布、导入导出、重置、关闭等全局操作
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { RefreshLeft, RefreshRight } from '@element-plus/icons-vue'
import { useTableConfigInject } from '../composables/useTableConfig'
import { exportConfigToFile, readConfigFromFile, validateImportConfig } from '../composables/useConfigExport'
import CenterPreview from './CenterPreview.vue'

const message = useMessage()
const router = useRouter()

const {
  config, isDirty, canUndo, canRedo,
  undo, redo, resetToDefault, importConfig, markSaved, saveDraft
} = useTableConfigInject()

/** 全屏预览弹窗 */
const previewVisible = ref(false)
/** 导入文件 input */
const importInputRef = ref<HTMLInputElement>()

// ============ 撤销/重做 ============
const handleUndo = () => undo()
const handleRedo = () => redo()

// ============ 预览 ============
const handlePreview = () => {
  previewVisible.value = true
}

// ============ 保存 ============
const handleSaveDraft = () => {
  saveDraft(config.value)
  markSaved()
  message.success('草稿已保存')
}

const handleSaveCommand = (command: string) => {
  if (command === 'draft') {
    handleSaveDraft()
  } else if (command === 'publish') {
    config.value.status = 'published'
    saveDraft(config.value)
    markSaved()
    message.success('配置已发布')
  }
}

// ============ 导入导出 ============
const handleImportExport = (command: string) => {
  if (command === 'import') {
    importInputRef.value?.click()
  } else if (command === 'export') {
    exportConfigToFile(config.value)
    message.success('配置已导出')
  }
}

const handleFileImport = async (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return

  try {
    const data = await readConfigFromFile(file)
    const { valid, errors } = validateImportConfig(data)

    if (!valid) {
      message.error(`配置校验失败: ${errors.join('; ')}`)
      return
    }

    await message.confirm('导入将覆盖当前配置，确定继续吗？')
    importConfig(data)
    message.success('配置导入成功')
  } catch (err: any) {
    if (err !== 'cancel') {
      message.error(err.message || '导入失败')
    }
  } finally {
    // 重置 input
    if (importInputRef.value) importInputRef.value.value = ''
  }
}

// ============ 重置 ============
const handleReset = async () => {
  try {
    await message.confirm('重置后将恢复到系统初始默认配置，当前修改将丢失，是否继续？')
    resetToDefault()
    message.success('已重置为默认配置')
  } catch {}
}

// ============ 关闭 ============
const handleClose = async () => {
  if (isDirty.value) {
    try {
      await message.confirm('您有未保存的配置修改，确定要离开吗？')
      router.back()
    } catch {}
  } else {
    router.back()
  }
}

// ============ 键盘快捷键 ============
const handleKeyDown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
    e.preventDefault()
    handleUndo()
  }
  if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
    e.preventDefault()
    handleRedo()
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault()
    handleSaveDraft()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeyDown))
onUnmounted(() => window.removeEventListener('keydown', handleKeyDown))
</script>

<style lang="scss" scoped>
.top-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 16px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  z-index: 10;
  flex-shrink: 0;
}

.toolbar-left {
  display: flex;
  align-items: center;
  min-width: 0;

  .config-name {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 200px;
  }
}

.toolbar-center {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
