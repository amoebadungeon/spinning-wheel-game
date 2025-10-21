<template>
  <div id="app">
    <!-- Only render when gameConfig is loaded -->
    <div v-if="gameConfig" class="game-container">

        <img src="/prizes/SMG-logo.jpg" alt="Star Media Group Logo" class="company-logo"
      style="width: 150px; position: absolute; left: 10em;" />

      <!-- Language Selector -->
      <LanguageSelector @language-changed="onLanguageChanged" />
      
      <!-- Game Header -->
      <div class="game-header">
        <h1 class="game-title">{{ $t('title') }}</h1>
        <p class="game-subtitle">{{ $t('subtitle') }}</p>
      </div>
      
      <!-- Wheel Pointer -->
      <div class="wheel-container">
        <div class="wheel-pointer" :style="{ borderTopColor: gameConfig.styles.pointerColor }"></div>
        
        <!-- Spinning Wheel Component -->
        <SpinningWheel 
          ref="wheel"
          :prizes="gameConfig.prizes"
          :styles="gameConfig.styles"
          :wheel-size="500"
          @spin-start="onSpinStart"
          @spin-end="onSpinEnd"
          @no-prizes="onNoPrizes"
        />
      </div>
      
      <!-- Spin Button -->
      <button 
        @click="spin"
        :disabled="isSpinning || noPrizesLeft"
        class="spin-button"
        :class="{ 'pulse-animation': !isSpinning && !noPrizesLeft }"
      >
        {{ spinButtonText }}
      </button>
      
      <!-- No Prizes Message -->
      <div v-if="noPrizesLeft" class="no-prizes-message">
        {{ $t('noPrizesLeft') }}
      </div>
      
      <!-- Prizes Remaining Info -->
      <div class="prizes-info">
        <h3>{{ $t('prizesRemaining') }}</h3>
        <div 
          v-for="prize in gameConfig.prizes" 
          :key="prize.id"
          class="prize-item"
        >
          <span class="prize-name">{{ getPrizeName(prize) }}</span>
          <span 
            class="prize-quantity"
            :class="{ empty: prize.quantity === 0 }"
          >
            {{ prize.quantity }}
          </span>
        </div>
      </div>
    </div>
    
    <!-- Loading message -->
    <div v-else class="loading">
      <p>Loading game...</p>
    </div>
    
    <!-- Prize Display Modal -->
    <PrizeDisplay 
      :show="showPrizeModal"
      :prize="wonPrize"
      @close="closePrizeModal"
    />
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import SpinningWheel from './components/SpinningWheel.vue';
import PrizeDisplay from './components/PrizeDisplay.vue';
import LanguageSelector from './components/LanguageSelector.vue';
import prizesData from './data/prizes.json';

