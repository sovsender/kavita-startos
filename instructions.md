# Kavita

## Documentation

- [Kavita guides](https://wiki.kavitareader.com/guides/*) — libraries, file naming, users and OPDS.
- [KOReader with Kavita](https://wiki.kavitareader.com/guides/3rdparty/koreader/) — the official KOReader setup guide.

## Getting set up

1. Run **Set Admin Password** and keep the username and password.
2. To give Kavita your books, install FileBrowser Quantum or Nextcloud and put your books there. Kavita wants each series (or book) in its own folder inside the library folder.
3. Run **Select Book Sources** and pick where they are.
4. Open the **Web UI**, sign in, and add a library. Choose a folder under `/mnt/filebrowser` or `/mnt/nextcloud/data/{username}/files`.

## Connecting KOReader

Run **Connect KOReader**. It lists your auth key and two addresses for each way of reaching the server.

Many e-readers cannot find `.local` addresses. Use an address with an IP number while the reader is on your home network, and start with a plain `http://` one. Plain HTTP is not encrypted, so use it only on a network you trust; away from home, use an `https://` address on a domain you have added to the Web UI.

**Browse and download books**

1. In KOReader's file browser, open the search (magnifier) menu and choose **OPDS catalog**.
2. Tap **+** and paste the **OPDS catalog** address. Enter your Kavita username; the password can be anything.

**Sync reading progress**

1. Open a book, then go to **Progress sync** in the tools menu.
2. Set **Custom sync server** to the **Progress sync server** address.
3. Choose **Register / Login**. Enter your username, and the auth key as the password.

Progress sync covers EPUB, PDF and comic archives. Kavita's guide advises against automatic sync, which can overwrite your place; push and pull progress yourself.

Other people on your Kavita server use their own auth key, found in their user settings in Kavita.

## Actions

- **Set Admin Password** — creates a new password for the administrator. Use it if you lose the old one.
- **Select Book Sources** — chooses which services Kavita reads books from.
- **Connect KOReader** — shows the administrator's addresses for KOReader. They contain your auth key; keep them private.
