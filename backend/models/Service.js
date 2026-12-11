import mongoose from 'mongoose'

export const Service = mongoose.model('Service', new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: String,
  slug: { type: String, required: true, unique: true },
  displayOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}))
