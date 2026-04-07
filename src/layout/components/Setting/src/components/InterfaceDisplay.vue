<script lang="ts" setup>
import { setCssVar } from '@/utils'

import { useDesign } from '@/hooks/web/useDesign'
import { useWatermark } from '@/hooks/web/useWatermark'
import { useAppStore } from '@/store/modules/app'

defineOptions({ name: 'InterfaceDisplay' })

const { t } = useI18n()
const { getPrefixCls } = useDesign()
const { setWatermark } = useWatermark()
const prefixCls = getPrefixCls('interface-display')
const appStore = useAppStore()

const water = ref()

// 面包屑
const breadcrumb = ref(appStore.getBreadcrumb)

const breadcrumbChange = (show: boolean) => {
  appStore.setBreadcrumb(show)
}

// 面包屑图标
const breadcrumbIcon = ref(appStore.getBreadcrumbIcon)

const breadcrumbIconChange = (show: boolean) => {
  appStore.setBreadcrumbIcon(show)
}

// 折叠图标
const hamburger = ref(appStore.getHamburger)

const hamburgerChange = (show: boolean) => {
  appStore.setHamburger(show)
}

// 全屏图标
const screenfull = ref(appStore.getScreenfull)

const screenfullChange = (show: boolean) => {
  appStore.setScreenfull(show)
}

// 尺寸图标
const size = ref(appStore.getSize)

const sizeChange = (show: boolean) => {
  appStore.setSize(show)
}

// 多语言图标
const locale = ref(appStore.getLocale)

const localeChange = (show: boolean) => {
  appStore.setLocale(show)
}

// 消息图标
const message = ref(appStore.getMessage)

const messageChange = (show: boolean) => {
  appStore.setMessage(show)
}

// 标签页
const tagsView = ref(appStore.getTagsView)

const tagsViewChange = (show: boolean) => {
  // 切换标签栏显示时，同步切换标签栏的高度
  setCssVar('--tags-view-height', show ? '35px' : '0px')
  appStore.setTagsView(show)
}

// 标签页沉浸
const tagsViewImmerse = ref(appStore.getTagsViewImmerse)

const tagsViewImmerseChange = (immerse: boolean) => {
  appStore.setTagsViewImmerse(immerse)
}

// 标签页图标
const tagsViewIcon = ref(appStore.getTagsViewIcon)

const tagsViewIconChange = (show: boolean) => {
  appStore.setTagsViewIcon(show)
}

// logo
const logo = ref(appStore.getLogo)

const logoChange = (show: boolean) => {
  appStore.setLogo(show)
}

// 菜单手风琴
const uniqueOpened = ref(appStore.getUniqueOpened)

const uniqueOpenedChange = (uniqueOpened: boolean) => {
  appStore.setUniqueOpened(uniqueOpened)
}

// 固定头部
const fixedHeader = ref(appStore.getFixedHeader)

const fixedHeaderChange = (show: boolean) => {
  appStore.setFixedHeader(show)
}

// 页脚
const footer = ref(appStore.getFooter)

const footerChange = (show: boolean) => {
  appStore.setFooter(show)
}

// 灰色模式
const greyMode = ref(appStore.getGreyMode)

const greyModeChange = (show: boolean) => {
  appStore.setGreyMode(show)
}

// 固定菜单
const fixedMenu = ref(appStore.getFixedMenu)

const fixedMenuChange = (show: boolean) => {
  appStore.setFixedMenu(show)
}

// 设置水印
const setWater = () => {
  setWatermark(water.value)
}

const layout = computed(() => appStore.getLayout)

watch(
  () => layout.value,
  (n) => {
    if (n === 'top') {
      appStore.setCollapse(false)
    }
  }
)
</script>

