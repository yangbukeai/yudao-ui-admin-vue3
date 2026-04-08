/**
 * 动态表格配置 - 全局类型定义
 * 包含所有模块的核心类型：列配置、按钮配置、动作配置、全局设置、权限等
 */

// ======================== 基础通用类型 ========================

/** 条件运算符 */
export type ConditionOperator = 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains' | 'notContains' | 'in' | 'notIn' | 'empty' | 'notEmpty'

/** 条件规则 */
export interface ConditionRule {
  /** 条件字段 */
  field: string
  /** 运算符 */
  operator: ConditionOperator
  /** 条件值 */
  value: any
}

/** 条件组（支持 and / or 逻辑） */
export interface ConditionGroup {
  /** 条件逻辑：满足所有 / 满足任一 */
  logic: 'and' | 'or'
  /** 条件列表 */
  rules: ConditionRule[]
}

/** 参数配置项 */
export interface ParamItem {
  /** 参数名 */
  name: string
  /** 参数值类型：固定值 / 行字段 / 批量数据 */
  valueType: 'fixed' | 'field' | 'batch'
  /** 参数值 */
  value: string
}

// ======================== 列配置类型 ========================

/** 数据展示类型 */
export type ColumnDataType = 'text' | 'number' | 'date' | 'image' | 'link' | 'tag' | 'switch'

/** 文本超出处理 */
export type TextOverflow = 'ellipsis' | 'wrap'

/** 标签样式项 */
export interface TagStyleItem {
  /** 显示文字 */
  label: string
  /** 对应数值 */
  value: string | number
  /** 标签颜色 */
  color: string
  /** 边框样式 */
  borderStyle: 'solid' | 'dashed' | 'none'
}

/** 格式化配置 - 根据数据类型动态变化 */
export interface FormatConfig {
  // 文本类型
  /** 文本超出处理 */
  textOverflow?: TextOverflow

  // 数字类型
  /** 小数位数 */
  decimalPlaces?: number
  /** 数值前缀（如 ¥） */
  prefix?: string
  /** 数值后缀（如 %、件） */
  suffix?: string
  /** 千分位分隔符 */
  thousandSeparator?: boolean

  // 日期类型
  /** 日期格式 */
  dateFormat?: string

  // 标签类型
  /** 标签样式配置 */
  tagStyles?: TagStyleItem[]

  // 图片类型
  /** 图片宽度 */
  imageWidth?: number
  /** 图片高度 */
  imageHeight?: number
  /** 点击放大预览 */
  imagePreview?: boolean

  // 链接类型
  /** 链接打开方式 */
  linkTarget?: '_self' | '_blank'
  /** 链接文字样式 */
  linkStyle?: 'underline' | 'none'
}

/** 筛选类型 */
export type FilterType = 'text' | 'select' | 'dateRange' | 'numberRange'

/** 列配置 */
export interface ColumnConfig {
  /** 唯一标识 */
  id: string
  /** 列标题 */
  label: string
  /** 绑定字段 */
  field: string
  /** 是否显示 */
  visible: boolean
  /** 列宽：auto 为自适应，number 为固定宽度 */
  width: 'auto' | number
  /** 对齐方式 */
  align: 'left' | 'center' | 'right'
  /** 列固定 */
  fixed: false | 'left' | 'right'
  /** 数据展示类型 */
  dataType: ColumnDataType
  /** 格式化配置 */
  formatConfig: FormatConfig
  /** 开启排序 */
  sortable: boolean
  /** 开启筛选 */
  filterable: boolean
  /** 筛选类型 */
  filterType: FilterType
  /** 可拖拽列宽 */
  resizable: boolean
  /** 默认显示 */
  defaultVisible: boolean
  /** 动态显隐规则 */
  visibilityRules: ConditionGroup
}

// ======================== 按钮配置类型 ========================

