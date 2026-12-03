import { setAdminPassword } from '../actions/setAdminPassword'
import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const taskSetPassword = sdk.setupOnInit(async (effects) => {
  if (!(await store.read((s) => s.adminPassword).const(effects))) {
    await sdk.action.createOwnTask(effects, setAdminPassword, 'critical', {
      reason: i18n('Create your Kavita sign-in'),
    })
  }
})
