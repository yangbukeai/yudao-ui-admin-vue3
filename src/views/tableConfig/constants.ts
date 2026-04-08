/**
 * 动态表格配置 - 常量定义
 * 包含默认配置、枚举选项、系统字段库等
 */
import type {
  TableConfig, ColumnConfig, ButtonConfig, ButtonGroupConfig,
  GlobalSettings, PermissionConfig, ConditionGroup, FormatConfig,
  ActionColumnConfig, AfterSubmitConfig, SystemField, ConditionOperator
} from './types'

// ======================== ID 生成器 ========================

/** 生成唯一ID */
export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}

// ======================== 条件运算符选项 ========================

/** 条件运算符选项列表 */
export const CONDITION_OPERATORS: { label: string; value: ConditionOperator }[] = [
  { label: '等于', value: 'eq' },
  { label: '不等于', value: 'neq' },
  { label: '大于', value: 'gt' },
  { label: '大于等于', value: 'gte' },
  { label: '小于', value: 'lt' },
  { label: '小于等于', value: 'lte' },
  { label: '包含', value: 'contains' },
  { label: '不包含', value: 'notContains' },
  { label: '在...中', value: 'in' },
  { label: '不在...中', value: 'notIn' },
  { label: '为空', value: 'empty' },
  { label: '不为空', value: 'notEmpty' }
]

// ======================== 列数据类型选项 ========================

/** 列数据类型选项 */
export const COLUMN_DATA_TYPES = [
  { label: '文本', value: 'text', icon: 'ep:document' },
  { label: '数字', value: 'number', icon: 'ep:coin' },
  { label: '日期', value: 'date', icon: 'ep:calendar' },
  { label: '图片', value: 'image', icon: 'ep:picture' },
  { label: '链接', value: 'link', icon: 'ep:link' },
  { label: '标签', value: 'tag', icon: 'ep:price-tag' },
  { label: '状态开关', value: 'switch', icon: 'ep:switch' }
]

/** 日期格式选项 */
export const DATE_FORMAT_OPTIONS = [
  { label: 'YYYY-MM-DD', value: 'YYYY-MM-DD' },
  { label: 'YYYY-MM-DD HH:mm:ss', value: 'YYYY-MM-DD HH:mm:ss' },
  { label: 'YYYY/MM/DD', value: 'YYYY/MM/DD' },
  { label: 'MM-DD HH:mm', value: 'MM-DD HH:mm' },
  { label: 'YYYY年MM月DD日', value: 'YYYY年MM月DD日' }
]

/** 对齐方式选项 */
export const ALIGN_OPTIONS = [
  { label: '左对齐', value: 'left', icon: 'ep:back' },
  { label: '居中', value: 'center', icon: 'ep:minus' },
  { label: '右对齐', value: 'right', icon: 'ep:right' }
]

/** 筛选类型选项 */
export const FILTER_TYPE_OPTIONS = [
  { label: '文本模糊搜索', value: 'text' },
  { label: '下拉选项筛选', value: 'select' },
  { label: '日期范围筛选', value: 'dateRange' },
  { label: '数字范围筛选', value: 'numberRange' }
]

// ======================== 按钮类型/尺寸选项 ========================

/** 按钮类型选项 */
export const BUTTON_TYPE_OPTIONS = [
  { label: '主要按钮', value: 'primary' },
  { label: '默认按钮', value: 'default' },
  { label: '文本按钮', value: 'text' },
  { label: '危险按钮', value: 'danger' },
  { label: '成功按钮', value: 'success' },
  { label: '警告按钮', value: 'warning' },
  { label: '信息按钮', value: 'info' }
]

/** 按钮尺寸选项 */
export const BUTTON_SIZE_OPTIONS = [
  { label: '大', value: 'large' },
  { label: '默认', value: 'default' },
  { label: '小', value: 'small' }
]

/** 动作类型选项 */
export const ACTION_TYPE_OPTIONS = [
  { label: '弹出确认框', value: 'confirm', icon: 'ep:question-filled', description: '删除、审核等高风险操作' },
  { label: '弹出表单弹框', value: 'formDialog', icon: 'ep:edit', description: '新增、编辑、数据录入' },
  { label: '弹出详情弹框', value: 'detailDialog', icon: 'ep:view', description: '查看完整数据详情' },
  { label: '页面跳转', value: 'pageJump', icon: 'ep:position', description: '跳转到详情页、关联页面' },
  { label: '直接接口请求', value: 'apiRequest', icon: 'ep:connection', description: '一键审核、状态变更' },
  { label: '文件下载/导出', value: 'fileDownload', icon: 'ep:download', description: '表格数据导出、附件下载' }
]