<template>
  <div :class="prefixCls" class="interface-display">
    <div class="display-group">
      <div class="display-group__title">
        <Icon :size="14" color="var(--el-color-primary)" icon="ep:location" />
        <span>导航</span>
      </div>
      <div class="display-group__content">
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.breadcrumb') }}</span>
          <ElSwitch v-model="breadcrumb" @change="breadcrumbChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.breadcrumbIcon') }}</span>
          <ElSwitch v-model="breadcrumbIcon" @change="breadcrumbIconChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.hamburgerIcon') }}</span>
          <ElSwitch v-model="hamburger" @change="hamburgerChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.screenfullIcon') }}</span>
          <ElSwitch v-model="screenfull" @change="screenfullChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.sizeIcon') }}</span>
          <ElSwitch v-model="size" @change="sizeChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.localeIcon') }}</span>
          <ElSwitch v-model="locale" @change="localeChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.messageIcon') }}</span>
          <ElSwitch v-model="message" @change="messageChange" />
        </div>
      </div>
    </div>

    <div class="display-group">
      <div class="display-group__title">
        <Icon :size="14" color="var(--el-color-primary)" icon="ep:price-tag" />
        <span>标签</span>
      </div>
      <div class="display-group__content">
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.tagsView') }}</span>
          <ElSwitch v-model="tagsView" @change="tagsViewChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.tagsViewImmerse') }}</span>
          <ElSwitch v-model="tagsViewImmerse" @change="tagsViewImmerseChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.tagsViewIcon') }}</span>
          <ElSwitch v-model="tagsViewIcon" @change="tagsViewIconChange" />
        </div>
      </div>
    </div>

    <div class="display-group">
      <div class="display-group__title">
        <Icon :size="14" color="var(--el-color-primary)" icon="ep:document" />
        <span>界面</span>
      </div>
      <div class="display-group__content">
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.logo') }}</span>
          <ElSwitch v-model="logo" @change="logoChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.fixedHeader') }}</span>
          <ElSwitch v-model="fixedHeader" @change="fixedHeaderChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.footer') }}</span>
          <ElSwitch v-model="footer" @change="footerChange" />
        </div>
      </div>
    </div>

    <div class="display-group">
      <div class="display-group__title">
        <Icon :size="14" color="var(--el-color-primary)" icon="ep:operation" />
        <span>菜单</span>
      </div>
      <div class="display-group__content">
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.uniqueOpened') }}</span>
          <ElSwitch v-model="uniqueOpened" @change="uniqueOpenedChange" />
        </div>
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.fixedMenu') }}</span>
          <ElSwitch v-model="fixedMenu" @change="fixedMenuChange" />
        </div>
      </div>
    </div>

    <div class="display-group">
      <div class="display-group__title">
        <Icon :size="14" color="var(--el-color-primary)" icon="ep:magic-stick" />
        <span>效果</span>
      </div>
      <div class="display-group__content">
        <div class="display-item">
          <span class="display-item__label">{{ t('setting.greyMode') }}</span>
          <ElSwitch v-model="greyMode" @change="greyModeChange" />
        </div>
      </div>
    </div>

    <div class="display-group display-group--simple">
      <ElInput v-model="water" placeholder="设置水印内容" @change="setWater()">
        <template #prefix>
          <Icon :size="16" color="var(--el-color-primary)" icon="ep:watermark" />
        </template>
      </ElInput>
    </div>
  </div>
</template>

<style lang="scss" scoped>
$prefix-cls: #{$namespace}-interface-display;

.#{$prefix-cls} {
  .display-group {
    margin-bottom: 12px;
    padding: 12px 14px;
    background: var(--el-fill-color);
    border-radius: 6px;

    &__title {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 10px;
      font-size: 14px;
      font-weight: 500;
      color: var(--el-text-color-primary);
    }

    &__content {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    &--simple {
      padding: 10px 14px;

      .el-input {
        width: 100%;
      }
    }
  }

  .display-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 2px;

    &__label {
      font-size: 14px;
      color: var(--el-text-color-regular);
    }
  }
}
</style>
