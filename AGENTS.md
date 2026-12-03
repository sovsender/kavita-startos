# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

- Keep `setupAdmin` ahead of `setInterfaces` in `startos/init/index.ts`: it claims the first-run account before anyone can reach it.
- In `main.ts` only the password is read reactively; reading `passwordPending` with `.const()` would restart the service as soon as the password is applied.
