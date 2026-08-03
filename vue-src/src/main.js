import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// falla el soker si se agrega esto
// import { init } from "@neutralinojs/lib"

// const initNeutralino = async () => {
//   try {
//     // Intentar importar Neutralino solo si estamos en el entorno adecuado
//     if (window.NL_TOKEN) {
//       const { init } = await import('@neutralinojs/lib');
//       await init();
//       console.log('✅ Neutralino inicializado');
      
//       // Probar API
//       const { os } = await import('@neutralinojs/lib');
//       const info = await os.getInfo();
//       console.log('🖥️ Sistema:', info.name);
//     } else {
//       console.log('ℹ️ Modo desarrollo - Neutralino no activo');
//     }
//   } catch (error) {
//     console.warn('⚠️ Neutralino no disponible:', error.message);
//   }
// };

// // Inicializar
// initNeutralino();

const app = createApp(App)

app.use(router)

app.mount('#app')
