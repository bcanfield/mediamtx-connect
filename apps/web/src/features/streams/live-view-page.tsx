import type { StreamsState } from '@connect/contract'
import { useQueries } from '@tanstack/react-query'
import { useMemo } from 'react'
import { PageLayout } from '@/components/page-layout'
import { advertisesOnlyLoopback } from '@/lib/playback'
import { publishHost, publishTargets } from '@/lib/publish'
import { toIceServers } from '@/lib/whep'
import { orpc } from '@/orpc'
import { LiveStreamsView } from './live-streams-view'
import {
  PlaybackUrlBanner,
  ServerUnreachablePanel,
  StreamsLoadFailedPanel,
  WebrtcHostBanner,
  ZeroStreamsPanel,
} from './live-view-states'

function isConnectedState(state: StreamsState | undefined): state is Extract<StreamsState, { status: 'connected' }> {
  return state?.status === 'connected'
}

export function LiveViewPage() {
  // MediaMTX's WebRTC address and ICE servers come from the global conf rather
  // than from streams.list: they're server-wide, the contract already carries
  // them here, and WHEP needs no per-stream surface of its own.
  const [streamsQuery, globalQuery] = useQueries({
    queries: [orpc.streams.list.queryOptions(), orpc.config.mediamtx.getGlobal.queryOptions()],
  })
  const state = streamsQuery.data
  // Not `isError`: the header polls this query, and with nothing cached each
  // refetch goes back to pending for the length of its retries.
  const streamsFailed = state === undefined && streamsQuery.failureCount > 0

  const connected = isConnectedState(state) ? state : null
  const remoteMediaMtxUrl = connected?.remoteMediaMtxUrl ?? null
  const hasStreams = (connected?.streams.length ?? 0) > 0

  // A stream published over any protocol can be read over WebRTC, but only if
  // the server actually serves it — `webrtc: false` means HLS is the only path.
  const webrtcAddress = globalQuery.data?.webrtc === false ? undefined : globalQuery.data?.webrtcAddress
  // Nothing to fix when the server serves no WebRTC at all, so this rides the
  // same resolved address the players do.
  const loopbackWebrtcHosts =
    Boolean(webrtcAddress) && advertisesOnlyLoopback(globalQuery.data?.webrtcAdditionalHosts, window.location.hostname)
  // Stable identity: the player's effect keys on this, and a fresh array every
  // render would renegotiate WHEP on every poll.
  const iceServers = useMemo(
    () => toIceServers(globalQuery.data?.webrtcICEServers2),
    [globalQuery.data?.webrtcICEServers2],
  )

  const host = publishHost(remoteMediaMtxUrl)
  const targets = useMemo(() => publishTargets(host, globalQuery.data), [host, globalQuery.data])

  return (
    <PageLayout>
      {streamsFailed && <StreamsLoadFailedPanel onRetry={streamsQuery.refetch} />}

      {state?.status === 'connection-error' && (
        <ServerUnreachablePanel
          mediaMtxUrl={state.mediaMtxUrl}
          mediaMtxApiPort={state.mediaMtxApiPort}
          onRetry={streamsQuery.refetch}
        />
      )}

      {connected && !hasStreams && <ZeroStreamsPanel targets={targets} />}

      {connected && hasStreams && (
        <>
          {!remoteMediaMtxUrl && <PlaybackUrlBanner />}
          {loopbackWebrtcHosts && <WebrtcHostBanner />}
          <LiveStreamsView
            streams={connected.streams}
            hlsAddress={connected.hlsAddress}
            webrtcAddress={webrtcAddress}
            iceServers={iceServers}
            remoteMediaMtxUrl={remoteMediaMtxUrl ?? ''}
            publishTargets={targets}
            playDisabled={!remoteMediaMtxUrl}
          />
        </>
      )}
    </PageLayout>
  )
}
