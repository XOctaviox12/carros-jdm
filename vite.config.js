import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000
  },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        // Ignorar advertencias específicas
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' || 
            warning.message.includes('withRouter')) {
          return
        }
        warn(warning)
      }
    }
  }
})