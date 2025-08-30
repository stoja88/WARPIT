"use client"

import { motion } from 'framer-motion'
import { 
  Shield, 
  Cpu, 
  Database, 
  Zap,
  Brain,
  Network,
  Lock,
  Activity,
  MonitorSpeaker,
  Settings,
  BarChart3,
  GitBranch
} from 'lucide-react'

const features = [
  { 
    icon: Zap, 
    title: 'Sistema de Tickets IA', 
    desc: 'Asignación inteligente, clasificación automática y resolución predictiva.',
    color: 'from-yellow-400 to-orange-500',
    bgColor: 'bg-yellow-400/10',
    borderColor: 'border-yellow-400/30'
  },
  { 
    icon: Cpu, 
    title: 'Dashboard Neural', 
    desc: 'Interfaz adaptativa con métricas en tiempo real y análisis predictivo.',
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/30'
  },
  { 
    icon: Brain, 
    title: 'Knowledge Base AI', 
    desc: 'Base de conocimiento auto-actualizable con búsqueda semántica avanzada.',
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/30'
  },
  { 
    icon: Shield, 
    title: 'Seguridad Cuántica', 
    desc: 'Encriptación avanzada, autenticación biométrica y control granular.',
    color: 'from-emerald-400 to-teal-500',
    bgColor: 'bg-emerald-400/10',
    borderColor: 'border-emerald-400/30'
  },
  { 
    icon: Network, 
    title: 'Integración Universal', 
    desc: 'APIs REST, GraphQL, webhooks y conectores para cualquier sistema.',
    color: 'from-indigo-400 to-purple-500',
    bgColor: 'bg-indigo-400/10',
    borderColor: 'border-indigo-400/30'
  },
  { 
    icon: BarChart3, 
    title: 'Analytics Avanzado', 
    desc: 'Machine Learning para patrones, tendencias y optimización proactiva.',
    color: 'from-pink-400 to-red-500',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/30'
  }
]

export default function FeatureGrid() {
  return (
    <section className="mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold tech-gradient mb-4">
          Tecnología de Vanguardia
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Características avanzadas que revolucionan la gestión de IT
        </p>
      </motion.div>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, desc, color, bgColor, borderColor }, index) => (
          <motion.div 
            key={title} 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`group tech-card p-6 hover:scale-105 transition-all duration-300 ${borderColor}`}
          >
            {/* Tech scanning effect */}
            <div className="absolute inset-0 tech-scan opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-start gap-4">
                <div className={`rounded-xl ${bgColor} p-3 tech-glow`}>
                  <Icon className={`h-6 w-6 bg-gradient-to-r ${color} bg-clip-text text-transparent`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white mb-2 text-lg group-hover:text-cyan-300 transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
              
              {/* Status indicator */}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400 font-medium">Activo</span>
                </div>
                <div className="text-xs text-slate-500">•</div>
                <div className="text-xs text-slate-400">v2.0</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Additional tech features */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { icon: Activity, label: "99.9% Uptime" },
          { icon: Lock, label: "256-bit Security" },
          { icon: Database, label: "Real-time Sync" },
          { icon: Settings, label: "Auto-scaling" }
        ].map(({ icon: Icon, label }, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + index * 0.1 }}
            className="flex items-center gap-3 tech-glass rounded-lg p-3 tech-border"
          >
            <Icon className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-medium text-white">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
