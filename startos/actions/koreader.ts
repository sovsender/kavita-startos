import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import {
  api,
  loginWithKey,
  textField,
  uiHostId,
  uiInterfaceId,
  uiPort,
} from '../utils'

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
    const user = authKey ? await loginWithKey(authKey).catch(() => null) : null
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
        'Pick an address your reader can reach. To type a URL into KOReader, enter the address, then the path, then the auth key. Or copy the full URL. Sign in to progress sync with the username, and the auth key as the password. Keep the auth key private.',
      ),
      result: {
        type: 'group',
        value: [
          textField(i18n('Username'), user.username),
          textField(i18n('Auth key'), key, true),
          ...[...addresses]
            .sort((a, b) => rank(a) - rank(b))
            .map((url) => {
              const base = url.replace(/\/+$/, '')
              return {
                type: 'group' as const,
                name: base,
                description: null,
                value: [
                  textField(i18n('Address'), base),
                  textField(i18n('OPDS path'), '/api/opds/'),
                  textField(i18n('Progress sync path'), '/api/koreader/'),
                  textField(
                    i18n('OPDS catalog'),
                    `${base}/api/opds/${key}`,
                    true,
                  ),
                  textField(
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
