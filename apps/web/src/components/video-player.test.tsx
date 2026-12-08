import { render, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { logger } from '@/lib/logger'
import { closeWhepSession, negotiateWhep } from '@/lib/whep'
import { VideoPlayer } from './video-player'

// happy-dom has no MSE, so hls.js itself can't run here. The fake records what
// the player drives it with; real playback is playback.spec.ts's job.
const fake = vi.hoisted(() => {
  type Handler = (event: string, data: unknown) => void

  class FakeHls {
    static supported = true
    static instances: FakeHls[] = []
    static isSupported = () => FakeHls.supported
    static Events = { ERROR: 'error', MEDIA_ATTACHED: 'attached', MANIFEST_PARSED: 'parsed' }
    static ErrorTypes = { MEDIA_ERROR: 'mediaError', NETWORK_ERROR: 'networkError' }

    handlers = new Map<string, Handler>()
    on = (event: string, handler: Handler) => void this.handlers.set(event, handler)
    emit = (event: string, data?: unknown) => this.handlers.get(event)?.(event, data)
    attachMedia = vi.fn<(media: unknown) => void>()
    loadSource = vi.fn<(url: string) => void>()
    recoverMediaError = vi.fn<() => void>()
    destroy = vi.fn<() => void>()

    constructor() {
      FakeHls.instances.push(this)
    }
  }

  return { FakeHls }
})

vi.mock('hls.js', () => ({ default: fake.FakeHls }))
vi.mock('@/lib/whep', () => ({
  negotiateWhep: vi.fn<() => Promise<string | null>>(),
  waitForConnected: vi.fn<() => Promise<void>>(),
  closeWhepSession: vi.fn<() => Promise<void>>(),
}))
vi.mock('@/lib/logger', () => ({ logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } }))

const HLS_URL = 'http://cam.lan:8888/stream1/index.m3u8'
const WHEP_URL = 'http://cam.lan:8889/stream1/whep'

function liveInstances() {
  return fake.FakeHls.instances.filter(instance => instance.destroy.mock.calls.length === 0)
}

afterEach(() => {
  fake.FakeHls.instances = []
  fake.FakeHls.supported = true
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})

