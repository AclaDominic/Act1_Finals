import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import BootstrapVue3 from 'bootstrap-vue-3'
import './assets/styles/main.css'

const app = createApp(App)

app.use(router)
app.use(BootstrapVue3)

app.mount('#app')

