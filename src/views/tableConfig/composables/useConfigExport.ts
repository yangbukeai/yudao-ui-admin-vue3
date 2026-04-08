/**
 * 配置导入/导出 composable
 * 支持 JSON 格式的配置文件导入导出
 */
import type { TableConfig } from '../types'

/** 必须包含的字段 */
const REQUIRED_FIELDS: (keyof TableConfig)[] = ['columns', 'buttons', 'globalSettings']

/** 校验导入的配置合法性 */
export function validateImportConfig(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data || typeof data !== 'object') {
    errors.push('配置数据格式错误，必须为 JSON 对象')
    return { valid: false, errors }
  }

  // 检查必须字段
  for (const field of REQUIRED_FIELDS) {
    if (!(field in data)) {
      errors.push(`缺少必要字段: ${field}`)
    }
  }

  // 校验 columns
  if (data.columns && !Array.isArray(data.columns)) {
    errors.push('columns 必须为数组')
  }

  // 校验 buttons
  if (data.buttons) {
    if (typeof data.buttons !== 'object') {
      errors.push('buttons 必须为对象')
    } else {
      if (!Array.isArray(data.buttons.global)) errors.push('buttons.global 必须为数组')
      if (!Array.isArray(data.buttons.batch)) errors.push('buttons.batch 必须为数组')
      if (!Array.isArray(data.buttons.row)) errors.push('buttons.row 必须为数组')
    }
  }

  // 校验 globalSettings
  if (data.globalSettings && typeof data.globalSettings !== 'object') {
    errors.push('globalSettings 必须为对象')
  }

  return { valid: errors.length === 0, errors }
}

/** 导出配置为 JSON 文件 */
export function exportConfigToFile(config: TableConfig) {
  const jsonStr = JSON.stringify(config, null, 2)
  const blob = new Blob([jsonStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const dateStr = new Date().toISOString().slice(0, 10)
  const fileName = `${config.name || '表格配置'}_${dateStr}.json`

  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/** 从文件读取配置 */
export function readConfigFromFile(file: File): Promise<any> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        resolve(data)
      } catch {
        reject(new Error('文件内容不是有效的 JSON 格式'))
      }
    }
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsText(file)
  })
}
