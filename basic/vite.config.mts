import { defineConfig } from 'vite';

export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  input: "src/soundboard/collection-agency.ts",
  build: {
    target: 'esnext',
    outDir: '../html/dist/soundboard',
    sourcemap:true,
		assetsDir: ".",
    emptyOutDir: true,
    minify: false,
    chunkSizeWarningLimit: 8000,
		copyPublicDir: false,
    rollupOptions: {
      external: [
        "/page/soundboard/opodes/boards.js"
      ],
      output: {
				entryFileNames: 'collection-agency.js',
        paths: {},
      },
    },
  },
  oxc: {
		"embeddedLanguageFormatting": "off"
  }
});
