/**
 * 预览区 Mock 数据生成
 * 根据列配置自动生成匹配类型的模拟数据
 */
import { computed } from 'vue'
import type { ColumnConfig } from '../types'

/** 模拟姓名 */
const MOCK_NAMES = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十']
/** 模拟状态 */
const MOCK_STATUSES = [0, 1]
/** 模拟备注 */
const MOCK_REMARKS = ['正常订单', '加急处理', '待确认', '已审核', '需跟进', '']

/** 根据字段类型生成 Mock 值 */
const generateMockValue = (field: string, dataType: string, rowIndex: number): any => {
  switch (dataType) {
    case 'number':
      if (field.includes('amount') || field.includes('price')) {
        return Math.floor(Math.random() * 100000) / 100
      }
      if (field.includes('quantity') || field.includes('count')) {
        return Math.floor(Math.random() * 1000)
      }
      return rowIndex + 1
    case 'date':
      const date = new Date()
      date.setDate(date.getDate() - Math.floor(Math.random() * 365))
      return date.toISOString()
    case 'image':
      return `https://picsum.photos/seed/${rowIndex}/100/100`
    case 'link':
      return `https://example.com/detail/${rowIndex + 1}`
    case 'tag':
      if (field === 'status') return MOCK_STATUSES[rowIndex % MOCK_STATUSES.length]
      return ['标签A', '标签B', '标签C'][rowIndex % 3]
    case 'switch':
      return rowIndex % 2 === 0
    default: // text
      if (field === 'name' || field === 'creator') return MOCK_NAMES[rowIndex % MOCK_NAMES.length]
      if (field === 'remark') return MOCK_REMARKS[rowIndex % MOCK_REMARKS.length]
      if (field === 'email') return `user${rowIndex + 1}@example.com`
      if (field === 'phone') return `138${String(rowIndex).padStart(8, '0')}`
      if (field === 'title') return `数据标题 ${rowIndex + 1}`
      if (field === 'description') return `这是第 ${rowIndex + 1} 条数据的详细描述`
      return `示例数据 ${rowIndex + 1}`
  }
}

/** 生成预览 Mock 数据 */
export function usePreviewData(columns: () => ColumnConfig[], pageSize: () => number) {
  /** 生成的 Mock 数据列表 */
  const mockData = computed(() => {
    const cols = columns()
    const size = pageSize()
    const data: Record<string, any>[] = []

    for (let i = 0; i < size; i++) {
      const row: Record<string, any> = { _index: i + 1 }
      // 为每列生成对应类型的数据
      cols.forEach(col => {
        row[col.field] = generateMockValue(col.field, col.dataType, i)
      })
      // 确保 id 字段存在
      if (!row.id) row.id = i + 1
      data.push(row)
    }
    return data
  })

  /** 总条数（模拟） */
  const mockTotal = computed(() => {
    return pageSize() * 5 + Math.floor(Math.random() * 10)
  })

  return {
    mockData,
    mockTotal
  }
}
