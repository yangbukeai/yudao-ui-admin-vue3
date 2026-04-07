<template>
  <div class="dept-tree-container">
    <div class="search-wrapper">
      <el-input v-model="deptName" clearable placeholder="请输入部门名称">
        <template #prefix>
          <Icon icon="ep:search" />
        </template>
      </el-input>
    </div>
    <div class="tree-wrapper">
      <el-tree
        ref="treeRef"
        :data="deptList"
        :expand-on-click-node="false"
        :filter-node-method="filterNode"
        :props="defaultProps"
        default-expand-all
        highlight-current
        node-key="id"
        @node-click="handleNodeClick"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ElTree } from 'element-plus'
import * as DeptApi from '@/api/system/dept'
import { defaultProps, handleTree } from '@/utils/tree'

defineOptions({ name: 'SystemUserDeptTree' })

const deptName = ref('')
const deptList = ref<Tree[]>([]) // 树形结构
const treeRef = ref<InstanceType<typeof ElTree>>()

/** 获得部门树 */
const getTree = async () => {
  const res = await DeptApi.getSimpleDeptList()
  deptList.value = []
  deptList.value.push(...handleTree(res))
}

/** 基于名字过滤 */
const filterNode = (name: string, data: Tree) => {
  if (!name) return true
  return data.name.includes(name)
}

/** 处理部门被点击 */
let currentNode: any = {}
const handleNodeClick = async (row: { [key: string]: any }, treeNode: any) => {
  // 判断选中状态
  if (currentNode && currentNode.name === row.name) {
    treeNode.checked = !treeNode.checked
  } else {
    treeNode.checked = true
  }
  if (treeNode.checked) {
    // 选中
    currentNode = row
    emits('node-click', row)
  } else {
    // 取消选中
    treeRef.value!.setCurrentKey(undefined)
    emits('node-click', undefined)
    currentNode = null
  }
}
const emits = defineEmits(['node-click'])

/** 监听deptName */
watch(deptName, (val) => {
  treeRef.value!.filter(val)
})

/** 初始化 */
onMounted(async () => {
  await getTree()
})
</script>

<style lang="scss" scoped>
.dept-tree-container {
  padding: 16px;
  background: #fff;
  border-radius: 8px;

  .search-wrapper {
    margin-bottom: 16px;

    :deep(.el-input__wrapper) {
      padding: 4px 12px;
    }

    :deep(.el-input__inner) {
      font-size: 14px;
    }
  }

  .tree-wrapper {
    overflow: auto;

    :deep(.el-tree-node__content) {
      height: 36px;
      margin-bottom: 4px;
      border-radius: 6px;
      transition: all 0.2s;

      &:hover {
        background-color: #f5f7fa;
      }
    }

    :deep(.el-tree-node__label) {
      font-size: 14px;
      color: #303133;
    }

    :deep(.el-tree-node.is-current > .el-tree-node__content) {
      background-color: #ecf5ff;
      color: #409eff;
      font-weight: 500;
    }

    :deep(.el-tree-node__expand-icon) {
      font-size: 14px;
      color: #909399;
    }

    :deep(.el-tree-node__expand-icon.is-leaf) {
      color: transparent;
    }
  }
}
</style>
