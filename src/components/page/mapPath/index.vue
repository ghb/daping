<template>
  <div class="page">
    <div ref="map" class="mapshow" style="transform-origin: 0 0;">
      <dv-loading v-if="loading">Loading...</dv-loading>
    </div>
    <div id="selectbox_Drawing" class="selectbox_Drawing"></div>
    <div class="map-path-page-actions">
      <el-form :inline="true">
        <el-form-item>
          <el-select :class="{ 'disabled': isDrawing }" :disabled="isDrawing" placeholder="设备ID" v-model="deviceId">
            <el-option
              v-for="item in robotList"
              :key="item.id"
              :label="item.robotName + '【' + item.robotNo + '】'"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-popover
            ref="navigationPopover"
            :value="showNavigation"
            placement="top"
            width="250"
            trigger="manual"
          >
            <div class="navigation-box">
              <div class="search-list">
                <div class="search-item" v-for="item in localSearchResults" :key="item.uid" @click="handleSelectNavigationSearchItem(item)">
                  <div class="title">{{ item.title }}</div>
                  <div class="address">{{ item.address }}</div>
                </div>
              </div>
              <div class="form-group">
                <el-input class="navigation-input" size="small" placeholder="输入起点或在地图上选点" :value="navigationStartInput" clearable @focus="isNavigationStartInputFocus = true" @blur="handleNavigationStartInputBlur" @input="handleNavigationStartInput" />
                <el-input class="navigation-input" size="small" placeholder="输入终点" :value="navigationEndInput" clearable @focus="isNavigationEndInputFocus = true" @blur="handleNavigationEndInputBlur" @input="handleNavigationEndInput" />
              </div>
            </div>
            <el-button slot="reference" class="search-btn" :class="{ 'disabled': isDrawing }" @click="toggleNavigation" :disabled="isDrawing">导航</el-button>
          </el-popover>
        </el-form-item>
        <el-form-item>
          <el-button class="search-btn" :class="{ 'disabled': isDrawing }" @click="startDrawPolygon" :disabled="isDrawing">{{ points.length > 0 && !isDrawing ? '重新' : '开始'}}画图</el-button>
        </el-form-item>
        <el-form-item>
          <el-button class="search-btn" :class="{ 'disabled': isDrawing || points.length === 0 }" @click="submitRoute" :disabled="isDrawing || points.length === 0">提 交</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>
<script>
import { debounce } from 'lodash';
import { request } from '../../../api';
import SelectPointTypeControl from './SelectPointTypeControl';
import { nextTick } from 'vue';

const searchMap = debounce((keyword, local) => {
  local.search(keyword);
}, 500);

const pointTypeText = {
  1: '起点',
  2: '任务点',
  3: '拐点',
  4: '终点',
};

const getPointInfoContent = (type, point) => {
  return `
    <div class="point-info-popup-content">
      <div>${type}[${point.lng.toFixed(6)}, ${point.lat.toFixed(6)}]</div>
    </div>
  `;
};

