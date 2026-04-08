/**
 * 动态表格配置 - API 接口定义
 * 预留完整接口，当前使用 Mock 数据
 */
import request from '@/config/axios'
import type { TableConfig, VersionRecord } from './types'

/** 获取配置列表 */
export const getTableConfigList = (params?: any) => {
  return request.get({ url: '/system/table-config/list', params })
}

/** 获取配置详情 */
export const getTableConfig = (id: string) => {
  return request.get({ url: `/system/table-config/get?id=${id}` })
}

/** 保存配置（草稿） */
export const saveTableConfig = (data: TableConfig) => {
  return request.post({ url: '/system/table-config/save', data })
}

/** 发布配置 */
export const publishTableConfig = (id: string) => {
  return request.put({ url: `/system/table-config/publish?id=${id}` })
}

/** 删除配置 */
export const deleteTableConfig = (id: string) => {
  return request.delete({ url: `/system/table-config/delete?id=${id}` })
}

/** 获取历史版本列表 */
export const getConfigVersions = (id: string) => {
  return request.get({ url: `/system/table-config/versions?id=${id}` })
}

/** 回滚到指定版本 */
export const rollbackConfig = (id: string, version: number) => {
  return request.put({ url: `/system/table-config/rollback`, data: { id, version } })
}

/** 获取系统字段库 */
export const getSystemFields = (tableId?: string) => {
  return request.get({ url: '/system/table-config/fields', params: { tableId } })
}

/** 复制配置为新配置 */
export const copyTableConfig = (data: { sourceId: string; name: string; scope: string }) => {
  return request.post({ url: '/system/table-config/copy', data })
}

/** 保存用户个性化配置 */
export const savePersonalConfig = (configId: string, data: any) => {
  return request.post({ url: '/system/table-config/personal/save', data: { configId, ...data } })
}

/** 获取用户个性化配置 */
export const getPersonalConfig = (configId: string) => {
  return request.get({ url: `/system/table-config/personal/get?configId=${configId}` })
}

/** 重置用户个性化配置 */
export const resetPersonalConfig = (configId: string) => {
  return request.delete({ url: `/system/table-config/personal/reset?configId=${configId}` })
}
