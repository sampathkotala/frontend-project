import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Optimize build performance
    minify: 'esbuild', // Faster than terser
    target: 'es2015', // Modern browsers only
    cssCodeSplit: true, // Split CSS for better caching
    sourcemap: false, // Disable sourcemaps for faster builds
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'router-vendor': ['react-router-dom'],
        },
        // Optimize chunk file names
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 1000,
    // Optimize assets
    assetsInlineLimit: 4096, // Inline small assets
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
  // Server options for faster dev
  server: {
    hmr: {
      overlay: false, // Disable error overlay for faster HMR
    },
  },
  // Cache configuration to prevent permission issues
  cacheDir: 'node_modules/.vite',
  // Clear cache on build issues
  clearScreen: false,
})

