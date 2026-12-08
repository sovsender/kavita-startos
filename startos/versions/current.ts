import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.1.4:1',
  releaseNotes: {
    en_US:
      'Kavita can read books from StartOS shared volumes. Give Kavita access to a volume in StartOS and it appears under /mnt/volumes, by name, ready to add as a library. Requires StartOS 0.4.3 or later. Connect KOReader now shows the address, paths and auth key as short separate lines, so they are easier to type on a reader.',
    es_ES:
      'Kavita puede leer libros de los volúmenes compartidos de StartOS. Dale acceso a Kavita a un volumen en StartOS y aparecerá en /mnt/volumes, con su nombre, listo para añadirlo como biblioteca. Requiere StartOS 0.4.3 o posterior. Conectar KOReader ahora muestra la dirección, las rutas y la clave de autenticación en líneas cortas separadas, para escribirlas más fácilmente en el lector.',
    de_DE:
      'Kavita kann Bücher von geteilten StartOS-Volumes lesen. Geben Sie Kavita in StartOS Zugriff auf ein Volume, dann erscheint es unter /mnt/volumes mit seinem Namen und kann als Bibliothek hinzugefügt werden. Erfordert StartOS 0.4.3 oder neuer. KOReader verbinden zeigt Adresse, Pfade und Authentifizierungsschlüssel jetzt als kurze, getrennte Zeilen an, damit sie sich am Lesegerät leichter eintippen lassen.',
    pl_PL:
      'Kavita może czytać książki z woluminów współdzielonych StartOS. Przyznaj Kavita dostęp do woluminu w StartOS, a pojawi się on w /mnt/volumes pod swoją nazwą, gotowy do dodania jako biblioteka. Wymaga StartOS 0.4.3 lub nowszego. Połącz KOReader pokazuje teraz adres, ścieżki i klucz uwierzytelniania w krótkich, osobnych wierszach, aby łatwiej wpisać je na czytniku.',
    fr_FR:
      'Kavita peut lire des livres depuis les volumes partagés de StartOS. Donnez à Kavita l’accès à un volume dans StartOS et il apparaît sous /mnt/volumes, sous son nom, prêt à être ajouté comme bibliothèque. Nécessite StartOS 0.4.3 ou ultérieur. Connecter KOReader affiche désormais l’adresse, les chemins et la clé d’authentification sur des lignes courtes et séparées, plus faciles à saisir sur la liseuse.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
