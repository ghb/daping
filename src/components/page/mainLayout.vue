<!-- MainLayout.vue 示意 -->
<template>
  <div class="main-layout">
    <SideBar 
      :value="currentPageIndex"
      @setIndex="handleSetIndex"
      @deviceSelected="handleDeviceSelected"
    />
    
    <div class="content-area">
      <!-- 根据情况显示不同页面 -->
      <Page2 
        v-if="currentRobotNo"
        :robotNo="currentRobotNo"
        @showRobotEventList="handleShowEventList"
        @showWorkSettingsModal="handleShowWorkSettings"
      />
      
      <!-- 其他页面... -->
      <!-- <Page1 v-if="!currentRobotNo && currentPageIndex === 1" /> 等 -->
    </div>
  </div>
</template>

<script>
import SideBar from '@/components/SideBar.vue'
import Page2 from '@/views/Page2.vue'

export default {
  components: { SideBar, Page2 },
  data() {
    return {
      currentPageIndex: 2,          // 默认显示巡逻狗页面
      currentRobotNo: null,         // 当前选中的机器人编号
    }
  },
  methods: {
    handleSetIndex(index) {
      this.currentPageIndex = index;
      // 如果切换大类（如从巡逻狗切换到巡逻车），可清空具体设备
      if (index !== 2) {  // 假设 2 是巡逻狗
        this.currentRobotNo = null;
      }
    },
    
    handleDeviceSelected(device) {
      this.currentRobotNo = device.id || device.robotNo;
      this.currentPageIndex = 2;  // 强制切换到 Page2（巡逻狗详情页）
      // 可选：记录设备类型做更多判断
    },
    
    // 其他事件透传...
    handleShowEventList() { /* ... */ },
    handleShowWorkSettings() { /* ... */ },
  }
}
</script>