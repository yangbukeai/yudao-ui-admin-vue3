/**
 * 自动草稿保存 composable
 * 每30秒自动保存到 localStorage，支持恢复草稿
 */
import { ref, onMounted, onUnmounted } from 'vue'
import type { TableConfig } from '../types'

const DRAFT_STORAGE_KEY = 'table_config_draft'
const AUTO_SAVE_INTERVAL = 30000 // 30秒

export function useAutoDraft() {
  /** 是否存在草稿 */
  const hasDraft = ref(false)
  /** 自动保存定时器 */
  let timer: ReturnType<typeof setInterval> | null = null

  /** 保存草稿到 localStorage */
  const saveDraft = (config: TableConfig) => {
    try {
      const draftData = {
        config,
        savedAt: new Date().toISOString()
      }
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData))
      hasDraft.value = true
    } catch (e) {
      console.warn('草稿保存失败:', e)
    }
  }

  /** 从 localStorage 加载草稿 */
  const loadDraft = (): TableConfig | null => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY)
      if (raw) {
        const draftData = JSON.parse(raw)
        return draftData.config as TableConfig
      }
    } catch (e) {
      console.warn('草稿加载失败:', e)
    }
    return null
  }

  /** 清除草稿 */
  const clearDraft = () => {
    localStorage.removeItem(DRAFT_STORAGE_KEY)
    hasDraft.value = false
  }

  /** 检查是否存在草稿 */
  const checkDraft = () => {
    hasDraft.value = !!localStorage.getItem(DRAFT_STORAGE_KEY)
  }

  /** 启动自动保存 */
  const startAutoSave = (getConfig: () => TableConfig) => {
    stopAutoSave()
    timer = setInterval(() => {
      saveDraft(getConfig())
    }, AUTO_SAVE_INTERVAL)
  }

  /** 停止自动保存 */
  const stopAutoSave = () => {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  onMounted(() => {
    checkDraft()
  })

  onUnmounted(() => {
    stopAutoSave()
  })

  return {
    hasDraft,
    saveDraft,
    loadDraft,
    clearDraft,
    startAutoSave,
    stopAutoSave
  }
}
