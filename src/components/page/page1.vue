<template>
  <div id="page1">
    <dv-border-box-1>
      <div class="pageLeft">
        <dv-border-box-11 style="height: 33.33%; animation: init3 1s ease-in-out forwards;"
          :color="['rgba(61,157,233,1)', 'rgba(10,34,79,1)']">
          <div class="leftTitle">平台概览</div>
          <div class="platformContent">
            <div class="platformBox" v-for="(item, index)  in platformList" :key="index">
              <div class="platform_icon" v-html="item.icon"></div>
              <div class="platform_num">{{ item.num }}<span class="platform_unit">{{ item.unit }}</span></div>
              <div class="platform_name">{{ item.name }}</div>
            </div>
          </div>
        </dv-border-box-11>
        <dv-border-box-11 style="height: 33.33%;animation: init5 1s ease-in-out forwards;"
          :color="['rgba(61,157,233,1)', 'rgba(10,34,79,1)']">
          <div class="leftTitle">类型统计</div>
          <div class="defaultContent">
            <dv-charts :option="option2" />
          </div>
        </dv-border-box-11>
        <dv-border-box-11 style="height: 33.33%;animation: init4 1s ease-in-out forwards;"
          :color="['rgba(61,157,233,1)', 'rgba(10,34,79,1)']">
          <div class="leftTitle">场景统计</div>
          <div class="defaultContent">
            <dv-charts :option="option3" />
          </div>
        </dv-border-box-11>
      </div>
      <!-- <dv-decoration-2 :reverse="true" style="width:5%;height:100%;" /> -->

      <div class="pageCenter"></div>

      <div class="pageRight">
        <dv-border-box-11 style="height: 33.33%; animation: init3 1s ease-in-out forwards;"
          :color="['rgba(61,157,233,1)', 'rgba(10,34,79,1)']">
          <div class="leftTitle">采集数据</div>
          <div class="defaultContent">
            <!-- <dv-charts :option="option4" /> -->
            <dv-capsule-chart :config="option1" style="width:90%;height:100%" />
          </div>
        </dv-border-box-11>
        <dv-border-box-11 style="height: 33.33%; animation: init6 1s ease-in-out forwards;"
          :color="['rgba(61,157,233,1)', 'rgba(10,34,79,1)']">
          <div class="leftTitle">运行数据</div>
          <div class="defaultContent">
            <dv-charts :option="option5" />
          </div>
        </dv-border-box-11>
        <dv-border-box-11 style="height: 33.33%; animation: init4 1s ease-in-out forwards;"
          :color="['rgba(61,157,233,1)', 'rgba(10,34,79,1)']">
          <div class="leftTitle">视频监控</div>
          <div class="videoContent">
            <div class="videoBox">
              <RtspPlayer :rtsp="rtspUrl" v-if="selectIndex === 1"></RtspPlayer>
              <RtspPlayer :rtsp="rtspUrl" v-if="selectIndex === 2"></RtspPlayer>
              <FlvPlayer :url="flvUrl" v-if="selectIndex === 3"></FlvPlayer>
              <FlvPlayer :url="flvUrl" v-if="selectIndex === 4"></FlvPlayer>
            </div>
          </div>
        </dv-border-box-11>
      </div>
    </dv-border-box-1>
    <!-- <dv-decoration-10 :reverse="true" /> -->
  </div>
</template>

<script>
import RtmpPlayer from '../datav/RtmpPlayer.vue'
import RtspPlayer from '../datav/RtspPlayer.vue'
import WebRtcPlayer from '../datav/WebRtcPlayer.vue'
import FlvPlayer from '../datav/FlvPlayer.vue'

