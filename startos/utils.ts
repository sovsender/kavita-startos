import { utils } from '@start9labs/start-sdk'
import { readdir, readFile } from 'fs/promises'
import { join } from 'path'
import { i18n } from './i18n'
import { sdk } from './sdk'

export const uiPort = 5000
export const uiHostId = 'main'
export const uiInterfaceId = 'ui'
export const localUrl = `http://127.0.0.1:${uiPort}`
export const adminUsername = 'admin'
// Name of the auth key the package creates for itself, separate from the user's own keys.
export const startosKeyName = 'StartOS'

// One line of an action's result.
export const textField = (name: string, value: string, masked = false) => ({
  type: 'single' as const,
  name,
  description: null,
  value,
  masked,
  copyable: true,
  qr: false,
  launchable: false,
})

// Each shared volume a user grants Kavita appears here, by name.
export const sharedVolumePath = (name: string) => `/mnt/volumes/${name}`

export const kavitaMounts = () =>
  sdk.Mounts.of().mountVolume({
    volume: sdk.volumes.config,
    subpath: null,
    mountpoint: '/kavita/config',
    readonly: false,
  })

export const newPassword = () =>
  utils.getDefaultString({ charset: 'a-z,A-Z,0-9', len: 32 })

export async function waitForKavita() {
  const deadline = Date.now() + 600_000
  while (!(await fetch(`${localUrl}/api/health`).catch(() => null))?.ok) {
    if (Date.now() > deadline) throw new Error('Kavita did not start')
    await new Promise((r) => setTimeout(r, 2000))
  }
}

export async function api(
  path: string,
  { token, body }: { token?: string; body?: object } = {},
) {
  const res = await fetch(`${localUrl}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body && JSON.stringify(body),
  })
  if (!res.ok) {
    throw new Error(
      `Kavita request ${path.split('?')[0]} failed: ${res.status}`,
    )
  }
  return res
}

export type KavitaUser = {
  username: string
  email: string
  token: string
  authKeys: { name: string; key: string }[]
}

export const loginWithKey = async (apiKey: string): Promise<KavitaUser> =>
  (
    await api('/api/account/login', {
      body: { username: '', password: '', apiKey },
    })
  ).json()

// Kavita writes the reset link to its log whether or not email is set up.
async function latestResetToken() {
  const dir = sdk.volumes.config.subpath('logs')
  const files = (await readdir(dir)).filter((f) => /^kavita.*\.log$/.test(f))
  let token: string | null = null
  for (const file of files.sort()) {
    const log = await readFile(join(dir, file), 'utf-8')
    for (const [, link] of log.matchAll(
      /\[Forgot Password\]: Email Link for .*?: (https?:\/\/\S+)/g,
    )) {
      token = new URL(link).searchParams.get('token') ?? token
    }
  }
  return token
}

export async function applyPassword(authKey: string, password: string) {
  await waitForKavita()
  // The email may have been changed in Kavita; the key finds the current one.
  const email = await loginWithKey(authKey).then(
    (u) => u.email,
    () => adminUsername,
  )
  const previous = await latestResetToken()
  await api(`/api/account/forgot-password?email=${encodeURIComponent(email)}`, {
    body: {},
  })
  let token = await latestResetToken()
  for (let i = 0; i < 30 && token === previous; i++) {
    await new Promise((r) => setTimeout(r, 1000))
    token = await latestResetToken()
  }
  if (!token || token === previous) {
    throw new Error(i18n('Kavita did not issue a password reset link'))
  }
  await api('/api/account/confirm-password-reset', {
    body: { email, token, password },
  })
}
