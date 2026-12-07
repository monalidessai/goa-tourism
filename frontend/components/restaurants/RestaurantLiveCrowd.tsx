'use client'

import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  Users,
  Clock,
  RefreshCw,
  Volume2,
  Snowflake,
  Wind,
  Radio,
  TrendingUp,
} from 'lucide-react'
import { FloorTable, useRestaurantStore } from '@/lib/stores/restaurantStore'

export interface CrowdMetrics {
  totalSeats: number
  occupiedSeats: number
  reservedSeats: number
  freeSeats: number
  occupancyPercent: number
  level: 'Quiet' | 'Moderate' | 'Busy' | 'Peak'
  waitTimeLabel: string
  advice: string
  badgeClass: string
  dotClass: string
  barClass: string
  zones: {
    name: string
    isAc: boolean
    totalSeats: number
    busySeats: number
    percent: number
  }[]
}

export function computeLiveCrowdMetrics(tables: FloorTable[]): CrowdMetrics {
  const totalSeats = tables.reduce((s, t) => s + (t.capacity || 2), 0) || 1
  const occupiedSeats = tables
    .filter((t) => t.status === 'occupied')
    .reduce((s, t) => s + (t.capacity || 2), 0)
  const reservedSeats = tables
    .filter((t) => t.status === 'reserved')
    .reduce((s, t) => s + (t.capacity || 2), 0)
  const busySeats = occupiedSeats + reservedSeats
  const freeSeats = Math.max(0, totalSeats - busySeats)
  const occupancyPercent = Math.min(100, Math.round((busySeats / totalSeats) * 100))

  // Per-zone breakdown
  const zoneMap = new Map<string, { isAc: boolean; total: number; busy: number }>()
  for (const t of tables) {
    const zName = `${t.floor || 'Ground Floor'} • ${t.section || t.zone}`
    const isAc = typeof t.isAc === 'boolean' ? t.isAc : t.zone === 'AC Indoor'
    const prev = zoneMap.get(zName) || { isAc, total: 0, busy: 0 }
    prev.total += t.capacity || 2
    if (t.status !== 'available') prev.busy += t.capacity || 2
    zoneMap.set(zName, prev)
  }

  const zones = Array.from(zoneMap.entries()).map(([name, z]) => ({
    name,
    isAc: z.isAc,
    totalSeats: z.total,
    busySeats: z.busy,
    percent: z.total > 0 ? Math.round((z.busy / z.total) * 100) : 0,
  }))

  if (occupancyPercent <= 35) {
    return {
      totalSeats,
      occupiedSeats,
      reservedSeats,
      freeSeats,
      occupancyPercent,
      level: 'Quiet',
      waitTimeLabel: '0 min wait',
      advice: 'Great time to walk in — plenty of open tables right now.',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dotClass: 'bg-emerald-500',
      barClass: 'bg-emerald-500',
      zones,
    }
  }
  if (occupancyPercent <= 65) {
    return {
      totalSeats,
      occupiedSeats,
      reservedSeats,
      freeSeats,
      occupancyPercent,
      level: 'Moderate',
      waitTimeLabel: '5–10 min wait',
      advice: 'Lively atmosphere with good table availability across zones.',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      dotClass: 'bg-amber-500',
      barClass: 'bg-amber-500',
      zones,
    }
  }
  if (occupancyPercent <= 85) {
    return {
      totalSeats,
      occupiedSeats,
      reservedSeats,
      freeSeats,
      occupancyPercent,
      level: 'Busy',
      waitTimeLabel: '15–25 min wait',
      advice: 'Filling up fast — pre-booking an open table is recommended.',
      badgeClass: 'bg-orange-50 text-orange-800 border-orange-200',
      dotClass: 'bg-orange-500',
      barClass: 'bg-orange-500',
      zones,
    }
  }
  return {
    totalSeats,
    occupiedSeats,
    reservedSeats,
    freeSeats,
    occupancyPercent,
    level: 'Peak',
    waitTimeLabel: '30+ min wait',
    advice: 'Near full capacity — reserve an upcoming Outlook Calendar slot.',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    dotClass: 'bg-rose-500',
    barClass: 'bg-rose-500',
    zones,
  }
}

