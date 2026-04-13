import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import './assets/tailwind.css'

import App from './App.vue'
import router from './router'
import { setupRouterGuards } from './router/guards'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ElementPlus)
setupRouterGuards(router)

app.mount('#app')
