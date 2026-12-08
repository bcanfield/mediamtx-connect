import type { ReactNode } from 'react'
import type { StubApi } from '@/test/rpc-server'
import { screen } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { ClientConfigPage } from '@/features/client-config/client-config-page'
import { MediaMTXConfigPage } from '@/features/mediamtx-config/mediamtx-config-page'
import { PathConfigPage } from '@/features/mediamtx-config/path-config-page'
import { PathDefaultsPage } from '@/features/mediamtx-config/path-defaults-page'
import { PathsCatalogPage } from '@/features/mediamtx-config/paths-catalog-page'
import { SessionsPage } from '@/features/sessions/sessions-page'
import { LiveViewPage } from '@/features/streams/live-view-page'
import { renderWithProviders } from '@/test/render'
import { createRpcServer } from '@/test/rpc-server'
import { ApiErrorPanel } from './api-error-panel'

// A handler that throws answers 500, which is what the browser sees when the
// Connect API itself fails (as opposed to reporting MediaMTX unreachable).
let failing = true
function answer(value: unknown) {
  if (failing) throw new Error('config.json is unreadable')
  return value
}

const stub: StubApi = {
  streamsList: () =>
    answer({ status: 'connected', hlsAddress: ':8888', remoteMediaMtxUrl: 'http://cam.lan', streams: [] }),
  sessionsList: () => answer({ status: 'connected', sessions: [], protocols: [], pageSize: 100 }),
  pathsCatalog: () => answer({ status: 'connected', paths: [] }),
  globalConfig: () => answer(null),
  pathDefaults: () => answer(null),
  pathConfig: () => answer(null),
  appConfig: () => answer(undefined),
}

const server = createRpcServer(stub)

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }))
beforeEach(() => {
  failing = true
})
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

const title = "Couldn't load this page"

describe('a page whose own query the Connect API fails', () => {
  const pages: [string, () => ReactNode][] = [
    ['Live', () => <LiveViewPage />],
    ['Sessions', () => <SessionsPage />],
    ['Paths catalog', () => <PathsCatalogPage />],
    ['Global config', () => <MediaMTXConfigPage />],
    ['Path defaults', () => <PathDefaultsPage />],
    ['Path config', () => <PathConfigPage name="stream1" />],
    ['App Config', () => <ClientConfigPage />],
  ]

  it.each(pages)('%s says so instead of rendering an empty body', async (_name, page) => {
    await renderWithProviders(page())

    expect(await screen.findByRole('heading', { name: title })).toBeInTheDocument()
  })

  it('goes away once a retry succeeds', async () => {
    const { user } = await renderWithProviders(<LiveViewPage />)
    await screen.findByRole('heading', { name: title })

    failing = false
    await user.click(screen.getByRole('button', { name: 'Retry' }))

    expect(await screen.findByRole('heading', { name: 'No streams are publishing' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: title })).not.toBeInTheDocument()
  })
})

describe('the panel on its own', () => {
  const refetch = () => undefined

  // The app retries a failed query three times, and with nothing cached each
  // poll resets it to pending; keying on the failure count rather than
  // `isError` is what keeps the panel up through both.
  it('shows from the first failed attempt', async () => {
    await renderWithProviders(<ApiErrorPanel query={{ data: undefined, failureCount: 1, refetch }} />)

    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
  })

  it('stays out of the way before anything has failed', async () => {
    await renderWithProviders(<ApiErrorPanel query={{ data: undefined, failureCount: 0, refetch }} />)

    expect(screen.queryByRole('heading', { name: title })).not.toBeInTheDocument()
  })

  it('leaves data already on the page alone when a refetch fails', async () => {
    await renderWithProviders(<ApiErrorPanel query={{ data: null, failureCount: 1, refetch }} />)

    expect(screen.queryByRole('heading', { name: title })).not.toBeInTheDocument()
  })
})
