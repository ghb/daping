<template>
  <div class="PatrolDogPTZContent">
    <!-- 中心控制圆盘 -->
    <div class="central-mask">
      <div class="central-panel">
        <!-- 上方按钮：站立 -->
        <div class="control-btn btn-top" @click="standUp">站立</div>
        
        <!-- 下方按钮：趴下 -->
        <div class="control-btn btn-bottom" @click="getDown">趴下</div>
        
        <!-- 左侧按钮：向上 -->
        <div class="control-btn btn-left" @click="rotateUpAndDown(0.3)">向上</div>
        
        <!-- 右侧按钮：向下 -->
        <div class="control-btn btn-right" @click="rotateUpAndDown(-0.3)">向下</div>
        
        <!-- 左上按钮：抬腿 -->
        <div class="control-btn btn-top-left" @click="highKnee">抬腿</div>
        
        <!-- 右上按钮：阻尼 -->
        <div class="control-btn btn-top-right" @click="damp">阻尼</div>
        
        <!-- 左下按钮：持续移动 -->
        <div class="control-btn btn-bottom-left" @click="continuousGait">持续移动</div>
        
        <!-- 方向控制 -->
        <GuestureBox class="PTZBox PTZT" @click="move(0, 0.75)" @longPress="move(0, 0.75, true)" @endLongPress="stop"><i></i></GuestureBox>
        <GuestureBox class="PTZBox PTZB" @click="move(0, -0.25)" @longPress="move(0, -0.25, true)" @endLongPress="stop"><i></i></GuestureBox>
        <GuestureBox class="PTZBox PTZL" @click="move(-0.15, 0)" @longPress="move(-0.15, 0, true)" @endLongPress="stop"><i></i></GuestureBox>
        <GuestureBox class="PTZBox PTZR" @click="move(0.15, 0)" @longPress="move(0.15, 0, true)" @endLongPress="stop"><i></i></GuestureBox>
        <div class="PTZBox PTZC" @click="stop"></div>
        <GuestureBox class="PTZBox PTZRL" @click="turnLeft" @longPress="turnLeft(true)" @endLongPress="stop"><i></i></GuestureBox>
        <GuestureBox class="PTZBox PTZRR" @click="turnRight" @longPress="turnRight(true)" @endLongPress="stop"><i></i></GuestureBox>
      </div>
    </div>
  </div>
</template>

<script>
import { request } from '@/api';
import GuestureBox from './GuestureBox.vue';

export default {
  name: 'PatrolDogPTZ',
  components: {
    GuestureBox,
  },
  props: {
    robotNo: {
      type: String,
    },
  },
  data() {
    return {
      isOnHighKnee: false,
      isOnContinuousGait: false,
    }
  },
  methods: {
    request(url, options) {
      request(`/robot/robotAction${url}`, {
        data: options.data,
      }).then(data => {
        if (data.code === 0) {
          if (url === '/sendRobotHighKneeAction') {
            this.isOnHighKnee = !this.isOnHighKnee;
          } else {
            this.isOnHighKnee = false;
          }

          if (url === '/sendRobotContinuousGaitAction') {
            this.isOnContinuousGait = !this.isOnContinuousGait;
          } else {
            this.isOnContinuousGait = false;
          }
        } else {
          console.error(data);
        }
      });
    },
    damp() {
      this.request('/sendRobotDampAction', {
        data: {
          robotNo: this.robotNo,
          action: 'damp',
          actionParam: {},
        },
      });
    },
    standUp() {
      this.request('/sendRobotStandUpAction', {
        data: {
          robotNo: this.robotNo,
          action: 'standUp',
          actionParam: {},
        },
      });
    },
    getDown() {
      this.request('/sendRobotGetDownAction', {
        data: {
          robotNo: this.robotNo,
          action: 'getDown',
          actionParam: {},
        },
      });
    },
    highKnee() {
      this.request('/sendRobotHighKneeAction', {
        data: {
          robotNo: this.robotNo,
          action: 'highKnee',
          actionParam: {
            val: this.isOnHighKnee ? 0 : 1,
          },
        },
      });
    },
    turnLeft(continous = false) {
      this.request('/sendRobotMoveAction', {
        data: {
          robotNo: this.robotNo,
          action: 'move',
          actionParam: {
            lm: '0',
            vm: '0',
            lrm: -0.5,
            continousMove: continous,
          },
        },
      });
    },
    turnRight(continous = false) {
      this.request('/sendRobotMoveAction', {
        data: {
          robotNo: this.robotNo,
          action: 'move',
          actionParam: {
            lm: '0',
            vm: '0',
            lrm: 0.5,
            continousMove: continous,
          },
        },
      });
    },
    rotateUpAndDown(udm) {
      this.request('/sendRobotRotateUpAndDownAction', {
        data: {
          robotNo: this.robotNo,
          action: 'rotateUpAndDown',
          actionParam: {
            udm,
          },
        },
      });
    },
    continuousGait() {
      this.request('/sendRobotContinuousGaitAction', {
        data: {
          robotNo: this.robotNo,
          action: 'continuousGait',
          actionParam: {
            flag: !this.isOnContinuousGait,
          },
        },
      });
    },
    move(lm = 0, vm = 0, continous = false) {
      this.request('/sendRobotMoveAction', {
        data: {
          robotNo: this.robotNo,
          action: 'move',
          actionParam: {
            lm,
            vm,
            lrm: 0,
            continousMove: continous,
          },
        },
      });
    },
    stop() {
      this.request('/sendRobotStopMoveAction', {
        data: {
          robotNo: this.robotNo,
          action: 'stopMove',
          actionParam: {},
        },
      });
    },
  },
};
</script>

