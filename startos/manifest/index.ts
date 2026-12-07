import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'kavita',
  title: 'Kavita',
  license: 'GPL-3.0',
  packageRepo: 'https://github.com/sovsender/kavita-startos',
  upstreamRepo: 'https://github.com/Kareadita/Kavita',
  marketingUrl: 'https://www.kavitareader.com',
  donationUrl: 'https://opencollective.com/kavita',
  description: { short, long },
  volumes: ['startos', 'config'],
  sharedVolumes: true,
  images: {
    kavita: {
      source: { dockerTag: 'jvmilazz0/kavita:0.9.1' },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
