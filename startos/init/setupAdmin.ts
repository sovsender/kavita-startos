import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import {
  adminUsername,
  api,
  kavitaMounts,
  KavitaUser,
  newPassword,
  startosKeyName,
  waitForKavita,
} from '../utils'

// Kavita gives the admin account to whoever registers first, so claim it before
// the interface is exported.
async function createAdmin(effects: Parameters<typeof store.merge>[0]) {
  await waitForKavita()
  if (await (await api('/api/admin/exists')).json()) {
    throw new Error('Kavita already has an administrator unknown to StartOS')
  }
  const admin: KavitaUser = await (
    await api('/api/account/register', {
      body: { username: adminUsername, password: newPassword(), email: '' },
    })
  ).json()
  const { token } = admin
  const key: { key: string } = await (
    await api('/api/account/create-auth-key', {
      token,
      body: { name: startosKeyName, keyLength: 32, expiresUtc: null },
    })
  ).json()
  // Kavita sends usage statistics unless told not to.
  const settings = await (await api('/api/settings', { token })).json()
  await api('/api/settings', {
    token,
    body: { ...settings, allowStatCollection: false },
  })
  await store.merge(effects, { authKey: key.key })
}

export const setupAdmin = sdk.setupOnInit(async (effects, _kind, progress) => {
  if (await store.read((s) => s.authKey).once()) return

  const phase = progress.addPhase(i18n('Creating the Kavita administrator'))
  phase.start()
  const daemons = await sdk.Daemons.of(effects)
    .addDaemon('setup', {
      subcontainer: sdk.SubContainer.of(
        effects,
        { imageId: 'kavita' },
        kavitaMounts(),
        'kavita-setup',
      ),
      exec: { command: sdk.useEntrypoint() },
      ready: {
        display: null,
        fn: () => ({ result: 'success', message: null }),
      },
      requires: [],
    })
    .build()
  try {
    await createAdmin(effects)
  } finally {
    await daemons.term()
  }
  phase.complete()
})
