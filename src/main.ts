import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { revealDirective } from './directives/reveal'
import './style.css'

const app = createApp(App)
app.use(router)
app.directive('reveal', revealDirective)
app.mount('#app')
