import mongoose from 'mongoose'

export const Testimonial = mongoose.model('Testimonial', new mongoose.Schema({
  clientName: { type: String, required: true },
  company: String,
  message: { type: String, required: true },
  image: String,
  isPublished: { type: Boolean, default: false }
}))
