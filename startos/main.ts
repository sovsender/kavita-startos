import { store } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { applyPassword, kavitaMounts, localUrl } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Kavita!'))

  const sources = (await store.read((s) => s.bookSources).const(effects)) ?? []
  // Reading only the password reactively: clearing passwordPending below must
  // not restart the service again.
  const password = await store.read((s) => s.adminPassword).const(effects)
  const stored = await store.read().once()

  let mounts = kavitaMounts()
  if (sources.includes('filebrowser')) {
    mounts = mounts.mountDependency({
      dependencyId: 'filebrowser',
      volumeId: 'data',
      subpath: null,
      mountpoint: '/mnt/filebrowser',
      readonly: true,
    })
  }
  if (sources.includes('nextcloud')) {
    mounts = mounts.mountDependency({
      dependencyId: 'nextcloud',
      volumeId: 'nextcloud',
      subpath: 'data',
      mountpoint: '/mnt/nextcloud/data',
      readonly: true,
    })
  }

  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'kavita' },
    mounts,
    'kavita-sub',
  )

  const daemons = sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer,
    exec: { command: sdk.useEntrypoint() },
    ready: {
      display: i18n('Web Interface'),
      gracePeriod: 60_000,
      fn: () =>
        sdk.healthCheck.checkWebUrl(effects, `${localUrl}/api/health`, {
          successMessage: i18n('The web interface is ready'),
          errorMessage: i18n('The web interface is not ready'),
        }),
    },
    requires: [],
  })

  const authKey = stored?.authKey
  if (!stored?.passwordPending || !password || !authKey) return daemons

  return daemons.addOneshot('apply-password', {
    subcontainer,
    exec: {
      fn: async () => {
        await applyPassword(authKey, password)
        await store.merge(effects, { passwordPending: false })
        return null
      },
    },
    requires: ['primary'],
  })
})