export function LiveCrowdBadge({ restaurantId }: { restaurantId: string }) {
  const floorPlans = useRestaurantStore((s) => s.floorPlans)
  const getFloorPlan = useRestaurantStore((s) => s.getFloorPlan)
  const tables = floorPlans[restaurantId] || getFloorPlan(restaurantId)
  const metrics = useMemo(() => computeLiveCrowdMetrics(tables), [tables])

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-extrabold backdrop-blur-sm ${metrics.badgeClass}`}
    >
      <span className={`h-2 w-2 rounded-full animate-pulse ${metrics.dotClass}`} />
      <span>
        {metrics.level} ({metrics.occupancyPercent}%) • {metrics.waitTimeLabel}
      </span>
    </span>
  )
}

interface RestaurantLiveCrowdProps {
  restaurantId: string
  restaurantName: string
  soundLevelDb?: number
  compact?: boolean
}

const HOURLY_CURVE = [
  { hour: 11, label: '11a', base: 20 },
  { hour: 12, label: '12p', base: 42 },
  { hour: 13, label: '1p', base: 68 },
  { hour: 14, label: '2p', base: 62 },
  { hour: 15, label: '3p', base: 34 },
  { hour: 16, label: '4p', base: 28 },
  { hour: 17, label: '5p', base: 48 },
  { hour: 18, label: '6p', base: 72 },
  { hour: 19, label: '7p', base: 86 },
  { hour: 20, label: '8p', base: 94 },
  { hour: 21, label: '9p', base: 88 },
  { hour: 22, label: '10p', base: 60 },
]

export function RestaurantLiveCrowd({
  restaurantId,
  restaurantName,
  soundLevelDb = 62,
  compact = false,
}: RestaurantLiveCrowdProps) {
  const floorPlans = useRestaurantStore((s) => s.floorPlans)
  const getFloorPlan = useRestaurantStore((s) => s.getFloorPlan)
  const bookedPasses = useRestaurantStore((s) => s.bookedPasses)

  const [lastSynced, setLastSynced] = useState<string>('Just now')
  const [pulseTick, setPulseTick] = useState(0)

  const tables = floorPlans[restaurantId] || getFloorPlan(restaurantId)
  const metrics = useMemo(() => computeLiveCrowdMetrics(tables), [tables])

  const activeBookings = useMemo(
    () =>
      bookedPasses.filter(
        (b) =>
          (b.restaurantId === restaurantId ||
            b.restaurantName.toLowerCase() === restaurantName.toLowerCase()) &&
          ((b.bookingStatus || 'confirmed') === 'confirmed' || b.bookingStatus === 'checked-in')
      ).length,
    [bookedPasses, restaurantId, restaurantName]
  )

  const currentHour = new Date().getHours()
  const activeBarHour = Math.min(22, Math.max(11, currentHour))
  const liveNoiseDb = Math.min(92, Math.max(42, Math.round(soundLevelDb + (metrics.occupancyPercent - 50) * 0.25)))

  useEffect(() => {
    setLastSynced(
      new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    )
  }, [tables, pulseTick])

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      {/* Header */}
      <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-slate-900 via-[#023E8A] to-[#0077B6] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
            <Radio className="h-4 w-4 text-emerald-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm sm:text-base font-black tracking-tight">
                Live Crowd Detection &amp; Occupancy Radar
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${metrics.badgeClass}`}
              >
                <span className={`h-2 w-2 rounded-full animate-pulse ${metrics.dotClass}`} />
                {metrics.level.toUpperCase()} • {metrics.occupancyPercent}% FULL
              </span>
            </div>
            <p className="text-[11px] text-sky-100 mt-0.5">
              Real-time seat telemetry synced with {restaurantName}&apos;s live tables &amp; walk-in console • Updated {lastSynced}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPulseTick((t) => t + 1)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-[11px] font-bold transition-colors cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" />
          Sync Telemetry
        </button>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Top 4 KPI Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 flex items-center gap-1">
              <Activity className="h-3 w-3 text-[#0077B6]" /> Live Occupancy
            </span>
            <p className="text-xl font-black text-slate-900 mt-0.5">{metrics.occupancyPercent}%</p>
            <div className="h-1.5 w-full rounded-full bg-slate-200 mt-1.5 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${metrics.barClass}`}
                style={{ width: `${metrics.occupancyPercent}%` }}
              />
            </div>
          </div>

          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#EA580C]" /> Est. Wait Time
            </span>
            <p className="text-lg font-black text-slate-900 mt-0.5">{metrics.waitTimeLabel}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {metrics.freeSeats} of {metrics.totalSeats} seats open
            </p>
          </div>

          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 flex items-center gap-1">
              <Users className="h-3 w-3 text-emerald-600" /> Active Headcount
            </span>
            <p className="text-lg font-black text-slate-900 mt-0.5">
              {metrics.occupiedSeats + metrics.reservedSeats} Guests
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {metrics.occupiedSeats} walk-in • {metrics.reservedSeats} booked ({activeBookings} passes)
            </p>
          </div>

          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 flex items-center gap-1">
              <Volume2 className="h-3 w-3 text-purple-600" /> Ambient Sound
            </span>
            <p className="text-lg font-black text-slate-900 mt-0.5">{liveNoiseDb} dB</p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {liveNoiseDb < 60 ? 'Quiet & Conversational' : liveNoiseDb < 75 ? 'Lively Buzz' : 'High-Energy Peak'}
            </p>
          </div>
        </div>

        {/* Advice Banner */}
        <div className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 flex-wrap ${metrics.badgeClass}`}>
          <span>📡 Live Recommendation: {metrics.advice}</span>
          <span className="text-[10px] uppercase tracking-wider opacity-80">
            Best Quiet Window: 3:00 PM – 5:00 PM
          </span>
        </div>

        {!compact && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
            {/* Per-Zone Live Occupancy */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-[#FAF9F6] p-3.5 space-y-2.5">
              <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-700">
                Zone-Wise Live Crowd Density
              </h4>
              <div className="space-y-2.5">
                {metrics.zones.map((z) => (
                  <div key={z.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5 truncate">
                        {z.isAc ? (
                          <Snowflake className="h-3 w-3 text-[#0077B6] shrink-0" />
                        ) : (
                          <Wind className="h-3 w-3 text-[#EA580C] shrink-0" />
                        )}
                        <span className="truncate">{z.name}</span>
                      </span>
                      <span className="font-extrabold text-slate-700 shrink-0 text-[11px]">
                        {z.busySeats}/{z.totalSeats} seats ({z.percent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          z.percent <= 35
                            ? 'bg-emerald-500'
                            : z.percent <= 65
                            ? 'bg-amber-500'
                            : z.percent <= 85
                            ? 'bg-orange-500'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${z.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hourly Popular Times Forecast (Google Maps style) */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-[#FAF9F6] p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-[#0077B6]" />
                  Live Popular Times (Today)
                </h4>
                <span className="text-[10px] font-extrabold text-[#EA580C]">
                  ● Live Now
                </span>
              </div>

              <div className="flex items-end justify-between gap-1.5 h-28 pt-2">
                {HOURLY_CURVE.map((slot) => {
                  const isNow = slot.hour === activeBarHour
                  const heightPct = isNow ? Math.max(12, metrics.occupancyPercent) : slot.base
                  return (
                    <div key={slot.hour} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div className="w-full flex items-end justify-center h-20">
                        <div
                          title={`${slot.label}: ${heightPct}% busy${isNow ? ' (LIVE NOW)' : ''}`}
                          className={`w-full max-w-[18px] rounded-t-md transition-all duration-500 ${
                            isNow
                              ? 'bg-[#EA580C] ring-2 ring-orange-200'
                              : 'bg-sky-300/80 hover:bg-[#0077B6]'
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span
                        className={`text-[9px] font-bold ${
                          isNow ? 'text-[#EA580C] font-black' : 'text-slate-400'
                        }`}
                      >
                        {slot.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
