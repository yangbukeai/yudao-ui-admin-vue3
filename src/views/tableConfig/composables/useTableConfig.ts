/**
 * 核心状态管理 composable
 * 管理整个表格配置的响应式状态、选中状态、编辑模式
 */
import { ref, computed, provide, inject, watch } from 'vue'
import type { InjectionKey } from 'vue'
import type {
  TableConfig, SidebarTab, ButtonSubTab, EditMode,
  ColumnConfig, ButtonConfig
} from '../types'
import { createDefaultTableConfig, generateId } from '../constants'
import { useHistory } from './useHistory'
import { useAutoDraft } from './useAutoDraft'

/** 注入 Key */
export const TABLE_CONFIG_KEY: InjectionKey<ReturnType<typeof useTableConfig>> = Symbol('tableConfig')

/** 创建表格配置状态管理 */
export function useTableConfig(initialConfig?: TableConfig) {
  // ============ 核心配置数据 ============
  const config = ref<TableConfig>(initialConfig || createDefaultTableConfig())

  // ============ UI 状态 ============
  /** 当前左侧 Tab */
  const activeTab = ref<SidebarTab>('basic')
  /** 按钮子 Tab（全局/批量/行内） */
  const buttonSubTab = ref<ButtonSubTab>('global')
  /** 选中的列 ID */
  const selectedColumnId = ref<string | null>(null)
  /** 选中的按钮 ID */
  const selectedButtonId = ref<string | null>(null)
  /** 当前编辑模式 */
  const editMode = ref<EditMode>(null)
  /** 是否有未保存修改 */
  const isDirty = ref(false)
  /** 加载状态 */
  const loading = ref(false)

  // ============ 历史记录（撤销/重做） ============
  const { pushSnapshot, undo: historyUndo, redo: historyRedo, canUndo, canRedo } = useHistory()

  // ============ 自动草稿 ============
  const { saveDraft, loadDraft, clearDraft, hasDraft } = useAutoDraft()

  // ============ 计算属性 ============

  /** 当前选中的列配置 */
  const selectedColumn = computed<ColumnConfig | null>(() => {
    if (!selectedColumnId.value) return null
    return config.value.columns.find(c => c.id === selectedColumnId.value) || null
  })

  /** 当前选中的按钮配置 */
  const selectedButton = computed<ButtonConfig | null>(() => {
    if (!selectedButtonId.value) return null
    const allButtons = [
      ...config.value.buttons.global,
      ...config.value.buttons.batch,
      ...config.value.buttons.row
    ]
    return allButtons.find(b => b.id === selectedButtonId.value) || null
  })

  // ============ 方法 ============

  /** 记录快照（用于撤销/重做） */
  const recordSnapshot = () => {
    pushSnapshot(JSON.parse(JSON.stringify(config.value)))
    isDirty.value = true
  }

  /** 撤销 */
  const undo = () => {
    const snapshot = historyUndo()
    if (snapshot) {
      config.value = snapshot as TableConfig
    }
  }

  /** 重做 */
  const redo = () => {
    const snapshot = historyRedo()
    if (snapshot) {
      config.value = snapshot as TableConfig
    }
  }

  /** 切换左侧 Tab */
  const setActiveTab = (tab: SidebarTab) => {
    activeTab.value = tab
    // 切换 Tab 时清除选中状态
    selectedColumnId.value = null
    selectedButtonId.value = null
    editMode.value = null
  }

  /** 选中列 */
  const selectColumn = (columnId: string | null) => {
    selectedColumnId.value = columnId
    selectedButtonId.value = null
    editMode.value = columnId ? 'column' : null
  }

  /** 选中按钮 */
  const selectButton = (buttonId: string | null) => {
    selectedButtonId.value = buttonId
    selectedColumnId.value = null
    editMode.value = buttonId ? 'button' : null
  }

  /** 更新列配置 */
  const updateColumn = (columnId: string, updates: Partial<ColumnConfig>) => {
    const index = config.value.columns.findIndex(c => c.id === columnId)
    if (index !== -1) {
      recordSnapshot()
      config.value.columns[index] = { ...config.value.columns[index], ...updates }
    }
  }

  /** 添加列 */
  const addColumn = (column: ColumnConfig) => {
    recordSnapshot()
    config.value.columns.push(column)
  }

  /** 删除列 */
  const removeColumn = (columnId: string) => {
    recordSnapshot()
    config.value.columns = config.value.columns.filter(c => c.id !== columnId)
    if (selectedColumnId.value === columnId) {
      selectedColumnId.value = null
      editMode.value = null
    }
  }

  /** 批量删除列 */
  const removeColumns = (columnIds: string[]) => {
    recordSnapshot()
    config.value.columns = config.value.columns.filter(c => !columnIds.includes(c.id))
    if (selectedColumnId.value && columnIds.includes(selectedColumnId.value)) {
      selectedColumnId.value = null
      editMode.value = null
    }
  }

  /** 更新列排序 */
  const reorderColumns = (columns: ColumnConfig[]) => {
    recordSnapshot()
    config.value.columns = columns
  }

  /** 更新按钮配置 */
  const updateButton = (buttonId: string, updates: Partial<ButtonConfig>) => {
    const scenes: ('global' | 'batch' | 'row')[] = ['global', 'batch', 'row']
    for (const scene of scenes) {
      const index = config.value.buttons[scene].findIndex(b => b.id === buttonId)
      if (index !== -1) {
        recordSnapshot()
        config.value.buttons[scene][index] = { ...config.value.buttons[scene][index], ...updates }
        return
      }
    }
  }

  /** 添加按钮 */
  const addButton = (scene: 'global' | 'batch' | 'row', button: ButtonConfig) => {
    recordSnapshot()
    config.value.buttons[scene].push(button)
  }

  /** 删除按钮 */
  const removeButton = (buttonId: string) => {
    const scenes: ('global' | 'batch' | 'row')[] = ['global', 'batch', 'row']
    for (const scene of scenes) {
      const index = config.value.buttons[scene].findIndex(b => b.id === buttonId)
      if (index !== -1) {
        recordSnapshot()
        config.value.buttons[scene].splice(index, 1)
        if (selectedButtonId.value === buttonId) {
          selectedButtonId.value = null
          editMode.value = null
        }
        return
      }
    }
  }

  /** 更新按钮排序 */
  const reorderButtons = (scene: 'global' | 'batch' | 'row', buttons: ButtonConfig[]) => {
    recordSnapshot()
    config.value.buttons[scene] = buttons
  }

  /** 更新全局设置 */
  const updateGlobalSettings = (updates: Partial<typeof config.value.globalSettings>) => {
    recordSnapshot()
    config.value.globalSettings = { ...config.value.globalSettings, ...updates }
  }

  /** 更新权限设置 */
  const updatePermissions = (updates: Partial<typeof config.value.permissions>) => {
    recordSnapshot()
    config.value.permissions = { ...config.value.permissions, ...updates }
  }

  /** 更新基础信息 */
  const updateBasicInfo = (updates: Partial<Pick<TableConfig, 'name' | 'description' | 'scope'>>) => {
    recordSnapshot()
    Object.assign(config.value, updates)
  }

  /** 重置为默认配置 */
  const resetToDefault = () => {
    recordSnapshot()
    const defaultConfig = createDefaultTableConfig()
    // 保留基础信息
    defaultConfig.name = config.value.name
    defaultConfig.description = config.value.description
    defaultConfig.id = config.value.id
    config.value = defaultConfig
  }

  /** 导入配置 */
  const importConfig = (importedConfig: TableConfig) => {
    recordSnapshot()
    config.value = importedConfig
    isDirty.value = true
  }

  /** 导出配置 */
  const exportConfig = (): string => {
    return JSON.stringify(config.value, null, 2)
  }

  /** 标记为已保存 */
  const markSaved = () => {
    isDirty.value = false
    clearDraft()
  }

  return {
    // 状态
    config,
    activeTab,
    buttonSubTab,
    selectedColumnId,
    selectedButtonId,
    editMode,
    isDirty,
    loading,
    // 计算属性
    selectedColumn,
    selectedButton,
    canUndo,
    canRedo,
    hasDraft,
    // 方法
    setActiveTab,
    selectColumn,
    selectButton,
    updateColumn,
    addColumn,
    removeColumn,
    removeColumns,
    reorderColumns,
    updateButton,
    addButton,
    removeButton,
    reorderButtons,
    updateGlobalSettings,
    updatePermissions,
    updateBasicInfo,
    resetToDefault,
    importConfig,
    exportConfig,
    undo,
    redo,
    recordSnapshot,
    markSaved,
    saveDraft,
    loadDraft,
    clearDraft
  }
}

/** 提供表格配置状态 */
export function provideTableConfig(configState: ReturnType<typeof useTableConfig>) {
  provide(TABLE_CONFIG_KEY, configState)
}

/** 注入表格配置状态 */
export function useTableConfigInject() {
  const state = inject(TABLE_CONFIG_KEY)
  if (!state) {
    throw new Error('useTableConfigInject 必须在 provideTableConfig 之后使用')
  }
  return state
}
