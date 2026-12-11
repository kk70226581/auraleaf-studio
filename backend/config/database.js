import './environment.js'
import mongoose from 'mongoose'

const databaseName = 'auraleaf_prototype_test'
mongoose.set('bufferCommands', false)

export const hasDatabase = () => mongoose.connection.readyState === 1

export async function connectDatabase() {
  const uri = process.env.MONGODB_TEST_URI
  if (!uri) return false
  // Reject a missing or mismatched path before opening any connection.
  const path = uri.match(/^mongodb(?:\+srv)?:\/\/[^/?#]+\/([^/?#]+)(?:\?[^#]*)?$/)?.[1]
  if (path !== databaseName) throw new Error('MONGODB_TEST_URI requires the dedicated prototype database path.')
  await mongoose.connect(uri, { dbName: databaseName, serverSelectionTimeoutMS: 4000 })
  return true
}
