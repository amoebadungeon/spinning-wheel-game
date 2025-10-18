// Main entry point for the Vue application
import { createApp } from 'vue';
import App from './App.vue';
import i18n from './i18n';

// Create Vue application
const app = createApp(App);

// Use i18n plugin for multi-language support
app.use(i18n);

// Mount the app to the DOM
app.mount('#app');