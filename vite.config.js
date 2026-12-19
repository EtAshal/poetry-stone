import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  server: {
    headers: {
      'Cache-Control': 'no-store'
    }
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        concept: resolve(import.meta.dirname, 'concept.html'),
        fasady: resolve(import.meta.dirname, 'fasady/index.html'),
        kaminy: resolve(import.meta.dirname, 'kaminy/index.html'),
        lestnitsy: resolve(import.meta.dirname, 'lestnitsy/index.html'),
        panno: resolve(import.meta.dirname, 'panno/index.html'),
        podokonniki: resolve(import.meta.dirname, 'podokonniki/index.html'),
        stoleshnitsy: resolve(import.meta.dirname, 'stoleshnitsy/index.html'),
        sanuzly: resolve(import.meta.dirname, 'sanuzly/index.html'),
        kryltso: resolve(import.meta.dirname, 'kryltso/index.html'),
        tsokol: resolve(import.meta.dirname, 'tsokol/index.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        consent: resolve(import.meta.dirname, 'consent.html'),
        offer: resolve(import.meta.dirname, 'offer.html'),
        admin: resolve(import.meta.dirname, 'admin.html')
      }
    }
  }
});