/** 按钮视觉类型 */
export type ButtonType = 'primary' | 'default' | 'text' | 'danger' | 'success' | 'warning' | 'info'

/** 按钮尺寸 */
export type ButtonSize = 'large' | 'default' | 'small'

/** 按钮场景（全局 / 批量 / 行内） */
export type ButtonScene = 'global' | 'batch' | 'row'

/** 操作列设置 */
export interface ActionColumnConfig {
  /** 操作列标题 */
  title: string
  /** 列宽度 */
  width: number
  /** 固定位置 */
  fixed: false | 'left' | 'right'
  /** 折叠数量（超过此数量的按钮折叠到「更多」下拉菜单） */
  collapseCount: number
}

/** 按钮配置 */
export interface ButtonConfig {
  /** 唯一标识 */
  id: string
  /** 按钮名称 */
  label: string
  /** 按钮图标 */
  icon: string
  /** 按钮类型 */
  type: ButtonType
  /** 按钮尺寸 */
  size: ButtonSize
  /** 工具栏位置（仅全局按钮） */
  position?: 'left' | 'right'
  /** 按钮归属（仅行内按钮）：主操作区 / 更多下拉区 */
  group?: 'main' | 'more'
  /** 默认显示 */
  visible: boolean
  /** 权限角色 */
  permissions: string[]
  /** 动态显隐规则 */
  visibilityRules: ConditionGroup
  /** 固定禁用 */
  disabled: boolean
  /** 动态禁用规则 */
  disableRules: ConditionGroup
  /** 点击动作列表（支持动作流） */
  actions: ActionConfig[]
}

/** 按钮组配置 */
export interface ButtonGroupConfig {
  /** 全局操作按钮 */
  global: ButtonConfig[]
  /** 批量操作按钮 */
  batch: ButtonConfig[]
  /** 行内操作按钮 */
  row: ButtonConfig[]
  /** 操作列设置 */
  actionColumn: ActionColumnConfig
}

// ======================== 动作配置类型 ========================

/** 动作类型枚举 */
export type ActionType = 'confirm' | 'formDialog' | 'detailDialog' | 'pageJump' | 'apiRequest' | 'fileDownload'

/** 动作基础接口 */
export interface ActionBase {
  /** 唯一标识 */
  id: string
  /** 动作类型 */
  type: ActionType
  /** 动作名称（用于动作流展示） */
  name: string
  /** 触发条件（动作流中使用） */
  triggerCondition?: ConditionGroup
}

/** 动作类型1：弹出确认框 */
export interface ConfirmAction extends ActionBase {
  type: 'confirm'
  /** 弹框标题 */
  title: string
  /** 提示内容（支持字段变量） */
  content: string
  /** 确认按钮文字 */
  confirmText: string
  /** 取消按钮文字 */
  cancelText: string
  /** 确认后执行的动作 */
  onConfirmAction?: ActionConfig
}

/** 表单字段类型 */
export type FormFieldType = 'input' | 'number' | 'select' | 'radio' | 'checkbox' | 'date' | 'upload' | 'richtext' | 'textarea'

/** 表单校验规则 */
export interface FormValidationRule {
  /** 规则类型 */
  type: 'required' | 'minLength' | 'maxLength' | 'min' | 'max' | 'phone' | 'email' | 'pattern'
  /** 规则值 */
  value?: any
  /** 错误提示 */
  message: string
}

/** 下拉选项配置 */
export interface SelectOption {
  /** 选项标签 */
  label: string
  /** 选项值 */
  value: string | number
}

