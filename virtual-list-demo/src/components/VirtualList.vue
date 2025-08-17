<template>
  <div
    class="virtual-list-container"
    ref="container"
    @scroll="onScroll"
    :style="{ height: containerHeight + 'px', overflowY: 'auto', position: 'relative' }"
  >
    <!-- 占位元素，用来撑起滚动条 -->
    <div :style="{ height: totalHeight + 'px' }"></div>

    <!-- 实际渲染区 -->
    <div
      class="virtual-list-viewport"
      :style="{
        transform: `translateY(${offsetY}px)`,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0
      }"
    >
      <div
        v-for="item in visibleData"
        :key="item.id"
        class="virtual-list-item"
        :style="{ height: itemHeight + 'px', boxSizing: 'border-box', borderBottom: '1px solid #eee', padding: '0 8px' }"
      >
        <!-- 插槽渲染，保持通用性 -->
        <slot :item="item"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  listData: {
    type: Array,
    required: true
  },
  itemHeight: { // 每项高度固定
    type: Number,
    required: true
  },
  containerHeight: { // 容器高度
    type: Number,
    default: 400
  },
  buffer: { // 缓冲区条目数
    type: Number,
    default: 2
  }
})

const container = ref(null)
const scrollTop = ref(0)

// 总高度
const totalHeight = computed(() => props.listData.length * props.itemHeight)

// 可见条数
const visibleCount = computed(() =>
  Math.ceil(props.containerHeight / props.itemHeight) + props.buffer
)

// 起始索引
const startIndex = computed(() => Math.floor(scrollTop.value / props.itemHeight))

// 结束索引
const endIndex = computed(() => startIndex.value + visibleCount.value)

// 可见数据
const visibleData = computed(() => props.listData.slice(startIndex.value, endIndex.value))

// 偏移量
const offsetY = computed(() => startIndex.value * props.itemHeight)

const onScroll = () => {
  scrollTop.value = container.value.scrollTop
}
</script>

<style scoped>
.virtual-list-container {
  border: 1px solid #ddd;
}
</style>
