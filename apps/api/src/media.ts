import type { HttpBindings } from '@hono/node-server'
import { createReadStream, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { Readable } from 'node:stream'
import { Hono } from 'hono'
import { getAppConfig } from './config-store'
import { logger } from './logger'
import { mediaMtxApi, MediaMtxError, mediaMtxPlayback } from './mediamtx'
import { latestScreenshotPathFor, safeJoin } from './recordings-fs'

// Binary/streaming endpoints — screenshots and recordings. JSON lives in the
// oRPC router; files live here.
export const media = new Hono<{ Bindings: HttpBindings }>()

const recordingContentTypes: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.ts': 'video/mp2t',
}

function streamResponse(
  filePath: string,
  headers: Record<string, string>,
  status = 200,
  opts?: { start: number; end: number },
) {
  const nodeStream = opts ? createReadStream(filePath, opts) : createReadStream(filePath)
  return new Response(Readable.toWeb(nodeStream) as ReadableStream, { status, headers })
}

media.get('/screenshots/:streamName/latest', async c => {
  const config = await getAppConfig()
  const streamName = c.req.param('streamName')
  // Only for its verdict: the resolver joins the name itself, and a `..` in it
  // would walk out of the screenshots directory.
  if (!safeJoin(config.screenshotsDirectory, streamName))
    return c.text('Screenshot not found', 404, { 'Cache-Control': 'no-store' })

  const filePath = latestScreenshotPathFor(config, streamName)
  if (!filePath) return c.text('Screenshot not found', 404, { 'Cache-Control': 'no-store' })

  return streamResponse(filePath, {
    'Content-Type': 'image/png',
    'Cache-Control': 'no-store',
  })
})

media.get('/screenshots/:streamName/:file', async c => {
  const config = await getAppConfig()
  const filePath = safeJoin(config.screenshotsDirectory, c.req.param('streamName'), c.req.param('file'))
  if (!filePath || !filePath.endsWith('.png') || !existsSync(filePath))
    return c.text('Screenshot not found', 404, { 'Cache-Control': 'no-store' })

  return streamResponse(filePath, {
    'Content-Type': 'image/png',
    'Cache-Control': 'no-store',
  })
})

media.get('/recordings/:streamName/:file', async c => {
  const config = await getAppConfig()
  const filePath = safeJoin(config.recordingsDirectory, c.req.param('streamName'), c.req.param('file'))
  if (!filePath || !existsSync(filePath)) return c.text('Recording not found', 404)

  let size: number
  try {
    size = statSync(filePath).size
  } catch (error) {
    logger.error({ err: error }, `Failed to stat recording ${filePath}`)
    return c.text('Recording not found', 404)
  }

  const headers: Record<string, string> = {
    'Content-Type': recordingContentTypes[path.extname(filePath)] ?? 'application/octet-stream',
    'Accept-Ranges': 'bytes',
  }
  if (c.req.query('download') !== undefined)
    headers['Content-Disposition'] = `attachment; filename="${c.req.param('file')}"`

  const range = c.req.header('Range')
  const match = range ? /^bytes=(\d*)-(\d*)$/.exec(range) : null
  const rangeStart = match?.[1] ?? ''
  const rangeEnd = match?.[2] ?? ''
  if (rangeStart || rangeEnd) {
    const start = rangeStart ? Number.parseInt(rangeStart, 10) : Math.max(0, size - Number.parseInt(rangeEnd, 10))
    const end = rangeStart && rangeEnd ? Math.min(Number.parseInt(rangeEnd, 10), size - 1) : size - 1
    if (start >= size || start > end)
      return c.text('Range not satisfiable', 416, { 'Content-Range': `bytes */${size}` })

    return streamResponse(
      filePath,
      {
        ...headers,
        'Content-Range': `bytes ${start}-${end}/${size}`,
        'Content-Length': String(end - start + 1),
      },
      206,
      { start, end },
    )
  }

  return streamResponse(filePath, { ...headers, 'Content-Length': String(size) })
})

// RFC 3339 with an explicit offset: what MediaMTX's /get parses `start` as.
const RFC3339 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i

// A recorded time range off MediaMTX's playback server, stitched into one file:
// fMP4 for the timeline player, plain MP4 for clip downloads. Proxied rather
// than linked: the compose stack doesn't publish 9996, a direct request would
// be cross-origin, and playback credentials stay server-side. fMP4 is uncapped
// (a span can be hours long) and streamed, never buffered. MP4 is capped at an
// hour because MediaMTX indexes the whole range in memory before the first
// byte, and the browser buffers the whole clip to save it.
media.get('/playback/get', async c => {
  const path = c.req.query('path')
  const start = c.req.query('start')
  const duration = Number(c.req.query('duration'))
  const format = c.req.query('format') ?? 'fmp4'
  if (
    !path ||
    !start ||
    !RFC3339.test(start) ||
    Number.isNaN(Date.parse(start)) ||
    !Number.isFinite(duration) ||
    duration <= 0
  )
    return c.text('Expected path, an RFC 3339 start and a positive duration', 400)
  if (format !== 'fmp4' && format !== 'mp4') return c.text('Expected format fmp4 or mp4', 400)
  if (format === 'mp4' && duration > 3600) return c.text('An MP4 clip can be at most 3600 seconds long', 400)

  const config = await getAppConfig()
  // A client that cancels while MediaMTX is still preparing the file aborts the
  // upstream request. Only until it answers: after that a closed client cancels
  // the body by itself, and aborting the fetch too would error the stream.
  const preparing = new AbortController()
  const cancel = () => preparing.abort()
  c.req.raw.signal.addEventListener('abort', cancel)
  try {
    const global = await mediaMtxApi(config).configGlobalGet()
    const upstream = await mediaMtxPlayback(config, global.playbackAddress).get({
      path,
      start,
      duration,
      format,
      signal: preparing.signal,
    })
    c.req.raw.signal.removeEventListener('abort', cancel)
    const reader = upstream.body!.getReader()
    const body = new ReadableStream<Uint8Array>(
      {
        async pull(controller) {
          const chunk = await reader.read().catch((error: unknown) => {
            // MediaMTX cut the stream off. Erroring this stream makes node-server
            // print the error raw, and closing it would pass a truncated file off
            // as whole, so drop the connection instead. Its close cancels this stream.
            logger.error({ err: error, path }, 'Recording playback stream was cut off')
            c.env.outgoing.destroy()
          })
          if (!chunk) return
          if (chunk.done) controller.close()
          else controller.enqueue(chunk.value)
        },
        cancel: reason => reader.cancel(reason),
      },
      { highWaterMark: 0 },
    )
    return new Response(body, { headers: { 'Content-Type': 'video/mp4' } })
  } catch (error) {
    if (error instanceof MediaMtxError && error.status === 404) return c.text('Recording not found', 404)
    if (!c.req.raw.signal.aborted) logger.error({ err: error, path }, 'Failed to proxy recording playback')
    return c.text("Could not reach MediaMTX's playback server", 502)
  }
})
