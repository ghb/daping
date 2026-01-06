<template>
  <div class="PTZContent">
    <div class="PTZBox PTZT" @click="ptzClick('t')"><i></i></div>
    <div class="PTZBox PTZB" @click="ptzClick('b')"><i></i></div>
    <div class="PTZBox PTZL" @click="ptzClick('l')"><i></i></div>
    <div class="PTZBox PTZR" @click="ptzClick('r')"><i></i></div>
    <!-- <div class="PTZBox PTZRL"><i></i></div>
    <div class="PTZBox PTZRR"><i></i></div> -->
  </div>
</template>

<script>

export default {
  name: 'PTZ',
  mounted() {

  },
  methods: {
    ptzClick(type) {
      this.$emit('ptzClick', type)
    }
  },
  beforeDestroy() {

  }
};
</script>

<style lang="less">
.PTZContent {
  width: 42%;
  height: 90%;
  background-image: url('../datav/img/PTZ4.png');
  background-repeat: no-repeat;
  background-size: auto 100%;
  margin-top: 5%;
  cursor: pointer;
  position: relative;
  transition: all .5S;

  &:hover {
    transform: translateY(-10px);
    opacity: .8;
  }

  .PTZBox {
    width: 50px;
    height: 40px;
    position: absolute;

    i {
      background-image: url('../datav/img/PTZBtn.png');
      background-repeat: no-repeat;
      background-size: auto 100%;
      transition: all .5S;
      width: 100%;
      height: 100%;
      display: block;

      &:hover {
        transform: scale(1.2);
        opacity: .8;
      }
    }

  }

  .PTZT {
    top: 10px;
    left: 80px;
    transform: rotate(-90deg);
  }

  .PTZB {
    bottom: 10px;
    left: 80px;
    transform: rotate(90deg);

  }

  .PTZL {
    top: 85px;
    left: 5px;
    transform: rotate(180deg);

  }

  .PTZR {
    top: 88px;
    right: 8px;
  }

  .PTZRL {
    i {
      background-image: url('../datav/img/PTZLeft.png');
      background-repeat: no-repeat;
      background-size: auto 100%;
    }

    top: 10px;
    left: -50px;
  }

  .PTZRR {
    i {
      background-image: url('../datav/img/PTZRight.png');
      background-repeat: no-repeat;
      background-size: auto 100%;
    }

    top: 10px;
    right: -50px;

  }


}
</style>