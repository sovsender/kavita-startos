<p align="center">
  <img src="icon.svg" alt="Kavita Logo" width="21%">
</p>

# Kavita on StartOS

> Everything not listed in this document should behave the same as upstream
> Kavita. If a feature, setting, or behavior is not mentioned here, the upstream
> documentation is accurate and fully applicable — see the Documentation section of
> `instructions.md` for links.

[Kavita](https://github.com/Kareadita/Kavita) is a self-hosted reading server for ebooks, PDFs, comics and manga.

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)

---

## Image and Container Runtime

The package runs the upstream image unmodified, with its own entrypoint, on x86_64 and aarch64.

There is one subcontainer, `kavita-sub`. During installation a temporary one, `kavita-setup`, creates the administrator.

## Volume and Data Layout

Kavita keeps everything it writes in one volume; a second holds the package's own state.

| Volume    | Mount point      | Contents                                                  |
| --------- | ---------------- | --------------------------------------------------------- |
| `config`  | `/kavita/config` | Embedded SQLite databases, settings, covers, logs, caches |
| `startos` | not mounted      | `store.json`                                              |

Selected book sources are mounted read-only under `/mnt`. Shared volumes the user grants Kavita are mounted under `/mnt/volumes/<volume name>`, with the access (read-only or read/write) the grant gives. They are not package volumes and need StartOS 0.4.3 or later (`sharedVolumes: true` in the manifest).

## File Models

The package owns one file and writes no Kavita configuration file.

`store.json` (volume `startos`) holds the last generated admin password, whether it still has to be applied, the auth key the package uses to talk to Kavita, and the selected book sources. It is written by the install step and the actions; editing it by hand is not supported. A password changed inside Kavita is left alone and the stored copy goes stale until the next run of Set Admin Password.

At installation the package turns off Kavita's usage statistics once, through Kavita's API. The setting then belongs to the user.

## Dependencies

Both dependencies are optional and only needed to supply book files. Each is required to be installed only while selected in Select Book Sources; neither has to be running.

| Dependency          | Volume mounted        | Mount point           | Access    |
| ------------------- | --------------------- | --------------------- | --------- |
| FileBrowser Quantum | `data`                | `/mnt/filebrowser`    | read-only |
| Nextcloud           | `nextcloud` (`data/`) | `/mnt/nextcloud/data` | read-only |

## Network Access and Interfaces

One interface serves the web reader, the API, OPDS, KOReader progress sync and Kobo Sync.

| Interface | Type | Port | Protocol                  |
| --------- | ---- | ---- | ------------------------- |
| `ui`      | ui   | 5000 | HTTP, with TLS by StartOS |

OPDS lives at `/api/opds/<auth key>`, KOReader progress sync at `/api/koreader/<auth key>` and Kobo Sync at `/Kobo/<auth key>`. The auth key in the path is the credential.

## Installation and First-Run Flow

Kavita's own first-run registration page never appears: installation creates the `admin` account before the interface is published, with a random password nobody sees, and creates an auth key named `StartOS` on it.

The user then sets the password through the task below, and adds libraries inside Kavita.

## Actions

The actions cover the admin password, where books come from, and connecting KOReader.

**Set Admin Password** (`set-admin-password`): run it at first setup, or when the admin password is lost. It generates a password, restarts a running service, and applies it once Kavita is up, using Kavita's own password-reset flow (the reset link is read from Kavita's log). Safe to repeat; each run replaces the password. Kavita signs the account out of its other browser sessions when the reset completes; clients that use an auth key (OPDS, KOReader, Kobo) stay connected. The shown username is `admin` even if the account was renamed. If an `apply-password` step fails, check the service logs and run the action again.

**Select Book Sources** (`book-sources`): run it to give Kavita access to files in FileBrowser Quantum or Nextcloud. Restarts the service. Repeat-safe. Deselecting a source removes the mount; a library pointing into it will find no files.

**Connect KOReader** (`koreader`): run it to get the admin's OPDS and progress sync addresses. Read-only and repeat-safe. It returns the auth key, and for each address the base address, the OPDS and sync paths, and the two full URLs, so the parts can be typed one at a time. It fails if the `StartOS` auth key was deleted or rotated in Kavita; the same addresses can then be built from the key under the user settings in Kavita. Other Kavita users get their own key there.

## Tasks

There is one task.

- **Set Admin Password**, critical: raised while no password has ever been generated. Running the action clears it for good.

## Health Checks

Two checks report whether Kavita answers and whether its shared volumes are mounted.

- **Shared Volumes**: shown only while a volume is granted. Reports success when every granted volume is mounted, otherwise failure naming the ones that are not (offline drive or network share). A volume that is not mounted does not stop Kavita; a library pointing into it finds no files until the volume is back and Kavita restarts. Granting, revoking or renaming a volume restarts Kavita.
- **Web Interface**: requests Kavita's health endpoint, with a 60 second grace period. The first start after an update can take longer while Kavita migrates its database; if it keeps failing, read the service logs.

## Backups and Restore

Both volumes are copied as files.

Kavita's `cache`, `cache-long` and `temp` folders are left out and rebuilt. Book files are not part of this backup: they belong to the service or shared volume that supplies them, which must be backed up and installed separately. A restored shared volume is a new copy with no grants.

## Limitations and Differences

1. Books can only come from shared volumes, FileBrowser Quantum or Nextcloud. Access to the services is read-only; to shared volumes it is whatever the grant gives.
   A library folder in Kavita is stored as a path, so renaming a shared volume breaks the libraries that use its old path; point them at the new name.
2. Kavita is served at the root path; changing the base URL is not supported.
3. Email (invites, send-to-device) and single sign-on are not set up by the package.
4. The package does not set Kavita's host name setting, so addresses Kavita generates follow the address you are browsing with. Kobo Sync needs it set, in Kavita, to the address the Kobo uses.

---

## Quick Reference for AI Consumers

```yaml
package_id: kavita
image: jvmilazz0/kavita
architectures: [x86_64, aarch64]
subcontainers: [kavita-sub, kavita-setup]
volumes:
  config: /kavita/config
  startos: not mounted
file_models:
  - store.json
startos_managed_env_vars: []
shared_volumes: /mnt/volumes/<name>
dependencies: [filebrowser, nextcloud]
interfaces:
  ui: { type: ui, port: 5000 }
actions:
  - set-admin-password
  - book-sources
  - koreader
tasks:
  - { action: set-admin-password, severity: critical }
health_checks:
  - primary
```
