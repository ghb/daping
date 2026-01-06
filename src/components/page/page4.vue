<template>
  <div id="page4">
    <dv-border-box-1>
      <div class="pageLeft">
        <dv-border-box-13>
          <!-- <RtmpPlayer :url="playerUrl" @pullFlow="pullFlow"></RtmpPlayer> -->
          <!-- <WebRtcPlayer :httpUrl="httpUrl" :socketUrl="socketUrl"></WebRtcPlayer> -->
          <!-- <RtspPlayer :rtsp="rtspUrl"></RtspPlayer> -->
           <DisButton></DisButton>
          <FlvPlayer :url="flvUrl"></FlvPlayer>
        </dv-border-box-13>
      </div>
      <div class="pageRight">
        <Tips></Tips>
        <dv-border-box-13 style="height: 33.33%; animation: init6 1.5s ease-in-out forwards;">
          <div class="rtspButtonContent">
            <Three3D :address="address" :size="size"></Three3D>
            <!-- <div v-for="item in this.rtspList" :key="item.key"
              :class="[item.key === selectIndex ? 'select' : '', 'rtspButtonBox']" @click="activeChange(item)">
              {{ item.title }}
            </div> -->
          </div>
        </dv-border-box-13>
        <dv-border-box-13 style="height: 33.33%; animation: init6 1s ease-in-out forwards;">
          <div class="statusButtonContent">
            <div v-for="item in this.data1" :key="item.key" class="statusButtonBox">
              <div v-if="item.key == 5" @click="$emit('showRobotEventList')">
                <dv-decoration-11 style="width:100%;height:60px;">
                  {{ item.title }}
                </dv-decoration-11>
              </div>
              <div v-else-if="item.key == 6" @click="$emit('showWorkSettingsModal')">
                <dv-decoration-11 style="width:100%;height:60px;">
                  {{ item.title }}
                </dv-decoration-11>
              </div>
              <dv-decoration-11 v-else style="width:100%;height:60px;">
                {{ item.title }}： <span style="color:rgb(1,151,255)"> {{ item.data || '--'  }}</span>
              </dv-decoration-11>
            </div>
          </div>
        </dv-border-box-13>
        <dv-border-box-13 style="height: 33.33%; animation: init6 2s ease-in-out forwards;">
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
import PatrolDogPTZ from '../datav/PatrolDogPTZ.vue';
import Three3D from '../datav/Three3D.vue'
import DisButton from '../datav/DisButton.vue'
import { ToolDogNo, selectRobotInfoById } from '@/api';

export default {
  name: 'Page4',
  components: {
    RtmpPlayer,
    WebRtcPlayer,
    RtspPlayer,
    FlvPlayer,
    Tips,
    PatrolDogPTZ,
    Three3D,
    DisButton
  },
  data() {
    return {
      robotNo: ToolDogNo,
      playerUrl: '/testApi1/ch0/stream1',
      socketUrl: '',
      httpUrl: '',
      flvUrl: 'ws://43.139.143.59:80/rtp/34020000001320000001_34020000001320000001.flv',
      timer: null,
      socketContent: null,
      selectIndex: 0,
      address: '/scene/机械狗.fbx',
      size: 0.3,
      rtspList: [
        { url: 'rtsp://admin:wuhan123456@192.168.144.201:554', title: "前摄", key: 0 },
        { url: 'rtsp://admin:wuhan123456@192.168.144.202:554', title: "后摄", key: 1 },
        { url: 'rtsp://admin:Abc.12345@192.168.144.207/ch0/stream1', title: "云台1", key: 2 },
        { url: 'rtsp://admin:Abc.12345@192.168.144.207/ch1/stream1', title: "云台2", key: 3 },
        { url: 'rtsp://192.168.144.101:9991/ds-test', title: "人车识别", key: 4 },
        { url: 'rtsp://192.168.144.222:5544/main/ch/7', title: "环视拼接", key: 5 },
        { url: 'rtsp://192.168.144.222:5544/main/ch/1', title: "环视单摄1", key: 6 },
        { url: 'rtsp://192.168.144.222:5544/main/ch/2', title: "环视单摄2", key: 7 },
        { url: 'rtsp://192.168.144.222:5544/main/ch/3', title: "环视单摄3", key: 8 },
        { url: 'rtsp://192.168.144.222:5544/main/ch/4', title: "环视单摄4", key: 9 },
        { url: 'rtsp://192.168.144.222:5544/main/ch/5', title: "环视单摄5", key: 10 },
        { url: 'rtsp://192.168.144.222:5544/main/ch/6', title: "环视单摄6", key: 11 },
      ],
      data1: [
        { data: '', title: "运行状态", key: 0 },
        { data: '', title: "电量", key: 1 },
        { data: '', title: "工具狗站立状态", key: 2 },
        { data: '--℃', title: "温度", key: 3 },
        { data: '--', title: "报警", key: 4 },
        { title: "事件信息", key: 5 },
        { title: "作业配置", key: 6 },
      ],

    }
  },
  beforeDestroy() {

    this.disconnect() // 断开连接
    clearInterval(this.timer);
  },
  mounted() {
    this.initWebSocket(); // 初始化WS链接
    this.getRobotInfo();
  },
  methods: {
    activeChange(select) {   // 切换电视
      this.selectIndex = select.key
      this.rtspChange(select.url) // 切换视频
    },
    // 切换视频
    rtspChange(url) {
      this.rtspUrl = url
    },
    // 初始化WS链接
    initWebSocket() {
      this.connection();
      let that = this;
      // 断开重连机制,尝试发送消息,捕获异常发生时重连
      this.timer = setInterval(() => {
        try {
          // that.stompClient.send("test");
        } catch (err) {
          console.log("断线了: " + err);
          that.connection();
        }
      }, 5000);
    },
    //连接 后台
    connection() {
      let _this = this;

      _this.socketContent = new WebSocket('ws://192.168.3.119:8080/websocket');

      _this.socketContent.onmessage = (event) => {
        let data = JSON.parse(event.data);
        console.log(data);
      };


      _this.socketContent.onclose = () => {
        console.log('WebSocket连接关闭')
      }

      _this.socketContent.onopen = () => {
        console.log('已连接上socket')
      }
    },

    // 发送消息
    sendMessage(data) {
      let _this = this;
      _this.socketContent.send(data)
    },

    // 断开连接
    disconnect() {
      let _this = this;
      _this.socketContent.close()
    },
    async getRobotInfo() {
      const res = await selectRobotInfoById({
        robotNo: this.robotNo,
      });

      if (res.code === 0) {
        this.data1[0].data = res.data.robotStatusStr ;
        this.data1[1].data = res.data.soc + '%';
        this.data1[2].data = res.data.standOrDown === 'stand' ? '是' : '否';
      }
    },
  },

}

</script>

<style lang="less">
#page4 {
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
   // overflow: hidden;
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
