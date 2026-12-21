# Kavita

## Documentation

- [Kavita guides](https://wiki.kavitareader.com/guides/*) — libraries, file naming, users and OPDS.
- [KOReader with Kavita](https://wiki.kavitareader.com/guides/3rdparty/koreader/) — the official KOReader setup guide.
- [Kobo Sync](https://wiki.kavitareader.com/guides/features/kobo-sync/) — the official Kobo setup guide.

## Getting set up

1. Run **Set Admin Password** and keep the username and password.
2. To give Kavita your books, put them in a StartOS shared volume (**Settings > Shared Volumes**) and give Kavita access to it, or install FileBrowser Quantum or Nextcloud and put your books there. Kavita wants each series (or book) in its own folder inside the library folder.
3. For FileBrowser Quantum or Nextcloud, run **Select Book Sources** and pick where they are. Shared volumes need no action: they are available as soon as Kavita has access.
4. Open the **Web UI**, sign in, and add a library. Choose a folder under `/mnt/volumes/<volume name>`, `/mnt/filebrowser` or `/mnt/nextcloud/data/{username}/files`.

If you rename a shared volume in StartOS, edit your Kavita library to use its new `/mnt/volumes/<new name>` path.

## Connecting KOReader

Run **Connect KOReader**. It lists your auth key, and for each way of reaching the server an address, the two paths, and the two full addresses. To type into KOReader, enter the address, then the path, then the auth key; or copy the full address if you can paste it.

If you have added a domain to the Web UI, use its `https://` address: it works from anywhere that can reach the domain.

Without a domain, use an address with an IP number while the reader is on your home network, since many e-readers cannot find `.local` addresses. If your reader cannot connect over `https://`, you can enable a plain `http://` IP address for the Web UI in StartOS, then run the action again. Plain HTTP is not encrypted, so anyone on that network can read your auth key.

**Browse and download books**

1. In KOReader's file browser, open the search (magnifier) menu and choose **OPDS catalog**.
2. Tap **+** and paste the **OPDS catalog** address. Enter your Kavita username; the password can be anything.

**Sync reading progress**

1. Open a book, then go to **Progress sync** in the tools menu.
2. Set **Custom sync server** to the **Progress sync server** address.
3. Choose **Register / Login**. Enter your username, and the auth key as the password.

Progress sync covers EPUB, PDF and comic archives. Kavita's guide advises against automatic sync, which can overwrite your place; push and pull progress yourself.

Other people on your Kavita server use their own auth key, found in their user settings in Kavita.

## Connecting a Kobo

Kavita can sync books, reading progress and annotations with a Kobo e-reader.

1. In Kavita's server settings, under **General**, set **Host Name** to the address the Kobo will use, for example the `https://` domain you added to the Web UI. Kavita builds the Kobo address from this setting.
2. Open your account's **Kobo Sync** page in Kavita, choose what to sync, and copy the Kobo Sync address.
3. Connect the Kobo to a computer and open `.kobo/Kobo/Kobo eReader.conf`. Under `[OneStoreServices]`, set `api_endpoint=` to the copied address. Eject the Kobo and sync it.

Kavita recommends Kobo Sync over `https://` only. Use a domain: an e-reader may not trust the certificate of an address without one. To undo, set `api_endpoint` back to `https://storeapi.kobo.com`.

## Actions

- **Set Admin Password** — creates a new password for the administrator. Use it if you lose the old one.
- **Select Book Sources** — chooses which services Kavita reads books from.
- **Connect KOReader** — shows the administrator's addresses for KOReader. They contain your auth key; keep them private.
