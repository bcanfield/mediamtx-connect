import type { AppConfig } from '@connect/contract'
import { existsSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'

// The path under `baseDir`, or null when the segments resolve to the base
// itself or anywhere outside it. MediaMTX path names never hold `.` or `..`
// segments, so a name this rejects is no stream at all.
export function safeJoin(baseDir: string, ...segments: string[]): string | null {
  const resolved = path.resolve(baseDir, ...segments)
  return resolved.startsWith(path.resolve(baseDir) + path.sep) ? resolved : null
}

// What MediaMTX writes for each `recordFormat`: fmp4 → .mp4, mpegts → .ts.
export function isRecordingSegment(fileName: string): boolean {
  return !fileName.startsWith('.') && ['.mp4', '.ts'].includes(path.extname(fileName))
}

export interface StreamSummary {
  count: number
  latestMtime: Date | null
}

// Every directory under `baseDir`, at any depth, that directly holds a file
// `holds` accepts, named by its `/`-joined path below `baseDir`. With the
// default recordPath that is the MediaMTX path name, and a nested path
// (`cam/front`) lands in nested directories. `cam` and `cam/front` can both be
// paths, so a stream directory is still walked for streams below it.
export function streamDirectories(baseDir: string, holds: (fileName: string) => boolean): string[] {
  const found: string[] = []
  const walk = (relative: string) => {
    const entries = readdirSync(path.join(baseDir, relative), { withFileTypes: true })
    if (relative && entries.some(entry => !entry.isDirectory() && holds(entry.name))) found.push(relative)
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith('.')) walk(relative ? `${relative}/${entry.name}` : entry.name)
    }
  }
  walk('')
  return found
}

export function summarizeStreamRecordings(directoryPath: string): Record<string, StreamSummary> {
  const summary: Record<string, StreamSummary> = {}

  for (const stream of streamDirectories(directoryPath, isRecordingSegment)) {
    const dirPath = path.join(directoryPath, stream)
    // Same segment rule as listStreamRecordingFiles, or the index count and
    // the stream page's total disagree.
    const files = readdirSync(dirPath).filter(isRecordingSegment)
    let latestMtime: Date | null = null
    for (const file of files) {
      const stat = statSync(path.join(dirPath, file))
      if (!latestMtime || stat.mtime > latestMtime) latestMtime = stat.mtime
    }
    summary[stream] = { count: files.length, latestMtime }
  }

  return summary
}

export function listStreamRecordingFiles(recordingsDirectory: string, streamName: string): string[] {
  return readdirSync(path.join(recordingsDirectory, streamName))
    .filter(isRecordingSegment)
    .sort((one, two) => (one > two ? -1 : 1))
}

// URL for a recording's sibling PNG, or null when it hasn't been generated.
export function screenshotUrlFor(config: AppConfig, streamName: string, recordingFileName: string): string | null {
  const pngName = `${path.parse(recordingFileName).name}.png`
  const pngPath = path.join(config.screenshotsDirectory, streamName, pngName)
  return existsSync(pngPath)
    ? `/media/screenshots/${encodeURIComponent(streamName)}/${encodeURIComponent(pngName)}`
    : null
}

// The file `/media/screenshots/{stream}/latest` serves, or null when a stream
// has no snapshot at all. live.png is the periodic capture of the running
// stream; streams that are offline (or predate the capture job) fall back to
// their newest recording thumbnail, whose %Y-%m-%d_%H-%M-%S name sorts
// chronologically. Resolved here rather than at each caller so the route, the
// URL helper and the card's snapshot age can't disagree about which file is
// "latest".
export function latestScreenshotPathFor(config: AppConfig, streamName: string): string | null {
  const dir = path.join(config.screenshotsDirectory, streamName)
  if (!existsSync(dir)) return null

  const live = path.join(dir, 'live.png')
  if (existsSync(live)) return live

  const latest = readdirSync(dir)
    .filter(f => f.endsWith('.png'))
    .sort()
    .at(-1)
  return latest ? path.join(dir, latest) : null
}

export function latestScreenshotUrlFor(config: AppConfig, streamName: string): string | null {
  return latestScreenshotPathFor(config, streamName)
    ? `/media/screenshots/${encodeURIComponent(streamName)}/latest`
    : null
}

// When the snapshot a card would show was captured, or null when there is none.
export function latestScreenshotMtimeFor(config: AppConfig, streamName: string): Date | null {
  const filePath = latestScreenshotPathFor(config, streamName)
  return filePath ? statSync(filePath).mtime : null
}
