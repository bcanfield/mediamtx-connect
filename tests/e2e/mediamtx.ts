import type { APIRequestContext, APIResponse } from '@playwright/test'
import { expect } from '@playwright/test'

export const API = 'http://localhost:9997/v3'

// MediaMTX restarts its API listener on every config write, so a pooled
// socket can die mid-request (see publish-urls.spec.ts). Retrying gets a fresh
// one and rides out the moment the listener is down, so every call through
// here has to be safe to repeat. `done` says which statuses count as success.
export async function mediamtx(
  send: () => Promise<APIResponse>,
  done: (response: APIResponse) => boolean = response => response.ok(),
): Promise<APIResponse> {
  let response: APIResponse | undefined
  await expect
    .poll(async () => {
      try {
        response = await send()
        return done(response)
      } catch {
        return false
      }
    })
    .toBe(true)
  return response!
}

// `replace` creates the entry or overwrites it, so a retry after an add that
// landed but lost its response doesn't come back "already exists".
export function putPath(request: APIRequestContext, name: string, data: Record<string, unknown>) {
  return mediamtx(() => request.post(`${API}/config/paths/replace/${name}`, { data }))
}

// A retry after a delete that landed sees 404, which is the same outcome.
export function deletePath(request: APIRequestContext, name: string) {
  return mediamtx(
    () => request.delete(`${API}/config/paths/delete/${name}`),
    response => response.ok() || response.status() === 404,
  )
}

export function patchDefaults(request: APIRequestContext, data: Record<string, unknown>) {
  return mediamtx(() => request.patch(`${API}/config/pathdefaults/patch`, { data }))
}

export async function getJson(request: APIRequestContext, path: string) {
  return (await mediamtx(() => request.get(`${API}${path}`))).json()
}
