import { useState, useEffect } from 'react'
import { Clock, CalendarDays, Trophy } from 'lucide-react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

// Fecha objetivo: 20 de Diciembre 2025, 08:00 PM
const TARGET_DATE = new Date('2025-12-20T20:00:00-04:00')

export function CountdownTimer() {
  // Initialize with zeros to avoid hydration mismatch (calculateTimeLeft uses new Date())
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Calculate immediately on mount to avoid showing zeros
    setTimeLeft(calculateTimeLeft())
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  function calculateTimeLeft(): TimeLeft {
    const difference = +TARGET_DATE - +new Date()
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      }
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  if (!mounted) return null

  return (
    <div className="w-full relative overflow-hidden rounded-3xl bg-[#0a0a0c]/80 border border-amber-500/20 shadow-2xl backdrop-blur-xl">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[80px] pointer-events-none -ml-20 -mb-20" />

      <div className="relative z-10 flex flex-col xl:flex-row items-center justify-between p-6 md:p-8 lg:p-10 gap-8 xl:gap-12">
        
        {/* Event Details Section */}
        <div className="flex-1 text-center xl:text-left space-y-4 min-w-[300px]">
             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest animate-pulse">
                <Clock size={14} className="animate-spin-slow" />
                <span>Tiempo Restante</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black italic uppercase text-white leading-tight">
                Gran Sorteo <br className="hidden xl:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Navideño</span>
            </h3>
            
            <div className="flex flex-col xl:items-start items-center gap-2 text-gray-400 text-sm md:text-base font-medium">
                <div className="flex items-center gap-2">
                    <CalendarDays size={18} className="text-amber-500" />
                    <span>Sáb 20 Dic, 08:00 PM</span>
                </div>
                <div className="flex items-center gap-2">
                    <Trophy size={18} className="text-amber-500" />
                    <span>Lotería del Táchira - Super Gana</span>
                </div>
            </div>
        </div>

        {/* Vertical Divider (Desktop) */}
        <div className="hidden xl:block w-px h-32 bg-linear-to-b from-transparent via-white/10 to-transparent" />

        {/* Counters Section */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-6">
            <TimeUnit value={timeLeft.days} label="Días" />
            <Separator />
            <TimeUnit value={timeLeft.hours} label="Hrs" />
            <Separator />
            <TimeUnit value={timeLeft.minutes} label="Min" />
            <Separator />
            <TimeUnit value={timeLeft.seconds} label="Seg" />
        </div>
      </div>
    </div>
  )
}

function TimeUnit({ value, label }: { value: number; label: string }) {
    return (
        <div className="flex flex-col items-center group">
            <div className="w-16 h-20 md:w-24 md:h-28 bg-black/40 border border-white/5 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden backdrop-blur-sm group-hover:border-amber-500/30 transition-colors duration-500">
                <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="text-3xl md:text-5xl font-black text-white font-mono tabular-nums tracking-tighter">
                    {value.toString().padStart(2, '0')}
                </span>
            </div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-400 mt-3 font-bold group-hover:text-amber-500 transition-colors">
                {label}
            </span>
        </div>
    )
}

function Separator() {
    return (
        <div className="hidden sm:flex flex-col justify-center h-20 md:h-28 pb-4">
             <span className="text-2xl md:text-4xl font-black text-amber-500/30 animate-pulse">:</span>
        </div>
    )
}

export default CountdownTimer
