<template>
  <div id="page6">
    <dv-border-box-1>
      <div class="pageLeft">
        <dv-border-box-13>
          <select class="changVideo" @change="activeChange">
            <option v-for="item in this.rtspList" :key="item.key" :value="item.url">{{ item.title }}
            </option>
          </select>
          <!-- <RtmpPlayer :url="playerUrl" @pullFlow="pullFlow"></RtmpPlayer> -->
          <!-- <WebRtcPlayer :httpUrl="httpUrl" :socketUrl="socketUrl"></WebRtcPlayer> -->
          <DisButton></DisButton>
          <RtspPlayer :rtsp="rtspUrl"></RtspPlayer>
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
                {{ item.title }}： <span style="color:rgb(1,151,255)"> {{ item.data }}</span>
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
  name: 'Page6',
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
      address: '/scene/工具车.fbx',
      size: 0.1,
      rtspList: [
        //rtsp://admin:wuhan123456@192.168.4.110:8553/mpeg4
        { url: 'rtsp://192.168.4.110:8553/stream', title: "白光", key: 1 },
        { url: 'rtsp://192.168.4.110:8553/stream', title: "红外", key: 2 },
      ],
      data1: [
        { data: '正常', title: "运行状态", key: 0 },
        { data: '正常', title: "服务器态", key: 1 },
        { data: '正常', title: "车辆定位", key: 2 },
        { data: '正常', title: "行走状态", key: 3 },
        { data: '正常', title: "激光雷达", key: 4 },
        { data: '100%', title: "电池电量", key: 5 },
      ],
    }
  },
  methods: {
    ptzClick(type) {
      //输入要转动的速度，当前设定一个固定的值
      let param = 5;
      let carType = "jgc";
      let action = "";
      switch (type) {
        case 't':
          param = 5;
          action = "turnToTheUp";
          break;
        case 'b':
          param = 6;
          action = "turnToTheDown";
          break;
        case 'l':
          param = 10;
          action = "turnToTheLeft";
          break;
        case 'r':
          param = 11;
          action = "turnToTheRight";
          break;
        default:
          break;
      }
      this.$emit('ptzClick', type,carType,action,param)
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
    this.rtspChange(this.rtspList[0].url) // 切换视频
  }
}

</script>

<style lang="less">
#page6 {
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

  .dv-border-box-13 {
    .border-box-content {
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
    //  overflow: hidden;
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
