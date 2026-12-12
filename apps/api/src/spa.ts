import type { Hono, MiddlewareHandler } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'

// Vite hashes every filename under /assets, so those never change in place.
// Everything else, the shell above all, must revalidate, or a browser keeps an
// old index.html pointing at assets the new image no longer has. The check is on
// the response, not just the path: a stale /assets URL gets the shell.
// Set after next() because serveStatic's onFound runs once the response is built.
const cacheControl: MiddlewareHandler = async (c, next) => {
  await next()
  const shell = c.res.headers.get('Content-Type')?.startsWith('text/html') ?? false
  const immutable = c.req.path.startsWith('/assets/') && !shell
  c.res.headers.set('Cache-Control', immutable ? 'public, max-age=31536000, immutable' : 'no-cache')
}

/**
 * Mount the built SPA: real files from `root`, and `index.html` for anything
 * else so client-side routes resolve on a hard refresh or a shared link.
 *
 * Extracted from server.ts so it can be exercised in-process against a fixture
 * root — server.ts runs `main()` on import, so importing it in a test starts a
 * listener and the job crons.
 *
 * Order is the whole behaviour. The static handler must come first or every
 * request gets index.html, including `/assets/index.js`, and the app boots to a
 * blank page while the server reports 200 for everything.
 */
export function mountSpa(app: Hono, root: string) {
  app.use('*', cacheControl)
  app.use('*', serveStatic({ root, precompressed: true }))
  app.get('*', serveStatic({ root, precompressed: true, rewriteRequestPath: () => '/index.html' }))
  return app
}
