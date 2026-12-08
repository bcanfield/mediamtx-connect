import type { RpcInputs, StubApi } from '@/test/rpc-server'
import { screen } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/render'
import { createRpcServer } from '@/test/rpc-server'
import { MediaMTXConfigPage } from './mediamtx-config-page'

type IceServers = RpcInputs['config']['mediamtx']['updateGlobal']['webrtcICEServers2']

const updateGlobalConfig = vi.fn<(input: RpcInputs['config']['mediamtx']['updateGlobal']) => void>()

const STUN = { url: 'stun:stun.example.com:3478', username: '', password: '' }
const TURN = { url: 'turn:turn.example.com:3478', username: 'operator', password: 'hunter2' }
const RELAY = { url: 'turns:relay.example.com:5349', username: 'relay', password: 'letmein' }

const stub: StubApi = {
  streamsList: () => ({ status: 'connected', streams: [] }),
  globalConfig: () => ({ webrtc: true, webrtcICEServers2: [STUN, TURN, RELAY] }),
  updateGlobalConfig,
}
const server = createRpcServer(stub)

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }))
afterEach(() => {
  server.resetHandlers()
  vi.clearAllMocks()
})
afterAll(() => server.close())

// MediaMTX's PATCH replaces `webrtcICEServers2` wholesale, so what a save sends
// for that key is the list the server ends up with.
describe('global config ICE servers', () => {
  async function renderPage() {
    const view = await renderWithProviders(<MediaMTXConfigPage />)
    await screen.findByLabelText('ICE server 1 URL')
    return view
  }

  // Only the one key: what else a global save carries is not this suite's claim.
  async function savedIceServers(user: Awaited<ReturnType<typeof renderPage>>['user']) {
    await user.click(screen.getByRole('button', { name: 'Save to server' }))
    await vi.waitFor(() => expect(updateGlobalConfig).toHaveBeenCalled())
    return updateGlobalConfig.mock.calls[0]![0].webrtcICEServers2
  }

  it('shows each server MediaMTX holds as its own row', async () => {
    await renderPage()

    expect(screen.getByLabelText('ICE server 1 URL')).toHaveValue(STUN.url)
    expect(screen.getByLabelText('ICE server 2 URL')).toHaveValue(TURN.url)
    expect(screen.getByLabelText('ICE server 2 username')).toHaveValue(TURN.username)
    expect(screen.getByLabelText('ICE server 2 password')).toHaveValue(TURN.password)
    expect(screen.getByLabelText('ICE server 3 URL')).toHaveValue(RELAY.url)
    expect(screen.queryByLabelText('ICE server 4 URL')).not.toBeInTheDocument()
  })

  it('saves an added server at the end of the list', async () => {
    const { user } = await renderPage()

    await user.click(screen.getByRole('button', { name: 'Add ICE server' }))
    await user.type(screen.getByLabelText('ICE server 4 URL'), 'turn:backup.example.com:3478')
    await user.type(screen.getByLabelText('ICE server 4 username'), 'backup')
    await user.type(screen.getByLabelText('ICE server 4 password'), 's3cret')

    expect(await savedIceServers(user)).toEqual([
      STUN,
      TURN,
      RELAY,
      { url: 'turn:backup.example.com:3478', username: 'backup', password: 's3cret' },
    ] satisfies IceServers)
  })

  // The middle row: removing the first or the last can't tell one index from another.
  it('saves the list without a removed server', async () => {
    const { user } = await renderPage()

    await user.click(screen.getByRole('button', { name: 'Remove ICE server 2' }))

    expect(screen.getByLabelText('ICE server 2 URL')).toHaveValue(RELAY.url)
    expect(await savedIceServers(user)).toEqual([STUN, RELAY] satisfies IceServers)
  })
})
