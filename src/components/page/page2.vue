<template>
  <div id="page2">
    <dv-border-box-1>
      <div class="pageLeft">
         <dv-border-box-13>
          <select class="changVideo" @change="activeChange">
            <option v-for="item in this.rtspList" :key="item.key" :value="item.url">{{ item.title }}
            </option>
          </select>
          <DisButton></DisButton>
          <FlvPlayer :url="rtspUrl"></FlvPlayer>
        </dv-border-box-13>
      </div>
      <div class="pageRight">
        <Tips></Tips>
        <dv-border-box-13 style="height: 33.33%;animation: init6 1s ease-in-out forwards;">
          <div class="rtspButtonContent">
            <Three3D :address="address" :size="size"></Three3D>
          </div>
        </dv-border-box-13>
        <dv-border-box-13 style="height: 33.33%;animation: init6 1.5s ease-in-out forwards;">
          <div class="statusButtonContent">
            <div v-for="item in this.data1" :key="item.key" class="statusButtonBox">
              <div v-if="item.key == 7" @click="showRobotEventList" class="clickable-item">
                <dv-decoration-11 style="width:100%;height:60px;">
                  {{ item.title }}
                </dv-decoration-11>
              </div>
              <div v-else-if="item.key == 8" @click="$emit('showWorkSettingsModal')" class="clickable-item">
                <dv-decoration-11 style="width:100%;height:60px;">
                  {{ item.title }}
                </dv-decoration-11>
              </div>
              <dv-decoration-11 v-else style="width:100%;height:60px;">
                <div class="status-info">
                  <span class="label">{{ item.title }}：</span>
                  <span class="value">{{ item.data || '--' }}</span>
                </div>
              </dv-decoration-11>
            </div>
          </div>
        </dv-border-box-13>
        <dv-border-box-13 class="ptz-container" style="height: 33.33%;animation: init6 2s ease-in-out forwards;">
          <PatrolDogPTZ :robotNo="robotNo" />
        </dv-border-box-13>
      </div>
    </dv-border-box-1>
  </div>
</template>

<script>
import RtmpPlayer from '../datav/RtmpPlayer.vue'
import FlvPlayer from '../datav/FlvPlayer.vue'
import RtspPlayer from '../datav/RtspPlayer.vue'
import WebRtcPlayer from '../datav/WebRtcPlayer.vue'
import Tips from '../datav/tips.vue'
import PatrolDogPTZ from '../datav/PatrolDogPTZ.vue'
import Three3D from '../datav/Three3D.vue'
import DisButton from '../datav/DisButton.vue'
import { PatrolDogNo, selectRobotInfoById } from '@/api';

