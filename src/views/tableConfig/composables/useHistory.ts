/**
 * 撤销/重做历史记录管理
 * 通过深拷贝快照实现，最大支持50步操作
 */
import { ref, computed } from 'vue'

const MAX_HISTORY = 50

export function useHistory() {
  /** 历史记录栈 */
  const undoStack = ref<any[]>([])
  /** 重做栈 */
  const redoStack = ref<any[]>([])

  /** 是否可以撤销 */
  const canUndo = computed(() => undoStack.value.length > 0)
  /** 是否可以重做 */
  const canRedo = computed(() => redoStack.value.length > 0)

  /** 推入快照 */
  const pushSnapshot = (snapshot: any) => {
    undoStack.value.push(JSON.parse(JSON.stringify(snapshot)))
    // 限制栈大小
    if (undoStack.value.length > MAX_HISTORY) {
      undoStack.value.shift()
    }
    // 新操作清空重做栈
    redoStack.value = []
  }

  /** 撤销 */
  const undo = (): any | null => {
    if (undoStack.value.length === 0) return null
    const snapshot = undoStack.value.pop()
    if (snapshot) {
      redoStack.value.push(JSON.parse(JSON.stringify(snapshot)))
      return JSON.parse(JSON.stringify(snapshot))
    }
    return null
  }

  /** 重做 */
  const redo = (): any | null => {
    if (redoStack.value.length === 0) return null
    const snapshot = redoStack.value.pop()
    if (snapshot) {
      undoStack.value.push(JSON.parse(JSON.stringify(snapshot)))
      return JSON.parse(JSON.stringify(snapshot))
    }
    return null
  }

  /** 清空历史 */
  const clearHistory = () => {
    undoStack.value = []
    redoStack.value = []
  }

  return {
    pushSnapshot,
    undo,
    redo,
    canUndo,
    canRedo,
    clearHistory
  }
}
