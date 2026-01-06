<template>
  <div id="data-view">
    <!-- 左侧导航栏 -->
    <side-bar 
      @setIndex="setIndex" 
      @deviceSelected="onDeviceSelected" 
      :value="pageNum" 
    />
    
    <dv-full-screen-container class="main-container">
      <!-- 顶部 Header -->
      <top-header />
      
      <!-- 主体内容区域 -->
      <div class="content-wrapper">
        <!-- 地图层（背景） -->
        <div class="map-section">
          <mapBox ref="mapBox" @setIndex="setIndex"></mapBox>
        </div>
        
        <!-- 数据展示层（覆盖在地图上） -->
        <div class="page-overlay">
          <page1 v-if="pageNum === 1"></page1>
          <page2 
            v-if="pageNum === 2"
            :selectedRobotNo="selectedRobotNo"
            @showRobotEventList="handleShowPatrolDogEventList" 
            @showWorkSettingsModal="showWorkSettingsModal = true">
          </page2>
          <page3 @ptzClick="ptzClick" v-if="pageNum === 3"></page3>
          <page4 
            v-if="pageNum === 4"
            :selectedRobotNo="selectedRobotNo"
            @showRobotEventList="handleShowPatrolDogEventList" 
            @showWorkSettingsModal="showWorkSettingsModal = true">
          </page4>
          <page5 @ptzClick="ptzClick" v-if="pageNum === 5"></page5>
          <page6 @ptzClick="ptzClick" v-if="pageNum === 6"></page6>
          <page7 @ptzClick="ptzClick" v-if="pageNum === 7"></page7>
          <patrolDogEventList v-if="pageNum === 8" />
          <mapPathPage v-if="pageNum === 9" />
        </div>
      </div>
    </dv-full-screen-container>
    
    <!-- 工作设置弹窗 -->
    <workSettingsModal :visible.sync="showWorkSettingsModal" />
  </div>
</template>

<script>
import topHeader from './topHeader'
import sideBar from './SideBar'
import page1 from '../page/page1.vue'
import page2 from '../page/page2.vue'
import page3 from '../page/page3.vue'
import page4 from '../page/page4.vue'
import page5 from '../page/page5.vue'
import page6 from '../page/page6.vue'
import page7 from '../page/page7.vue'
import mapBox from '../mapBoxView/mapBox.vue'
import patrolDogEventList from '../page/patrolDogEventList.vue'
import mapPathPage from '../page/mapPath/index.vue'
import workSettingsModal from './WorkSettingsModal.vue'

