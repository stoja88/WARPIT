"use client"

import { motion } from 'framer-motion'
import { 
  Zap, 
  ShieldCheck, 
  Timer, 
  Lock,
  AlertCircle,
  CheckCircle2,
  Cpu,
  TrendingUp
} from 'lucide-react'

export function DashboardCards({ counts }: { counts: Record<string, number> }) {
  const items = [
    { 
      label: 'Activos', 
      value: counts.OPEN || 0, 
      icon: Zap, 
      gradient: 'from-cyan-400 to-blue-500',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-400/10',
      borderColor: 'border-cyan-400/30',
      description: 'Tickets en cola',
      status: 'active'
    },
    { 
      label: 'Procesando', 
      value: counts.IN_PROGRESS || 0, 
      icon: Cpu, 
      gradient: 'from-amber-400 to-orange-500',
      color: 'text-amber-400',
      bgColor: 'bg-amber-400/10',
      borderColor: 'border-amber-400/30',
      description: 'En proceso IA',
      status: 'processing'
    },
    { 
      label: 'Completados', 
      value: counts.RESOLVED || 0, 
      icon: ShieldCheck, 
      gradient: 'from-emerald-400 to-teal-500',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
      borderColor: 'border-emerald-400/30',
      description: 'Resueltos exitosos',
      status: 'success'
    },
    { 
      label: 'Archivados', 
      value: counts.CLOSED || 0, 
      icon: Lock, 
      gradient: 'from-purple-400 to-indigo-500',
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      borderColor: 'border-purple-400/30',
      description: 'En sistema seguro',
      status: 'archived'
    },
  ]
  
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ label, value, icon: Icon, gradient, color, bgColor, borderColor, description, status }, index) => (
        <motion.div 
          key={label} 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className={`tech-card p-6 relative group hover:scale-105 transition-all duration-300 ${borderColor}`}
        >
          {/* Tech scanning effect */}
          <div className="absolute inset-0 tech-scan opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Animated background glow */}
          <div className={`absolute inset-0 ${bgColor} opacity-50 group-hover:opacity-80 transition-opacity rounded-2xl animate-pulse-subtle`} />
          
          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              {/* Status indicator with animation */}
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${gradient} animate-pulse`} />
                <span className={`text-xs font-medium ${color}`}>{status}</span>
              </div>
              
              {/* Icon with gradient background */}
              <div className={`p-3 rounded-xl ${bgColor} tech-glow`}>
                <Icon className={`h-6 w-6 ${color}`} />
              </div>
            </div>
            
            <div className="space-y-2">
              {/* Label */}
              <div className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                {label}
              </div>
              
              {/* Value with tech glow effect */}
              <div className={`text-4xl font-black ${color} tech-text-glow group-hover:scale-110 transition-transform`}>
                {value.toLocaleString()}
              </div>
              
              {/* Description */}
              <div className="text-xs text-slate-400 font-medium">
                {description}
              </div>
            </div>
            
            {/* Animated progress bar */}
            <div className="mt-4 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div className={`h-2 bg-gradient-to-r ${gradient} rounded-full flex-1 mr-3 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
                <div className={`text-xs font-bold ${color}`}>
                  {value > 0 ? '●' : '○'}
                </div>
              </div>
            </div>
            
            {/* Performance indicator */}
            <div className="mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-emerald-400" />
              <span className="text-xs text-emerald-400 font-medium">
                +{Math.floor(Math.random() * 15) + 5}% 24h
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
