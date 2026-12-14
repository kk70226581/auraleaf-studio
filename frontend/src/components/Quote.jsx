import { motion, useReducedMotion } from 'framer-motion'
export default function Quote({ item }) {
  const reduce = useReducedMotion()
  return (
    <motion.blockquote
      initial={reduce ? false : { opacity: 0.6 }}
      animate={{ opacity: 1 }}
    >
      {item.message}
      <cite>
        {item.clientName} {item.company}
      </cite>
    </motion.blockquote>
  )
}
