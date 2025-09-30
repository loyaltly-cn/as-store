<script setup lang="ts">
import pinia from "@/modules/pinia";

definePage({
  name: 'my',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '我的',
  },
})
onBeforeMount(() =>{
  console.log(pinia().info)
})
</script>

<template>
  <view class="mx-5">
    <view class="flex gap-5 justify-between items-center">
      <view class="flex items-center gap-5 ">
        <view class="w-10 h-10 rounded-2xl">
          <wd-img radius="12" :src="pinia().info.avatar" v-if="pinia().info.avatar" />
          <open-data type="userAvatarUrl" v-else/>
        </view>
        <view>{{pinia().info.name?pinia().info.name:'设置昵称'}}</view>
      </view>
      <wd-icon name="setting1" size="22px"/>
    </view>
    <view class="p5 rounded-2xl">
      order
      <wd-icon name="app" size="22px"/>
    </view>
  </view>
</template>
