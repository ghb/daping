<template>
  <div id="DisButton" @click="DisButtonClick">

  </div>
</template>

<script>
export default {
  name: 'DisButton',
  data() {
    return {
      configPond: {

      },
    }
  },
  methods: {
    DisButtonClick() {
      console.log("点击了");
    },
  }
}
</script>

<style lang="less">
#DisButton {
  position: absolute;
  width: 300px;
  height: 200px;
  top: 0;
  left: 0;
  border-radius: 4px;
 // border: 1px solid #ccc;
  z-index: 99999;
}
</style>
