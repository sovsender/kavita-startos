import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.1.4:1',
  releaseNotes: {
    en_US:
      'Kavita can read books from StartOS shared volumes. Give Kavita access to a volume in StartOS and it appears under /mnt/volumes, by name, ready to add as a library. Requires StartOS 0.4.3 or later.',
    es_ES:
      'Kavita puede leer libros de los volúmenes compartidos de StartOS. Dale acceso a Kavita a un volumen en StartOS y aparecerá en /mnt/volumes, con su nombre, listo para añadirlo como biblioteca. Requiere StartOS 0.4.3 o posterior.',
    de_DE:
      'Kavita kann Bücher von geteilten StartOS-Volumes lesen. Geben Sie Kavita in StartOS Zugriff auf ein Volume, dann erscheint es unter /mnt/volumes mit seinem Namen und kann als Bibliothek hinzugefügt werden. Erfordert StartOS 0.4.3 oder neuer.',
    pl_PL:
      'Kavita może czytać książki z woluminów współdzielonych StartOS. Przyznaj Kavita dostęp do woluminu w StartOS, a pojawi się on w /mnt/volumes pod swoją nazwą, gotowy do dodania jako biblioteka. Wymaga StartOS 0.4.3 lub nowszego.',
    fr_FR:
      'Kavita peut lire des livres depuis les volumes partagés de StartOS. Donnez à Kavita l’accès à un volume dans StartOS et il apparaît sous /mnt/volumes, sous son nom, prêt à être ajouté comme bibliothèque. Nécessite StartOS 0.4.3 ou ultérieur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
