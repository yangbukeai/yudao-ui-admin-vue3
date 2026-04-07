<script lang="ts" setup>
import { PropType } from 'vue'
import { propTypes } from '@/utils/propTypes'
import { useDesign } from '@/hooks/web/useDesign'

defineOptions({ name: 'ColorRadioPicker' })

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('color-radio-picker')

const props = defineProps({
  schema: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  modelValue: propTypes.string.def('')
})

const emit = defineEmits(['update:modelValue', 'change'])

const colorVal = ref(props.modelValue)

watch(
  () => props.modelValue,
  (val: string) => {
    if (val === unref(colorVal)) return
    colorVal.value = val
  }
)

// 监听
watch(
  () => colorVal.value,
  (val: string) => {
    emit('update:modelValue', val)
    emit('change', val)
  }
)
</script>

<template>
  <div :class="prefixCls" class="color-radio-picker">
    <el-tooltip
      v-for="(item, i) in schema"
      :key="`radio-${i}`"
      :content="item"
      placement="top"
    >
      <span
        :class="{ 'is-active': colorVal === item }"
        :style="{
          background: item,
          boxShadow: colorVal === item ? `0 0 0 2px var(--el-color-white), 0 0 0 4px var(--el-color-primary)` : 'none'
        }"
        class="color-item"
        @click="colorVal = item"
      >
        <Icon v-if="colorVal === item" :size="14" color="#fff" icon="ep:check" />
      </span>
    </el-tooltip>
  </div>
</template>

<style lang="scss" scoped>
$prefix-cls: #{$namespace}-color-radio-picker;

.#{$prefix-cls} {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.color-item {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  cursor: pointer;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover {
    transform: scale(1.1);
  }

  &.is-active {
    border-color: var(--el-color-primary);
  }
}
</style>
