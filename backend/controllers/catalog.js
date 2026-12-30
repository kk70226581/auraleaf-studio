import { catalog } from '../config/catalog.js'
import { hasDatabase } from '../config/database.js'
import { Service } from '../models/Service.js'
import { Project } from '../models/Project.js'
import { Testimonial } from '../models/Testimonial.js'

const order = (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
// A retired project can still exist in an older seeded development database.
const retired = 'sawan-mela-2026'
export async function activeServices() {
  if (hasDatabase()) return Service.find({ isActive: true }, '-_id -__v').sort({ displayOrder: 1 }).lean()
  return catalog.services.filter(item => item.isActive !== false).sort(order)
}
export async function listServices(_req, res) {
  res.json(await activeServices())
}
export async function listProjects(_req, res) {
  res.json(hasDatabase()
    ? await Project.find({ slug: { $ne: retired } }, '-_id -__v').sort({ displayOrder: 1 }).lean()
    : [...catalog.projects].sort(order))
}
export async function getProject(req, res) {
  if (req.params.slug === retired) return res.status(404).json({ message: 'Project not found.' })
  const project = hasDatabase()
    ? await Project.findOne({ slug: req.params.slug }, '-_id -__v').lean()
    : catalog.projects.find(item => item.slug === req.params.slug)
  if (!project) return res.status(404).json({ message: 'Project not found.' })
  res.json(project)
}
export async function listTestimonials(_req, res) {
  res.json(hasDatabase()
    ? await Testimonial.find({ isPublished: true }, '-_id -__v').lean()
    : catalog.testimonials.filter(item => item.isPublished === true))
}
