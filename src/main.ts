import { createApp } from 'vue'
import App from './App.vue'
import { initTheme } from './composables/useTheme'
import { initSeo } from './composables/useSeo'
import './styles/tokens.css'
import './styles/base.css'
import './styles/home.css'

initTheme()
initSeo()

createApp(App).mount('#app')
