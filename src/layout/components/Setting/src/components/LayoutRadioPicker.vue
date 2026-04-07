<script lang="ts" setup>
import { useAppStore } from '@/store/modules/app'
import { useDesign } from '@/hooks/web/useDesign'

defineOptions({ name: 'LayoutRadioPicker' })

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('layout-radio-picker')

const appStore = useAppStore()

const layout = computed(() => appStore.getLayout)
</script>

<template>
  <div :class="prefixCls" class="layout-radio-picker">
    <el-tooltip content="经典布局" placement="top">
      <div
        :class="[
          `${prefixCls}__classic`,
          'layout-item',
          {
            'is-active': layout === 'classic'
          }
        ]"
        @click="appStore.setLayout('classic')"
      >
        <div class="layout-item__sidebar"></div>
        <div class="layout-item__content"></div>
      </div>
    </el-tooltip>

    <el-tooltip content="顶部左侧菜单" placement="top">
      <div
        :class="[
          `${prefixCls}__top-left`,
          'layout-item',
          {
            'is-active': layout === 'topLeft'
          }
        ]"
        @click="appStore.setLayout('topLeft')"
      >
        <div class="layout-item__header"></div>
        <div class="layout-item__sidebar"></div>
      </div>
    </el-tooltip>

    <el-tooltip content="顶部菜单" placement="top">
      <div
        :class="[
          `${prefixCls}__top`,
          'layout-item',
          {
            'is-active': layout === 'top'
          }
        ]"
        @click="appStore.setLayout('top')"
      >
        <div class="layout-item__header"></div>
      </div>
    </el-tooltip>

    <el-tooltip content="左侧菜单切割" placement="top">
      <div
        :class="[
          `${prefixCls}__cut-menu`,
          'layout-item',
          {
            'is-active': layout === 'cutMenu'
          }
        ]"
        @click="appStore.setLayout('cutMenu')"
      >
        <div class="layout-item__header"></div>
        <div class="layout-item__sidebar"></div>
        <div class="layout-item__min-sidebar"></div>
      </div>
    </el-tooltip>
  </div>
</template>

<style lang="scss" scoped>
$prefix-cls: #{$namespace}-layout-radio-picker;

.#{$prefix-cls} {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.layout-item {
  position: relative;
  width: 64px;
  height: 48px;
  cursor: pointer;
  border: 2px solid var(--el-border-color);
  border-radius: 6px;
  overflow: hidden;
  transition: all 0.2s;

  &:hover {
    border-color: var(--el-color-primary-light-5);
    transform: translateY(-2px);
  }

  &.is-active {
    border-color: var(--el-color-primary);
    box-shadow: 0 0 0 1px var(--el-color-primary);
  }

  &__sidebar {
    position: absolute;
    top: 0;
    left: 0;
    width: 33%;
    height: 100%;
    background-color: var(--el-color-primary);
    border-radius: 4px 0 0 4px;
  }

  &__header {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 33%;
    background-color: var(--el-color-primary);
    border-radius: 4px 4px 0 0;
  }

  &__content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--el-fill-color);
    border-radius: 0 4px 4px 0;
  }

  &__min-sidebar {
    position: absolute;
    top: 33%;
    left: 0;
    width: 10%;
    height: 67%;
    background-color: var(--el-fill-color-dark);
    border-radius: 0 0 0 4px;
  }

  &__classic {
    .layout-item__sidebar {
      width: 33%;
      height: 100%;
      border-radius: 4px 0 0 4px;
    }

    .layout-item__content {
      left: 33%;
      width: 67%;
      height: 100%;
      border-radius: 0 4px 4px 0;
    }
  }

  &__top-left {
    .layout-item__header {
      width: 100%;
      height: 33%;
      border-radius: 4px 4px 0 0;
    }

    .layout-item__sidebar {
      width: 33%;
      height: 67%;
      top: 33%;
      border-radius: 0 0 0 4px;
    }
  }

  &__top {
    .layout-item__header {
      width: 100%;
      height: 100%;
      border-radius: 4px;
    }
  }

  &__cut-menu {
    .layout-item__header {
      width: 100%;
      height: 33%;
      border-radius: 4px 4px 0 0;
    }

    .layout-item__sidebar {
      width: 33%;
      height: 67%;
      top: 33%;
      border-radius: 0;
    }

    .layout-item__min-sidebar {
      left: 33%;
    }
  }
}
</style>
