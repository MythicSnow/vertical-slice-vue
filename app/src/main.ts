import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './app/App.vue'
import TheMainLayout from './app/layouts/TheMainLayout.vue'
import router from './app/router'

const app = createApp(App)
app.component("MainLayout", TheMainLayout);
app.use(createPinia())
app.use(router)

app.mount('#app')
