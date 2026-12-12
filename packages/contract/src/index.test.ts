import { describe, expect, it } from 'vitest'
import { isValidPathSource } from './index'

describe('isValidPathSource', () => {
  // Every prefix MediaMTX's internal/conf/path.go switches on, v1.20.0 to v1.22.1.
  it.each([
    'rtsp://cam.lan:554/live',
    'rtsps://cam.lan:322/live',
    'rtsp+http://cam.lan:80/live',
    'rtsps+http://cam.lan:443/live',
    'rtsp+ws://cam.lan:80/live',
    'rtsps+ws://cam.lan:443/live',
    'rtmp://cam.lan/live',
    'rtmps://cam.lan/live',
    'hls://cam.lan/live/index.m3u8',
    'hlss://cam.lan/live/index.m3u8',
    'http://cam.lan/live/index.m3u8',
    'https://cam.lan/live/index.m3u8',
    'udp://238.0.0.1:1234',
    'udp+mpegts://238.0.0.1:1234',
    'unix+mpegts:///tmp/stream.sock',
    'udp+rtp://238.0.0.1:1234',
    'unix+rtp:///tmp/stream.sock',
    'srt://cam.lan:8890?streamid=read:live',
    'moqt://relay.lan:4443/live',
    'whep://cam.lan:8889/live/whep',
    'wheps://cam.lan:8889/live/whep',
  ])('accepts %s', source => {
    expect(isValidPathSource(source)).toBe(true)
  })

  it.each(['publisher', 'redirect', 'rpiCamera'])('accepts the keyword %s', source => {
    expect(isValidPathSource(source)).toBe(true)
  })

  it.each(['rtsp:/cam.lan/live', 'rtp://cam.lan:1234', 'cam.lan:554/live', 'Publisher', ''])('rejects %j', source => {
    expect(isValidPathSource(source)).toBe(false)
  })
})