export default {
  name: 'mapPathPage',
  components: {},
  data() {
    return {
      loading: true,
      map: null,
      pointTypes: {
        startPoint: 1,
        taskPoint: 2,
        turnPoint: 3,
        endPoint: 4,
      },
      deviceId: '',
      robotList: [],
      points: [],
      polylineOverlay: null,
      isDrawing: false,
      drawEnded: false,
      drawingManager: null,
      showSelectPointTypeWindowTimer: null,
      selectPointTypeControls: [],
      vertexMarkers: [],
      routeId: '',

      localSearch: null,
      localSearchType: '',
      localSearchResults: [],
      navigationStartInput: '',
      navigationEndInput: '',
      isNavigationStartInputFocus: false,
      isNavigationEndInputFocus: false,
      startPoint: null,
      endPoint: null,
      showNavigation: false,
      walkingRoute: null,
    };
  },
  props: [],
  watch: {
    deviceId() {
      this.clear();
      this.getRobotRoute();
    },
  },
  mounted() {
    this.$refs.map.style.transform = `scale(${window.screen.width / window.innerWidth})`;

    this.getRobotList();
    this.initmap(); // 地图加载
    this.cancelLoading();

    window.addEventListener('resize', this.resizeMap);
  },
  unmounted() {
    window.removeEventListener('resize', this.resizeMap);
  },
  methods: {
    resizeMap() {
      this.$refs.map.style.transform = `scale(${window.screen.width / window.innerWidth})`;
    },
    cancelLoading() {
      setTimeout(() => {
        this.loading = false;
      }, 500);
    },
    // 地图加载
    initmap() {
      const map = new BMapGL.Map(this.$refs.map, {
        adjustSize: true,
        style: {
          // styleJson: mapStyleJson,
        },
      });
      map.enableScrollWheelZoom(true);
      // this.map.setTilt(60);
      const geolocation = new BMapGL.Geolocation();
      geolocation.getCurrentPosition((r) => {
        if (this.getStatus() == BMAP_STATUS_SUCCESS) {
          if (!this.routeId) {
            map.centerAndZoom(r.point, 18);
          }
        }
      });

      const styleOptions = {
        strokeColor: '#5E87DB', // 边线颜色。
        fillColor: '#5E87DB', // 填充颜色。当参数为空时，圆形将没有填充效果。
        strokeWeight: 2, // 边线的宽度，以像素为单位。
        strokeOpacity: 1, // 边线透明度，取值范围0 - 1。
        fillOpacity: 0.2 // 填充的透明度，取值范围0 - 1。
      };
      const labelOptions = {
        borderRadius: '2px',
        background: '#FFFBCC',
        border: '1px solid #E1E1E1',
        color: '#703A04',
        fontSize: '12px',
        letterSpacing: '0',
        padding: '5px'
      };

      // 实例化鼠标绘制工具
      const drawingManager = new BMapGLLib.DrawingManager(map, {
        drawingType: BMAP_DRAWING_POLYLINE, // 绘制的类型
        enableSorption: true, // 是否开启边界吸附功能
        sorptionDistance: 20, // 边界吸附距离
        enableGpc: true, // 是否开启延边裁剪功能
        polylineOptions: {
          strokeColor: '#5E87DB', // 边线颜色。
          strokeWeight: 2, // 边线的宽度，以像素为单位。
          strokeOpacity: 1, // 边线透明度，取值范围0 - 1。
          // enableEditing: true, // 是否开启编辑功能
          enableClicking: true,
        }, // 线的样式
        labelOptions: labelOptions // label的样式
      });
      drawingManager.setDrawingMode(BMAP_DRAWING_POLYLINE);

      drawingManager.addEventListener(BMAP_DRAWING_POLYLINE + 'complete', this.handlePolylineComplete);
      drawingManager.addEventListener(BMAP_DRAWING_POLYLINE + 'cancel', this.handlePolylineCancel);

      drawingManager.addEventListener('polylineAddPoint', this.handleAddPoint);
      drawingManager.addEventListener('polylineAddEndPoint', this.handleAddEndPoint);

      const geocoder = new BMapGL.Geocoder();
      let clickMarker = null;
      map.addEventListener('click', (e) => {
        if (this.isNavigationStartInputFocus || this.isNavigationEndInputFocus) {
          const type = this.isNavigationStartInputFocus ? 0 : 1;

          const latlng = e.latlng;
          const point = new BMapGL.Point(latlng.lng, latlng.lat);

          if (!clickMarker) {
            clickMarker = new BMapGL.Marker(point);
            map.addOverlay(clickMarker);
          }

          geocoder.getLocation(latlng, (result) => {
            if (type === 0) {
              this.startPoint = {
                point,
              };
              this.navigationStartInput = result.address;
            } else if (type === 1) {
              this.endPoint = {
                point,
              };
              this.navigationEndInput = result.address;
            }

            this.setSearchResult([]);

            if (this.startPoint && this.endPoint) {
              if (clickMarker) {
                map.removeOverlay(clickMarker);
                clickMarker = null;
              }
              this.startNavigation();
            }
          });
        }
      });

      const local = new BMapGL.LocalSearch(map, {
        onSearchComplete: this.handleLocalSearchComplete,
      });

      const walking = new BMapGL.WalkingRoute(map, {
        onSearchComplete: this.handleWalkingSearchComplete,
        renderOptions: {
          // map,
          autoViewport: true
        }
      });

      const infoWindow = new BMapGL.InfoWindow('', {
        title: null,
        width: 200,
        height: 40,
      });

      this.map = map;
      this.drawingManager = drawingManager;
      this.localSearch = local;
      this.walkingRoute = walking;
      this.pointInfoWindow = infoWindow;
    },
    handleLocalSearchComplete(results) {
      this.setSearchResult(results._pois.map(v => ({
        uid: v.uid,
        title: v.title,
        address: v.address,
        point: v.point,
      })));
    },
    handleSelectNavigationSearchItem(item) {
      if (this.localSearchType === 'start') {
        this.startPoint = {
          point: item.point,
        };
        this.navigationStartInput = item.title;
      } else if (this.localSearchType === 'end') {
        this.endPoint = {
          point: item.point,
        };
        this.navigationEndInput = item.title;
      }
      this.setSearchResult([]);

      if (this.startPoint && this.endPoint) {
        this.startNavigation();
      }
    },
    setSearchResult(results) {
      this.localSearchResults = results;

      nextTick(() => {
        this.$refs.navigationPopover.updatePopper();
      });
    },
    handleNavigationStartInput(value) {
      this.navigationStartInput = value;
      if (this.navigationStartInput.trim() === '') {
        this.setSearchResult([]);
        return;
      }
      searchMap(this.navigationStartInput.trim(), this.localSearch);
      this.localSearchType = 'start';
    },
    handleNavigationEndInput(value) {
      this.navigationEndInput = value;

      if (this.navigationEndInput.trim() === '') {
        this.setSearchResult([]);
        return;
      }
      searchMap(this.navigationEndInput.trim(), this.localSearch);
      this.localSearchType = 'end';
    },
    handleNavigationStartInputBlur(e) {
      setTimeout(() => {
        this.isNavigationStartInputFocus = false;
      }, 200);
    },
    handleNavigationEndInputBlur(e) {
      setTimeout(() => {
        this.isNavigationEndInputFocus = false;
      }, 200);
    },
    toggleNavigation() {
      this.showNavigation = !this.showNavigation;

      if (!this.showNavigation) {
        this.localSearchResults = [];
      }
    },
    startNavigation() {
      this.walkingRoute.search(this.startPoint.point, this.endPoint.point);
    },
    handleWalkingSearchComplete(results) {
      this.showNavigation = false;
      this.setSearchResult([]);

      const plan = results.getPlan(0);
      const route = plan.getRoute(0);
      const path = route.getPath();
      const points = [];
      path.forEach((point) => {
        if (points.length > 0 && points[points.length - 1].lng === point.lng && points[points.length - 1].lat === point.lat) {
          return;
        }
        points.push(point);
      });
      const polyline = new BMapGL.Polyline(points);

      this.drawingManager.setOverlayEdit(BMAP_DRAWING_POLYLINE, polyline);
      this.isDrawing = true;
      this.drawEnded = false;
    },
    clear() {
      this.drawingManager.close();
      this.drawingManager.clearOverlays();
      this.selectPointTypeControls.forEach(v => {
        this.map.removeOverlay(v);
      });
      this.selectPointTypeControls = [];
      this.isDrawing = false;
      this.drawEnded = false;
      this.points = [];
      this.polylineOverlay = null;
    },
    startDrawPolygon() {
      this.showNavigation = false;
      this.clear();
      this.drawingManager.open();
      this.isDrawing = true;
      this.drawEnded = false;
    },
    handleAddPoint(e, data) {
      if (this.drawEnded) {
        return;
      }

      const prevPoint = this.points.length > 0 ? this.points[this.points.length - 1] : null;
      if (prevPoint && prevPoint.point.lng === data.point.lng && prevPoint.point.lat === data.point.lat) {
        return; // 防止重复添加点
      }

      if (this.showSelectPointTypeWindowTimer) {
        clearTimeout(this.showSelectPointTypeWindowTimer);
        this.showSelectPointTypeWindowTimer = null;
      }

      if (this.points.length === 0) {
        this.points.push({
          point: data.point,
          type: this.pointTypes.startPoint,
        });
        return;
      }

      if (data.index >= this.points.length) {
        this.points.push({
          point: data.point,
          type: this.pointTypes.turnPoint,
        });
      } else {
        this.points.splice(data.index, 0, {
          point: data.point,
          type: this.pointTypes.turnPoint,
        });
      }

      const _showSelectPointTypeWindow = () => {
        this.showSelectPointTypeWindow(data.point);
        this.showSelectPointTypeWindowTimer = null;
      }

      if (e && this.isDrawing) {
        this.showSelectPointTypeWindowTimer = setTimeout(_showSelectPointTypeWindow, 310);
      }
    },
    handleAddEndPoint(e, data) {
      this.drawEnded = true;

      if (this.showSelectPointTypeWindowTimer) {
        clearTimeout(this.showSelectPointTypeWindowTimer);
        this.showSelectPointTypeWindowTimer = null;
      }

      this.points[this.points.length - 1].type = this.pointTypes.endPoint;

      data.overlay.addEventListener('lineupdate', (e) => {
        if (e.currentTarget.points.length > this.points.length) {
          e.currentTarget.points.forEach((point, index) => {
            let pointExists = false;

            this.points.forEach(p => {
              const mcPoint = this.drawingManager.ll2mc(p.point);
              if (mcPoint.equals(point) || (Math.abs(mcPoint.lat - point.lat) < 5 && Math.abs(mcPoint.lng - point.lng) < 5)) {
                pointExists = true;
              }
            });

            if (!pointExists) {
              const llPoint = point.latLng ? point.latLng : this.drawingManager.mc2ll(point);
              this.handleAddPoint(null, {
                point: llPoint,
                index,
              });
            }
          });
        } else {
          e.currentTarget.points.forEach((point, index) => {
            const newPoint = this.drawingManager.mc2ll(point);
            const oldPoint = this.points[index].point;
            this.points[index].point = newPoint;

            this.selectPointTypeControls.forEach(control => {
              if (oldPoint === control.point) {
                control.point = newPoint;
                control.draw();
              }
            });
          });
        }
        const checkBindClickEvent = () => {
          if (data.overlay.vertexMarkers.length === 0) {
            setTimeout(() => {
              checkBindClickEvent();
            }, 100);
            return;
          }

          this.updateVertexMarkerStyle(data.overlay.vertexMarkers);
          this.bindVertexMarkerInfoWindow(data.overlay.vertexMarkers);

          data.overlay.vertexMarkers.forEach((marker, index) => {
            if (marker.t === 1 || index === 0 || index === data.overlay.vertexPoints.length - 1) {
              return;
            }

            marker.addEventListener('click', () => {
              this.handlePolylinePointClick(marker.point);
            });
          });
        };
        checkBindClickEvent();
      });

      data.overlay.vertexMarkers.forEach((marker, index) => {
        if (marker.t === 1 || index === 0 || index === data.overlay.vertexPoints.length - 1) {
          return;
        }

        marker.addEventListener('click', () => {
          this.handlePolylinePointClick(marker.point);
        });
      });

      this.polylineOverlay = data.overlay;

      this.updateVertexMarkerStyle(data.overlay.vertexMarkers);
      this.bindVertexMarkerInfoWindow(data.overlay.vertexMarkers);
    },
    updateVertexMarkerStyle(vertexMarkers) {
      vertexMarkers.forEach((marker, index) => {
        let className = '';
        if (index === 0) {
          className = 'map-path-start-point';
        } else if (index === vertexMarkers.length - 1) {
          className = 'map-path-end-point';
        } else if (marker.t === 0) {
          if (this.points[Math.floor(index / 2)].type === this.pointTypes.turnPoint) {
            className = 'map-path-turn-point';
            marker.domElement.classList.remove('map-path-task-point');
          } else if (this.points[Math.floor(index / 2)].type === this.pointTypes.taskPoint) {
            className = 'map-path-task-point';
            marker.domElement.classList.remove('map-path-turn-point');
          }
        }

        if (className && !marker.domElement.classList.contains(className)) {
          marker.domElement.classList.add(className);
        }
      });
    },
    bindVertexMarkerInfoWindow(vertexMarkers) {
      vertexMarkers.forEach((marker, index) => {
        if (marker.t === 1) {
          return;
        }

        marker.addEventListener('mouseover', () => {
          const point = this.points[Math.floor(index / 2)];

          this.pointInfoWindow.setContent(getPointInfoContent(pointTypeText[point.type], point.point));
          marker.openInfoWindow(this.pointInfoWindow);
        });
        marker.addEventListener('mouseout', () => {
          marker.closeInfoWindow();
        });
      });
    },
    showSelectPointTypeWindow(point) {
      for (let i = 0; i < this.selectPointTypeControls.length; i++) {
        if (this.selectPointTypeControls[i].point === point) {
          this.map.removeOverlay(this.selectPointTypeControls[i]);
          this.selectPointTypeControls.splice(i, 1);
          return;
        }
      }

      const operateWindow = new SelectPointTypeControl({
        point,
        onSelectType: (type) => {
          for (let i = 0; i < this.points.length; i++) {
            if (this.points[i].point === point) {
              this.points[i].type = type;
            }
          }

          this.map.removeOverlay(operateWindow);
          this.selectPointTypeControls = this.selectPointTypeControls.filter(item => item !== operateWindow);

          if (this.polylineOverlay) {
            this.updateVertexMarkerStyle(this.polylineOverlay.vertexMarkers);
          }
        },
      });
      this.map.addOverlay(operateWindow);
      this.selectPointTypeControls.push(operateWindow);
    },
    handlePolylinePointClick(point) {
      this.points.forEach(p => {
        const mcPoint = this.drawingManager.ll2mc(p.point);
        if (mcPoint.equals(point) || (Math.abs(mcPoint.lat - point.lat) < 5 && Math.abs(mcPoint.lng - point.lng) < 5)) {
          this.showSelectPointTypeWindow(p.point);
        }
      });
    },
    handlePolylineComplete(e, overlay) {
      this.isDrawing = false;

      overlay.addVertexs();
      this.updateVertexMarkerStyle(overlay.vertexMarkers);
      this.bindVertexMarkerInfoWindow(overlay.vertexMarkers);
      overlay.enableEditing();
      this.selectPointTypeControls.forEach(v => {
        this.map.removeOverlay(v);
      });
    },
    handlePolylineCancel(e, overlay) {
      this.clear();
    },
    async getRobotList() {
      request('/robot/robotInfo/queryRobotInfoList', {
        data: {},
      }).then(data => {
        if (data.code === 0) {
          this.robotList = data.data;
          if (data.data && data.data.length) {
            this.deviceId = data.data[0].id;
          }
        }
      });
    },
    getRobotRoute() {
      request('/robot/robotInspection/getInspectionRouteByRobot', {
        data: {
          robotNo: this.robotList.find(item => item.id === this.deviceId).robotNo,
        },
      }).then(res => {
        if (res.code === 0) {
          this.routeId = res.data.routeId;
          const path = res.data.routePointList.filter(v => v.lat && v.lng).map(item => new BMapGL.Point(item.lng, item.lat));
          const polyline = new BMapGL.Polyline(path);

          this.drawingManager.setOverlayEdit(BMAP_DRAWING_POLYLINE, polyline);
          this.isDrawing = true;
          this.drawEnded = false;
        } else if (res.code != 400) {
          this.$message.error('查询机器人路线失败：' + res.msg);
        }
      });
    },
    submitRoute() {
      const start = this.points[0];
      const end = this.points[this.points.length - 1];
      const data = {
        robotId: this.deviceId,
        robotNo: this.robotList.find(item => item.id === this.deviceId).robotNo,
        routeId: this.routeId,
        routeName: '',
        startLongitude: start.point.lng,
        startLatitude: start.point.lat,
        endLongitude: end.point.lng,
        endLatitude: end.point.lat,
        routePointList: [],
      };

      let pointTaskId = 10001;
      let nextPointId = 1;
      for (let i = 0; i < this.points.length; i++) {
        data.routePointList.push({
          pointName: '',
          pointType: this.points[i].type,
          pointTaskId: String(pointTaskId),
          lng: this.points[i].point.lng,
          lat: this.points[i].point.lat,
          nextPointId: String(nextPointId),
          forfuter: ['', '',]
        });
        pointTaskId++;
        nextPointId++;
      }

      request('/robot/robotInspection/submitInspectionRoute', {
        data,
      }).then(res => {
        if (res.code === 0) {
          this.$message.success(res.data);
        }
      });
    },
  },
};
</script>
<style lang="less" scoped>
.page {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  .mapshow {
    :deep .BMap_bubble_pop {
      background-color: #fff!important;
      margin-left: 0px;
      margin-top: 20px;
      img {
        margin-top: -30px;
      }
      .BMap_bubble_center {
        height: 30px!important;
        .BMap_bubble_content {
          height: 30px!important;
          .point-info-popup-content {

          }
        }
      }
    }
  }
  .selectbox_Drawing {
    position: absolute;
    right: 100px;
    bottom: 280px;
    width: 600px;
  }
  .map-path-page-actions {
    position: absolute;
    right: 100px;
    bottom: 80px;
    z-index: 10;
    :deep(.el-form-item .el-form-item__content) {
      .el-input-group__prepend {
        background-color: #28679d;
        color: #fff;
        font-weight: bold;
        border-color: #42a8df;
      }
      .el-input__inner {
        background-color: #3b77aa;
        color: #fff;
        font-weight: bold;
        border-color: #42a8df;
        height: 40px!important;
        &::placeholder {
          color: #fff;
        }
      }
      .el-range-separator,
      .el-input__icon,
      .el-select__caret {
        color: #fff;
      }
    }
    .search-btn {
        background-color: #28679d;
        color: #fff;
        font-weight: bold;
        border-color: #42a8df;
        &.disabled {
          color: #a9a9a9;
        }
    }
  }
}
</style>
<style lang="less">
@import url('./SelectPointTypeControl.css');
.mapshow {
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
.map-path-start-point {
  width: 14px!important;
  height: 14px!important;
  border-radius: 50%;
  background-color: #00f;
  transform: translate(-1.5px, -1.5px);
}
.map-path-end-point {
  width: 14px!important;
  height: 14px!important;
  border-radius: 50%;
  background-color: #f00;
  transform: translate(-1.5px, -1.5px);
}
.map-path-turn-point {
  width: 14px!important;
  height: 14px!important;
  border-radius: 50%;
  background-color: #0f0;
  transform: translate(-1.5px, -1.5px);
}
.map-path-task-point {
  width: 14px!important;
  height: 14px!important;
  border-radius: 50%;
  background-color: #ff0;
  transform: translate(-1.5px, -1.5px);
}
.navigation-box {
  .search-list {
    margin-bottom: 8px;
    .search-item {
      cursor: pointer;
      padding: 4px;
      &:hover {
        background-color: #e9e9e9;
      }
      .title {
        font-size: 12px;
        font-weight: 600;
        color: #333;
      }
      .address {
        font-size: 10px;
      }
    }
  }
  .form-group {
    .navigation-input {
      .el-input {
        font-size: 12px;
      }
    }
  }
}
.main-content #digital-flop .digital-flop-item {
  background-color: #0d0d0e;
}
.anchorBL {
  display: none !important;
}
</style>