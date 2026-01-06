<template>
  <div class="webrtc-player">
    <video ref="video" controls autoplay muted playsinline="true"></video>
  </div>
</template>

<script>


export default {
  name: "WebRtcPlayer",
  data() {
    return {
      pc: null,
      timer: null,

    };
  },
  props: {
    httpUrl: {
      type: String,
      default: ''
    },
    socketUrl: {
      type: String,
      default: ''
    },
  },
  components: {

  },
  beforeDestroy() {
    this.stop();
    clearInterval(this.timer);
  },
  mounted() {
    this.initWebSocket(); // 初始化WS链接
    this.start();
  },
  methods: {

    negotiate() {
      let _this = this;
      _this.pc.addTransceiver("video", { direction: "recvonly" });
      _this.pc.addTransceiver("audio", { direction: "recvonly" });
      return _this.pc
        .createOffer()
        .then(function (offer) {
          return _this.pc.setLocalDescription(offer);
        })
        .then(function () {
          // wait for ICE gathering to complete
          return new Promise(function (resolve) {
            if (_this.pc.iceGatheringState === "complete") {
              resolve();
            } else {
              function checkState() {
                if (_this.pc.iceGatheringState === "complete") {
                  _this.pc.removeEventListener(
                    "icegatheringstatechange",
                    checkState
                  );
                  resolve();
                }
              }
              _this.pc.addEventListener("icegatheringstatechange", checkState);
            }
          });
        })
        .then(function () {
          var offer = _this.pc.localDescription;
          return fetch(_this.httpUrl, {
            body: JSON.stringify({
              sdp: offer.sdp,
              type: offer.type,
            }),
            headers: {
              "Content-Type": "application/json",
            },
            method: "POST",
          });
        })
        .then(function (response) {
          console.log(response);
          return response.json();
        })
        .then(function (answer) {
          console.log(answer);
          return _this.pc.setRemoteDescription(answer);
        })
        .catch(function (e) {
          console.log(e);
        });
    },
    start() {
      var config = {
        sdpSemantics: "unified-plan",
      };
      let _this = this;
      config.iceServers = [
        {
          urls: "stun:stun1.l.google.com:19302",
        },
        {
          urls: "stun:stun3.l.google.com:19302",
        },
        {
          urls: "stun:stun4.l.google.com:19302",
        },
      ];

      _this.pc = new RTCPeerConnection(config);

      // connect audio / video
      _this.pc.addEventListener("track", function (evt) {
        if (evt.track.kind == "video") {
          let srcObject = evt.streams[0];
          _this.$refs.video.srcChange(srcObject);
        }
      });
      _this.negotiate();
    },
    stop() {
      // close peer connection
      let _this = this;
      setTimeout(function () {
        _this.pc.close();
      }, 500);
    },
    // 初始化WS链接
    initWebSocket() {
      this.connection();
      let that = this;
      // 断开重连机制,尝试发送消息,捕获异常发生时重连
      this.timer = setInterval(() => {
        try {
          // that.stompClient.send("test");
        } catch (err) {
          console.log("断线了: " + err);
          that.connection();
        }
      }, 5000);
    },
    //连接 后台
    connection() {

      let _this = this;

      let socketContent = new WebSocket(
        _this.socketUrl + "distractions/ws"
      );

      socketContent.onmessage = (event) => {
        let data = JSON.parse(event.data);
        console.log(data);
      };

    },
    refresh() {
      setTimeout(() => {
        location.reload();
      }, 500);
    },
  },
};
</script>

<style lang="less" scoped>
.webrtc-player {
  width: 100%;
  height: 100%;

  video {
    width: 100%;
    height: 100%;
  }
}
</style>