<template>
  <div id="page3">
    <dv-border-box-1>
      <div class="pageLeft">
        <dv-border-box-13>
          <select class="changVideo" @change="activeChange" v-model="rtspUrl">
            <option v-for="item in this.rtspList" :key="item.key" :value="item.url">{{ item.title }}
            </option>
          </select>
          <!-- <RtmpPlayer :url="playerUrl" @pullFlow="pullFlow"></RtmpPlayer> -->
          <!-- <WebRtcPlayer :httpUrl="httpUrl" :socketUrl="socketUrl"></WebRtcPlayer> -->
          <DisButton></DisButton>
          <RtspPlayer :rtsp="rtspUrl" :key="rtspUrl"></RtspPlayer>
        </dv-border-box-13>
      </div>
      <div class="pageRight">
        <Tips></Tips>
        <dv-border-box-13 style="height: 33.33%;animation: init6 1s ease-in-out forwards;">
          <div class="rtspButtonContent">
            <Three3D :address="address" :size="size"></Three3D>
            <!-- <div v-for="item in this.rtspList" :key="item.key"
              :class="[item.key === selectIndex ? 'select' : '', 'rtspButtonBox']" @click="activeChange(item)">
              {{ item.title }}
            </div> -->
          </div>
        </dv-border-box-13>
        <dv-border-box-13 style="height: 33.33%;animation: init6 1.5s ease-in-out forwards;">
          <div class="statusButtonContent">
            <div v-for="item in this.data1" :key="item.key" class="statusButtonBox">
              <dv-decoration-11 style="width:100%;height:60px;">
                {{ item.title }}： <span style="color:rgb(1,151,255)"> {{ item.data || '--' }}</span>
              </dv-decoration-11>
            </div>
          </div>
        </dv-border-box-13>
        <dv-border-box-13 style="height: 33.33%;animation: init6 2s ease-in-out forwards;">
          <PTZ  @ptzClick="ptzClick" ></PTZ>
        </dv-border-box-13>
      </div>
    </dv-border-box-1>
  </div>
</template>

<script>
import RtmpPlayer from '../datav/RtmpPlayer.vue'
import RtspPlayer from '../datav/RtspPlayer.vue'
import WebRtcPlayer from '../datav/WebRtcPlayer.vue'
import Tips from '../datav/tips.vue'
import PTZ from '../datav/PTZ.vue'
import Three3D from '../datav/Three3D.vue'
import DisButton from '../datav/DisButton.vue'