<style lang="less" scoped>
.PatrolDogPTZContent {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  min-height: 300px;

  // ========== 中心圆盘区域 ==========
  .central-mask {
    position: relative;
    height: 200px;
    width: 200px;
    padding: 24px;
    border-radius: 50%;
    box-sizing: border-box;
    background-color: #060b24;
    z-index: 2;
  }
  
  .central-panel {
    width: 100%;
    height: 100%;
    background-image: url('../datav/img/PTZ4.png');
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
    position: relative;
    transition: all 0.3s;

    &:hover {
      opacity: 0.9;
    }

    // ========== 外围控制按钮 ==========
    .control-btn {
      position: absolute;
      padding: 8px 16px;
      background-color: #092c57;
      font-family: 'CustomFont';
      font-size: 14px;
      color: #fff;
      box-shadow: inset 3px 6px 6px rgba(200, 200, 200, 0.15);
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s;
      white-space: nowrap;
      text-align: center;
      min-width: 65px;
      border: 1px solid rgba(60, 157, 232, 0.3);
      z-index: 10;

      &:hover {
        background-color: #173963;
        border-color: rgba(1, 152, 255, 0.8);
        transform: scale(1.05);
        box-shadow: 0 0 12px rgba(1, 152, 255, 0.4);
      }

      &:active {
        transform: scale(0.98);
      }
    }

    // 上方：站立
    .btn-top {
      top: -65px;
      left: 50%;
      transform: translateX(-50%);
    }

    // 下方：趴下
    .btn-bottom {
      bottom: -65px;
      left: 50%;
      transform: translateX(-50%);
    }

    // 左侧：向上
    .btn-left {
      left: -95px;
      top: 50%;
      transform: translateY(-50%);
    }

    // 右侧：向下
    .btn-right {
      right: -95px;
      top: 50%;
      transform: translateY(-50%);
    }

    // 左上：抬腿
    .btn-top-left {
      top: -45px;
      left: -75px;
    }

    // 右上：阻尼
    .btn-top-right {
      top: -45px;
      right: -75px;
    }

    // 左下：持续移动
    .btn-bottom-left {
      bottom: -45px;
      left: -75px;
    }

    // ========== 方向控制按钮 ==========
    .PTZBox {
      width: 14%;
      aspect-ratio: 0.8;
      position: absolute;
      cursor: pointer;

      i {
        background-image: url('../datav/img/PTZBtn.png');
        background-repeat: no-repeat;
        background-size: contain;
        transition: all 0.3s;
        width: 100%;
        height: 100%;
        display: block;

        &:hover {
          transform: scale(1.2);
          opacity: 0.8;
        }
      }
    }

    // 中心圆点
    .PTZC {
      width: 20%;
      aspect-ratio: 1;
      top: 50%;
      left: 50%;
      margin-left: -10%;
      margin-top: -10%;
      border-radius: 50%;
      background-color: rgb(236, 236, 236);
      transition: all 0.3s;
      
      &:hover {
        transform: scale(1.2);
        opacity: 0.8;
      }
    }

    // 上方向键
    .PTZT {
      top: 10%;
      left: 50%;
      margin-left: -7%;
      transform: rotate(-90deg);
    }

    // 下方向键
    .PTZB {
      bottom: 10%;
      left: 50%;
      margin-left: -7%;
      transform: rotate(90deg);
    }

    // 左方向键
    .PTZL {
      top: 50%;
      left: 10%;
      margin-top: -7%;
      transform: rotate(180deg);
    }

    // 右方向键
    .PTZR {
      top: 50%;
      right: 10%;
      margin-top: -7%;
    }

    // 左旋转
    .PTZRL {
      i {
        background-image: url('../datav/img/PTZLeft.png');
        background-repeat: no-repeat;
        background-size: auto 100%;
      }
      top: -8px;
      left: -8px;
    }

    // 右旋转
    .PTZRR {
      i {
        background-image: url('../datav/img/PTZRight.png');
        background-repeat: no-repeat;
        background-size: auto 100%;
      }
      top: -8px;
      right: -8px;
    }
  }
}

// ========== 响应式适配 ==========
@media (max-width: 1600px) {
  .PatrolDogPTZContent {
    .central-mask {
      height: 180px;
      width: 180px;
      padding: 22px;
    }

    .central-panel {
      .control-btn {
        font-size: 13px;
        padding: 7px 14px;
        min-width: 60px;
      }

      .btn-top { top: -60px; }
      .btn-bottom { bottom: -60px; }
      .btn-left { left: -90px; }
      .btn-right { right: -90px; }
      .btn-top-left { top: -42px; left: -70px; }
      .btn-top-right { top: -42px; right: -70px; }
      .btn-bottom-left { bottom: -42px; left: -70px; }
    }
  }
}

@media (max-width: 1366px) {
  .PatrolDogPTZContent {
    min-height: 260px;

    .central-mask {
      height: 160px;
      width: 160px;
      padding: 20px;
    }

    .central-panel {
      .control-btn {
        font-size: 12px;
        padding: 6px 12px;
        min-width: 55px;
      }

      .btn-top { top: -55px; }
      .btn-bottom { bottom: -55px; }
      .btn-left { left: -85px; }
      .btn-right { right: -85px; }
      .btn-top-left { top: -38px; left: -65px; }
      .btn-top-right { top: -38px; right: -65px; }
      .btn-bottom-left { bottom: -38px; left: -65px; }
    }
  }
}
</style>