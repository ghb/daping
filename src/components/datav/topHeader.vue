<template>
  <div id="top-header">
    <dv-decoration-1 style="position: absolute;width:10%;height:40%;top:50%;left:15%"
      :color="['rgba(255,255,255,1)', 'rgba(60,157,232,.5)']" />
    <dv-decoration-1 style="position: absolute;width:10%;height:40%;top:50%;right:15%"
      :color="['rgba(255,255,255,1)', 'rgba(60,157,232,.5)']" />
    <!-- <dv-decoration-1 style="width:200px;height:50px;" /> -->
    <dv-decoration-8 class="header-left-decoration" :color="['rgba(60,157,232,.5)', 'rgba(60,157,232,.5)']" />
    <dv-decoration-5 class="header-center-decoration" :color="['rgba(60,157,232,.5)', 'rgba(60,157,232,.5)']" />
    <dv-decoration-8 class="header-right-decoration" :color="['rgba(60,157,232,.5)', 'rgba(60,157,232,.5)']"
      :reverse="true" />
    <div class="center-title gradient-text">机器狗智能指挥控制平台</div>
  </div>
</template>

<script>
export default {
  name: 'TopHeader',
  data() {
    return {
    }
  },
}
</script>

<style lang="less">
#top-header {
  position: relative;
  z-index: 99;
  width: 100%;
  height: 12%;
  display: flex;
  justify-content: space-between;
  flex-shrink: 0;
  background-image: url(./img/header.png);
  background-repeat: no-repeat;
  background-size: 100% 100%;


  .header-center-decoration {
    width: 40%;
    height: 80px;
    margin-top: 60px;
  }

  .header-left-decoration,
  .header-right-decoration {
    width: 25%;
    height: 50px;
    margin-top: 40px;
  }

  .center-title {
    position: absolute;
    font-size: 46px;
    left: 51%;
    top: 10px;
    transform: translateX(-50%);
    font-family: 'CustomFont';
    letter-spacing: 4px;
    // animation: init8 5s infinite alternate linear;
  }


  .gradient-text {
    /* 创建一个线性渐变，从红色到蓝色 */
    background: linear-gradient(to right, rgba(255, 255, 255, 1), rgba(60, 157, 232, .5));
    /* 将文字设置为透明，以显示背景渐变色 */
    color: transparent;
    /* 使用背景渐变色作为文本的填充色 */
    -webkit-background-clip: text;
    background-clip: text;
    
  }
}
</style>
