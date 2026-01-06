<template>
  <div @mousedown="handleMouseDown" @mouseup="handleMouseUp" @mouseleave="handleMouseLeave">
      <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'GuestureBox',
  emits: ['longPress', 'endLongPress', 'click'],
  data() {
    return {
      mouseDownTime: 0,
      onMouseDown: false,
      onLongPress: false,
      timer: null,
    }
  },
  methods: {
    handleMouseDown() {
      this.mouseDownTime = Date.now();
      this.onMouseDown = true;
      this.timer = setTimeout(() => {
        if (this.onMouseDown) {
          this.onLongPress = true;
          this.$emit('longPress');
        }
      }, 1000);
    },
    handleMouseUp() {
      if (this.onLongPress) {
        this.onLongPress = false;
        this.$emit('endLongPress');
      } else if (this.onMouseDown && Date.now() - this.mouseDownTime < 1000) {
        this.$emit('click');
      }
      this.timer = null;
      this.mouseDownTime = 0;
      this.onMouseDown = false;
    },
    handleMouseLeave() {
      if (this.onLongPress) {
        this.onLongPress = false;
        this.$emit('endLongPress');
      }
      this.mouseDownTime = 0;
      this.onMouseDown = false;
      if (this.timer) {
        clearTimeout(this.timer);
      }
      this.timer = null;
    }
  },
}
</script>
