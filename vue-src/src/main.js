import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

async function bootstrap() {
    if (window.Neutralino && typeof window.Neutralino.init === 'function') {
        try {
            await window.Neutralino.init()
            const locale = await window.Neutralino.os.getLocaleInfo()
            console.log('Locale:', JSON.stringify(locale))
        } catch (err) {
            console.error('Neutralino init falló:', err)
        }
    } else {
        console.warn('window.Neutralino no disponible')
    }

    const app = createApp(App)
    app.use(router)
    app.mount('#app')
}

bootstrap()
