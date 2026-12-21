import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.2:0',
  releaseNotes: {
    en_US:
      'Updates Kavita to 0.9.2, which fixes more than 30 security issues. New: Kobo Sync, which puts your Kavita books on a Kobo with reading progress and annotations kept in step, much faster library scans, and continuous scrolling in the PDF reader. Everyone is signed out of Kavita once after the update. Resetting a password, including with Set Admin Password, now signs that account out of its other browser sessions; e-readers connected with an auth key stay connected.',
    es_ES:
      'Actualiza Kavita a la versión 0.9.2, que corrige más de 30 problemas de seguridad. Novedades: Kobo Sync, que lleva tus libros de Kavita a un Kobo y mantiene sincronizados el progreso de lectura y las anotaciones, escaneos de biblioteca mucho más rápidos y desplazamiento continuo en el lector de PDF. Tras la actualización, todos los usuarios cierran sesión en Kavita una vez. Restablecer una contraseña, también con Definir contraseña de administrador, cierra ahora las demás sesiones de esa cuenta en el navegador; los lectores conectados con una clave de autenticación siguen conectados.',
    de_DE:
      'Aktualisiert Kavita auf 0.9.2, das mehr als 30 Sicherheitsprobleme behebt. Neu: Kobo Sync, das Ihre Kavita-Bücher auf einen Kobo bringt und Lesefortschritt und Anmerkungen abgleicht, deutlich schnellere Bibliotheksscans und durchgehendes Scrollen im PDF-Reader. Nach dem Update werden alle einmal von Kavita abgemeldet. Das Zurücksetzen eines Passworts, auch mit Admin-Passwort festlegen, meldet dieses Konto jetzt in seinen anderen Browsersitzungen ab; mit einem Authentifizierungsschlüssel verbundene E-Reader bleiben verbunden.',
    pl_PL:
      'Aktualizuje Kavita do wersji 0.9.2, która usuwa ponad 30 problemów z bezpieczeństwem. Nowości: Kobo Sync, który przenosi książki z Kavita na czytnik Kobo i synchronizuje postęp czytania oraz adnotacje, znacznie szybsze skanowanie bibliotek i ciągłe przewijanie w czytniku PDF. Po aktualizacji wszyscy zostaną raz wylogowani z Kavita. Zresetowanie hasła, także przez Ustaw hasło administratora, wylogowuje teraz to konto z jego pozostałych sesji w przeglądarce; czytniki połączone kluczem uwierzytelniania pozostają połączone.',
    fr_FR:
      'Met à jour Kavita vers la version 0.9.2, qui corrige plus de 30 problèmes de sécurité. Nouveautés : Kobo Sync, qui place vos livres Kavita sur une Kobo en gardant la progression de lecture et les annotations synchronisées, des analyses de bibliothèque beaucoup plus rapides et le défilement continu dans le lecteur PDF. Après la mise à jour, tout le monde est déconnecté de Kavita une fois. La réinitialisation d’un mot de passe, y compris avec Définir le mot de passe administrateur, déconnecte désormais ce compte de ses autres sessions de navigateur ; les liseuses connectées avec une clé d’authentification restent connectées.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
