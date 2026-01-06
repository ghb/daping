<template>
  <div class="page-container">
    <div class="nav">
      <el-form :inline="true">
        <el-form-item size="small">
          <el-select placeholder="设备ID" v-model="deviceId" clearable>
            <el-option
              v-for="item in robotList"
              :key="item.id"
              :label="item.robotName + '【' + item.robotNo + '】'"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item size="small">
          <el-select placeholder="抓拍种类" v-model="captureType">
            <el-option
              v-for="item in eventTypeList"
              :key="item.id"
              :label="item.eventType"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item size="small">
          <el-date-picker
            v-model="captureDateRange"
            type="datetimerange"
            start-placeholder="抓拍开始时间"
            end-placeholder="抓拍结束时间"
            clearable>
          </el-date-picker>
        </el-form-item>
        <el-form-item size="small">
          <el-button class="search-btn" icon="el-icon-search" @click="handleSearch">搜索</el-button>
        </el-form-item>
        <el-form-item size="small">
          <el-button class="search-btn" icon="el-icon-refresh" @click="handleResetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="main">
      <div v-for="event in eventList" :key="event.serialNo" class="event-list-item">
        <el-image class="image-box" :src="event.imageUrl" fit="cover" :preview-src-list="event.imageUrl ? [event.imageUrl] : []" >
          <div slot="error" class="image-slot">
            <i class="el-icon-picture-outline"></i>
          </div>
        </el-image>
        <div class="event-info">
          <div class="info-item">
            <span class="label">抓拍设备：</span>
            <span class="value">{{ event.cameraId }}</span>
          </div>
          <div class="info-item">
            <span class="label">抓拍时间：</span>
            <span class="value">{{ event.eventTime }}</span>
          </div>
          <div class="info-item">
            <span class="label">抓拍地点：</span>
            <span class="value" v-if="event.lng || event.lat">{{ event.lng }}，{{ event.lat }}</span>
            <span class="value" v-else>无</span>
          </div>
          <div class="info-item">
            <span class="label">事件类型：</span>
            <span class="value">{{ event.eventType }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="footer">
      <el-pagination
        class="pagination"
        @current-change="handleCurrentPageChange"
        @size-change="handlePageSizeChange"
        :current-page="currentPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { request } from '@/api';

export default {
  name: 'patrolDogEventList',
  data() {
    return {
      deviceId: '',
      captureType: '',
      captureDateRange: null,
      robotList: [],
      eventTypeList: [],
      eventList: [],
      total: 0,
      pageSize: 20,
      currentPage: 1,
    }
  },
  methods: {
    fetchData() {
      const params = {
        cameraId: this.deviceId || null,
        eventType: this.captureType || null,
        pageNo: this.currentPage,
        pageSize: this.pageSize,
      };
      if (this.captureDateRange) {
        params.snapStartTime = this.formatDateTime(this.captureDateRange[0]);
        params.snapEndTime = this.formatDateTime(this.captureDateRange[1]);
      }

      request('/robot/robotEvent/queryRobotEventList', {
        data: params,
      }).then(data => {
        if (data.code === 0) {
          this.total = data.data.total;
          this.eventList = data.data.list;
        }
      });
    },
    getRobotList() {
      request('/robot/robotInfo/queryRobotInfoList', {
        data: {},
      }).then(data => {
        if (data.code === 0) {
          this.robotList = data.data;
        }
      });
    },
    getEventTypeList() {
      request('/robot/robotEvent/queryRobotEventTypeList', {
        data: {},
      }).then(data => {
        if (data.code === 0) {
          this.eventTypeList = data.data;
        }
      });
    },
    formatDateTime(date) {
      if (!date) return '';
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },
    handleSearch() {
      this.currentPage = 1;
      this.fetchData();
    },
    handleResetSearch() {
      this.deviceId = '';
      this.captureType = '';
      this.currentPage = 1;
      this.captureDateRange = null;
      this.fetchData();
    },
    handleCurrentPageChange(e) {
      this.currentPage = e;
      this.fetchData();
    },
    handlePageSizeChange(e) {
      this.pageSize = e;
      this.fetchData();
    },
  },
  mounted() {
    this.fetchData();
    this.getRobotList();
    this.getEventTypeList();
  }
}
</script>

<style lang="less" scoped>
.page-container {
  width: 95%; /* 增加宽度 */
  max-width: 1800px; /* 设置最大宽度 */
  height: 95%; /* 增加高度 */
  margin: 0 auto; /* 居中 */
  box-sizing: border-box;
  padding: 20px 30px; /* 增加内边距 */
  display: flex;
  flex-direction: column;
  background: rgba(6, 30, 93, 0.6); /* 添加背景色 */
  border-radius: 10px; /* 圆角 */
  border: 1px solid rgba(60, 157, 232, 0.3); /* 边框 */

  .nav {
    padding: 0 0 15px 0; /* 调整内边距 */
    border-bottom: 1px solid rgba(60, 157, 232, 0.3); /* 添加底部边框 */
    margin-bottom: 15px;
    
    :deep(.el-form) {
      display: flex;
      flex-wrap: wrap;
      gap: 10px; /* 表单项之间的间距 */
    }
    
    :deep(.el-form-item) {
      margin-bottom: 0;
      
      .el-form-item__content {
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
          min-width: 180px; /* 增加输入框最小宽度 */
          &::placeholder {
            color: rgba(255, 255, 255, 0.7);
          }
        }
        .el-range-separator,
        .el-input__icon,
        .el-select__caret {
          color: #fff;
        }
        .el-date-editor {
          width: auto;
          min-width: 360px; /* 日期选择器更宽 */
        }
      }
    }
    
    .search-btn {
      background-color: #28679d;
      color: #fff;
      font-weight: bold;
      border-color: #42a8df;
      padding: 10px 25px; /* 增加按钮内边距 */
      
      &:hover {
        background-color: #42a8df;
        border-color: #5bc0de;
      }
    }
  }

  .main {
    height: 0;
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    overflow-y: auto;
    padding: 0;
    gap: 20px; /* 卡片之间的间距 */
    align-content: flex-start; /* 内容从顶部开始 */

    &::-webkit-scrollbar {
      width: 8px;
    }
    &::-webkit-scrollbar-track {
      background: rgba(60, 157, 232, 0.1);
      border-radius: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: rgba(60, 157, 232, 0.4);
      border-radius: 4px;
      &:hover {
        background: rgba(60, 157, 232, 0.6);
      }
    }

    .event-list-item {
      display: flex;
      flex-direction: column;
      width: calc(25% - 15px); /* 4列布局，减去gap */
      min-width: 280px; /* 最小宽度 */
      box-sizing: border-box;
      background: rgba(40, 103, 157, 0.3); /* 卡片背景 */
      border: 1px solid rgba(60, 157, 232, 0.4);
      border-radius: 8px;
      overflow: hidden;
      transition: all 0.3s ease;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 20px rgba(60, 157, 232, 0.4);
        border-color: rgba(60, 157, 232, 0.8);
      }

      .image-box {
        width: 100%;
        height: 200px; /* 固定图片高度 */
        cursor: pointer;
        
        :deep(.image-slot) {
          font-size: 80px;
          text-align: center;
          line-height: 200px;
          color: #09306e;
          background: rgba(9, 48, 110, 0.2);
        }
        
        :deep(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .event-info {
        padding: 12px 15px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        background: rgba(6, 30, 93, 0.4);

        .info-item {
          display: flex;
          align-items: flex-start;
          font-size: 13px;
          line-height: 1.5;
          
          .label {
            color: rgba(60, 157, 232, 0.9);
            font-weight: bold;
            white-space: nowrap;
            min-width: 70px;
          }
          
          .value {
            color: #fff;
            flex: 1;
            word-break: break-all;
          }
        }
      }
    }
  }

  .footer {
    text-align: center;
    padding-top: 15px;
    border-top: 1px solid rgba(60, 157, 232, 0.3);
    margin-top: 15px;
    
    .pagination {
      :deep(.el-pagination__total) {
        color: #fff;
        font-weight: bold;
      }
      :deep(.el-pagination__sizes) {
        .el-select .el-input .el-input__inner {
          background-color: #28679d;
          color: #fff;
          font-weight: bold;
          border-color: #42a8df;
        }
      }
      :deep(.el-pager) {
        .btn-quicknext,
        .btn-quickprev,
        .number {
          background-color: #28679d;
          font-weight: bold;
          border-color: #42a8df;
          color: #c6c6c6;
          &:hover,
          &.active {
            color: #fff;
            background-color: #42a8df;
          }
        }
      }
      :deep(.btn-next),
      :deep(.btn-prev) {
        background-color: #28679d;
        font-weight: bold;
        border-color: #42a8df;
        color: #c6c6c6;
        &:hover {
          color: #fff;
          background-color: #42a8df;
        }
        &:disabled {
          color: #898989;
          background-color: #1a4d6f;
        }
      }
      :deep(.el-pagination__jump) {
        color: #fff;
        font-weight: bold;
        .el-input__inner {
          background-color: #3b77aa;
          font-weight: bold;
          border-color: #42a8df;
          color: #fff;
        }
      }
    }
  }
}

/* 响应式布局 */
@media (max-width: 1600px) {
  .page-container .main .event-list-item {
    width: calc(33.333% - 14px); /* 3列 */
  }
}

@media (max-width: 1200px) {
  .page-container .main .event-list-item {
    width: calc(50% - 10px); /* 2列 */
  }
}

@media (max-width: 768px) {
  .page-container .main .event-list-item {
    width: 100%; /* 1列 */
  }
}
</style>