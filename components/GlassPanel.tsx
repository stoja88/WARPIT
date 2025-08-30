"use client"

import { motion } from 'framer-motion'

export default function GlassPanel({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`relative rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white/70 dark:bg-white/5 shadow-sm ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
