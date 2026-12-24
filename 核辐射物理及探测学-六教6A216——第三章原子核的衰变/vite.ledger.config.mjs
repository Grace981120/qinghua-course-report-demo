import { defineConfig } from 'vite';

export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: 'assets/lubo',
    emptyOutDir: true,
    lib: {
      entry: 'ledger-lubo.jsx',
      formats: ['es'],
      fileName: () => 'ledger-lubo.js',
      cssFileName: 'ledger-lubo',
    },
    rollupOptions: {
      onwarn(warning, defaultHandler) {
        if (warning.code !== 'MODULE_LEVEL_DIRECTIVE') defaultHandler(warning);
      },
      output: { assetFileNames: 'ledger-lubo.[ext]' },
    },
  },
});
