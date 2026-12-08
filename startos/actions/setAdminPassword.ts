import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { adminUsername, newPassword, textField } from '../utils'

export const setAdminPassword = sdk.Action.withoutInput(
  'set-admin-password',
  async ({ effects }) => ({
    name: i18n('Set Admin Password'),
    description: i18n(
      'Generate a new random password for the Kavita administrator.',
    ),
    warning: (await store.read((s) => s.adminPassword).const(effects))
      ? i18n('Replaces the current admin password and restarts Kavita.')
      : null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const password = newPassword()
    // main applies it: immediately by restarting, or at the next start.
    await store.merge(effects, {
      adminPassword: password,
      passwordPending: true,
    })
    return {
      version: '1',
      title: i18n('Admin Password'),
      message: i18n(
        'The password takes effect once Kavita has started. The username is the one shown unless you renamed the account in Kavita.',
      ),
      result: {
        type: 'group',
        value: [
          textField(i18n('Username'), adminUsername),
          textField(i18n('Password'), password, true),
        ],
      },
    }
  },
)
