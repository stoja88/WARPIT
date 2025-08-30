"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Zap, 
  Shield, 
  Activity, 
  MonitorSpeaker, 
  Bot,
  ArrowRight,
  Sparkles,
  Terminal
} from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden tech-card p-8 md:p-16 tech-glow">
      {/* Tech background elements */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-72 w-72 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-500/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl animate-float" style={{animationDelay: '1s'}} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 blur-3xl animate-pulse-subtle" />
      
      {/* Tech scan line */}
      <div className="tech-scan absolute inset-0" />
      
      {/* Tech grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent bg-[length:50px_50px] bg-[position:0_0,25px_25px]" 
             style={{
               backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)'
             }} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300 backdrop-blur-sm"
        >
          <Sparkles className="h-4 w-4 animate-pulse-subtle" />
          <span className="status-online pl-3">Sistema Activo</span>
          <span className="text-cyan-400">•</span>
          <span>v2.0 Tech Edition</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-5xl md:text-7xl font-black leading-tight tech-text-glow"
        >
          <span className="block tech-gradient">Portal IT</span>
          <span className="block text-white/90">del Futuro</span>
        </motion.h1>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-xl text-slate-300 max-w-3xl leading-relaxed"
        >
          Sistema de gestión IT avanzado con <span className="text-cyan-400 font-semibold">IA integrada</span>, 
          <span className="text-purple-400 font-semibold"> análisis en tiempo real</span> y 
          <span className="text-emerald-400 font-semibold"> automatización inteligente</span>.
        </motion.p>

        {/* Tech features */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          {[
            { icon: Zap, text: "Respuesta Instantánea", color: "text-yellow-400" },
            { icon: Shield, text: "Seguridad Avanzada", color: "text-cyan-400" },
            { icon: Activity, text: "Monitoreo 24/7", color: "text-emerald-400" },
            { icon: Bot, text: "IA Integrada", color: "text-purple-400" }
          ].map((feature, index) => (
            <motion.div
              key={feature.text}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm"
            >
              <feature.icon className={`h-4 w-4 ${feature.color}`} />
              <span className="text-sm font-medium text-white/80">{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link 
            href="/tickets/new" 
            className="group btn-tech inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg font-semibold transition-all duration-300"
          >
            <MonitorSpeaker className="h-5 w-5" />
            Crear Ticket
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link 
            href="/admin/login" 
            className="group btn-tech-outline inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg font-semibold transition-all duration-300"
          >
            <Terminal className="h-5 w-5" />
            Acceso Admin
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