export default {
  name: 'Page1',
  components: {
    RtmpPlayer,
    WebRtcPlayer,
    RtspPlayer,
    FlvPlayer
  },
  data() {
    return {
      playerUrl: '/testApi1/ch0/stream1',
      socketUrl: '',
      httpUrl: '',
      rtspUrl: 'rtsp://admin:wuhan123456@192.168.144.201:554/mpeg4',
      flvUrl: 'ws://43.139.143.59:80/rtp/34020000001320000001_34020000001320000001.flv',
      selectIndex: 1,
      changeActive: false,
      platformList: [
        {
          icon: '<svg t="1729561451038" class="icon" viewBox="0 0 1024 1024" version="1.1"xmlns="http://www.w3.org/2000/svg" p-id="10908" width="40" height="40"><path d="M832 112a16 16 0 0 1 16 16v768a16 16 0 0 1-16 16H192a16 16 0 0 1-16-16V128a16 16 0 0 1 16-16z m0-48H192a64 64 0 0 0-64 64v768a64 64 0 0 0 64 64h640a64 64 0 0 0 64-64V128a64 64 0 0 0-64-64z" fill="#3C9DE8" p-id="10909"></path><path d="M256 384h528a16 16 0 0 1 0 32H256v32a16 16 0 0 1-32 0v-96a16 16 0 0 1 32 0zM256 576h528a16 16 0 0 1 0 32H256v32a16 16 0 0 1-32 0v-96a16 16 0 0 1 32 0zM256 768h528a16 16 0 0 1 0 32H256v32a16 16 0 0 1-32 0v-96a16 16 0 0 1 32 0z" fill="#3C9DE8" p-id="10910"></path> <path  d="M784 144a32 32 0 0 1 32 32v80a32 32 0 0 1-32 32H240a32 32 0 0 1-32-32v-80a32 32 0 0 1 32-32z m-16 48H256v48h512z" fill="#3C9DE8" p-id="10911"></path> </svg>',
          name: "设备数",
          num: this.$store.state.page1.devicesNumber,
        },
        {
          icon: ' <svg t="1729561621826" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="13850" width="40" height="40"><path d="M983.04 532.48h-164.5056L803.84 189.44h-20.48l-14.6944 343.04H255.3344L240.64 189.44h-20.48l-14.6944 343.04H40.96a40.96 40.96 0 0 0-40.96 40.96v225.28a40.96 40.96 0 0 0 40.96 40.96h942.08a40.96 40.96 0 0 0 40.96-40.96v-225.28a40.96 40.96 0 0 0-40.96-40.96z m20.48 243.8656a42.9056 42.9056 0 0 1-42.8544 42.9056H63.3856A42.9056 42.9056 0 0 1 20.48 776.3456v-180.48a42.9056 42.9056 0 0 1 42.9056-42.9056h897.28a42.9056 42.9056 0 0 1 42.9056 42.9056z" p-id="13851" fill="#3C9DE8"></path><path d="M960.6656 552.96H63.3856A42.9056 42.9056 0 0 0 20.48 595.8656v180.48a42.9056 42.9056 0 0 0 42.9056 42.8544h897.28a42.9056 42.9056 0 0 0 42.9056-42.8544v-180.48a42.9056 42.9056 0 0 0-42.9056-42.9056z m32.6144 223.3856a32.6656 32.6656 0 0 1-32.6144 32.6656H63.3856A32.6656 32.6656 0 0 1 30.72 776.3456v-180.48a32.6656 32.6656 0 0 1 32.6656-32.6656h897.28a32.6656 32.6656 0 0 1 32.6656 32.6656z" fill="#3C9DE8" p-id="13852"></path><path d="M960.6656 563.2H63.3856A32.6656 32.6656 0 0 0 30.72 595.8656v180.48a32.6656 32.6656 0 0 0 32.6656 32.6144h897.28a32.6656 32.6656 0 0 0 32.6656-32.6144v-180.48a32.6656 32.6656 0 0 0-32.6656-32.6656zM179.2 732.16a46.08 46.08 0 1 1 46.08-46.08 46.08 46.08 0 0 1-46.08 46.08z m168.96-43.52a7.68 7.68 0 0 1-7.68 7.68h-56.32a7.68 7.68 0 0 1-7.68-7.68v-5.12a7.68 7.68 0 0 1 7.68-7.68h56.32a7.68 7.68 0 0 1 7.68 7.68z m99.84 0A7.68 7.68 0 0 1 440.32 696.32H384a7.68 7.68 0 0 1-7.68-7.68v-5.12A7.68 7.68 0 0 1 384 675.84h56.32a7.68 7.68 0 0 1 7.68 7.68z m99.84 0a7.68 7.68 0 0 1-7.68 7.68h-56.32a7.68 7.68 0 0 1-7.68-7.68v-5.12a7.68 7.68 0 0 1 7.68-7.68h56.32a7.68 7.68 0 0 1 7.68 7.68z m99.84 0a7.68 7.68 0 0 1-7.68 7.68h-56.32a7.68 7.68 0 0 1-7.68-7.68v-5.12a7.68 7.68 0 0 1 7.68-7.68h56.32a7.68 7.68 0 0 1 7.68 7.68z m99.84 0a7.68 7.68 0 0 1-7.68 7.68h-56.32a7.68 7.68 0 0 1-7.68-7.68v-5.12a7.68 7.68 0 0 1 7.68-7.68h56.32a7.68 7.68 0 0 1 7.68 7.68z m97.28 43.52a46.08 46.08 0 1 1 46.08-46.08 46.08 46.08 0 0 1-46.08 46.08z" p-id="13853" fill="#3C9DE8"></path></svg>',
          name: "在线设备数",
          num: this.$store.state.page1.devicesOnlineNumber,
        }, {
          icon: '<svg t="1729561677227" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="14907" width="40" height="40"><path d="M511.957333 254.464c179.541333 0 325.12 137.258667 325.12 306.56v223.872c0 16.981333-14.592 30.762667-32.597333 30.762667H219.434667c-18.048 0-32.64-13.781333-32.64-30.72v-223.914667c0-169.301333 145.578667-306.56 325.12-306.56zM483.370667 85.333333h57.130666c4.48 0 8.106667 3.413333 8.106667 7.68v92.245334c0 4.266667-3.626667 7.68-8.106667 7.68H483.413333c-4.522667 0-8.149333-3.413333-8.149333-7.68V93.013333c0-4.266667 3.626667-7.68 8.106667-7.68zM170.794667 204.16a8.405333 8.405333 0 0 1 5.76-2.261333c2.133333 0 4.266667 0.853333 5.76 2.261333l69.205333 65.237333c1.536 1.450667 2.389333 3.413333 2.389333 5.418667 0 2.048-0.853333 4.010667-2.389333 5.461333l-40.362667 38.058667a8.405333 8.405333 0 0 1-5.76 2.218667c-2.133333 0-4.266667-0.810667-5.76-2.218667L130.389333 253.013333A7.466667 7.466667 0 0 1 128 247.68c0-2.005333 0.853333-3.968 2.389333-5.418667l40.362667-38.058666z m682.496 0l40.362666 38.058667c1.536 1.450667 2.389333 3.413333 2.389334 5.418666 0 2.048-0.853333 4.010667-2.389334 5.461334L824.405333 318.293333a8.405333 8.405333 0 0 1-5.76 2.218667c-2.133333 0-4.266667-0.810667-5.76-2.218667l-40.362666-38.058666a7.466667 7.466667 0 0 1-2.389334-5.461334c0-2.005333 0.853333-3.968 2.389334-5.418666l69.205333-65.237334a8.405333 8.405333 0 0 1 5.76-2.261333c2.133333 0 4.266667 0.853333 5.76 2.261333zM185.770667 877.226667h652.373333c17.962667 0 32.597333 13.738667 32.597333 30.72v23.04c0 4.266667-3.669333 7.722667-8.149333 7.722666H161.28c-4.522667 0-8.149333-3.413333-8.149333-7.68v-23.04c0-17.024 14.592-30.762667 32.597333-30.762666z m150.869333-304.64v243.114666h65.237333V572.586667h-65.28z" fill="#3C9DE8" p-id="14908"></path></svg>',
          name: "告警总数",
          num: this.$store.state.page1.alarmsNumber,
        }, {
          icon: '<svg t="1729561726461" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="17896" width="40" height="40"><path d="M576.384 309.994667c146.922667 0 266.026667 119.104 266.026667 266.005333l-0.042667 224h13.632a84.010667 84.010667 0 0 1 0 168h-560a84.010667 84.010667 0 0 1 0-168h14.4V576c0-146.901333 119.082667-266.005333 265.984-266.005333z" fill="#3C9DE8" fill-opacity=".15" p-id="17897"></path><path d="M232 792a28.010667 28.010667 0 0 0 0 56h560a28.010667 28.010667 0 0 0 0-56h-560z m0-56h560a84.010667 84.010667 0 0 1 0 168h-560a84.010667 84.010667 0 0 1 0-168zM736 245.994667a42.005333 42.005333 0 1 0 84.010667 0 42.005333 42.005333 0 0 0-84.010667 0z m-532.010667 0a42.005333 42.005333 0 1 0 84.010667 0 42.005333 42.005333 0 0 0-84.010667 0z" fill="#3C9DE8" p-id="17898"></path><path d="M484.010667 596.010667a28.010667 28.010667 0 0 1 56 0V736a28.010667 28.010667 0 0 1-56 0v-140.010667z" fill="#3C9DE8" p-id="17899"></path><path d="M512 624a98.005333 98.005333 0 1 1 0-196.010667 98.005333 98.005333 0 0 1 0 196.010667z m0-56a42.005333 42.005333 0 1 0 0-84.010667 42.005333 42.005333 0 0 0 0 84.010667z m308.010667-84.010667a28.010667 28.010667 0 0 1 0-56h83.989333a28.010667 28.010667 0 0 1 0 56h-84.010667z m-700.010667 0a28.010667 28.010667 0 0 1 0-56h84.010667a28.010667 28.010667 0 0 1 0 56H119.978667zM484.010667 120a28.010667 28.010667 0 0 1 56 0v84.010667a28.010667 28.010667 0 0 1-56 0V119.978667z" fill="#3C9DE8" p-id="17900"></path><path d="M302.4 764.010667H246.4V512c0-146.901333 119.082667-266.005333 265.984-266.005333 146.922667 0 266.026667 119.104 266.026667 266.005333v252.010667h-56.021334V512c0-115.989333-94.016-210.005333-210.005333-210.005333-115.968 0-209.984 94.016-209.984 210.005333v252.010667z" fill="#3C9DE8" p-id="17901"></path></svg>',
          name: "告警激活数",
          num: this.$store.state.page1.alarmsActivationNumber,
        }, {
          icon: '<svg t="1729561837570" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="18962" width="40" height="40"><path d="M512.040766 879.712491c-176.899927 0-363.074945-27.900073-470.112491-102.4a112.64748 112.64748 0 0 0-18.624982 60.138495c0 125.662527 251.325055 186.175018 488.737473 186.175018s488.737473-60.512491 488.737472-190.812564a112.64748 112.64748 0 0 0-18.624982-60.51249c-107.037546 74.799123-293.137765 107.411541-470.11249 107.411541z" fill="#3C9DE8" p-id="18963"></path><path d="M512.040766 665.413002c-176.899927 0-363.074945-27.900073-470.112491-102.4A112.722279 112.722279 0 0 0 23.303293 623.525493c0 130.300073 251.325055 190.812564 488.737473 190.812564s488.737473-60.512491 488.737472-190.812564a112.722279 112.722279 0 0 0-18.624982-60.512491 938.130606 938.130606 0 0 1-470.11249 102.4z" fill="#3C9DE8" p-id="18964"></path><path d="M512.040766 451.41271c-176.899927 0-363.074945-27.900073-470.112491-102.4A89.758948 89.758948 0 0 0 23.303293 404.887655c0 130.300073 251.325055 190.812564 488.737473 190.812564s488.737473-60.512491 488.737472-190.812564a112.722279 112.722279 0 0 0-18.624982-60.512491c-107.037546 74.799123-293.137765 107.037546-470.11249 107.037546z" fill="#3C9DE8" p-id="18965"></path><path d="M512.040766 0C274.628348 0 23.303293 60.512491 23.303293 190.812564s251.325055 190.812564 488.737473 190.812564 488.737473-60.512491 488.737472-190.812564S749.378384 0 512.040766 0z" fill="#3C9DE8" p-id="18966"></path></svg>',
          name: "数据总量",
          num: this.$store.state.page1.total,
          unit: '万'

        }, {
          icon: '<svg t="1729561866585" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="20069" width="40" height="40"><path d="M512 1024C229.229714 1024 0 794.770286 0 512S229.229714 0 512 0s512 229.229714 512 512-229.229714 512-512 512z m-135.131429-362.221714c17.974857 0 26.258286-14.336 26.258286-31.908572v-110.500571c0-17.645714-8.283429-31.908571-26.24-31.908572-17.974857 0-26.258286 14.336-26.258286 31.908572v110.445714c0 17.627429 8.228571 31.963429 26.258286 31.963429z m394.843429 33.225143H285.001143V299.739429c0-19.090286-14.701714-34.596571-32.786286-34.596572-18.102857 0-32.786286 15.506286-32.786286 34.596572v429.604571c0 19.090286 21.814857 34.944 39.899429 34.944h512.365714c18.102857 0 32.804571-15.506286 32.804572-34.596571 0-19.163429-14.701714-34.688-32.786286-34.688zM489.508571 645.174857c0 9.581714 7.387429 17.371429 16.457143 17.371429h86.272c9.069714 0 16.457143-7.789714 16.457143-17.371429V450.230857h63.817143a12.105143 12.105143 0 0 0-2.230857-7.241143l-115.858286-155.995428c-2.925714-4.004571-7.771429-4.004571-10.788571 0l-115.712 155.922285a12.251429 12.251429 0 0 0-2.212572 7.241143h63.817143v195.017143z m162.925715-42.678857v27.373714c0 17.645714 8.301714 31.908571 26.258285 31.908572s26.258286-14.336 26.258286-31.908572v-27.373714c0-17.645714-8.301714-31.908571-26.258286-31.908571s-26.24 14.262857-26.24 31.908571z" fill="#3C9DE8" p-id="20070"></path></svg> ',
          name: "数据日增量",
          num: this.$store.state.page1.totalDay,
          unit: '万'

        }

      ],
      rtspList: [
        { url: 'rtsp://admin:wuhan123456@192.168.144.201:554/mpeg4', title: "前摄", key: 0 },
        { url: 'rtsp://admin:wuhan123456@192.168.144.202:554/mpeg4', title: "后摄", key: 1 },
        { url: 'rtsp://admin:Abc.12345@192.168.144.207/ch0/stream1', title: "云台1", key: 2 },
        { url: 'rtsp://admin:Abc.12345@192.168.144.207/ch1/stream1', title: "云台2", key: 3 },
        { url: 'rtsp://192.168.144.101:9999/test', title: "环视拼接", key: 4 },
      ],
      data1: [
        { data: '正常', title: "运行状态", key: 0 },
        { data: '正常', title: "服务器态", key: 1 },
        { data: '正常', title: "车辆定位", key: 2 },
        { data: '正常', title: "行走状态", key: 3 },
        { data: '正常', title: "激光雷达", key: 4 },
        { data: '100%', title: "电池电量", key: 5 },
      ],
      data2: [
        { data: '测试场1', title: "当前场景", key: 0 },
        { data: 'X,X', title: "地图坐标", key: 1 },
        { data: 'X,X', title: "定位坐标", key: 2 },
        { data: '5', title: "障碍物数检测", key: 3 },
      ],
      option1: {
        data: [
          {
            name: '速度',
            value: 67
          },
          {
            name: '加速度',
            value: 13
          },
          {
            name: '电量',
            value: 98
          },
          {
            name: '平稳度',
            value: 75
          },
          {
            name: '舒适度',
            value: 66
          },
        ],
        colors: ['#e062ae', '#fb7293', '#e690d1', '#32c5e9', '#96bfff'],
        // unit: '单位',
        showValue: true
      },
      option2: {
        title: {
          // text: ''
        },
        legend: {
          data: ['设备类型统计', '接入类型统计'],
          bottom: 0,
          textStyle: {
            fontFamily: 'CustomFont',
            fontSize: 18,
            fill: '#fff',
          }
          // orient: 'vertical'
        },
        series: [
          {
            name: '设备类型统计',
            show: true,
            type: 'pie',
            radius: '80%',
            data: [
              { name: '巡逻狗', value: 1 },
              { name: '巡逻车', value: 1 },
              { name: '工具狗', value: 1 },
              { name: '工具车', value: 1 },
            ],
            insideLabel: {
              show: true,
              style: {
                fontFamily: 'CustomFont',
                fontSize: 13,
                fill: '#fff'
              }
            },
            outsideLabel: {
              show: true,
              style: {
                fontFamily: 'CustomFont',
                fontSize: 18,
                fill: '#fff'
              }
            },
            roseType: true
          },
          {
            name: '接入类型统计',
            show: false,
            type: 'pie',
            radius: '80%',
            data: [
              { name: 'UDP', value: 1 },
              { name: 'WIFI', value: 2 },
              { name: '4G', value: 2 },
            ],
            insideLabel: {
              show: true,
              style: {
                fontFamily: 'CustomFont',
                fontSize: 13,
                fill: '#fff'
              }
            },
            outsideLabel: {
              show: true,
              style: {
                fontFamily: 'CustomFont',
                fontSize: 18,
                fill: '#fff'
              }
            },
          }
        ]
      },
      option3: {
        title: {
          // text: '场景统计'
        },
        legend: {
          data: ['终端数', '服务器'],
          bottom: 0,
          textStyle: {
            fontFamily: 'CustomFont',
            fontSize: 18,
            fill: '#fff'
          }
        },
        xAxis: {
          data: [
            '一月份', '二月份', '三月份', '四月份', '五月份', '六月份'
          ],
          axisLabel: {
            style: {
              rotate: 20,
              textAlign: 'left',
              textBaseline: 'top',
              fontFamily: 'CustomFont',
              fontSize: 12,
              fill: '#fff'
            }
          },
          axisTick: {
            show: false
          }
        },
        yAxis: [
          {
            name: '终端数',
            data: 'value',
            min: 0,
            max: 300,
            interval: 50,
            nameTextStyle: {
              fontFamily: 'CustomFont',
              fontSize: 13,
              fill: '#fff'
            },
            splitLine: {
              style: {
                lineDash: [3, 3]
              }
            },
            axisLabel: {
              formatter: '{value} ml',
              style: {
                fontFamily: 'CustomFont',
                fontSize: 10,
                fill: '#fff'
              }
            },
            axisTick: {
              show: false
            }
          },
          {
            name: '服务器',
            data: 'value',
            position: 'right',
            min: 0,
            max: 30,
            interval: 5,
            nameTextStyle: {
              fontFamily: 'CustomFont',
              fontSize: 13,
              fill: '#fff'
            },
            splitLine: {
              show: false
            },
            axisLabel: {
              formatter: '{value} °C',
              style: {
                fontFamily: 'CustomFont',
                fontSize: 10,
                fill: '#fff'
              }
            },
            axisTick: {
              show: false,
            }
          }
        ],
        series: [
          {
            name: '终端数',
            data: [
              175, 125, 90, 130, 45, 65,
              65, 47, 50, 52, 45, 37
            ],
            type: 'bar',
            gradient: {
              color: ['#37a2da', '#67e0e3']
            },
            animationCurve: 'easeOutBounce'
          },
          {
            name: '服务器',
            data: [
              23, 18, 16, 14, 10, 8,
            ],
            type: 'line',
            yAxisIndex: 1,
            animationCurve: 'easeOutBounce'
          }
        ]
      },
      option4: {
        radar: {
          radius: '80%',
          indicator: [
            { name: '巡逻车', max: 300 },
            { name: '巡逻狗', max: 300 },
            { name: '工具车', max: 300 },
            { name: '工具狗', max: 300 },
          ],
          polygon: true,
          axisLabel: {
            labelGap: 5,
            style: {
              fontFamily: 'CustomFont',
              fontSize: 18,
              fill: '#fff'
            }
          },
        },
        series: [
          {
            type: 'radar',
            data: [111, 256, 178, 152, 266, 132],
          }
        ]
      },
      option5: {
        title: {
          // text: '剩余油量表'
        },
        series: [
          {
            type: 'gauge',
            radius: '100%',
            center: ['50%', '55%'],
            data: [
              { name: '巡逻狗电量', value: 59, },
              { name: '巡逻车电量', value: 78, radius: '80%' },
              { name: '工具狗电量', value: 45, radius: '60%' },
              { name: '工具车电量', value: 60, radius: '40%' }
            ],
            axisLabel: {
              formatter: '{value}%'
            },
            pointer: {
              valueIndex: 2,
              style: {
                scale: [.6, .6]
              }
            },
            details: {
              show: true,
              formatter: '{name}剩余{value}%',
              position: 'start',
              offset: [10, 0],
              style: {
                fontFamily: 'CustomFont',
                fontSize: 16,
                fill: '#fff',
                textAlign: 'left'
              }
            }
          }
        ]
      }
      ,
      changetimer: null,
      changetimer2: null,
    }
  },
  methods: {
    // 类型统计图表切换
    changeSetTime() {
      let _this = this
      _this.changetimer = setInterval(() => {
        _this.changeActive = !_this.changeActive
        _this.option2.series[0].show = _this.changeActive
        _this.option2.series[1].show = !_this.changeActive
        //数据更新
        _this.option2 = { ..._this.option2 }

      }, 5000);
    },

    // 视频切换
    videoSetTime() {
      let _this = this
      _this.changetimer2 = setInterval(() => {
        if (_this.selectIndex >= 4) {
          _this.selectIndex = 1
        } else {
          _this.selectIndex++
        }
      }, 5000);
    },
  },
  created() {
  },
  mounted() {
    this.changeSetTime()   // 类型统计图表切换
    this.videoSetTime()   // 视频切换
  },
  beforeDestroy() {
    clearInterval(this.changetimer);
    clearInterval(this.changetimer2);

  },
}

