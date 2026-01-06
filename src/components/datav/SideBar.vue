<template>
  <div id="side-bar">
    <!-- 导航菜单 -->
    <div class="sidebar-menu">
      <div
        class="menu-item"
        :class="{ active: item.key === value }"
        @click="activeChange(item)"
        v-for="item in menuData"
        :key="item.key"
      >
        <dv-border-box-10
          :color="
            item.key === value
              ? ['rgba(1,152,255,1)', 'rgba(1,152,255,1)']
              : ['rgba(61,157,233,1)', 'rgba(67,168,223,1)']
          "
        >
          <div class="menu-item-content">
            <div class="menu-icon" v-if="item.icon" v-html="item.icon"></div>
            <div class="menu-title">{{ item.title }}</div>
          </div>
        </dv-border-box-10>
      </div>
    </div>

    <!-- 设备列表面板 -->
    <div class="device-panel" v-if="showDeviceList">
      <div class="panel-header">
        <span class="panel-title">设备列表</span>
        <span class="panel-close" @click="showDeviceList = false">✕</span>
      </div>
      <div class="panel-search">
        <input v-model="searchKeyword"  type="text" placeholder="搜索设备..." class="search-input" />
      </div>
      <div class="panel-filter">
        <button  v-for="status in statusFilter" :key="status.value" :class="['filter-btn', { active: activeStatus === status.value }]" 
               @click="activeStatus = status.value" >
          {{ status.label }}
        </button>
      </div>
      <div class="device-list">
        <div
          v-for="device in filteredDevices"
          :key="device.id"
          class="device-item"
          @click="selectDevice(device)"
          :class="{ selected: selectedDevice && selectedDevice.id === device.id }"
        >
          <div class="device-status" :class="device.status"></div>
          <div class="device-info">
            <div class="device-name">{{ device.name }}</div>
            <div class="device-meta">
              <span>{{ device.id }}</span>
              <span>{{ device.soc }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 展开设备列表按钮 -->
    <div class="device-toggle" v-if="!showDeviceList" @click="showDeviceList = true">
      <div class="toggle-content">
        <svg viewBox="0 0 24 24" class="toggle-icon">
          <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" fill="currentColor"/>
        </svg>
        <span>设备列表</span>
      </div>
    </div>
  </div>
</template>

<script>

import { fetchDeviceList } from '@/api'


export default {
  name: 'SideBar',
  props: ['value'],
  data() {

    const svgIcons = {
      overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`,
      dog: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5.172C10 3.782 8.823 2.654 7.427 2.654c-1.396 0-2.573 1.128-2.573 2.518 0 .53.164 1.02.444 1.424L2 11.242V21h5v-3h2v3h5v-9.758l-3.315-4.646c.28-.404.444-.894.444-1.424zM17 14h5v7h-5zM19 11V9h2v2z"/></svg>`,
      car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="10" width="22" height="8" rx="2"/><path d="M7 10l2-4h6l2 4"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
      tool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
      laser: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
      camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
      settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
    };

    return {
      menuData: [
        { title: '总览', key: 1, icon: svgIcons.overview },
        { title: '巡逻狗', key: 2, icon: svgIcons.dog },
        { title: '巡逻车', key: 3, icon: svgIcons.car },
        { title: '工具狗', key: 4, icon: svgIcons.tool },
        { title: '激光车', key: 5, icon: svgIcons.laser },
        { title: '光电车', key: 6, icon: svgIcons.camera },
        { title: '工具车', key: 7, icon: svgIcons.settings },
      ],
      showDeviceList: false,
      searchKeyword: '',
      activeStatus: 'all',
      selectedDevice: null,
      statusFilter: [
        { label: '全部', value: 'all' },
        { label: '在线', value: 'online' },
        { label: '离线', value: 'offline' },
        { label: '告警', value: 'alarm' },
      ],
      devices: [],
    };
  },
  
  computed: {
    filteredDevices() {
      let filtered = this.devices;
      if (this.activeStatus !== 'all') {
        filtered = filtered.filter((d) => d.status === this.activeStatus);
      }
      if (this.searchKeyword) {
        filtered = filtered.filter(
          (d) =>
            d.name.toLowerCase().includes(this.searchKeyword.toLowerCase()) ||
            d.id.toLowerCase().includes(this.searchKeyword.toLowerCase())
        );
      }
      return filtered;
    },
  },


  methods: {
    activeChange(select) {
      this.$emit('setIndex', select.key);
    },
    selectDevice(device) {
      this.selectedDevice = device;
      this.$emit('deviceSelected', device);
    },
    async loadDeviceList() {
      try {
        const res = await fetchDeviceList({
          pageNo: 1,
          pageSize: 200
        })

        const list = res.data || []

        this.devices = list.map(item => ({
          id: item.robotNo || item.id,
          name: item.robotName || item.name,
          status: item.robotStatusFlage,  
          soc: item.soc || 0,
          location: item.location || ''
        }))
      } catch (e) {
        console.error('加载设备列表失败', e)
      }
    },
    generateDevices(count) {
      const devices = [];
      const types = ['巡逻狗', '工具狗', '巡逻车', '工具车', '激光车', '光电车'];
      const statuses = ['online', 'offline', 'alarm'];
      for (let i = 1; i <= count; i++) {
        devices.push({
          id: `ROBOT-${String(i).padStart(4, '0')}`,
          name: `${types[Math.floor(Math.random() * types.length)]}-${i}`,
          status: statuses[Math.floor(Math.random() * statuses.length)],
          battery: Math.floor(Math.random() * 100),
          location: `区域${Math.floor(Math.random() * 10) + 1}`,
        });
      }
      return devices;
    },
  },

  mounted() {
    this.loadDeviceList()
  },

};
</script>

<style lang="less" scoped>
#side-bar {
  position: fixed;
  left: 0;
  top: 0;
  width: 12%;
  height: 100%;
  background: linear-gradient(
    180deg,
    rgba(6, 30, 93, 0.8) 0%,
    rgba(3, 4, 9, 0.9) 100%
  );
  border-right: 2px solid rgba(60, 157, 232, 0.5);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  box-shadow: 2px 0 10px rgba(60, 157, 232, 0.3);
  overflow: hidden; // 确保父容器不出现滚动条

  /* 1. 禁止 DataV 组件抢事件 */
  .menu-item {
    /deep/ .dv-border-box-10 {
      pointer-events: none;
    }
  }

  /* 2. hover 只影响视觉，不影响命中区域 */
  .menu-item-content {
    transition: transform 0.3s ease;
  }

  .menu-item:hover .menu-item-content {
    transform: translateX(5px);
  }

  /* 3. 点击只允许发生在 menu-item 本身 */
  .menu-item * {
    pointer-events: none;
  }
  .menu-item {
    pointer-events: auto;
  }


  .sidebar-menu {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 20px 10px;
    overflow-y: auto;    // 隐藏滚动条但保持可滚动
    &::-webkit-scrollbar {
      width: 0px;
      height: 0px;
      display: none;
    }
    -ms-overflow-style: none; /* IE and Edge */
    scrollbar-width: none; /* Firefox */

    .menu-item {
      width: 100%;
      height: 64px; // 稍微增加高度
      margin-bottom: 16px; // 增加上下间距
      cursor: pointer;
      transition: all 0.3s ease;
      flex-shrink: 0;

      &:hover {
        transform: translateX(5px);
        .menu-icon {
          filter: drop-shadow(0 0 8px rgba(1, 152, 255, 0.8));
        }
      }

      &.active {
        /deep/ .dv-border-box-10 {
          box-shadow: 0 0 15px rgba(1, 152, 255, 0.6);
        }
        .menu-icon {
          color: rgba(1, 152, 255, 1);
          filter: drop-shadow(0 0 5px rgba(1, 152, 255, 0.5));
        }
        .menu-title {
          color: rgba(1, 152, 255, 1);
          text-shadow: 0 0 10px rgba(1, 152, 255, 0.5);
        }
      }

      .menu-item-content {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 12px;
        padding: 8px 15px;

        .menu-icon {
          width: 24px;
          height: 24px;
          color: rgba(61, 157, 233, 1);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          
          /deep/ svg {
            width: 100%;
            height: 100%;
          }
        }

        .menu-title {
          font-size: 16px;
          font-family: 'CustomFont', sans-serif;
          color: #fff;
          font-weight: 500;
          text-align: left;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          flex: 1;
          letter-spacing: 1px;
          transition: all 0.3s ease;
        }
      }
    }
  }

  .device-panel {
    position: fixed;
    left: 0;
    top: 0;
    width: 280px;
    height: 100%;
    background: linear-gradient(
      180deg,
      rgba(6, 30, 93, 0.95) 0%,
      rgba(3, 4, 9, 0.95) 100%
    );
    border-right: 2px solid rgba(60, 157, 232, 0.5);
    display: flex;
    flex-direction: column;
    z-index: 1001;
    box-shadow: 2px 0 15px rgba(60, 157, 232, 0.4);
    animation: slideIn 0.3s ease-out;

    @keyframes slideIn {
      from { transform: translateX(-100%); }
      to { transform: translateX(0); }
    }

    .panel-header {
      padding: 15px;
      border-bottom: 1px solid rgba(60, 157, 232, 0.3);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;

      .panel-title {
        font-size: 16px;
        font-family: 'CustomFont', sans-serif;
        color: rgba(1, 152, 255, 1);
        font-weight: bold;
      }

      .panel-close {
        cursor: pointer;
        color: rgba(255, 255, 255, 0.6);
        font-size: 18px;
        transition: all 0.2s;
        &:hover {
          color: rgba(1, 152, 255, 1);
          transform: scale(1.2);
        }
      }
    }

    .panel-search {
      padding: 12px;
      flex-shrink: 0;
      .search-input {
        width: 100%;
        padding: 8px 12px;
        background: rgba(60, 157, 232, 0.1);
        border: 1px solid rgba(60, 157, 232, 0.3);
        border-radius: 4px;
        color: #fff;
        font-size: 12px;
        font-family: 'CustomFont', sans-serif;
        transition: all 0.2s;
        &:focus {
          outline: none;
          border-color: rgba(1, 152, 255, 1);
          box-shadow: 0 0 8px rgba(1, 152, 255, 0.3);
        }
        &::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }
      }
    }

    .panel-filter {
      padding: 10px;
      border-bottom: 1px solid rgba(60, 157, 232, 0.2);
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      flex-shrink: 0;
      .filter-btn {
        padding: 4px 10px;
        background: rgba(60, 157, 232, 0.1);
        border: 1px solid rgba(60, 157, 232, 0.3);
        border-radius: 3px;
        color: rgba(255, 255, 255, 0.7);
        font-size: 11px;
        font-family: 'CustomFont', sans-serif;
        cursor: pointer;
        transition: all 0.2s;
        &:hover {
          border-color: rgba(1, 152, 255, 0.6);
          color: rgba(1, 152, 255, 0.8);
        }
        &.active {
          background: rgba(1, 152, 255, 0.2);
          border-color: rgba(1, 152, 255, 1);
          color: rgba(1, 152, 255, 1);
          box-shadow: 0 0 8px rgba(1, 152, 255, 0.3);
        }
      }
    }

    .device-list {
      flex: 1;
      overflow-y: auto;
      padding: 8px;
      &::-webkit-scrollbar { width: 6px; }
      &::-webkit-scrollbar-track { background: rgba(60, 157, 232, 0.1); }
      &::-webkit-scrollbar-thumb {
        background: rgba(60, 157, 232, 0.4);
        border-radius: 3px;
        &:hover { background: rgba(60, 157, 232, 0.6); }
      }

      .device-item {
        padding: 10px;
        margin-bottom: 8px;
        background: rgba(60, 157, 232, 0.05);
        border: 1px solid rgba(60, 157, 232, 0.2);
        border-radius: 4px;
        display: flex;
        gap: 10px;
        align-items: center;
        cursor: pointer;
        transition: all 0.2s;
        &:hover {
          background: rgba(60, 157, 232, 0.1);
          border-color: rgba(60, 157, 232, 0.4);
          transform: translateX(5px);
        }
        &.selected {
          background: rgba(1, 152, 255, 0.15);
          border-color: rgba(1, 152, 255, 0.6);
          box-shadow: 0 0 8px rgba(1, 152, 255, 0.2);
        }
        .device-status {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          flex-shrink: 0;
          &.online { background: #00ff00; box-shadow: 0 0 8px #00ff00; }
          &.offline { background: #666; }
          &.alarm {
            background: #ff3333;
            box-shadow: 0 0 8px #ff3333;
            animation: blink 1s infinite;
          }
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0.5; }
          }
        }
        .device-info {
          flex: 1;
          min-width: 0;
          .device-name {
            font-size: 12px;
            font-family: 'CustomFont', sans-serif;
            color: rgba(1, 152, 255, 1);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            margin-bottom: 3px;
          }
          .device-meta {
            font-size: 10px;
            color: rgba(255, 255, 255, 0.5);
            display: flex;
            justify-content: space-between;
            span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          }
        }
      }
    }
  }

  .device-toggle {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 80px; // 加大高度
    background: linear-gradient(to top, rgba(6, 30, 93, 0.9), transparent);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    z-index: 10;
    border-top: 1px solid rgba(60, 157, 232, 0.2);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(1, 152, 255, 0.1);
      .toggle-content {
        transform: translateY(-5px);
        color: rgba(1, 152, 255, 1);
      }
    }
    
    .toggle-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      color: rgba(61, 157, 233, 1);
      transition: all 0.3s ease;
      
      .toggle-icon {
        width: 32px; // 加大图标
        height: 32px;
        filter: drop-shadow(0 0 5px rgba(61, 157, 233, 0.5));
      }
      
      span {
        font-size: 16px; // 加大文字
        font-weight: bold;
        font-family: 'CustomFont', sans-serif;
        white-space: nowrap;
        letter-spacing: 2px;
      }
    }
  }
}
</style>
