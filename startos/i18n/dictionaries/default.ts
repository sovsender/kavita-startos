export const DEFAULT_LANG = 'en_US'

const dict = {
  'Starting Kavita!': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,
  'Kavita did not issue a password reset link': 4,
  'Web UI': 5,
  'The Kavita web reader, and the address KOReader and Kobo connect to': 6,
  'Book Sources': 7,
  "- FileBrowser Quantum: mounted at /mnt/filebrowser\n- Nextcloud: each user's files are in /mnt/nextcloud/data/{username}/files": 8,
  'Select Book Sources': 9,
  'Choose which services Kavita reads books from. Each one is mounted read-only, and changing the selection restarts Kavita.': 10,
  'Set Admin Password': 11,
  'Generate a new random password for the Kavita administrator.': 12,
  'Replaces the current admin password and restarts Kavita.': 13,
  'Admin Password': 14,
  'The password takes effect once Kavita has started. The username is the one shown unless you renamed the account in Kavita.': 15,
  Username: 16,
  Password: 17,
  'Connect KOReader': 18,
  "Show the administrator's catalog and progress sync addresses for KOReader.": 19,
  'Kavita is not ready, or the StartOS auth key was removed. In Kavita, copy your key from User Settings.': 20,
  'This account has no OPDS auth key': 21,
  'Pick an address your reader can reach. To type a URL into KOReader, enter the address, then the path, then the auth key. Or copy the full URL. Sign in to progress sync with the username, and the auth key as the password. Keep the auth key private.': 22,
  'Auth key': 23,
  'OPDS catalog': 24,
  'Progress sync server': 25,
  'Creating the Kavita administrator': 26,
  'Create your Kavita sign-in': 27,
  'Shared Volumes': 28,
  'Not available: ${names}': 29,
  'Available under /mnt/volumes: ${names}': 30,
  Address: 31,
  'OPDS path': 32,
  'Progress sync path': 33,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
