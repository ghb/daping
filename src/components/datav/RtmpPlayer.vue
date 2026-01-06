<template>
  <div class="rtmp-player">
    <easy-player style="width: 100%;height: 100%;" @error="restartPlayer" @ended="restartPlayer" @play="videoPlay"
      ref="EasyPlayerRef" :videoUrl="url" :aspect="aspect" :showEnterprise="false" :show-custom-button="false"
      :alt="alt" :autoplay="autoplay" :loop="loop" :muted="muted" fluent stretch>
    </easy-player>
  </div>
</template>

<script>
import EasyPlayer from "@easydarwin/easyplayer"

export default {
  components: {
    EasyPlayer
  },
  data() {
    return {
      timer: null
    }
  },
  props: {
    url: {
      type: String,
      default: ''
    },
    aspect: {
      type: String,
      default: '16:9'
    },
    alt: {
      type: String,
      default: '无信号'
    },
    autoplay: {
      type: Boolean,
      default: true
    },
    loop: {
      type: Boolean,
      default: true
    },
    muted: {
      type: Boolean,
      default: true
    }
  },
  destroyed() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
  },
  methods: {
    restartPlayer(e) {
      console.log(e, '播放异常或播放结束或直播断流------->>>>>>>>>')
      this.$refs.EasyPlayerRef.initPlayer()  //初始化播放器
      this.$emit('pullFlow')
      this.timer = setInterval(() => {
        this.$refs.EasyPlayerRef.initPlayer()  //初始化播放器
        this.$emit('pullFlow')
      }, 3000)
    },
    // 播放事件
    videoPlay(a) {
      // console.log(a,'视频播放------>>')
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    },
  },
}
</script>

<style scoped lang="less">
.rtmp-player {
  width: 100%;
  height: auto;

  video {
    width: 100%;
    height: auto;
  }
}
</style>