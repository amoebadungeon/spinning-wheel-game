<template>
  <div class="wheel-wrapper">
    <!-- The spinning wheel canvas -->
    <canvas
      ref="wheelCanvas"
      :width="wheelSize"
      :height="wheelSize"
      :style="{ transform: `rotate(${rotation}deg)` }"
      class="wheel-canvas"
    ></canvas>
    
    <!-- Center circle -->
    <div class="center-circle" :style="centerCircleStyle">
      <span>SPIN</span>
    </div>
  </div>
</template>

<script>
import { computed, onMounted, ref, watch } from 'vue';
import { useSpinningWheel } from '../composables/useSpinningWheel';

export default {
  name: 'SpinningWheel',
  
  props: {
    prizes: {
      type: Array,
      required: true
    },
    styles: {
      type: Object,
      default: () => ({})
    },
    wheelSize: {
      type: Number,
      default: 500
    }
  },
  
  emits: ['spin-start', 'spin-end', 'no-prizes'],
  
  setup(props, { emit, expose }) {
    const wheelCanvas = ref(null);
    
    // Use composable for logic
    const {
      rotation,
      isSpinning,
      initCanvas,
      drawWheel,
      spin
    } = useSpinningWheel(props, emit);
    
    // Center circle style
    const centerCircleStyle = computed(() => {
      return {
        width: props.styles.centerCircleSize || '80px',
        height: props.styles.centerCircleSize || '80px',
        backgroundColor: props.styles.centerCircleColor || '#FFFFFF'
      };
    });
    
    // Initialize canvas on mount
    onMounted(() => {
      initCanvas(wheelCanvas.value);
    });
    
    // Watch for prize changes and redraw
    watch(() => props.prizes, () => {
      drawWheel();
    }, { deep: true });
    
    // Expose spin method to parent
    expose({ spin });
    
    return {
      wheelCanvas,
      rotation,
      centerCircleStyle
    };
  }
};
</script>

<style scoped>
@import '../assets/styles/spinning-wheel.css';
</style>
