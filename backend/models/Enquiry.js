import mongoose from 'mongoose'

export const Enquiry = mongoose.model('Enquiry', new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 120 },
  email: { type: String, required: true, maxlength: 254, lowercase: true },
  phone: { type: String, maxlength: 30 },
  service: { type: String, required: true, maxlength: 160 },
  budget: { type: String, maxlength: 100 },
  message: { type: String, required: true, minlength: 10, maxlength: 4000 },
  context: { type: String, maxlength: 2000 },
  status: { type: String, enum: ['new', 'reviewed', 'closed'], default: 'new' },
  createdAt: { type: Date, default: Date.now, immutable: true }
}))
