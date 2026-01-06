<template>
  <div id="mapshow" class="mapshow">
    <dv-loading v-if="loading">Loading...</dv-loading>
  </div>
</template>
<script>
import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from "mapbox-gl"; //引入组件
import * as turf from "@turf/turf";
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';
import carImg from '../datav/img/car.png'
import dogImg from '../datav/img/dog.png'

export default {

  name: "mapBox",
  data() {
    return {
      loading: true,
      map: null,
      markersList: [],
      latng: [113.3096455997896, 22.39779785722288],
      imageSrcList: [
        { src: carImg, type: 'car' },
        { src: dogImg, type: 'dog' },
      ],
      testData: [
        { type: 'dog', point: [113.3095455997896, 22.39769785722288], name: '巡逻狗', id: '000001', electricity: '40%', path: 2 },
        { type: 'car', point: [113.3094455497796, 22.39379785722388], name: '巡逻车', id: '000002', electricity: '30%', path: 3 },
        { type: 'dog', point: [113.3073455397696, 22.39489785722488], name: '工具狗', id: '000003', electricity: '350%', path: 4 },
        { type: 'car', point: [113.3062455297596, 22.39599785722588], name: '激光车', id: '000004', electricity: '80%', path: 5 },
        { type: 'car', point: [113.3012455297596, 22.39199785722588], name: '激光车', id: '000005', electricity: '70%', path: 6 },
        { type: 'car', point: [113.3032455297596, 22.39399785722588], name: '工具车', id: '000006', electricity: '86%', path: 7 },
        //
      ],
      popup: null,
      clickEnabled: false,  // 初始禁用点击
    };
  },
  props: [],
  watch: {},
  components: {},
  mounted() {
    this.initmap(); // 地图加载 
    this.cancelLoading();
    this.addImageOnMap() // 添加自定义图片
    setTimeout(() => {
      this.addMarkerOnMap();
      this.clickEnabled = true;
    }, 1500);
  },
  beforeDestroy: function () {

  },
  methods: {
    cancelLoading() {
      let _this = this;
      setTimeout(() => {
        _this.loading = false;
      }, 500);
    },
    // 地图加载
    initmap() {
      let _this = this;

      mapboxgl.accessToken = "pk.eyJ1IjoibGl1eWFueWFuIiwiYSI6ImNrY21vdGM2NjAzZTcycXFyYTNjZzJoZWsifQ.QhqMS7CMvZGul0VLtJZW1Q"; //这里请换成自己的token
      this.map = new mapboxgl.Map({
        container: 'mapshow',
        // style: 'mapbox://styles/mapbox/outdoors-v12',
        // style: 'mapbox://styles/mapbox/light-v11 ',
        // style: 'mapbox://styles/mapbox/satellite-streets-v12',
        style: 'mapbox://styles/mapbox/navigation-preview-night-v2',
        // style: 'mapbox://styles/mapbox/streets-v12',
        center: this.latng, // 初始坐标系，这珠海附近  [113.38, 22.02], 
        zoom: 16,
        pitch: 45,
        // bearing: 17.6,
        antialias: true,
        logo: false,

      });

      // 全屏控件
      // _this.map.addControl(new mapboxgl.FullscreenControl());
      // // 显示位置搜索
      // _this.map.addControl(
      //   new MapboxGeocoder({
      //     accessToken: mapboxgl.accessToken,
      //     mapboxgl: mapboxgl
      //   })个是
      // );

      // // 显示缩放和旋转控件
      // _this.map.addControl(new mapboxgl.NavigationControl());

      // // 显示地图比例
      // _this.map.addControl(new mapboxgl.ScaleControl());

      // 设置语言为中文
      _this.map.on('style.load', () => {
        // Insert the layer beneath any symbol layer.
        const layers = _this.map.getStyle().layers;
        const labelLayerId = layers.find(
          (layer) => layer.type === 'symbol' && layer.layout['text-field']
        ).id;

        // 添加3D建筑
        _this.map.addLayer(
          {
            'id': 'add-3d-buildings',
            'source': 'composite',
            'source-layer': 'building',
            'filter': ['==', 'extrude', 'true'],
            'type': 'fill-extrusion',
            'minzoom': 12,
            'paint': {
              'fill-extrusion-color': '#aaa',

              // Use an 'interpolate' expression to
              // add a smooth transition effect to
              // the buildings as the user zooms in.
              'fill-extrusion-height': [
                'interpolate',
                ['linear'],
                ['zoom'],
                15,
                0,
                15.05,
                ['get', 'height']
              ],
              'fill-extrusion-base': [
                'interpolate',
                ['linear'],
                ['zoom'],
                15,
                0,
                15.05,
                ['get', 'min_height']
              ],
              'fill-extrusion-opacity': .6
            }
          },
          labelLayerId
        );

        // 将 3D 地形添加到地图
        // _this.map.addSource('mapbox-dem', {
        //   type: 'raster-dem',
        //   url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
        //   tileSize: 512,
        //   maxzoom: 14
        // });

        // _this.map.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });


        // 添加高德地图图层
        // _this.map.addSource('amap-source', {
        //   type: 'raster',
        //   tiles: ['https://webrd01.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}'],
        //   tileSize: 256
        // });
        // _this.map.addLayer({
        //   id: 'amap-layer',
        //   type: 'raster',
        //   source: 'amap-source',
        //   minzoom: 10,
        //   maxzoom: 18
        // });



      });

    },
    /**
    * 在地图上添加自定义图片
    */
    addImageOnMap() {
      // 注册自定义图片
      let _this = this
      for (let index = 0; index < _this.imageSrcList.length; index++) {
        const element = _this.imageSrcList[index];
        _this.map.loadImage(element.src, function (error, image) {
          if (error) throw error;
          _this.map.addImage(element.type, image);

        });
      }
    }

    ,

    /**
    * 在地图上添加自定义marker
    */
    addMarkerOnMap() {
      let _this = this
      // 添加标记点

      for (let index = 0; index < _this.testData.length; index++) {
        const element = _this.testData[index];
        _this.map.addLayer({
          'id': 'layer' + element.id,
          'type': 'symbol',
          'source': {
            type: 'geojson',
            data: {
              type: 'FeatureCollection',
              features: [
                {
                  type: 'Feature',
                  geometry: {
                    type: 'Point',
                    coordinates: element.point, // New York City
                  }
                }
              ]
            }
          },
          'layout': {
            'icon-image': element.type, // 使用自定义图片
            'icon-size': 0.2, // 图片大小
            'icon-anchor': 'center' // 图片定位锚点
          },
          "paint": {
            'icon-opacity': 1.0,
            'text-color': 'rgba(255, 255, 255, 0.97)'
          }
        });

        _this.map.on('mousemove', 'layer' + element.id, e => {
          _this.popup = _this.createPopup(e, element);
          _this.popup.addTo(_this.map);
          _this.map.setPaintProperty('layer' + element.id, 'icon-opacity', 0.5);
          _this.map.setLayoutProperty('layer' + element.id, 'icon-size', 0.3);


        });
        _this.map.on('mouseleave', 'layer' + element.id, e => {
          _this.popup.remove();
          _this.map.setPaintProperty('layer' + element.id, 'icon-opacity', 1);
          _this.map.setLayoutProperty('layer' + element.id, 'icon-size', 0.2);

        });

        _this.map.on('click', 'layer' + element.id, e => {
          if (!_this.clickEnabled) {
            return;  // 未启用时忽略点击
          }
          this.$emit('setIndex', element.path);
        });

      }
    },

    // 创建弹框popup
    createPopup(e, feature) {
      if (this.popup) {
        this.popup.remove();
      }
      // 取区域的颜色
      let html = `<div class="popupDefault" ><div>名称：${feature.name}</div><div>编号：${feature.id}</div><div>剩余电量：${feature.electricity}</div>`;
      let popup = new mapboxgl.Popup({
        offset: 0,
        closeButton: false,
        className: 'popup'
      })
        .setLngLat([e.lngLat.lng, e.lngLat.lat])
        .setHTML(html);
      return popup;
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
}

.mapboxgl-ctrl-bottom-right {
  display: none;
}

.popupDefault {
  width: 200px;
  height: 80px;
  font-size: 22px;
  font-family: 'CustomFont';
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.mapboxgl-popup-content {
  background-color: rgba(60, 157, 232, .5);
}

.mapboxgl-popup-tip {
  border-top-color: rgba(60, 157, 232, .5) !important;

}
</style>