</script>

<style lang="less">
#page1 {
  width: 98%;
  height: 100%;
  pointer-events: none;
  top: 0;
  left: 1%;
  box-sizing: border-box;
  position: absolute;
  //background-color: rgba(6, 30, 93, 0.3);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  //background-image: url('../datav/img/driver.png');
  background-repeat: no-repeat;
  background-position: center bottom;
  z-index: 99;

  .dv-border-box-11 {

    .border-box-content {
      display: block;
    }
  }

  .dv-decoration-10 {
    position: absolute;
    width: 95%;
    left: 2.5%;
    height: 5px;
    bottom: -20px;
    transform: rotate(180deg);

  }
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
    align-items: stretch;
    position: relative;
    display: flex;
    justify-content: space-between;
  }

  .pageLeft {
    width: 30%;
    height: 100%;
    position: relative;
    z-index: 2;
  }

  .pageRight {
    width: 30%;
    height: 100%;
    position: relative;
    z-index: 2;
  }

  .pageCenter {
    position: absolute;
    left: 25%;
    right: 25%;
    top: 0;
    height: 100%;
    z-index: 1;
    pointer-events: none;
  }

  .leftTitle {
    font-family: 'CustomFont';
    font-size: 26px;
    width: 100%;
    text-align: center;
    height: 40px;
    line-height: 20px;
  }


  .defaultContent {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    height: calc(100% - 40px);

    .label-column {
      font-family: 'CustomFont';
      font-size: 16px;
    }
  }


  .platformContent {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    height: calc(100% - 40px);
    font-family: 'CustomFont';
    font-size: 16px;

    .platformBox {
      width: 33.33%;
      display: flex;
      flex-wrap: nowrap;
      justify-content: space-around;
      align-items: center;
      flex-direction: column;
      text-align: center;

      .platform_icon {}

      .platform_num {
        font-size: 24px;
      }

      .platform_name {
        color: rgba(60, 157, 232, .5);
      }

      .platform_unit {
        font-size: 16px;
        margin-left: 5px;
      }

    }


  }

  .videoContent {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;
    height: calc(100% - 40px);

    .videoBox {
      width: 100%;
      text-align: center;
      font-family: 'CustomFont';
      font-size: 16px;
      height: 100%;
      cursor: pointer;
      transition: all .5s;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        transform: translateY(-5px);
      }
    }

    .dv-border-box-10 {
      .border-box-content {
        padding: 0;
      }
    }
  }

  .statusButtonContent {

    .statusButtonBox {
      width: 33.3%;
      display: block;
      float: left;
      text-align: center;
      font-family: 'CustomFont';
      font-size: 16px;
      height: 40px;
      line-height: 45px;
      cursor: pointer;
      margin: 12px 0;
      transition: all .5s;

      &:hover {
        transform: translateY(-5px);
      }
    }
  }

  .rtspButtonContent {
    width: 100%;
    height: 100%;
    color: rgb(0, 255, 255);



    .rtspButtonBox {
      width: 25%;
      background-image: url('../datav/img/equipment.png');
      background-repeat: no-repeat;
      background-size: 100%;
      display: block;
      float: left;
      text-align: center;
      font-family: 'CustomFont';
      font-size: 16px;
      height: 40px;
      line-height: 45px;
      cursor: pointer;
      margin-bottom: 10px;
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

}
</style>
