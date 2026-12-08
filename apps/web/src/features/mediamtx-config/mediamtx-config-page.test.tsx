import type { ReactNode } from 'react'
import type { RpcInputs, StubApi } from '@/test/rpc-server'
import { screen } from '@testing-library/react'
import { useState } from 'react'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/render'
import { createRpcServer } from '@/test/rpc-server'
import { MediaMTXConfigPage } from './mediamtx-config-page'

const mediamtxInfo = vi.fn<() => unknown>()
const globalConfig = vi.fn<() => unknown>(() => ({ logLevel: 'info' }))

const updateGlobalConfig = vi.fn<(input: RpcInputs['config']['mediamtx']['updateGlobal']) => void>()

const stub: StubApi = {
  streamsList: () => ({ status: 'connected', hlsAddress: ':8888', remoteMediaMtxUrl: null, streams: [] }),
  globalConfig,
  updateGlobalConfig,
  mediamtxInfo,
}
const server = createRpcServer(stub)

const STARTED = new Date('2026-10-01T14:17:37Z')
const BANNER = 'MediaMTX v1.19.2 is older than v1.20.0, the oldest version Connect supports.'

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }))
afterEach(() => {
  server.resetHandlers()
  vi.clearAllMocks()
  globalConfig.mockImplementation(() => ({ logLevel: 'info' }))
})
afterAll(() => server.close())

// The form's first section, so "the form rendered" is something on screen.
const formHeading = () => screen.findByRole('heading', { name: 'Logging' })

describe('the global config page', () => {
  it('shows the version and when MediaMTX started', async () => {
    mediamtxInfo.mockReturnValue({ version: 'v1.20.0', started: STARTED, belowMinimum: false })
    await renderWithProviders(<MediaMTXConfigPage />)

    // The harness formats in en / UTC.
    expect(await screen.findByText('MediaMTX v1.20.0 · running since Oct 1, 2026, 2:17 PM')).toBeInTheDocument()
    expect(await formHeading()).toBeInTheDocument()
    expect(screen.queryByText(BANNER)).not.toBeInTheDocument()
  })

  // Non-blocking: the operator can still edit what this MediaMTX does serve.
  it('warns about a version older than Connect supports, above a working form', async () => {
    mediamtxInfo.mockReturnValue({ version: 'v1.19.2', started: STARTED, belowMinimum: true })
    await renderWithProviders(<MediaMTXConfigPage />)

    expect(await screen.findByText(BANNER)).toBeInTheDocument()
    expect(await formHeading()).toBeInTheDocument()
  })

  it('shows no version line when MediaMTX serves no version', async () => {
    mediamtxInfo.mockReturnValue({ version: null, started: null, belowMinimum: false })
    await renderWithProviders(<MediaMTXConfigPage />)

    expect(await formHeading()).toBeInTheDocument()
    expect(mediamtxInfo).toHaveBeenCalled()
    expect(screen.queryByText(/running since/)).not.toBeInTheDocument()
  })

  // The version is cached for a minute and shared with the header, so a server
  // that went down since still has one in the cache. It isn't shown.
  it('shows no version line or banner while MediaMTX is unreachable', async () => {
    mediamtxInfo.mockReturnValue({ version: 'v1.19.2', started: STARTED, belowMinimum: true })
    globalConfig.mockImplementation(() => null)
    await renderWithProviders(<MediaMTXConfigPage />)

    expect(await screen.findByText('Invalid Config')).toBeInTheDocument()
    expect(mediamtxInfo).toHaveBeenCalled()
    expect(screen.queryAllByText(/v1\.19\.2/)).toHaveLength(0)
  })
})

// A form that looks clean but shows a value older than the last save invites
// the operator to trust it.
describe('the global config page after a save', () => {
  const field = (name: string) => screen.getByRole('textbox', { name })

  // A MediaMTX that applies each PATCH to what it holds, so a re-read returns the saved config.
  const servesWhatItSaves = () => {
    let conf: Record<string, unknown> = { logLevel: 'info', logFile: 'mediamtx.log' }
    globalConfig.mockImplementation(() => conf)
    updateGlobalConfig.mockImplementation(input => {
      conf = { ...conf, ...input }
    })
  }

  const saveLogLevelAsDebug = async (user: Awaited<ReturnType<typeof renderWithProviders>>['user']) => {
    await formHeading()
    await user.clear(field('logLevel'))
    await user.type(field('logLevel'), 'debug')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    expect(await screen.findByText('MediaMTX config saved')).toBeInTheDocument()
  }

  it('discards a later edit back to the saved config, not the one the page loaded with', async () => {
    servesWhatItSaves()
    const { user } = await renderWithProviders(<MediaMTXConfigPage />)
    await saveLogLevelAsDebug(user)

    await user.type(field('logFile'), '.1')
    await user.click(screen.getByRole('button', { name: 'Discard' }))

    expect(field('logFile')).toHaveValue('mediamtx.log')
    expect(field('logLevel')).toHaveValue('debug')

    await user.type(field('logFile'), '.1')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    await vi.waitFor(() => expect(updateGlobalConfig).toHaveBeenCalledTimes(2))
    const sent = updateGlobalConfig.mock.lastCall![0]
    expect(sent).toMatchObject({
      logFile: 'mediamtx.log.1',
    } satisfies RpcInputs['config']['mediamtx']['updateGlobal'])
    // Whether or not the save carries logLevel, it must not be the old one.
    expect(sent.logLevel).not.toBe('info')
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

describe('a save on the global config page', () => {
  const field = (name: string) => screen.getByRole('textbox', { name })

  // The form mounts from the cached read, which predates the first save. A
  // save that sent that value along would undo it.
  it('sends only the edited key, so a return visit cannot undo an earlier save', async () => {
    // A MediaMTX that applies each PATCH to what it holds.
    let held: Record<string, unknown> = { logLevel: 'info', logFile: 'mediamtx.log' }
    globalConfig.mockImplementation(() => held)
    updateGlobalConfig.mockImplementation(input => {
      held = { ...held, ...input }
    })
    const { user } = await renderWithProviders(
      <Revisitable>
        <MediaMTXConfigPage />
      </Revisitable>,
    )
    await formHeading()

    await user.clear(field('logLevel'))
    await user.type(field('logLevel'), 'debug')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    expect(await screen.findByText('MediaMTX config saved')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: REVISIT }))
    await user.click(screen.getByRole('button', { name: REVISIT }))
    await formHeading()

    await user.type(field('logFile'), '.1')
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    await vi.waitFor(() => expect(updateGlobalConfig).toHaveBeenCalledTimes(2))

    expect(updateGlobalConfig.mock.lastCall![0]).toEqual({
      logFile: 'mediamtx.log.1',
    } satisfies RpcInputs['config']['mediamtx']['updateGlobal'])
    expect(held).toEqual({ logLevel: 'debug', logFile: 'mediamtx.log.1' })
  })

  // Omitting a cleared key would keep MediaMTX's old value; `[]` is its "none".
  it('sends an emptied list as []', async () => {
    globalConfig.mockImplementation(() => ({ webrtc: true, webrtcAdditionalHosts: ['10.0.0.5'] }))
    const { user } = await renderWithProviders(<MediaMTXConfigPage />)
    await formHeading()

    await user.clear(field('webrtcAdditionalHosts'))
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    await vi.waitFor(() => expect(updateGlobalConfig).toHaveBeenCalled())

    expect(updateGlobalConfig.mock.lastCall![0]).toEqual({
      webrtcAdditionalHosts: [],
    } satisfies RpcInputs['config']['mediamtx']['updateGlobal'])
  })
})
