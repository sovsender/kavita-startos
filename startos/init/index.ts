import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit } from '../backups'
import { setupAdmin } from './setupAdmin'
import { taskSetPassword } from './taskSetPassword'

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  setupAdmin,
  setInterfaces,
  actions,
  dependencies,
  taskSetPassword,
)

export const uninit = sdk.setupUninit(versionGraph)