describe('video player over HLS', () => {
  it('attaches hls.js to the video and loads the stream once attached', async () => {
    const onProtocolChange = vi.fn<(protocol: string | null) => void>()
    const { container } = render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" onProtocolChange={onProtocolChange} />)

    await waitFor(() => expect(fake.FakeHls.instances).toHaveLength(1))
    const instance = fake.FakeHls.instances[0]!
    expect(instance.attachMedia).toHaveBeenCalledExactlyOnceWith(container.querySelector('video'))
    expect(instance.loadSource).not.toHaveBeenCalled()

    instance.emit(fake.FakeHls.Events.MEDIA_ATTACHED)
    expect(instance.loadSource).toHaveBeenCalledExactlyOnceWith(HLS_URL)
    expect(onProtocolChange.mock.calls).toEqual([[null], ['hls']])
  })

  it('destroys the hls.js instance on unmount', async () => {
    const { unmount } = render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)
    await waitFor(() => expect(fake.FakeHls.instances).toHaveLength(1))

    unmount()

    expect(fake.FakeHls.instances[0]!.destroy).toHaveBeenCalledOnce()
  })

  it('replaces the instance when the stream URL changes', async () => {
    const next = 'http://cam.lan:8888/stream2/index.m3u8'
    const { rerender } = render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)
    await waitFor(() => expect(fake.FakeHls.instances).toHaveLength(1))

    rerender(<VideoPlayer hlsUrl={next} mode="compat" />)

    await waitFor(() => expect(fake.FakeHls.instances).toHaveLength(2))
    const first = fake.FakeHls.instances[0]!
    const second = fake.FakeHls.instances[1]!
    expect(first.destroy).toHaveBeenCalledOnce()
    second.emit(fake.FakeHls.Events.MEDIA_ATTACHED)
    expect(second.loadSource).toHaveBeenCalledExactlyOnceWith(next)
    expect(first.loadSource).not.toHaveBeenCalled()
  })

  it('hands the URL to the video element where hls.js is unsupported', async () => {
    fake.FakeHls.supported = false
    const { container } = render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)

    await waitFor(() => expect(container.querySelector('video')).toHaveAttribute('src', HLS_URL))
    expect(fake.FakeHls.instances).toHaveLength(0)
  })

  it('rebuilds the instance 2s after a fatal error', async () => {
    render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)
    await waitFor(() => expect(fake.FakeHls.instances).toHaveLength(1))
    const first = fake.FakeHls.instances[0]!

    vi.useFakeTimers()
    try {
      first.emit(fake.FakeHls.Events.ERROR, { type: fake.FakeHls.ErrorTypes.NETWORK_ERROR, fatal: true })
      expect(first.destroy).toHaveBeenCalledOnce()
      vi.advanceTimersByTime(1999)
      expect(fake.FakeHls.instances).toHaveLength(1)
      vi.advanceTimersByTime(1)
    } finally {
      vi.useRealTimers()
    }

    expect(fake.FakeHls.instances).toHaveLength(2)
    expect(fake.FakeHls.instances[1]!.attachMedia).toHaveBeenCalledOnce()
  })

  it('does not rebuild after a fatal error once unmounted', async () => {
    const { unmount } = render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)
    await waitFor(() => expect(fake.FakeHls.instances).toHaveLength(1))

    vi.useFakeTimers()
    try {
      fake.FakeHls.instances[0]!.emit(fake.FakeHls.Events.ERROR, {
        type: fake.FakeHls.ErrorTypes.NETWORK_ERROR,
        fatal: true,
      })
      unmount()
      vi.advanceTimersByTime(2000)
    } finally {
      vi.useRealTimers()
    }

    expect(fake.FakeHls.instances).toHaveLength(1)
  })

  it('falls back to HLS once when WebRTC cannot connect', async () => {
    class FakePeerConnection {
      addTransceiver = vi.fn<() => void>()
    }
    vi.stubGlobal('RTCPeerConnection', FakePeerConnection)
    vi.mocked(negotiateWhep).mockRejectedValue(new Error('blocked'))
    const onProtocolChange = vi.fn<(protocol: string | null) => void>()

    render(<VideoPlayer hlsUrl={HLS_URL} whepUrl={WHEP_URL} mode="auto" onProtocolChange={onProtocolChange} />)

    await waitFor(() => expect(fake.FakeHls.instances).toHaveLength(1))
    expect(closeWhepSession).toHaveBeenCalledOnce()
    expect(fake.FakeHls.instances[0]!.attachMedia).toHaveBeenCalledOnce()
    expect(onProtocolChange.mock.calls).toEqual([[null], ['hls']])
  })
})

describe('video player unmounted before hls.js has loaded', () => {
  // Time for a pending import('hls.js') and everything chained on it to run.
  async function settle() {
    await vi.dynamicImportSettled()
    await new Promise(resolve => setTimeout(resolve, 0))
  }

  it('leaves no live hls.js instance behind', async () => {
    const { unmount } = render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)
    unmount()
    await settle()

    expect(liveInstances()).toEqual([])
  })

  it('does not point the removed video element at the stream', async () => {
    fake.FakeHls.supported = false
    const { container, unmount } = render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)
    const video = container.querySelector('video')
    unmount()
    await settle()

    expect(video).not.toHaveAttribute('src')
  })
})

describe('video player when hls.js cannot be loaded', () => {
  afterEach(() => {
    vi.doMock('hls.js', () => ({ default: fake.FakeHls }))
  })

  it('logs the failure instead of throwing', async () => {
    const failure = new Error('chunk not found')
    vi.doMock('hls.js', () => {
      throw failure
    })

    render(<VideoPlayer hlsUrl={HLS_URL} mode="compat" />)

    await waitFor(() => expect(logger.error).toHaveBeenCalledOnce())
    expect(logger.error).toHaveBeenCalledWith('hls.js failed to load', expect.objectContaining({ hlsUrl: HLS_URL }))
    expect(fake.FakeHls.instances).toHaveLength(0)
  })
})
