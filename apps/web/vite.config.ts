import type { Plugin } from 'vite'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { brotliCompress, constants, gzip } from 'node:zlib'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const srcDir = fileURLToPath(new URL('./src', import.meta.url))

// Writes .br and .gz beside each text file in the build, for the API's
// serveStatic({ precompressed: true }) to hand out (apps/api/src/spa.ts).
// Compressing once at build beats compressing every response at max level.
function precompress(): Plugin {
  const COMPRESSIBLE = /\.(?:js|css|html|svg|json|webmanifest|txt)$/
  let outDir = ''
  return {
    name: 'connect:precompress',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const files = await readdir(outDir, { recursive: true })
      await Promise.all(
        files
          .filter(file => COMPRESSIBLE.test(file))
          .map(async file => {
            const full = path.join(outDir, file)
            const data = await readFile(full)
            // Below ~1 KB the encoding overhead eats the saving.
            if (data.length < 1024) return
            const [br, gz] = await Promise.all([
              promisify(brotliCompress)(data, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }),
              promisify(gzip)(data, { level: 9 }),
            ])
            await Promise.all([writeFile(`${full}.br`, br), writeFile(`${full}.gz`, gz)])
          }),
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), precompress()],
  resolve: {
    alias: { '@': path.resolve(srcDir) },
  },
  server: {
    proxy: {
      // dev only: prod serves the built SPA from the Hono process itself
      '/rpc': 'http://localhost:3000',
      '/media': 'http://localhost:3000',
      '/api': 'http://localhost:3000',
    },
  },
})
