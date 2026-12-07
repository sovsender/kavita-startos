import { store } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  applyPassword,
  kavitaMounts,
  localUrl,
  sharedVolumePath,
} from './utils'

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

  // Granting, revoking, renaming or changing a shared volume re-runs main.
  const granted = await sdk.getSharedVolumes(effects).const()
  const available: string[] = []
  const unavailable: string[] = []
  for (const { id, name, readonly } of granted) {
    const outcome = await subcontainer.tryMountSharedVolume({
      id,
      mountpoint: sharedVolumePath(name),
      readonly,
    })
    ;(outcome.kind === 'mounted' ? available : unavailable).push(name)
  }

  const daemons = sdk.Daemons.of(effects)
    .addHealthCheck('shared-volumes', () =>
      granted.length
        ? {
            ready: {
              display: i18n('Shared Volumes'),
              gracePeriod: 0,
              trigger: sdk.trigger.onceTrigger,
              fn: () =>
                unavailable.length
                  ? {
                      result: 'failure' as const,
                      message: i18n('Not available: ${names}', {
                        names: unavailable.join(', '),
                      }),
                    }
                  : {
                      result: 'success' as const,
                      message: i18n('Available under /mnt/volumes: ${names}', {
                        names: available.join(', '),
                      }),
                    },
            },
            requires: [],
          }
        : null,
    )
    .addDaemon('primary', {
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
