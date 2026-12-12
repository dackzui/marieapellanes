import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Project site: https://dackzui.github.io/marieapellanes/
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/marieapellanes/' : '/',
  plugins: [react()],
}))