export default {
  name: 'App',
  
  components: {
    SpinningWheel,
    PrizeDisplay,
    LanguageSelector
  },
  
  setup() {
    const { t } = useI18n();
    
    // Game state
    const gameConfig = ref(null);
    const isSpinning = ref(false);
    const showPrizeModal = ref(false);
    const wonPrize = ref(null);
    const wheel = ref(null);
    
    /**
     * Load game configuration from JSON file
     */
    const loadGameConfig = () => {
      try {
        // Deep clone the prizes data to avoid reference issues
        gameConfig.value = JSON.parse(JSON.stringify(prizesData));
        
        // Try to load saved data from memory
        const savedData = loadSavedData();
        if (savedData) {
          gameConfig.value.prizes = savedData;
        }
      } catch (error) {
        console.error('Error loading game config:', error);
        // Set default config if loading fails
        gameConfig.value = {
          prizes: [],
          styles: {
            wheelBorderColor: '#333333',
            wheelBorderWidth: '10px',
            centerCircleColor: '#FFFFFF',
            centerCircleSize: '80px',
            pointerColor: '#FF0000'
          }
        };
      }
    };
    
    /**
     * Load saved prize data from memory (simulating localStorage)
     */
    const loadSavedData = () => {
      // In this implementation, we store data in memory during the session
      // In a real application, you would use a backend API
      if (window.gamePrizesData) {
        return window.gamePrizesData;
      }
      return null;
    };
    
    /**
     * Save prize data to memory
     */
    const saveGameData = () => {
      // Store in window object (memory) for this session
      window.gamePrizesData = JSON.parse(JSON.stringify(gameConfig.value.prizes));
    };
    
    /**
     * Get available prizes (quantity > 0)
     */
    const availablePrizes = computed(() => {
      if (!gameConfig.value) return [];
      return gameConfig.value.prizes.filter(prize => prize.quantity > 0);
    });
    
    /**
     * Check if there are no prizes left
     */
    const noPrizesLeft = computed(() => {
      return availablePrizes.value.length === 0;
    });
    
    /**
     * Get spin button text based on state
     */
    const spinButtonText = computed(() => {
      if (noPrizesLeft.value) {
        return t('noPrizesLeft');
      }
      if (isSpinning.value) {
        return t('spinning');
      }
      return t('spinButton');
    });
    
    /**
     * Spin the wheel
     */
    const spin = () => {
      if (wheel.value) {
        wheel.value.spin();
      }
    };
    
    /**
     * Handle spin start event
     */
    const onSpinStart = () => {
      isSpinning.value = true;
    };
    
    /**
     * Handle spin end event
     */
    const onSpinEnd = (prize) => {
      isSpinning.value = false;
      wonPrize.value = prize;
      
      // Reduce prize quantity
      const prizeIndex = gameConfig.value.prizes.findIndex(p => p.id === prize.id);
      if (prizeIndex !== -1) {
        gameConfig.value.prizes[prizeIndex].quantity--;
        saveGameData();
      }
      
      // Show prize modal
      showPrizeModal.value = true;
    };
    
    /**
     * Handle no prizes available
     */
    const onNoPrizes = () => {
      isSpinning.value = false;
      alert(t('noPrizesLeft'));
    };
    
    /**
     * Close prize modal
     */
    const closePrizeModal = () => {
      showPrizeModal.value = false;
      wonPrize.value = null;
    };
    
    /**
     * Get translated prize name
     */
    const getPrizeName = (prize) => {
      if (prize.nameTranslationKey) {
        return t(prize.nameTranslationKey);
      }
      return prize.name;
    };
    
    /**
     * Handle language change
     */
    const onLanguageChanged = (langCode) => {
      console.log('Language changed to:', langCode);
    };
    
    // Load game config on mount
    onMounted(() => {
      loadGameConfig();
    });
    
    return {
      gameConfig,
      isSpinning,
      showPrizeModal,
      wonPrize,
      wheel,
      availablePrizes,
      noPrizesLeft,
      spinButtonText,
      spin,
      onSpinStart,
      onSpinEnd,
      onNoPrizes,
      closePrizeModal,
      getPrizeName,
      onLanguageChanged,
      t
    };
  },
   data() {
    return {
      assetId: 'OWFlMGNiOTMtZjc5OS00MDc1LThjNzAtMWMzNTI0Y2FmMTY4', // Do not remove.

    }
  }
};
</script>

<style>
/**
 * Copyright (c) 2025 [Mustaqeem Sopee]
 *
 * This software is proprietary and confidential. Unauthorized copying,
 * sharing, or commercial use of this file, via any medium, is strictly prohibited.
 *
 * @author   Mustaqeem Sopee <johnxblend001@gmail.com>
 * @copyright 2025 Mustaqeem Sopee
 */
/* Import global styles */
@import './assets/styles/main.css';

/* Loading state */
.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-size: 1.5rem;
  color: white;
}

.no-prizes-message {
  margin-top: 20px;
  padding: 15px;
  background: #ff6b6b;
  color: white;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
}
</style>