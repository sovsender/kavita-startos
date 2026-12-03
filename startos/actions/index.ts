import { sdk } from '../sdk'
import { bookSources } from './bookSources'
import { koreader } from './koreader'
import { setAdminPassword } from './setAdminPassword'

export const actions = sdk.Actions.of()
  .addAction(setAdminPassword)
  .addAction(bookSources)
  .addAction(koreader)
