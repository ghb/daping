<template>
  <div id="mapshow" class="mapshow">
    <dv-loading v-if="loading">Loading...</dv-loading>
  </div>
</template>
<script>
import carImg from '../datav/img/car.png'
import dogImg from '../datav/img/dog.png'
import mapStyleJson from '../../assets/baidu_map_config.json';
import { request, selectRobotInfoById } from '../../api';

export default {
  name: 'baiduMap',
  data() {
    return {
      loading: true,
      map: null,
      markersList: [],
      latng: [113.3156455997896, 22.39579785722288],
      imageSrcList: {
        car: carImg,
        dog: dogImg,
      },
      testData: [
        { type: 'dog', point: [113.3195455997896, 22.39769785722288], name: '巡逻狗', id: '000001', electricity: '40%', path: 2 },
        { type: 'car', point: [113.314455497796, 22.39379785722388], name: '巡逻车', id: '000002', electricity: '30%', path: 3 },
        { type: 'dog', point: [113.3173455397696, 22.39489785722488], name: '工具狗', id: '000003', electricity: '350%', path: 4 },
        { type: 'car', point: [113.3162455297596, 22.39599785722588], name: '激光车', id: '000004', electricity: '80%', path: 5 },
        { type: 'car', point: [113.3162455297596, 22.39199785722588], name: '激光车', id: '000005', electricity: '70%', path: 6 },
        { type: 'car', point: [113.3132455297596, 22.39399785722588], name: '工具车', id: '000006', electricity: '86%', path: 7 },
      ],
      popup: null
    };
  },
  props: [],
  watch: {},
  components: {},
  mounted() {
    this.initmap(); // 地图加载
    this.cancelLoading();
    this.addMarkerOnMap();
    this.getRobotList();
  },
  methods: {
    cancelLoading() {
      setTimeout(() => {
        this.loading = false;
      }, 500);
    },
    // 地图加载
    initmap() {
      this.map = new BMapGL.Map('mapshow', {
        style: {
          styleJson: mapStyleJson,
        },
      });
      const point = new BMapGL.Point(this.latng[0], this.latng[1]);
      this.map.centerAndZoom(point, 17);
      this.map.enableScrollWheelZoom(true);
      this.map.setTilt(60);
    },
    async getRobotList() {
      const data = await request('/robot/robotInfo/queryRobotInfoList', {
        data: {},
      });

      if (data.code === 0) {
        console.log(data.data);

        // data.data.forEach(async e => {
        //   const res = await selectRobotInfoById({
        //     robotNo: e.robotNo,
        //   });
        //   console.log(res);
        // });
        // this.robotList = data.data;

      }
    },
    /**
    * 在地图上添加自定义marker
    */
    addMarkerOnMap() {
      // 添加标记点
      const icons = {};

      this.testData.forEach((element) => {
        if (!icons[element.type]) {
          icons[element.type] = new BMapGL.Icon(
            this.imageSrcList[element.type],
            new BMapGL.Size(32, 32),
            {
              imageOffset: new BMapGL.Size(0, 0), // 图片偏移量（相对于左上角）
              infoWindowOffset: new BMapGL.Size(0, -32) // 信息窗偏移
            },
          );
        }

        const infoWindow = new BMapGL.InfoWindow(`
          <div class="popup-content"><div>名称：${element.name}</div><div>编号：${element.id}</div><div>剩余电量：${element.electricity}</div>
        `, {
          title: null,
          width: 200,
          height: 80,
        });

        // 创建标记点
        const marker = new BMapGL.Marker(
          new BMapGL.Point(element.point[0], element.point[1]), // 坐标
          {
            icon: icons[element.type],
          }, // 应用自定义图标
        );

        marker.addEventListener('mouseover', () => {
          marker.openInfoWindow(infoWindow);
        });

        // 鼠标移出时关闭信息窗（可选）
        marker.addEventListener('mouseout', function() {
          console.log('mouseout');

          marker.closeInfoWindow();
        });

        this.map.addOverlay(marker);
      });
    },
  },
};
</script>
<style lang="less">
.mapshow {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100%;
  .BMap_bubble_pop {
    background-color: rgba(60, 157, 232, .5) !important;
    padding: 16px 8px !important;
    border: none !important;
    margin-left: 20px;
    margin-top: 20px;
    .BMap_bubble_top {
      display: none;
    }
    .BMap_bubble_center {
      padding-left: 8px;
      .popup-content {
        font-size: 22px;
        font-family: 'CustomFont';
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        color: #fff;
      }
    }
  }
}
</style>