/** 表单字段类型选项 */
export const FORM_FIELD_TYPE_OPTIONS = [
  { label: '文本输入框', value: 'input' },
  { label: '数字输入框', value: 'number' },
  { label: '文本域', value: 'textarea' },
  { label: '下拉选择框', value: 'select' },
  { label: '单选框', value: 'radio' },
  { label: '复选框', value: 'checkbox' },
  { label: '日期选择器', value: 'date' },
  { label: '图片上传', value: 'upload' },
  { label: '富文本编辑器', value: 'richtext' }
]

/** 弹框尺寸选项 */
export const DIALOG_SIZE_OPTIONS = [
  { label: '小 (30%)', value: 'small', width: '30%' },
  { label: '中 (50%)', value: 'medium', width: '50%' },
  { label: '大 (70%)', value: 'large', width: '70%' }
]

/** 弹框尺寸映射 */
export const DIALOG_SIZE_MAP: Record<string, string> = {
  small: '30%',
  medium: '50%',
  large: '70%'
}

/** 标签预设颜色 */
export const TAG_PRESET_COLORS = [
  '#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399',
  '#00BCD4', '#9C27B0', '#FF5722', '#795548', '#607D8B'
]

// ======================== 角色选项（Mock） ========================

/** 角色选项列表（Mock 数据，实际从API获取） */
export const ROLE_OPTIONS = [
  { label: '超级管理员', value: 'super_admin' },
  { label: '管理员', value: 'admin' },
  { label: '运营', value: 'operator' },
  { label: '编辑', value: 'editor' },
  { label: '普通用户', value: 'user' }
]

// ======================== 系统字段库（Mock） ========================

/** 系统字段库（Mock 数据） */
export const SYSTEM_FIELDS: SystemField[] = [
  { field: 'id', label: 'ID', type: 'number', description: '数据唯一标识' },
  { field: 'name', label: '名称', type: 'text', description: '数据名称' },
  { field: 'title', label: '标题', type: 'text', description: '数据标题' },
  { field: 'status', label: '状态', type: 'tag', description: '数据状态' },
  { field: 'type', label: '类型', type: 'tag', description: '数据类型' },
  { field: 'description', label: '描述', type: 'text', description: '详细描述信息' },
  { field: 'amount', label: '金额', type: 'number', description: '金额数值' },
  { field: 'price', label: '价格', type: 'number', description: '价格信息' },
  { field: 'quantity', label: '数量', type: 'number', description: '数量信息' },
  { field: 'avatar', label: '头像', type: 'image', description: '用户头像' },
  { field: 'image', label: '图片', type: 'image', description: '图片资源' },
  { field: 'url', label: '链接', type: 'link', description: '链接地址' },
  { field: 'email', label: '邮箱', type: 'text', description: '邮箱地址' },
  { field: 'phone', label: '手机号', type: 'text', description: '手机号码' },
  { field: 'createTime', label: '创建时间', type: 'date', description: '数据创建时间' },
  { field: 'updateTime', label: '更新时间', type: 'date', description: '数据更新时间' },
  { field: 'creator', label: '创建人', type: 'text', description: '创建人信息' },
  { field: 'remark', label: '备注', type: 'text', description: '备注信息' }
]

// ======================== 默认配置工厂 ========================

/** 创建默认条件组 */
export const createDefaultConditionGroup = (): ConditionGroup => ({
  logic: 'and',
  rules: []
})

/** 创建默认格式配置 */
export const createDefaultFormatConfig = (): FormatConfig => ({
  textOverflow: 'ellipsis',
  decimalPlaces: 2,
  prefix: '',
  suffix: '',
  thousandSeparator: false,
  dateFormat: 'YYYY-MM-DD HH:mm:ss',
  tagStyles: [],
  imageWidth: 60,
  imageHeight: 60,
  imagePreview: true,
  linkTarget: '_blank',
  linkStyle: 'underline'
})

/** 创建默认列配置 */
export const createDefaultColumn = (partial?: Partial<ColumnConfig>): ColumnConfig => ({
  id: generateId(),
  label: '新列',
  field: '',
  visible: true,
  width: 'auto',
  align: 'center',
  fixed: false,
  dataType: 'text',
  formatConfig: createDefaultFormatConfig(),
  sortable: false,
  filterable: false,
  filterType: 'text',
  resizable: true,
  defaultVisible: true,
  visibilityRules: createDefaultConditionGroup(),
  ...partial
})

