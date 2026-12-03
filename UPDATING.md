# Updating the upstream version

Upstream is the `jvmilazz0/kavita` Docker image, pinned by tag in `startos/manifest/index.ts`.

## Determining the upstream version

```bash
gh release view -R Kareadita/Kavita --json tagName -q .tagName
curl -s "https://hub.docker.com/v2/repositories/jvmilazz0/kavita/tags?page_size=100" | jq -r '.results[].name' | grep -v nightly
```

Image tags can be shorter than release names (release `v0.9.1.4` is image `0.9.1`). Check the image's build date against the release.

## Applying the bump

1. Set `dockerTag` in `startos/manifest/index.ts` to the new image tag.
2. Set `version` in `startos/versions/current.ts` to the release number with `:0` (no `v`), and update the release notes.
3. Check that Kavita still logs the password reset link (`startos/utils.ts` reads it) and that the account endpoints used there and in `startos/init/setupAdmin.ts` are unchanged.

## Releasing

1. Set `version` in `startos/versions/current.ts` and update `releaseNotes` in all five locales. A new Kavita release is `<version>:0`; a packaging change that should reach users raises the revision after the colon. If `current.ts` carries a migration that does work, first move that version to its own file, as the packaging guide's `versions.md` describes.
2. Commit and push `master`.

The **Tag and Release** workflow skips versions already on the registry. Otherwise it tags, builds both architectures, creates the GitHub release and registers it. A bump reaches users right away, so push it only after the change works on a box. Keep `version` a quoted string literal; the workflow reads it from the file's text.
