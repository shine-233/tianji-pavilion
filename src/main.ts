import { createApp } from 'vue'
import '@fontsource/noto-serif-sc/400.css'
import '@fontsource/noto-serif-sc/700.css'
import '@fontsource/noto-serif-sc/900.css'
import './styles/global.css'
import './styles/tokens.css'
import App from './App.vue'
import router from './router'
import { vReveal } from './lib/reveal'
import { vTilt } from './lib/tilt'
import { vMagnetic, vCountup, initSmoothScroll } from './lib/motion'
import { initTheme } from './data/themes'

initTheme()
initSmoothScroll(router)
createApp(App)
  .use(router)
  .directive('reveal', vReveal)
  .directive('tilt', vTilt)
  .directive('magnetic', vMagnetic)
  .directive('countup', vCountup)
  .mount('#app')
