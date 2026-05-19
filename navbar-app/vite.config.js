import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'navbarApp',

      filename: 'remoteEntry.js',

      exposes: {
        './Navbar': './src/Navbar.jsx',
      },

      shared: ['react', 'react-dom'],
    }),
  ],

  build: {
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
  },

  server: {
    port: 5001,
    cors: true,
  },
})