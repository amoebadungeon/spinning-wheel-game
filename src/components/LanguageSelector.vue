<template>
  <div class="language-selector">
    <button 
      v-for="lang in languages" 
      :key="lang.code"
      @click="changeLanguage(lang.code)"
      :class="['language-button', { active: currentLanguage === lang.code }]"
    >
      {{ lang.flag }} {{ lang.name }}
    </button>
  </div>
</template>

<script>
import { useI18n } from 'vue-i18n';

export default {
  name: 'LanguageSelector',
  
  setup() {
    const { locale } = useI18n();
    return { locale };
  },
  
  data() {
    return {
      // Available languages
      languages: [
        { code: 'en', name: 'English', flag: '🇬🇧' },
        { code: 'ms', name: 'Bahasa', flag: '🇲🇾' },
        { code: 'zh', name: '中文', flag: '🇨🇳' }
      ]
    };
  },
  
  computed: {
    /**
     * Get current active language
     */
    currentLanguage() {
      return this.locale;
    }
  },
  
  methods: {
    /**
     * Change the application language
     */
    changeLanguage(langCode) {
      this.locale = langCode;
      this.$emit('language-changed', langCode);
    }
  }
};
</script>

<style scoped>
.language-selector {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.language-button {
  background: white;
  border: 2px solid #764ba2;
  color: #764ba2;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
  font-weight: 500;
}

.language-button:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
}

.language-button.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
}

@media (max-width: 480px) {
  .language-button {
    padding: 8px 15px;
    font-size: 0.9rem;
  }
}
</style>