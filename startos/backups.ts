import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.ofVolumes('startos').addVolume('config', {
    // Rebuilt by Kavita as needed.
    options: { delete: true, exclude: ['/cache/', '/cache-long/', '/temp/'] },
  }),
)
