import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Split heavy 3D/animation vendors into their own chunks so the
    // initial paint (HTML + CSS + core React) stays fast.
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          gsap: ['gsap'],
        },
      },
    },
    chunkSizeWarningLimit: 1200,
  },
})
