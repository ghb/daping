<template>
  <div class="FlvPlayer">
    <video ref="video" controls autoplay muted playsinline></video>
  </div>
</template>

<script>
import flvjs from 'flv.js';

export default {
  name: 'FlvPlayer',
  props: {
    url: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      flvPlayer: null,
      retryTimer: null
    };
  },
  mounted() {
    this.initPlayer();
  },
  
  beforeDestroy() {
    this.destroyPlayer();
  },
  watch: {
    url() {
      this.scheduleRetry();
    }
  },
  methods: {
    initPlayer() {
      if (!flvjs.isSupported()) return;

      const videoElement = this.$refs.video;

      this.flvPlayer = flvjs.createPlayer({
        type: 'flv',
        url: this.url,
        isLive: true,
        hasAudio: false, // 如果流里没有音频，必须设为 false，否则黑屏
        cors: true
      });

      this.flvPlayer.attachMediaElement(videoElement);
      this.flvPlayer.load();

      // ⭐ 强制尝试播放（解决恢复流后卡暂停问题）
      const tryPlay = () => {
        videoElement.play().catch(() => {
          console.warn('浏览器阻止了自动播放，等待用户点击');
        });
      };
      tryPlay();

      // 当流结束时，尝试重连
      this.flvPlayer.on(flvjs.Events.ERROR, () => {
        console.warn('播放错误，准备重连');
        this.scheduleRetry();
      });
      this.flvPlayer.on(flvjs.Events.LOADING_COMPLETE, () => {
        console.warn('流加载完毕，等待重推');
        this.scheduleRetry();
      });
    },
    scheduleRetry() {
      this.destroyPlayer();
      if (this.retryTimer) clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(() => {
        console.log('正在重连...');
        this.initPlayer();
      }, 3000);
    },
    destroyPlayer() {
      if (this.flvPlayer) {
        try {
          this.flvPlayer.destroy();
        } catch (e) {}
        this.flvPlayer = null;
      }
    }
  }
};
</script>

<style lang="less">
.FlvPlayer {
  width: 100%;
  height: 100%;

  video {
    width: 100%;
    height: 100%;
    background: black;
  }
}
</style>
