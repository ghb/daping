<template>
  <div id="tips">
    <dv-percent-pond :config="configPond" class="configPond" />
    <svg t="1729150409975" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
      p-id="3889" data-spm-anchor-id="a313x.search_index.0.i17.33df3a81CKn0mS" width="60" height="60">
      <path
        d="M838.685387 792.872992c-30.070876 0-54.448076-19.854187-54.448076-44.349067L784.237311 275.473005c0-24.490787 24.378224-44.347021 54.448076-44.347021s54.447053 19.856233 54.447053 44.347021l0 473.050919C893.13244 773.019829 868.75524 792.872992 838.685387 792.872992zM620.895129 792.872992c-30.071899 0-54.448076-19.854187-54.448076-44.349067L566.447053 393.736503c0-24.492834 24.376177-44.347021 54.448076-44.347021 30.068829 0 54.447053 19.854187 54.447053 44.347021l0 354.787422C675.342182 773.019829 650.963958 792.872992 620.895129 792.872992zM403.103848 792.872992c-30.070876 0-54.447053-19.854187-54.447053-44.349067L348.656795 512c0-24.492834 24.376177-44.349067 54.447053-44.349067 30.070876 0 54.4491 19.856233 54.4491 44.349067l0 236.523925C457.552947 773.019829 433.174724 792.872992 403.103848 792.872992zM185.314613 792.872992c-30.070876 0-54.447053-19.854187-54.447053-44.349067L130.86756 630.263497c0-24.49488 24.376177-44.349067 54.447053-44.349067s54.447053 19.854187 54.447053 44.349067l0 118.261451C239.761666 773.019829 215.385489 792.872992 185.314613 792.872992z"
        p-id="3890" fill="#819DE9"></path>
    </svg>
    <span class="text">信号强</span>
  </div>
</template>

<script>
export default {
  name: 'Tips',
  data() {
    return {
      configPond: {
        value: 66,
        localGradient: true,
        borderWidth: 5,
        borderRadius: 10,
        borderGap: 5,
        colors: ['rgba(61,157,233,1)', 'rgba(61,157,233,1)']
      },
    }
  }
}
</script>

<style lang="less">
#tips {
  position: absolute;
  top: -100px;
  right: 60px;
  font-family: 'CustomFont';
  animation: init1 1.5s ease-in-out infinite;
  animation-iteration-count: 1;
  animation-fill-mode: forwards;

  .configPond {
    width: 120px;
    height: 60px;
    display: inline-block;
    margin-right: 20px;

    text {
      position: absolute;
      display: inline-block;
      width: 100px;
      font-size: 26px;
      margin-left: 10px;
    }
  }

  .text {
    position: absolute;
    display: inline-block;
    width: 100px;
    font-size: 12px;
    margin-left: 10px;
  }
}


// css3实现不倒翁动画
@keyframes init1 {

  0%,
  100% {
    transform: rotate(0deg);
  }

  25%,
  75% {
    transform: rotate(30deg);
  }

  50% {
    transform: rotate(-30deg);
  }
}

//css3实现小球跳动
@keyframes init2 {

  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translate(0)
  }

  40% {
    transform: translateY(-50px)
  }

  60% {
    transform: translateY(-25px)
  }
}

//css3实现上到下
@keyframes init3 {
  from {
    transform: translateY(-100%);
  }

  to {
    transform: translateY(0);
  }
}

//css3实现下到上
@keyframes init4 {
  from {
    transform: translateY(100%);
  }

  to {
    transform: translateY(0);
  }
}

//css3实现左到右
@keyframes init5 {
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(0);
  }
}

//css3实现右到左
@keyframes init6 {
  from {
    transform: translateX(100%);
  }

  to {
    transform: translateX(0);
  }
}

//css3实现小到大
@keyframes init7 {
  from {
    transform: scale(0) translateX(-50%);

  }

  to {
    transform: scale(1) translateX(-50%);
  }
}

//css3实现悬浮
@keyframes init8 {
  0% {
    transform: translateY(0%) translateX(-50%);
  }

  50% {
    transform: translateY(20%) translateX(-50%);
  }

  100% {
    transform: translateY(0%) translateX(-50%);
  }
}
</style>
