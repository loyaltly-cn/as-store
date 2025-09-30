<script setup lang="ts">
definePage({
  name: 'home',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '首页',
  },
})
import {ref} from 'vue'

const current = ref<number>(0)

const swiperList = ref([
  'https://wot-ui.cn/assets/redpanda.jpg',
  'https://wot-ui.cn/assets/capybara.jpg',
  'https://wot-ui.cn/assets/panda.jpg',
  'https://wot-ui.cn/assets/moon.jpg',
  'https://wot-ui.cn/assets/meng.jpg'
])

</script>

<template>
  <wd-search class="sticky top-0" hide-cancel/>
  <view class="mx-5 mt-5">
    <wd-swiper :list="swiperList" autoplay v-model:current="current"/>
  </view>
</template>
