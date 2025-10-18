<template>
  <!-- Modal backdrop -->
  <transition name="fade">
    <div v-if="show" class="modal-backdrop" @click="close">
    
      <!-- Modal content -->
      <div class="modal-content" :class="effectClass" @click.stop>
        <!-- Confetti effect for grand prize -->
        <div v-if="prize && prize.prizeType === 'grand'" class="confetti">
          <div v-for="i in 50" :key="i" class="confetti-piece"></div>
        </div>
        
        <!-- Prize image -->
        <div class="prize-image-container">
          <img 
            v-if="prize && prize.image" 
            :src="prize.image" 
            :alt="prize.name"
            class="prize-image"
          />
        </div>
        
        <!-- Congratulations text -->
        <h2 class="congratulations">{{ $t('congratulations') }}</h2>
        <h3 class="you-won">{{ $t('youWon') }}</h3>
        
        <!-- Prize name -->
        <div class="prize-name" :style="{ color: prize ? prize.color : '#764ba2' }">
          {{ prizeName }}
        </div>
        
        <!-- Prize description -->
        <p class="prize-description">
          {{ prizeDescription }}
        </p>
        
        <!-- Close button -->
        <button @click="close" class="close-button">
          {{ $t('closeButton') }}
        </button>
      </div>
    </div>
  </transition>
</template>

<script>
import { useI18n } from 'vue-i18n';

export default {
  name: 'PrizeDisplay',
  
  props: {
    // Whether to show the modal
    show: {
      type: Boolean,
      default: false
    },
    // The won prize object
    prize: {
      type: Object,
      default: null
    }
  },
  
  setup() {
    const { t } = useI18n();
    return { t };
  },
  
  computed: {
    /**
     * Get CSS class based on prize type for different effects
     */
    effectClass() {
      if (!this.prize) return '';
      
      switch (this.prize.prizeType) {
        case 'grand':
          return 'grand-effect';
        case 'second':
          return 'second-effect';
        case 'third':
          return 'third-effect';
        case 'consolation':
          return 'consolation-effect';
        default:
          return '';
      }
    },
    
    /**
     * Get translated prize name
     */
    prizeName() {
      if (!this.prize) return '';
      
      // Use translation key if available
      if (this.prize.nameTranslationKey) {
        return this.$t(this.prize.nameTranslationKey);
      }
      
      return this.prize.name;
    },
    
    /**
     * Get prize description
     */
    prizeDescription() {
      if (!this.prize) return '';
      return this.prize.description || '';
    }
  },
  
  methods: {
    /**
     * Close the modal
     */
    close() {
      this.$emit('close');
    }
  }
};
</script>

<style scoped>
/* Modal backdrop */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

/* Modal content box */
.modal-content {
  background: white;
  border-radius: 20px;
  padding: 40px;
  max-width: 500px;
  width: 90%;
  text-align: center;
  position: relative;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  animation: slideIn 0.5s ease;
}

/* Prize image */
.prize-image-container {
  margin-bottom: 20px;
}

.prize-image {
  max-width: 150px;
  max-height: 150px;
  object-fit: contain;
  animation: bounceIn 0.6s ease;
}

/* Text styles */
.congratulations {
  font-size: 2.5rem;
  color: #764ba2;
  margin-bottom: 10px;
  animation: pulse 1s ease;
}

.you-won {
  font-size: 1.5rem;
  color: #666;
  margin-bottom: 20px;
}

.prize-name {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.prize-description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 30px;
}

/* Close button */
.close-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 40px;
  font-size: 1.2rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.close-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

/* Different effects for different prize types */
.grand-effect {
  border: 5px solid #FFD700;
  background: linear-gradient(135deg, #FFF9E6 0%, #FFFFFF 100%);
  animation: grandPulse 1s infinite;
}

.second-effect {
  border: 5px solid #C0C0C0;
  animation: secondShake 0.5s ease;
}

.third-effect {
  border: 5px solid #CD7F32;
  animation: thirdBounce 0.6s ease;
}

.consolation-effect {
  border: 3px solid #87CEEB;
  animation: fadeInScale 0.5s ease;
}

/* Confetti effect for grand prize */
.confetti {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.confetti-piece {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #FFD700;
  top: -10px;
  animation: confettiFall 3s linear infinite;
}

.confetti-piece:nth-child(odd) {
  background: #FF6B6B;
}

.confetti-piece:nth-child(3n) {
  background: #4ECDC4;
}

.confetti-piece:nth-child(2n) {
  animation-duration: 2.5s;
}

.confetti-piece:nth-child(3n) {
  animation-duration: 3.5s;
}

/* Position confetti randomly */
.confetti-piece:nth-child(1) { left: 5%; animation-delay: 0s; }
.confetti-piece:nth-child(2) { left: 15%; animation-delay: 0.2s; }
.confetti-piece:nth-child(3) { left: 25%; animation-delay: 0.4s; }
.confetti-piece:nth-child(4) { left: 35%; animation-delay: 0.6s; }
.confetti-piece:nth-child(5) { left: 45%; animation-delay: 0.8s; }
.confetti-piece:nth-child(6) { left: 55%; animation-delay: 1s; }
.confetti-piece:nth-child(7) { left: 65%; animation-delay: 0.3s; }
.confetti-piece:nth-child(8) { left: 75%; animation-delay: 0.5s; }
.confetti-piece:nth-child(9) { left: 85%; animation-delay: 0.7s; }
.confetti-piece:nth-child(10) { left: 95%; animation-delay: 0.9s; }

/* Animations */
@keyframes slideIn {
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes bounceIn {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

@keyframes grandPulse {
  0%, 100% {
    box-shadow: 0 0 20px #FFD700;
  }
  50% {
    box-shadow: 0 0 40px #FFD700;
  }
}

@keyframes secondShake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
}

@keyframes thirdBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

@keyframes fadeInScale {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes confettiFall {
  to {
    transform: translateY(500px) rotate(360deg);
    opacity: 0;
  }
}

/* Fade transition */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 480px) {
  .modal-content {
    padding: 30px 20px;
  }
  
  .congratulations {
    font-size: 2rem;
  }
  
  .prize-name {
    font-size: 1.5rem;
  }
}
</style>