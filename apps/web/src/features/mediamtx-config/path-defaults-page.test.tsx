import type { ReactNode } from 'react'
import type { RpcInputs, StubApi } from '@/test/rpc-server'
import { screen } from '@testing-library/react'
import { useState } from 'react'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/render'
import { createRpcServer } from '@/test/rpc-server'
import { PathDefaultsPage } from './path-defaults-page'

const pathDefaults = vi.fn<() => unknown>()
const updatePathDefaults = vi.fn<(input: RpcInputs['config']['mediamtx']['updatePathDefaults']) => void>()

const stub: StubApi = {
  streamsList: () => ({ status: 'connected', hlsAddress: ':8888', remoteMediaMtxUrl: null, streams: [] }),
  pathDefaults,
  updatePathDefaults,
}
const server = createRpcServer(stub)

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }))
afterEach(() => {
  server.resetHandlers()
  vi.clearAllMocks()
})
afterAll(() => server.close())

const field = (name: string) => screen.getByRole('textbox', { name })
const formHeading = () => screen.findByRole('heading', { name: 'Recording' })

// A form that looks clean but shows a value older than the last save invites
// the operator to trust it.
describe('the path defaults page after a save', () => {
  // A MediaMTX that applies each PATCH to what it holds, so a re-read returns the saved config.
  const servesWhatItSaves = () => {
    let conf: Record<string, unknown> = { record: true, recordFormat: 'fmp4', recordDeleteAfter: '24h' }
    pathDefaults.mockImplementation(() => conf)
    updatePathDefaults.mockImplementation(input => {
      conf = { ...conf, ...input }
    })
  }

  const saveDeleteAfterAs48h = async (user: Awaited<ReturnType<typeof renderWithProviders>>['user']) => {
    await screen.findByRole('heading', { name: 'Recording' })
    await user.clear(field('recordDeleteAfter'))
    await user.type(field('recordDeleteAfter'), '48h')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    expect(await screen.findByText('MediaMTX config saved')).toBeInTheDocument()
  }

  it('discards a later edit back to the saved config, not the one the page loaded with', async () => {
    servesWhatItSaves()
    const { user } = await renderWithProviders(<PathDefaultsPage />)
    await saveDeleteAfterAs48h(user)

    await user.type(field('recordFormat'), '2')
    await user.click(screen.getByRole('button', { name: 'Discard' }))

    expect(field('recordFormat')).toHaveValue('fmp4')
    expect(field('recordDeleteAfter')).toHaveValue('48h')

    await user.type(field('recordFormat'), '2')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    await vi.waitFor(() => expect(updatePathDefaults).toHaveBeenCalledTimes(2))
    const sent = updatePathDefaults.mock.lastCall![0]
    expect(sent).toMatchObject({
      recordFormat: 'fmp42',
    } satisfies RpcInputs['config']['mediamtx']['updatePathDefaults'])
    // Whether or not the save carries recordDeleteAfter, it must not be the old one.
    expect(sent.recordDeleteAfter).not.toBe('24h')
  })
})

// Unmounts the page and mounts it again under the same query cache, which is
// what navigating to another page and back does.
const REVISIT = 'leave or come back'
function Revisitable({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(true)
  return (
    <>
      <button type="button" onClick={() => setShown(s => !s)}>
        {REVISIT}
      </button>
      {shown && children}
    </>
  )
}

describe('a save on the path defaults page', () => {
  // The form mounts from the cached read, which predates the first save. A
  // save that sent that value along would undo it.
  it('sends only the edited key, so a return visit cannot undo an earlier save', async () => {
    // A MediaMTX that applies each PATCH to what it holds.
    let held: Record<string, unknown> = { record: true, recordFormat: 'fmp4', recordDeleteAfter: '24h' }
    pathDefaults.mockImplementation(() => held)
    updatePathDefaults.mockImplementation(input => {
      held = { ...held, ...input }
    })
    const { user } = await renderWithProviders(
      <Revisitable>
        <PathDefaultsPage />
      </Revisitable>,
    )
    await formHeading()

    await user.clear(field('recordDeleteAfter'))
    await user.type(field('recordDeleteAfter'), '48h')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    expect(await screen.findByText('MediaMTX config saved')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: REVISIT }))
    await user.click(screen.getByRole('button', { name: REVISIT }))
    await formHeading()

    await user.type(field('recordFormat'), '2')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    await vi.waitFor(() => expect(updatePathDefaults).toHaveBeenCalledTimes(2))

    expect(updatePathDefaults.mock.lastCall![0]).toEqual({
      recordFormat: 'fmp42',
    } satisfies RpcInputs['config']['mediamtx']['updatePathDefaults'])
    expect(held).toEqual({ record: true, recordFormat: 'fmp42', recordDeleteAfter: '48h' })
  })
})
