import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nebulaApiPlugin } from './server/apiPlugin';

export default defineConfig(({ mode }) => ({
  plugins: [react(), nebulaApiPlugin(mode)],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three'],
          'r3f-ecosystem': ['@react-three/fiber', '@react-three/drei'],
          'motion-ui': ['framer-motion', 'lucide-react'],
        },
      },
    },
  },
}));