/** 表单字段配置 */
export interface FormFieldConfig {
  /** 唯一标识 */
  id: string
  /** 字段标签 */
  label: string
  /** 绑定字段名 */
  field: string
  /** 字段类型 */
  type: FormFieldType
  /** 是否必填 */
  required: boolean
  /** 占位提示 */
  placeholder: string
  /** 默认值 */
  defaultValue: any
  /** 是否禁用 */
  disabled: boolean
  /** 是否隐藏 */
  hidden: boolean
  /** 校验规则 */
  rules: FormValidationRule[]
  /** 选项来源（下拉/单选/复选专用） */
  optionSource: 'fixed' | 'dynamic'
  /** 固定选项列表 */
  options: SelectOption[]
  /** 动态选项接口地址 */
  optionUrl: string
  /** 栅格占比（1-24） */
  span: number
}

/** 数据回填映射 */
export interface DataFillMapping {
  /** 表单字段 */
  formField: string
  /** 表格行字段 */
  rowField: string
}

/** 动作类型2：弹出表单弹框 */
export interface FormDialogAction extends ActionBase {
  type: 'formDialog'
  /** 弹框标题 */
  title: string
  /** 弹框尺寸 */
  dialogSize: 'small' | 'medium' | 'large'
  /** 自定义宽度 */
  customWidth?: string
  /** 点击蒙层关闭 */
  closeOnClickModal: boolean
  /** 显示关闭按钮 */
  showClose: boolean
  /** 表单字段配置 */
  fields: FormFieldConfig[]
  /** 数据回填映射（编辑场景） */
  dataFillMappings: DataFillMapping[]
  /** 提交按钮文字 */
  submitText: string
  /** 取消按钮文字 */
  cancelText: string
  /** 提交接口地址 */
  submitUrl: string
  /** 请求方式 */
  submitMethod: 'POST' | 'PUT'
  /** 提交后操作 */
  afterSubmit: AfterSubmitConfig
}

/** 提交后操作配置 */
export interface AfterSubmitConfig {
  /** 关闭弹框 */
  closeDialog: boolean
  /** 刷新表格 */
  refreshTable: boolean
  /** 弹出成功提示 */
  showSuccessMessage: boolean
  /** 成功提示文字 */
  successMessage: string
  /** 跳转页面 */
  jumpPage: boolean
  /** 跳转地址 */
  jumpUrl: string
}

/** 详情字段配置 */
export interface DetailFieldConfig {
  /** 唯一标识 */
  id: string
  /** 字段标签 */
  label: string
  /** 绑定字段 */
  field: string
  /** 数据格式 */
  format: ColumnDataType
  /** 格式化配置 */
  formatConfig: FormatConfig
  /** 栅格占比 */
  span: number
}

/** 动作类型3：弹出详情弹框 */
export interface DetailDialogAction extends ActionBase {
  type: 'detailDialog'
  /** 弹框标题 */
  title: string
  /** 弹框尺寸 */
  dialogSize: 'small' | 'medium' | 'large'
  /** 详情字段配置 */
  fields: DetailFieldConfig[]
  /** 数据来源 */
  dataSource: 'currentRow' | 'api'
  /** 接口地址（API来源） */
  apiUrl: string
  /** 请求参数 */
  apiParams: ParamItem[]
}

/** 动作类型4：页面跳转 */
export interface PageJumpAction extends ActionBase {
  type: 'pageJump'
  /** 跳转地址 */
  url: string
  /** 打开方式 */
  target: '_self' | '_blank'
  /** 跳转参数 */
  params: ParamItem[]
  /** 前置校验 */
  preValidation: ConditionGroup
}

/** 动作类型5：直接接口请求 */
export interface ApiRequestAction extends ActionBase {
  type: 'apiRequest'
  /** 接口地址 */
  url: string
  /** 请求方式 */
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  /** 请求参数 */
  params: ParamItem[]
  /** 成功后操作 */
  onSuccess: AfterSubmitConfig
  /** 失败后操作 */
  onFailure: {
    showErrorMessage: boolean
    errorMessage: string
  }
}

/** 动作类型6：文件下载/导出 */
export interface FileDownloadAction extends ActionBase {
  type: 'fileDownload'
  /** 下载地址 */
  url: string
  /** 下载参数 */
  params: ParamItem[]
  /** 文件名（支持日期变量） */
  fileName: string
  /** 前置校验 */
  preValidation: ConditionGroup
}

