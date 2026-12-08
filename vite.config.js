import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base: './' = relatívne cesty, takže build funguje aj z USB kľúča alebo bez servera
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
