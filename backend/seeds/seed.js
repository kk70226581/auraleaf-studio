import mongoose from 'mongoose'
import { connectDatabase } from '../config/database.js'
import { catalog } from '../config/catalog.js'
import { Service } from '../models/Service.js'
import { Project } from '../models/Project.js'
import { Testimonial } from '../models/Testimonial.js'

try {
  if (!await connectDatabase()) throw new Error('Missing test database')
  for (const [Model, entries] of [[Service, catalog.services], [Project, catalog.projects]]) {
    for (const item of entries) {
      await Model.updateOne({ slug: item.slug }, { $set: item }, { upsert: true, runValidators: true })
    }
  }
  for (const item of catalog.testimonials.filter(item => item.isPublished === true)) {
    await Testimonial.updateOne({ clientName: item.clientName, message: item.message }, { $set: item }, { upsert: true, runValidators: true })
  }
  console.log('Verified catalog seeded into auraleaf_prototype_test.')
} catch {
  console.error('Seed failed. Check test credentials, network access and the required database path.')
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
