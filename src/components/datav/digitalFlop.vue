<template>
  <div id="digital-flop">
    <div class="digital-flop-item" :class="[]" @click="activeChange(item)" v-for="item in digitalFlopData"
      :key="item.key">
      <dv-border-box-10
        :color="item.key === value ? ['rgba(1,152,255,1)', 'rgba(1,152,255,1)'] : ['rgba(61,157,233,1)', 'rgba(67,168,223,1)']">
        <div class="digital-flop-title">
          <span :style="{ color: item.key === value ? 'rgba(1,152,255,1)' : '#fff' }"> {{ item.title }}</span>
        </div>
      </dv-border-box-10>
    </div>
    <!-- <dv-decoration-10 /> -->
  </div>
</template>

<script>
export default {
  name: 'DigitalFlop',
  props: ['value'],
  data() {
    return {
      digitalFlopData: [
        {
          title: '总览',
          key: 1,
        },
        {
          title: '巡逻狗',
          key: 2,
        },
        {
          title: '巡逻车',
          key: 3,
        }
        ,
        {
          title: '工具狗',
          key: 4,
        }
        ,
        {
          title: '激光车',
          key: 5,
        },
        {
          title: '光电车',
          key: 6,
        },{
          title: '工具车',
          key: 7,
        },
        // {
        //   title: '巡逻车',
        //   key: 3,
        // },
        // {
        //   title: '工具狗',
        //   key: 4,
        // },
        // {
        //   title: '激光车',
        //   key: 5,
        // },
        // {
        //   title: '光电车',
        //   key: 6,
        // },{
        //   title: '工具车',
        //   key: 7,
        // },
        {
          title: '路线',
          key: 9,
        },
      ],
    }
  },
  methods: {
    activeChange(select) {   // 切换Tab
      this.$emit('setIndex', select.key)
    },
  },
  mounted() {

  }
}
</script>

<style lang="less">
#digital-flop {
  position: relative;
  height: 6%;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  //background-color: rgba(6, 30, 93, 0.5);
  z-index: 999;
  animation: init2 1s ease-in-out infinite;
  animation-iteration-count: 1;
  animation-fill-mode: forwards;

  .dv-decoration-10 {
    position: absolute;
    width: 95%;
    left: 2.5%;
    height: 5px;
    bottom: 0px;
  }

  .digital-flop-item {
    width: 6%;
    height: 80%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    transition: all .5s;
    margin: 0 8px;
    text-align: center;
    overflow: hidden;

    &:hover {
      transform: translateY(-10%);
      color: rgba(1, 152, 255, 1);
    }
  }

  .digital-flop-title {
    font-size: 28px;
    font-family: 'CustomFont';
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

  }

  .digital-flop {
    display: flex;
  }


}
</style>
