import { randomUUID } from 'node:crypto'
import { mkdir, rename, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import './environment.js'

// This local review inbox is outside the public site. A configured MongoDB
// connection must always succeed before its submissions are acknowledged.
export const useLocalInbox =
  !process.env.MONGODB_TEST_URI && process.env.NODE_ENV !== 'production'
const directory =
  process.env.AURALEAF_INBOX_DIR ||
  fileURLToPath(new URL('../.local/enquiries/', import.meta.url))

export async function saveLocalEnquiry(data) {
  await mkdir(directory, { recursive: true, mode: 0o700 })
  const id = randomUUID()
  const pending = join(directory, id + '.tmp')
  try {
    await writeFile(
      pending,
      JSON.stringify({ ...data, status: 'new', createdAt: new Date() }),
      { flag: 'wx', mode: 0o600 },
    )
    await rename(pending, join(directory, id + '.json'))
    return id
  } finally {
    await rm(pending, { force: true })
  }
}