export default {
  name: 'Page3',
  components: {
    RtmpPlayer,
    WebRtcPlayer,
    RtspPlayer,
    Tips,
    PTZ,
    Three3D,
    DisButton
  },
  data() {
    return {
      playerUrl: '/testApi1/ch0/stream1',
      socketUrl: '',
      httpUrl: '',
      rtspUrl: '',
      selectIndex: 0,
      address: '/scene/光电车.fbx',
      size: 0.2,
      rtspList: [
        { url: 'rtsp://127.0.0.1:554/rtp/34020000001110773785_41010500001310000001', title: "前摄", key: 0 },
        { url: 'rtsp://admin:wuhan123456@192.168.144.202:554/mpeg4', title: "后摄", key: 1 },
        { url: 'rtsp://admin:Abc.12345@192.168.144.207/ch0/stream1', title: "云台1", key: 2 },
        { url: 'rtsp://admin:Abc.12345@192.168.144.207/ch1/stream1', title: "云台2", key: 3 },
        // { url: 'rtsp://192.168.144.101:9999/test', title: "环视拼接", key: 4 },
      ],
      data1: [
        { data: this.$store.state.page3.deviceId, title: "设备编号", key: 0 },
        { data: this.$store.state.page3.onLineStatus, title: "在线状态", key: 1 ,data:"在线"},
        { data: this.$store.state.page3.switchStatus, title: "开关状态", key: 2 ,data:"开"},
        { data: this.$store.state.page3.brakeSwitchStatus, title: "抱闸开关状态", key: 3 ,data:"关"},
        { data: this.$store.state.page3.drivePowerSupplyStatus, title: "驱动供电", key: 4 ,data:"供电"},
        { data: this.$store.state.page3.alertsNumber, title: "警报数量", key: 5 ,data:"2"},
        { data: this.$store.state.page3.errorsNumber, title: "错误数量", key: 6 ,data:"0"},
        { data: this.$store.state.page3.batteryLevel, title: "电池电量", key: 7 ,data:"60%"},
        { data: this.$store.state.page3.currentControlMode, title: "当前控制模式", key: 8 ,data:"自动"},
        { data: this.$store.state.page3.speedM, title: "速度", key: 9 ,data:"0"},
        { data: this.$store.state.page3.controller, title: "控制者", key: 10 ,data:"自动"},
        { data: this.$store.state.page3.chassisPower, title: "底盘功率", key: 11 ,data:"100 kW"},
      ],
    }
  },
  methods: {
    ptzClick(type) {
      let carType = "xlc";//巡逻车
      let action = "";//动作
      this.$emit('ptzClick', type,carType,action)
    },
    activeChange(event) {   // 切换电视
      const selectedValue = event.target.value;
      this.rtspChange(selectedValue) // 切换视频
    },
    // 切换视频
    rtspChange(url) {
      console.log(url);
      this.rtspUrl = url
    },
  },
  created() {
  },
  mounted() {
    // 初始化默认值（有列表才取第一个）
    if (this.rtspList && this.rtspList.length) {
      this.rtspUrl = this.rtspList[0].url
    }
  },
  watch: {
    rtspUrl(newUrl) {
      // rtspUrl 改变时触发播放器切换（你也可以直接在 RtspPlayer 内监听 prop）
      this.rtspChange(newUrl)
    }
  }
}

</script>

<style lang="less">
#page3 {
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
  //background-image: url('../datav/img/driver.png');
  background-repeat: no-repeat;
  background-position: center bottom;

  .dv-border-box-13{
    .border-box-content{
      overflow: hidden;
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
    // overflow: hidden;
  }

  .pageLeft {
    width: 60%;
    height: 100%;
    position: relative;
    animation: init5 1s ease-in-out forwards;
  }

  .pageRight {
    width: 30%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: space-between;

  }

  .changVideo {
    position: absolute;
    top: 40px;
    right: 40px;
    padding: 10px 20px;
    -webkit-appearance: none;
    /* 移除iOS默认样式 */
    -moz-appearance: none;
    /* 移除Firefox默认样式 */
    -webkit-border-radius: 2px;
    /* 圆角边框 */
    border-radius: 2px;
    /* 内边距 */
    border: 1px solid #ccc;
    /* 边框颜色 */
    font-size: 16px;
    /* 字体大小 */
    border: none;
    background-color: rgba(6, 30, 93, 0.3);
    font-family: 'CustomFont';
    font-size: 24px;
    color: #fff;
    /* 背景颜色 */
    cursor: pointer;
    /* 鼠标样式 */
    width: 200px;
    height: 60px;
    /* 宽度 */
    z-index: 9999;

    /* 自定义下拉箭头 */
    &::-ms-expand {
      display: none;
      /* 移除Windows默认的下拉箭头 */
    }

    &::after {
      content: '▼';
      /* 添加自定义箭头 */
      display: inline-block;
      margin-left: -20px;
      /* 位置调整 */
      vertical-align: middle;
    font-size: 16px;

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
    align-items: center;

    .statusButtonBox {
      width: 33.3%;
      text-align: center;
      font-family: 'CustomFont';
      font-size: 16px;
      height: 45px;
      line-height: 45px;
      cursor: pointer;
      margin-bottom: 16px;
      transition: all .5s;

      &:hover {
        transform: translateY(-5px);
      }
    }
  }


}
</style>
