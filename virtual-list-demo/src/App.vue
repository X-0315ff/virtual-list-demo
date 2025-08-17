<template>
  <div style="padding: 16px">
    <h2>虚拟列表搜索 Demo</h2>

    <!-- 搜索框 -->
    <input
      v-model="searchText"
      @input="onInput"
      type="text"
      placeholder="搜索用户..."
      style="width: 300px; padding: 4px 8px; margin-bottom: 12px;"
    />

    <!-- 虚拟列表 -->
    <VirtualList
      :listData="filteredData"
      :itemHeight="60"
      :containerHeight="500"
    >
     <template #default="{ item }">
  <div style="display: flex; align-items: center; height: 100%;">
    <!-- 圆形编号占位 -->
    <div
      style="
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: #ddd;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-right: 8px;
        font-size: 14px;
        color: #333;
      "
    >
      {{ item.id + 1 }}
    </div>
    <!-- 用户名 -->
    <span>{{ item.text }}</span>
  </div>
</template>
    </VirtualList>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VirtualList from './components/VirtualList.vue'
import generateUsers from './utils/UserDataGenerator.js'

// 生成数据
const users = ref(generateUsers())  
const filteredData = ref([...users.value])

console.log(users.value.length) 

// 搜索框绑定
const searchText = ref('')

// 防抖函数
function debounce(fn, delay = 200) {
  let timer
  return function(...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

// 防抖搜索
const handleSearch = debounce(() => {
  const text = searchText.value.toLowerCase()
  filteredData.value = users.value.filter(user => user.text.toLowerCase().includes(text))
}, 200)

const onInput = () => {
  handleSearch()
}
</script>
