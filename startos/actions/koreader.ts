import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { api, loginWithKey, uiHostId, uiInterfaceId, uiPort } from '../utils'

const field = (name: string, value: string, masked: boolean) => ({
  type: 'single' as const,
  name,
  description: null,
  value,
  masked,
  copyable: true,
  qr: false,
  launchable: false,
})

export const koreader = sdk.Action.withoutInput(
  'koreader',
  async () => ({
    name: i18n('Connect KOReader'),
    description: i18n(
      "Show the administrator's catalog and progress sync addresses for KOReader.",
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const authKey = await store.read((s) => s.authKey).once()
    const user = await loginWithKey(authKey!).catch(() => null)
    if (!user) {
      throw new Error(
        i18n(
          'Kavita is not ready, or the StartOS auth key was removed. In Kavita, copy your key from User Settings.',
        ),
      )
    }
    const keys: { name: string; key: string }[] = await (
      await api('/api/account/auth-keys', { token: user.token })
    ).json()
    const key = keys.find((k) => k.name === 'opds')?.key
    if (!key) {
      throw new Error(i18n('This account has no OPDS auth key'))
    }

    const addresses =
      (await sdk.host
        .getOwn(effects, uiHostId, (h) =>
          h?.bindings[uiPort]?.interfaces[uiInterfaceId]?.addressInfo.nonLocal
            .filter({ kind: ['ipv4', 'mdns', 'domain'] })
            .format(),
        )
        .once()) ?? []
    // E-readers often cannot resolve .local names or trust the server's
    // certificate, so list plain http IP addresses first.
    const rank = (url: string) =>
      (url.startsWith('http:') ? 0 : 2) + (url.includes('.local') ? 1 : 0)

    return {
      version: '1',
      title: i18n('Connect KOReader'),
      message: i18n(
        'Pick an address your reader can reach. Sign in to progress sync with the username, and the auth key as the password. These contain your auth key: keep them private.',
      ),
      result: {
        type: 'group',
        value: [
          field(i18n('Username'), user.username, false),
          field(i18n('Auth key'), key, true),
          ...[...addresses]
            .sort((a, b) => rank(a) - rank(b))
            .map((url) => {
              const base = url.replace(/\/+$/, '')
              return {
                type: 'group' as const,
                name: base,
                description: null,
                value: [
                  field(i18n('OPDS catalog'), `${base}/api/opds/${key}`, true),
                  field(
                    i18n('Progress sync server'),
                    `${base}/api/koreader/${key}`,
                    true,
                  ),
                ],
              }
            }),
        ],
      },
    }
  },
)