/** 动作配置联合类型 */
export type ActionConfig =
  | ConfirmAction
  | FormDialogAction
  | DetailDialogAction
  | PageJumpAction
  | ApiRequestAction
  | FileDownloadAction

// ======================== 全局设置类型 ========================

/** 分页配置 */
export interface PaginationConfig {
  /** 开启分页 */
  enabled: boolean
  /** 默认每页条数 */
  defaultPageSize: number
  /** 可选每页条数 */
  pageSizeOptions: number[]
  /** 显示总条数 */
  showTotal: boolean
  /** 显示页码跳转 */
  showJumper: boolean
  /** 显示每页条数选择器 */
  showSizeChanger: boolean
}

/** 交互配置 */
export interface InteractionConfig {
  /** 行点击选中 */
  rowClickSelect: boolean
  /** 双击行交互 */
  doubleClickEnabled: boolean
  /** 双击行动作 */
  doubleClickAction?: ActionConfig
  /** 允许用户调整列顺序 */
  allowColumnReorder: boolean
  /** 允许用户保存个性化配置 */
  allowPersonalization: boolean
  /** 允许用户重置配置 */
  allowReset: boolean
}

/** 全局设置 */
export interface GlobalSettings {
  /** 表格边框 */
  bordered: boolean
  /** 斑马纹 */
  stripe: boolean
  /** 序号列 */
  showIndex: boolean
  /** 多选框列 */
  showSelection: boolean
  /** 表格尺寸 */
  size: 'large' | 'default' | 'small'
  /** 分页设置 */
  pagination: PaginationConfig
  /** 交互设置 */
  interaction: InteractionConfig
}

// ======================== 权限配置类型 ========================

/** 权限配置 */
export interface PermissionConfig {
  /** 配置查看权限角色 */
  viewRoles: string[]
  /** 配置编辑权限角色 */
  editRoles: string[]
}

// ======================== 主配置类型 ========================

/** 配置状态 */
export type ConfigStatus = 'draft' | 'published'

/** 生效范围 */
export type ConfigScope = 'personal' | 'public'

/** 表格配置方案 */
export interface TableConfig {
  /** 配置ID（API用） */
  id?: string
  /** 配置名称 */
  name: string
  /** 配置描述 */
  description: string
  /** 生效范围 */
  scope: ConfigScope
  /** 配置状态 */
  status: ConfigStatus
  /** 版本号 */
  version: number
  /** 列配置 */
  columns: ColumnConfig[]
  /** 按钮配置 */
  buttons: ButtonGroupConfig
  /** 全局设置 */
  globalSettings: GlobalSettings
  /** 权限设置 */
  permissions: PermissionConfig
  /** 创建时间 */
  createdAt?: string
  /** 更新时间 */
  updatedAt?: string
  /** 更新人 */
  updatedBy?: string
}

// ======================== 工作台 UI 状态类型 ========================

/** 左侧面板 Tab 类型 */
export type SidebarTab = 'basic' | 'column' | 'button' | 'globalSettings' | 'permission'

/** 按钮子 Tab */
export type ButtonSubTab = 'global' | 'batch' | 'row'

/** 编辑模式 */
export type EditMode = 'column' | 'button' | null

/** 历史版本记录 */
export interface VersionRecord {
  /** 版本号 */
  version: number
  /** 修改人 */
  updatedBy: string
  /** 修改时间 */
  updatedAt: string
  /** 修改备注 */
  remark: string
  /** 配置快照 */
  snapshot: TableConfig
}

/** 系统字段（字段库） */
export interface SystemField {
  /** 字段名 */
  field: string
  /** 字段标签 */
  label: string
  /** 字段类型 */
  type: ColumnDataType
  /** 字段描述 */
  description: string
}
