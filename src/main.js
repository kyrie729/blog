import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { attachAnalytics } from './analytics'

attachAnalytics(router)
createApp(App).use(router).mount('#app')
