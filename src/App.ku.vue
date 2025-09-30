<script setup lang="ts">
import type {ConfigProviderThemeVars} from "wot-design-uni";

const { themeVars, theme } = useManualTheme()
onBeforeMount(() =>{
  console.log(themeVars)
  const t:ConfigProviderThemeVars = {

  }
})
</script>

<style>

</style>

<template>
  <wd-config-provider :theme-vars="themeVars" :theme="theme" :custom-class="`page-wraper ${theme}`">
    <div :class="theme === 'light'?'bg-#f7f7f7':'bg-#000'">
      <ku-root-view/>
    </div>
    <wd-notify />
    <wd-message-box />
    <wd-toast />
    <global-loading />
    <global-toast />
    <global-message />
    <!-- #ifdef MP-WEIXIN -->
    <privacy-popup />
    <!-- #endif -->
  </wd-config-provider>
</template>