export default {
  name: 'Page2',
  components: {
    RtmpPlayer,
    WebRtcPlayer,
    RtspPlayer,
    Tips,
    FlvPlayer,
    PatrolDogPTZ,
    Three3D,
    DisButton
  },
  props: {
    selectedRobotNo: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      robotNo: PatrolDogNo,
      playerUrl: '/testApi1/ch0/stream1',
      socketUrl: '',
      httpUrl: '',
      selectIndex: 0,
      address: '/scene/巡逻狗.fbx',
      size: 0.1,
      rtspList: [],
      rtspUrl: '',
      data1: [
        { data: '', title: "设备编号", key: 0 },
        { data: '', title: "设备名称", key: 1 },
        { data: '', title: "电量", key: 2 },
        { data: '', title: "运行状态", key: 5 },
        { title: "事件信息", key: 7 },
        { title: "作业配置", key: 8 },
      ],
    }
  },
  watch: {
    selectedRobotNo: {
      handler(newVal, oldVal) {
        console.log('[Page2] selectedRobotNo 变化:', oldVal, '->', newVal);
        if (newVal) {
          this.robotNo = newVal;
          this.loadRobotData();
        }
      },
      immediate: true
    }
  },
  methods: {
    activeChange(e) {
      const selectedValue = e.target.value
      this.rtspChange(selectedValue)
    },
    
    rtspChange(url) {
      console.log('[Page2] 切换视频流:', url);
      this.rtspUrl = url
    },
    
    showRobotEventList() {
      this.$emit('showRobotEventList');
    },
    
    async loadRobotData() {
      console.log('[Page2] 加载设备数据, robotNo:', this.robotNo);
      
      if (!this.robotNo) {
        console.warn('[Page2] robotNo 为空，使用默认值');
        this.robotNo = PatrolDogNo;
      }
      
      try {
        await this.getRobotInfo();
      } catch (error) {
        console.error('[Page2] 加载设备数据失败:', error);
      }
    },
    
    async getRobotInfo() {
      console.log('[Page2] 查询设备信息, robotNo:', this.robotNo);
      
      try {
        const res = await selectRobotInfoById({
          robotNo: this.robotNo,
        });

        console.log('[Page2] 设备信息返回:', res);

        if (res.code === 0) {
          const robotData = res.data;
          
          this.data1[0].data = robotData.robotNo;
          this.data1[1].data = robotData.robotName;
          this.data1[2].data = robotData.soc + '%';
          this.data1[3].data = robotData.robotStatusStr;
          
          this.updateRtspList(robotData);
          
          console.log('[Page2] 设备信息已更新');
          console.log('[Page2] rtspList:', this.rtspList);
        } else {
          console.error('[Page2] 查询设备信息失败:', res.msg);
        }
      } catch (error) {
        console.error('[Page2] 查询设备信息异常:', error);
      }
    },
    
    updateRtspList(robotData) {
      console.log('[Page2] 更新视频流列表');
      
      this.rtspList = [];
      
      if (robotData.videoStreams && Array.isArray(robotData.videoStreams)) {
        this.rtspList = robotData.videoStreams.map((stream, index) => ({
          url: stream.url || stream.streamUrl,
          title: stream.name || stream.title || `视频${index + 1}`,
          key: index + 1
        }));
      }
      else {
        let key = 1;
        
        if (robotData.visibleLightUrl || robotData.rtspUrl1) {
          this.rtspList.push({
            url: robotData.visibleLightUrl || robotData.rtspUrl1,
            title: '可见光',
            key: key++
          });
        }
        
        if (robotData.infraredUrl || robotData.rtspUrl2) {
          this.rtspList.push({
            url: robotData.infraredUrl || robotData.rtspUrl2,
            title: '红外',
            key: key++
          });
        }
        
        if (robotData.rtspUrl3) {
          this.rtspList.push({
            url: robotData.rtspUrl3,
            title: '视频3',
            key: key++
          });
        }
      }
      
      if (this.rtspList.length === 0) {
        console.warn('[Page2] 接口未返回视频流，使用默认配置');
        this.rtspList = [   
          { url: 'ws://43.139.143.59:80/rtp/34020000001320000101_34020000001320000102.flv', title: "可见光", key: 1 },
          { url: 'ws://43.139.143.59:80/rtp/34020000001320000114_34020000001320000115.flv', title: "红外", key: 2},
        ];
      }
      
      if (this.rtspList.length > 0) {
        this.rtspUrl = this.rtspList[0].url;
        console.log('[Page2] 默认播放:', this.rtspList[0].title, this.rtspUrl);
      }
    },
  },
  
  mounted() {
    console.log('[Page2] 组件挂载');
    console.log('[Page2] selectedRobotNo prop:', this.selectedRobotNo);
    
    if (this.selectedRobotNo) {
      this.robotNo = this.selectedRobotNo;
    }
    
    this.loadRobotData();
  }
}
</script>