export default {
  name: 'DataView',
  components: {
    topHeader,
    sideBar,
    page1,
    page2,
    page3,
    page4,
    page5,
    page6,
    page7,
    mapBox,
    patrolDogEventList,
    mapPathPage,
    workSettingsModal,
  },
  
  data() {
    return {
      pageNum: 1,
      selectedDevice: null,
      selectedRobotNo: '', // 选中的设备编号
      showWorkSettingsModal: false,
      websocket: null,
      httpDog: 'http://localhost:48080',
      httpCar: 'http://43.139.143.59:48080',
      larCar: 'http://43.139.143.59:48080',
      arrListHttp: ['keepAlive', 'driverSpeed', 'queryCpuFrequency'],
      resizeTimer: null,
    }
  },
  
  mounted() {
    const DogData = {
      deviceId: '0000001',
    };
    this.sendDogData(DogData);
    this.processRequests();

    this.$nextTick(() => {
      this.resizeMap();
    });

    window.addEventListener('resize', this.handleResize);
  },
  
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
    if (this.resizeTimer) {
      clearTimeout(this.resizeTimer);
    }
    this.closeMsgChannel();
  },
  
  methods: {
    handleResize() {
      if (this.resizeTimer) {
        clearTimeout(this.resizeTimer);
      }
      
      this.resizeTimer = setTimeout(() => {
        console.log('[Index] 窗口大小变化，重绘地图');
        this.resizeMap();
        this.$forceUpdate();
      }, 300);
    },

    resizeMap() {
      if (this.$refs.mapBox && this.$refs.mapBox.map) {
        try {
          this.$refs.mapBox.map.resize();
          console.log('[Index] 地图已重绘');
        } catch (error) {
          console.error('[Index] 地图重绘失败:', error);
        }
      }
    },

    addParam(data) {
      data.sendType = 'requestGimbalControl';
    },

    // 处理设备选择
    onDeviceSelected(device) {
      this.selectedDevice = device;
      this.selectedRobotNo = device.id; // 保存选中的设备编号
      
      console.log('[Index] 设备被选中:', device);
      console.log('[Index] 设备编号:', device.id);
      console.log('[Index] 设备名称:', device.name);
      
      // 根据设备类型跳转到对应页面
      // 假设：巡逻狗和工具狗都跳到 page2/page4
      if (device.name.includes('巡逻狗')) {
        this.pageNum = 2;
      } else if (device.name.includes('工具狗')) {
        this.pageNum = 4;
      } else if (device.name.includes('巡逻车')) {
        this.pageNum = 3;
      } else if (device.name.includes('激光车')) {
        this.pageNum = 5;
      } else if (device.name.includes('光电车')) {
        this.pageNum = 6;
      } else if (device.name.includes('工具车')) {
        this.pageNum = 7;
      } else {
        // 默认跳到 page2
        this.pageNum = 2;
      }
    },

    ptzClick(type, carType, action, param) {
      console.log("进入参数:" + carType + ";" + action + ";" + param)
      let _this = this
      let upDateData = _this.$store.state.default
      let { defaultX, defaultY } = upDateData
      let data = {}

      if (!type) return false
      
      switch (type) {
        case 't':
          upDateData.defaultY = defaultY + 1
          data = { speedThy: upDateData.defaultY }
          break;
        case 'b':
          upDateData.defaultY = defaultY - 1
          data = { speedThy: upDateData.defaultY }
          break;
        case 'l':
          upDateData.defaultX = defaultX - 1
          data = { speedThx: upDateData.defaultY }
          break;
        case 'r':
          upDateData.defaultX = defaultX + 1
          data = { speedThx: upDateData.defaultY }
          break;
      }

      _this.$store.commit('saveDefault', upDateData)

      if (carType === 'xlc') _this.sendCarData(data);
      if (carType === 'gjc') {
        this.addParam(data);
        _this.sendCarData(data);
      }
      if (carType === 'jgc') {
        data = { commandType: action, paramValue: param }
        _this.sendLarCarData(data);
      }
    },

    setIndex(key) {
      console.log('[Index] setIndex:', key);
      this.pageNum = key;
      
      // 如果不是设备详情页，清空选中的设备
      if (![2, 4].includes(key)) {
        this.selectedRobotNo = '';
      }
      
      this.$nextTick(() => {
        this.resizeMap();
      });
    },

    async processRequests() {
      for (const param of this.arrListHttp) {
        const success = await this.sendCarData({ sendType: param });
        if (!success) break;
      }
    },

    async sendDogData(formData) {
      formData.robotNo = 'lxaib2-4'
      try {
        const response = await fetch(this.httpDog + '/admin-api/robot/robotInfo/selectRobotInfoById', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'tenant-id': `1` },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        let upDateData = this.$store.state.pag
        this.$store.commit('savePage2', { upDateData, ...data.data })
        return true;
      } catch (error) {
        console.error('Error sending data:', error);
        return false;
      }
    },

    async sendCarData(formData) {
      try {
        const response = await fetch(this.httpCar + '/admin-api/patrolCar/sendkeepAliveData', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'tenant-id': `1` },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        let upDateData = this.$store.state.page3
        this.$store.commit('savePage3', { upDateData, ...data.data.typeDateEntity })
        return true;
      } catch (error) {
        console.error('Error sending data:', error);
        return false;
      }
    },

    async sendLarCarData(formData) {
      try {
        const response = await fetch(this.larCar + '/admin-api/laserCar/sendCommand', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer XXXXXXXXXXXXXXXXXXXXXXX`,
            'tenant-id': `1`
          },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      } catch (error) {
        console.error('Error sending data:', error);
        return false;
      }
    },

    handleShowPatrolDogEventList() {
      this.pageNum = 8;
    },

    startMsgChannel() {
      const WS_URL = 'your-websocket-url';
      const ws = new WebSocket(WS_URL);
      ws.onmessage = (event) => {
        let data = JSON.parse(event.data);
        if (data) this.handleWebsocketMessage(data);
      };
      ws.onopen = () => {
        this.websocket = ws;
      };
    },

    closeMsgChannel() {
      if (this.websocket) {
        this.websocket.close();
      }
    },

    handleWebsocketMessage(data) {
      if (data.eventTypeName) {
        this.$notify({
          customClass: 'custom-notification',
          title: '告警事件',
          message: `您有一条新的告警信息：${data.eventTypeName}，时间：${data.time}`,
          position: 'bottom-right',
          duration: 10000,
          onClick: () => this.handleShowPatrolDogEventList()
        });
      }
    },
  }
}
</script>

<style lang="less">
html, body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

#data-view {
  width: 100vw;
  height: 100vh;
  background-color: #030409;
  color: #fff;
  display: flex;
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;

  .mapboxgl-ctrl-logo {
    display: none;
  }

  .main-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-left: 12%;
    width: 88%;
    height: 100vh;
    overflow: hidden;
    position: relative;

    .content-wrapper {
      flex: 1;
      position: relative;
      overflow: hidden;
      width: 100%;
      height: 100%;
    }

    .map-section {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1;

      & > div,
      .mapboxgl-map,
      .mapboxgl-canvas {
        width: 100% !important;
        height: 100% !important;
      }
    }

    .page-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 2;
      pointer-events: none;
      transition: transform 0.3s ease;
      
      & > div {
        pointer-events: auto;
      }
    }
  }
}

.dv-full-screen-container {
  width: 100% !important;
  height: 100% !important;
  position: relative !important;
}

@media (max-width: 1920px) {
  #data-view .main-container .page-overlay {
    transform: scale(1);
  }
}

@media (max-width: 1600px) {
  #data-view .main-container .page-overlay {
    transform: scale(0.95);
  }
}

@media (max-width: 1440px) {
  #data-view .main-container .page-overlay {
    transform: scale(0.9);
  }
}

@media (max-width: 1366px) {
  #data-view .main-container .page-overlay {
    transform: scale(0.85);
  }
}

@media (max-width: 1280px) {
  #data-view .main-container .page-overlay {
    transform: scale(0.8);
  }
}

@media (max-width: 1200px) {
  #data-view .main-container {
    margin-left: 0;
    width: 100%;
    
    .page-overlay {
      transform: scale(0.75);
    }
  }
}

* {
  box-sizing: border-box;
}
</style>