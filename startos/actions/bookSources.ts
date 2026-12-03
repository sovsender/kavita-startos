import { store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  bookSources: Value.multiselect({
    name: i18n('Book Sources'),
    description: i18n(
      "- FileBrowser Quantum: mounted at /mnt/filebrowser\n- Nextcloud: each user's files are in /mnt/nextcloud/data/{username}/files",
    ),
    values: {
      filebrowser: 'FileBrowser Quantum',
      nextcloud: 'Nextcloud',
    },
    default: [],
  }),
})

export const bookSources = sdk.Action.withInput(
  'book-sources',
  async () => ({
    name: i18n('Select Book Sources'),
    description: i18n(
      'Choose which services Kavita reads books from. Each one is mounted read-only, and changing the selection restarts Kavita.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  inputSpec,
  async ({ effects }) => ({
    bookSources: (await store.read((s) => s.bookSources).const(effects)) || [],
  }),
  async ({ effects, input }) => {
    await store.merge(effects, { bookSources: input.bookSources })
  },
)