/** 创建默认提交后操作 */
export const createDefaultAfterSubmit = (): AfterSubmitConfig => ({
  closeDialog: true,
  refreshTable: true,
  showSuccessMessage: true,
  successMessage: '操作成功',
  jumpPage: false,
  jumpUrl: ''
})

/** 创建默认按钮配置 */
export const createDefaultButton = (partial?: Partial<ButtonConfig>): ButtonConfig => ({
  id: generateId(),
  label: '新按钮',
  icon: '',
  type: 'default',
  size: 'default',
  visible: true,
  permissions: [],
  visibilityRules: createDefaultConditionGroup(),
  disabled: false,
  disableRules: createDefaultConditionGroup(),
  actions: [],
  ...partial
})

/** 创建默认操作列配置 */
export const createDefaultActionColumn = (): ActionColumnConfig => ({
  title: '操作',
  width: 200,
  fixed: 'right',
  collapseCount: 3
})

/** 创建默认按钮组配置 */
export const createDefaultButtonGroup = (): ButtonGroupConfig => ({
  global: [
    createDefaultButton({ label: '新增', icon: 'ep:plus', type: 'primary', position: 'left' }),
    createDefaultButton({ label: '导出', icon: 'ep:download', type: 'default', position: 'right' })
  ],
  batch: [
    createDefaultButton({ label: '批量删除', icon: 'ep:delete', type: 'danger' })
  ],
  row: [
    createDefaultButton({ label: '编辑', icon: 'ep:edit', type: 'primary', group: 'main' }),
    createDefaultButton({ label: '删除', icon: 'ep:delete', type: 'danger', group: 'main' }),
    createDefaultButton({ label: '详情', icon: 'ep:view', type: 'default', group: 'more' })
  ],
  actionColumn: createDefaultActionColumn()
})

/** 创建默认全局设置 */
export const createDefaultGlobalSettings = (): GlobalSettings => ({
  bordered: true,
  stripe: true,
  showIndex: true,
  showSelection: true,
  size: 'default',
  pagination: {
    enabled: true,
    defaultPageSize: 20,
    pageSizeOptions: [10, 20, 50, 100],
    showTotal: true,
    showJumper: true,
    showSizeChanger: true
  },
  interaction: {
    rowClickSelect: false,
    doubleClickEnabled: false,
    doubleClickAction: undefined,
    allowColumnReorder: true,
    allowPersonalization: true,
    allowReset: true
  }
})

/** 创建默认权限配置 */
export const createDefaultPermissions = (): PermissionConfig => ({
  viewRoles: [],
  editRoles: ['super_admin', 'admin']
})

/** 创建默认列列表 */
export const createDefaultColumns = (): ColumnConfig[] => [
  createDefaultColumn({ label: 'ID', field: 'id', dataType: 'number', width: 80, sortable: true }),
  createDefaultColumn({ label: '名称', field: 'name', dataType: 'text', sortable: true, filterable: true, filterType: 'text' }),
  createDefaultColumn({
    label: '状态', field: 'status', dataType: 'tag', width: 120,
    formatConfig: {
      ...createDefaultFormatConfig(),
      tagStyles: [
        { label: '启用', value: 1, color: '#67C23A', borderStyle: 'solid' },
        { label: '禁用', value: 0, color: '#F56C6C', borderStyle: 'solid' }
      ]
    }
  }),
  createDefaultColumn({ label: '金额', field: 'amount', dataType: 'number', width: 120, formatConfig: { ...createDefaultFormatConfig(), prefix: '¥', decimalPlaces: 2, thousandSeparator: true } }),
  createDefaultColumn({ label: '创建时间', field: 'createTime', dataType: 'date', width: 180, sortable: true }),
  createDefaultColumn({ label: '备注', field: 'remark', dataType: 'text' })
]

/** 创建完整的默认表格配置 */
export const createDefaultTableConfig = (): TableConfig => ({
  name: '',
  description: '',
  scope: 'personal',
  status: 'draft',
  version: 1,
  columns: createDefaultColumns(),
  buttons: createDefaultButtonGroup(),
  globalSettings: createDefaultGlobalSettings(),
  permissions: createDefaultPermissions()
})
