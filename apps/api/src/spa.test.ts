import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Hono } from 'hono'
import { beforeAll, describe, expect, it } from 'vitest'
import { mountSpa } from './spa'

// Replaces spa-fallback.spec.ts (ADR 0005, change 1). That test booted a
// production build and a browser to assert one status code and one content-type
// header; here the static root is a fixture and the app answers in-process.
//
// It also asserts the thing the E2E version could not: that a REAL file is still
// served as itself. `/some/client/route` returning HTML is only half the
// contract — if the fallback shadowed the static handler, that assertion would
// still pass while every JS and CSS asset came back as index.html and the app
// booted to a blank page behind a wall of 200s.

let app: Hono

beforeAll(() => {
  const root = mkdtempSync(join(tmpdir(), 'spa-fixture-'))
  writeFileSync(join(root, 'index.html'), '<!doctype html><title>shell</title>')
  mkdirSync(join(root, 'assets'))
  writeFileSync(join(root, 'assets', 'app.js'), 'console.log(1)')
  // Stand-ins for the .br/.gz the web build writes beside each asset. Distinct
  // bodies, so a test can tell which file was served.
  writeFileSync(join(root, 'assets', 'app.js.br'), 'brotli-body')
  writeFileSync(join(root, 'assets', 'app.js.gz'), 'gzip-body')
  writeFileSync(join(root, 'favicon.svg'), '<svg/>')
  app = mountSpa(new Hono(), root)
})

describe('the SPA shell', () => {
  it('serves index.html at the root', async () => {
    const res = await app.request('/')

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/html')
  })

  it('serves index.html for an unknown client route', async () => {
    const res = await app.request('/some/client/route')

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/html')
    expect(await res.text()).toContain('<title>shell</title>')
  })

  it('serves index.html for a deep client route', async () => {
    // What a shared link or a hard refresh on /recordings/stream1 hits.
    const res = await app.request('/recordings/stream1')

    expect(res.status).toBe(200)
    expect(await res.text()).toContain('<title>shell</title>')
  })
})

describe('real assets are still themselves', () => {
  it('serves a built asset as JavaScript, not as the shell', async () => {
    const res = await app.request('/assets/app.js')

    expect(res.status).toBe(200)
    expect(await res.text()).toBe('console.log(1)')
  })

  it('serves a root-level static file', async () => {
    const res = await app.request('/favicon.svg')

    expect(res.status).toBe(200)
    expect(await res.text()).toBe('<svg/>')
  })

  it('falls back for a MISSING asset path', async () => {
    // Honest about current behaviour: the catch-all does not special-case
    // /assets, so a stale asset URL gets the shell with a 200 rather than a 404.
    // Asserted so a future change to 404 there is a deliberate decision.
    const res = await app.request('/assets/does-not-exist.js')

    expect(res.status).toBe(200)
    expect(await res.text()).toContain('<title>shell</title>')
  })
})

describe('precompressed assets', () => {
  it('serves the brotli copy to a browser that accepts it', async () => {
    const res = await app.request('/assets/app.js', { headers: { 'Accept-Encoding': 'gzip, deflate, br' } })

    expect(res.headers.get('content-encoding')).toBe('br')
    expect(res.headers.get('content-type')).toContain('javascript')
    expect(res.headers.get('vary')).toContain('Accept-Encoding')
    expect(await res.text()).toBe('brotli-body')
  })

  it('falls back to gzip without brotli', async () => {
    const res = await app.request('/assets/app.js', { headers: { 'Accept-Encoding': 'gzip' } })

    expect(res.headers.get('content-encoding')).toBe('gzip')
    expect(await res.text()).toBe('gzip-body')
  })

  it('serves the plain file to a client that accepts no encoding', async () => {
    const res = await app.request('/assets/app.js')

    expect(res.headers.get('content-encoding')).toBeNull()
    expect(await res.text()).toBe('console.log(1)')
  })
})

describe('cache headers', () => {
  it('marks hashed assets immutable', async () => {
    const res = await app.request('/assets/app.js')

    expect(res.headers.get('cache-control')).toBe('public, max-age=31536000, immutable')
  })

  it('makes the shell revalidate, at the root and on a client route', async () => {
    expect((await app.request('/')).headers.get('cache-control')).toBe('no-cache')
    expect((await app.request('/recordings/stream1')).headers.get('cache-control')).toBe('no-cache')
  })

  it('makes a root-level file revalidate', async () => {
    const res = await app.request('/favicon.svg')

    expect(res.headers.get('cache-control')).toBe('no-cache')
  })

  it('never caches the shell as immutable when it answers a missing asset', async () => {
    // A stale /assets URL after an upgrade gets index.html (see above). Caching
    // that for a year would pin the browser to a broken page.
    const res = await app.request('/assets/does-not-exist.js')

    expect(res.headers.get('cache-control')).toBe('no-cache')
  })
})

describe('methods other than GET', () => {
  it('does not answer a POST to an unknown path with the shell', async () => {
    // The fallback is registered with app.get, so a POST must fall through.
    // Answering 200 HTML to a POST would mask a missing API route as success.
    const res = await app.request('/some/client/route', { method: 'POST' })

    expect(res.status).toBe(404)
  })
})
