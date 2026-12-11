import mongoose from 'mongoose'

export const Project = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: String,
  coverImage: { type: String, required: true },
  images: [String],
  featured: { type: Boolean, default: false },
  displayOrder: { type: Number, default: 0 }
}))