<style lang="less">
#page2 {
  width: 98%;
  height: 97%;
  position: relative;
  box-sizing: border-box;
  background-color: rgba(6, 30, 93, 0.3);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  margin-top: 20px;
  background-repeat: no-repeat;
  background-position: center bottom;

  .dv-border-box-13 {
    .border-box-content {
      overflow: hidden;
    }
  }
  
  .ptz-container {
    .border-box-content {
      align-items: center;
      justify-content: center;
    }
  }

  .border-box-content {
    width: 100%;
    height: 100%;
    display: flex;
    box-sizing: border-box;
    padding: 20px;
    justify-content: space-around;
    z-index: 10;
  }

  .pageLeft {
    width: 60%;
    height: 100%;
    position: relative;
    animation: init5 1s ease-in-out forwards;
    z-index: 999;
  }

  .pageRight {
    width: 30%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: space-between;
    z-index: 999;
    gap: 10px; /* 添加间距 */
  }

  .changVideo {
    position: absolute;
    top: 40px;
    right: 40px;
    padding: 10px 20px;
    -webkit-appearance: none;
    -moz-appearance: none;
    border-radius: 4px;
    border: none;
    background-color: rgba(6, 30, 93, 0.8);
    font-family: 'CustomFont';
    font-size: 20px;
    color: #fff;
    cursor: pointer;
    width: 180px;
    height: 50px;
    z-index: 9999;
    border: 1px solid rgba(60, 157, 232, 0.5);
    transition: all 0.3s;

    &:hover {
      background-color: rgba(1, 152, 255, 0.3);
      border-color: rgba(1, 152, 255, 1);
    }

    &::-ms-expand {
      display: none;
    }
  }

  .rtspButtonContent {
    width: 100%;
    height: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;

    .rtspButtonBox {
      width: 25%;
      background-image: url('../datav/img/equipment.png');
      background-repeat: no-repeat;
      background-size: 100%;
      text-align: center;
      font-family: 'CustomFont';
      font-size: 16px;
      height: 50px;
      line-height: 50px;
      cursor: pointer;
      transition: all .5s;

      &.select,
      &:hover {
        background-image: url('../datav/img/equipment_select.png');
        background-repeat: no-repeat;
        background-size: 100%;
        transform: translateY(-5px);
      }
    }
  }

  .statusButtonContent {
    width: 100%;
    height: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: flex-start; /* 改为顶部对齐 */
    align-content: flex-start; /* 内容从顶部开始 */
    padding: 10px 0;

    .statusButtonBox {
      width: 48%; /* 每行2个，稍微小一点留间距 */
      min-height: 60px; /* 最小高度 */
      height: auto; /* 自动高度 */
      text-align: center;
      font-family: 'CustomFont';
      font-size: 14px;
      cursor: pointer;
      margin-bottom: 12px;
      transition: all .3s;
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        transform: translateY(-3px);
      }

      /* 确保 dv-decoration-11 正确显示 */
      /deep/ .dv-decoration-11 {
        width: 100%;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        
        .dv-decoration-11-content {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 10px;
        }
      }

      /* 状态信息样式 */
      .status-info {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        width: 100%;
        line-height: 1.5;
        
        .label {
          color: rgba(255, 255, 255, 0.9);
          font-size: 13px;
          margin-right: 5px;
          white-space: nowrap;
        }
        
        .value {
          color: rgb(1, 151, 255);
          font-size: 14px;
          font-weight: bold;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 120px;
        }
      }

      /* 可点击项样式 */
      .clickable-item {
        width: 100%;
        height: 100%;
        
        &:hover {
          /deep/ .dv-decoration-11 {
            filter: brightness(1.2);
          }
        }
      }
    }
  }
}

/* 响应式调整 */
@media (max-width: 1600px) {
  #page2 {
    .statusButtonContent {
      .statusButtonBox {
        font-size: 13px;
        
        .status-info {
          .label {
            font-size: 12px;
          }
          .value {
            font-size: 13px;
          }
        }
      }
    }
  }
}

/* ===== PTZ 控制区最终修复 ===== */
.ptz-container {
  width: 100%;

  /* DataV 内容层 */
  :deep(.border-box-content) {
    overflow: visible !important;   //  允许溢出
    padding: 0 !important;          //  防止再被挤
    display: flex;
    justify-content: center;
    align-items: center;
  }
}


</style>