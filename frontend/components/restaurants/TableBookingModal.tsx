'use client'

import React, { useEffect, useMemo, useState } from 'react'
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
  Snowflake,
  Wind,
  UtensilsCrossed,
  Search,
  CheckCircle2,
  Luggage,
  Car,
  Leaf,
  Sparkles,
  FileImage,
  Plus,
  Minus,
  Phone,
  User,
  MessageSquare,
  QrCode,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DishItem, RestaurantDetail } from '@/lib/data/restaurantsData'
import { FloorTable } from '@/lib/stores/restaurantStore'

interface TableBookingModalProps {
  isOpen: boolean
  onClose: () => void
  restaurant: RestaurantDetail
  table: FloorTable | null
  menuCardImages: string[]
  enrichment: {
    hasLuggageCloakroom: boolean
    cloakroomLockers: number
    hasScooterParking: boolean
    scooterParkingBays: number
    acceptsEcoVoucher: boolean
  }
  parkingCaps?: {
    twoWheeler: number
    fourWheeler: number
    heavy: number
  }
  ecoVoucherPercent: number
  initialOrderItems: { [id: string]: number }
  onUpdateOrderItems: (items: { [id: string]: number }) => void
  onConfirmBooking: (payload: {
    dateLabel: string
    timeLabel: string
    durationLabel: string
    guests: string
    guestName: string
    guestPhone: string
    occasion: string
    specialReqs: string[]
    notes: string
    reserveCloakroom: boolean
    parkingType: string
    applyEcoVoucher: boolean
    orderItems: { [id: string]: number }
    finalTotal: number
  }) => string
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

// Hourly Outlook-style time rows (11:00 AM to 10:00 PM)
const OUTLOOK_HOURS = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]

function formatHour(h: number, mins = 0): string {
  const period = h >= 12 ? 'PM' : 'AM'
  const hr12 = h % 12 === 0 ? 12 : h % 12
  const mm = mins === 0 ? '00' : String(mins).padStart(2, '0')
  return `${hr12}:${mm} ${period}`
}

function formatRange(startHour: number, durationHrs: number): string {
  const totalStartMins = startHour * 60
  const totalEndMins = totalStartMins + Math.round(durationHrs * 60)
  const endH = Math.floor(totalEndMins / 60) % 24
  const endM = totalEndMins % 60
  return `${formatHour(startHour, 0)} – ${formatHour(endH, endM)}`
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function getWeekStart(d: Date): Date {
  const copy = startOfDay(d)
  copy.setDate(copy.getDate() - copy.getDay())
  return copy
}

export function TableBookingModal({
  isOpen,
  onClose,
  restaurant,
  table,
  menuCardImages,
  enrichment,
  parkingCaps,
  ecoVoucherPercent,
  initialOrderItems,
  onUpdateOrderItems,
  onConfirmBooking,
}: TableBookingModalProps) {
  const today = useMemo(() => startOfDay(new Date()), [])

  // Outlook Calendar States
  const [selectedDate, setSelectedDate] = useState<Date>(today)
  const [calendarMonth, setCalendarMonth] = useState<Date>(
    new Date(today.getFullYear(), today.getMonth(), 1)
  )
  const [weekStart, setWeekStart] = useState<Date>(() => getWeekStart(today))
  const [selectedHour, setSelectedHour] = useState<number>(19) // Default 7:00 PM
  const [durationHrs, setDurationHrs] = useState<number>(1.5)

  // Booking Requirements States
  const [guestName, setGuestName] = useState('')
  const [guestPhone, setGuestPhone] = useState('')
  const [guests, setGuests] = useState<number>(table?.capacity || 2)
  const [occasion, setOccasion] = useState('Casual Dining')
  const [specialReqs, setSpecialReqs] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [reserveCloakroom, setReserveCloakroom] = useState(false)
  const [parkingType, setParkingType] = useState<'None' | '2-Wheeler' | '4-Wheeler' | 'Bus / Tempo'>('None')
  const [applyEcoVoucher, setApplyEcoVoucher] = useState(false)

  // Menu Pre-Order States inside Modal
  const [activeTab, setActiveTab] = useState<'schedule' | 'requirements' | 'menu'>('schedule')
  const [menuViewMode, setMenuViewMode] = useState<'digital' | 'printed'>('digital')
  const [menuSearch, setMenuSearch] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [menuCat, setMenuCat] = useState('all')
  const [orderItems, setOrderItems] = useState<{ [id: string]: number }>(initialOrderItems)
  const [confirmedPassId, setConfirmedPassId] = useState<string | null>(null)

  useEffect(() => {
    if (table) {
      setGuests(table.capacity)
      setConfirmedPassId(null)
    }
  }, [table])

  useEffect(() => {
    setOrderItems(initialOrderItems)
  }, [initialOrderItems])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  // Mini-month calendar grid days
  const monthDays = useMemo(() => {
    const year = calendarMonth.getFullYear()
    const month = calendarMonth.getMonth()
    const firstDayIdx = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const cells: (Date | null)[] = []
    for (let i = 0; i < firstDayIdx; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))
    return cells
  }, [calendarMonth])

  // 7 days of the Outlook week strip
  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart)
      d.setDate(weekStart.getDate() + i)
      return d
    })
  }, [weekStart])

  // Deterministic busy slots for Outlook Free/Busy feel
  const isSlotBusy = (day: Date, hour: number) => {
    const seed = (day.getDate() + day.getDay() * 3 + (table?.label.charCodeAt(0) || 1)) % 5
    if (hour === 13 && seed === 1) return true
    if (hour === 20 && seed === 3) return true
    if (hour === 14 && seed === 4) return true
    return false
  }

  const handleSelectDay = (d: Date) => {
    if (d < today) return
    setSelectedDate(d)
    setWeekStart(getWeekStart(d))
    setCalendarMonth(new Date(d.getFullYear(), d.getMonth(), 1))
  }

  const toggleSpecialReq = (req: string) => {
    setSpecialReqs((prev) =>
      prev.includes(req) ? prev.filter((r) => r !== req) : [...prev, req]
    )
  }

  const updateQty = (dishId: string, delta: number) => {
    setOrderItems((prev) => {
      const nextQty = (prev[dishId] || 0) + delta
      const copy = { ...prev }
      if (nextQty <= 0) delete copy[dishId]
      else copy[dishId] = nextQty
      onUpdateOrderItems(copy)
      return copy
    })
  }

  const filteredMenu = useMemo(() => {
    return restaurant.menu.filter((d) => {
      if (vegOnly && !d.isVeg) return false
      if (menuCat !== 'all' && d.category !== menuCat) return false
      if (menuSearch.trim()) {
        const q = menuSearch.toLowerCase()
        if (
          !d.name.toLowerCase().includes(q) &&
          !d.desc.toLowerCase().includes(q) &&
          !d.category.toLowerCase().includes(q)
        ) {
          return false
        }
      }
      return true
    })
  }, [restaurant.menu, vegOnly, menuCat, menuSearch])

  const totalItemsCount = Object.values(orderItems).reduce((s, q) => s + q, 0)
  const rawSubtotal = Object.entries(orderItems).reduce((sum, [id, qty]) => {
    const dish = restaurant.menu.find((d) => d.id === id)
    return sum + (dish ? dish.price * qty : 0)
  }, 0)
  const discountAmount = Math.round(rawSubtotal * ((restaurant.discountPercent || 15) / 100))
  const ecoDiscountAmount = applyEcoVoucher
    ? Math.round((rawSubtotal - discountAmount) * (ecoVoucherPercent / 100))
    : 0
  const finalTotal = Math.max(0, rawSubtotal - discountAmount - ecoDiscountAmount)

  if (!isOpen || !table) return null

  const formattedDateLabel = selectedDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const formattedTimeRange = formatRange(selectedHour, durationHrs)

  const handleConfirm = () => {
    const passId = onConfirmBooking({
      dateLabel: formattedDateLabel,
      timeLabel: formattedTimeRange,
      durationLabel: `${durationHrs} hr${durationHrs > 1 ? 's' : ''}`,
      guests: String(guests),
      guestName: guestName.trim() || 'Guest',
      guestPhone: guestPhone.trim() || 'Provided at venue',
      occasion,
      specialReqs,
      notes: notes.trim(),
      reserveCloakroom,
      parkingType,
      applyEcoVoucher,
      orderItems,
      finalTotal,
    })
    setConfirmedPassId(passId)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Book Table ${table.label}`}
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[94vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header (Outlook-inspired sleek header) */}
        <div className="px-4 sm:px-6 py-3.5 bg-gradient-to-r from-[#004578] via-[#0078D4] to-[#0077B6] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center font-black text-base">
              {table.label}
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black tracking-tight flex items-center gap-2 flex-wrap">
                <span>Reserve Table {table.label}</span>
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                  {table.floor || 'Ground Floor'} • {table.section || table.zone}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold inline-flex items-center gap-1">
                  {table.isAc ? <Snowflake className="h-3 w-3" /> : <Wind className="h-3 w-3" />}
                  {table.isAc ? 'AC' : 'Non-AC'} • {table.capacity} Seats
                </span>
              </h2>
              <p className="text-[11px] text-sky-100">
                {restaurant.name} • {restaurant.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors shrink-0"
            aria-label="Close booking dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Confirmed Pass Screen */}
        {confirmedPassId ? (
          <div className="p-6 sm:p-10 text-center space-y-5 overflow-y-auto">
            <div className="h-16 w-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                <QrCode className="h-3.5 w-3.5" /> OFFLINE BOOKING PASS: {confirmedPassId}
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-2">
                Table {table.label} Confirmed at {restaurant.name}!
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {formattedDateLabel} • {formattedTimeRange} ({durationHrs} hrs) • {guests} Guests
              </p>
            </div>

            <div className="max-w-lg mx-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Table &amp; Zone:</span>
                <span className="font-bold text-slate-900">
                  Table {table.label} ({table.floor || 'Ground Floor'} • {table.section || table.zone} • {table.isAc ? 'AC' : 'Non-AC'})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Occasion:</span>
                <span className="font-bold text-slate-900">{occasion}</span>
              </div>
              {specialReqs.length > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500 font-semibold">Requirements:</span>
                  <span className="font-bold text-slate-900 text-right">{specialReqs.join(', ')}</span>
                </div>
              )}
              {reserveCloakroom && (
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Cloakroom:</span>
                  <span className="font-bold text-sky-700">1 Luggage Locker Reserved</span>
                </div>
              )}
              {parkingType !== 'None' && (
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Vehicle Parking:</span>
                  <span className="font-bold text-emerald-700">{parkingType} Bay Reserved</span>
                </div>
              )}
              {totalItemsCount > 0 && (
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="text-slate-500 font-semibold">Pre-Ordered Menu ({totalItemsCount} items):</span>
                  <span className="font-black text-[#EA580C]">₹{finalTotal}</span>
                </div>
              )}
            </div>

            <Button
              type="button"
              onClick={onClose}
              className="bg-[#0078D4] hover:bg-[#005A9E] text-white font-bold px-8"
            >
              Done &amp; Return to Restaurant
            </Button>
          </div>
        ) : (
          <>
            {/* Navigation Step Tabs */}
            <div className="px-4 sm:px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('schedule')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap ${
                  activeTab === 'schedule'
                    ? 'bg-[#0078D4] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <CalendarIcon className="h-3.5 w-3.5" />
                1. Outlook Calendar (Day &amp; Time)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('requirements')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap ${
                  activeTab === 'requirements'
                    ? 'bg-[#0078D4] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                2. Booking Requirements &amp; Add-Ons
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('menu')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap ${
                  activeTab === 'menu'
                    ? 'bg-[#EA580C] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                3. Menu Pre-Order {totalItemsCount > 0 ? `(${totalItemsCount})` : ''}
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {/* ═══════════════════════════════════════════════════════ */}
              {/* TAB 1: MICROSOFT OUTLOOK CALENDAR DAY & TIME SCHEDULER */}
              {/* ═══════════════════════════════════════════════════════ */}
              {activeTab === 'schedule' && (
                <div className="space-y-4">
                  {/* Outlook Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectDay(today)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
                      >
                        Today
                      </button>
                      <div className="flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
                        <button
                          type="button"
                          onClick={() => {
                            const prev = new Date(weekStart)
                            prev.setDate(prev.getDate() - 7)
                            setWeekStart(prev)
                          }}
                          className="p-1.5 hover:bg-slate-100 text-slate-600"
                          aria-label="Previous week"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = new Date(weekStart)
                            next.setDate(next.getDate() + 7)
                            setWeekStart(next)
                          }}
                          className="p-1.5 hover:bg-slate-100 text-slate-600 border-l border-slate-200"
                          aria-label="Next week"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="text-sm font-black text-slate-900">
                        {MONTHS[weekStart.getMonth()]} {weekStart.getFullYear()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-bold text-slate-500">Duration:</span>
                      {[1, 1.5, 2].map((dur) => (
                        <button
                          key={dur}
                          type="button"
                          onClick={() => setDurationHrs(dur)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                            durationHrs === dur
                              ? 'bg-[#0078D4] text-white border-[#0078D4]'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {dur} hr{dur > 1 ? 's' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Outlook Split View: Left Mini Month + Right 7-Day Time Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Left Mini Month Calendar */}
                    <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3 h-fit">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">
                          {MONTHS[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setCalendarMonth(
                                new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1)
                              )
                            }
                            className="p-1 rounded hover:bg-slate-200 text-slate-600"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setCalendarMonth(
                                new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1)
                              )
                            }
                            className="p-1 rounded hover:bg-slate-200 text-slate-600"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center">
                        {WEEKDAYS.map((wd) => (
                          <span key={wd} className="text-[10px] font-bold text-slate-400 py-1">
                            {wd.slice(0, 2)}
                          </span>
                        ))}
                        {monthDays.map((day, idx) => {
                          if (!day) return <div key={`empty-${idx}`} />
                          const isPast = day < today
                          const isSelected = isSameDay(day, selectedDate)
                          const isToday = isSameDay(day, today)
                          return (
                            <button
                              key={day.toISOString()}
                              type="button"
                              disabled={isPast}
                              onClick={() => handleSelectDay(day)}
                              className={`h-8 w-8 mx-auto rounded-full text-xs font-bold transition-colors flex items-center justify-center ${
                                isSelected
                                  ? 'bg-[#0078D4] text-white shadow-xs'
                                  : isToday
                                  ? 'border-2 border-[#0078D4] text-[#0078D4] bg-sky-50'
                                  : isPast
                                  ? 'text-slate-300 cursor-not-allowed'
                                  : 'text-slate-700 hover:bg-sky-100'
                              }`}
                            >
                              {day.getDate()}
                            </button>
                          )
                        })}
                      </div>

                      {/* Selected Event Preview Card (Outlook Sidebar style) */}
                      <div className="rounded-xl bg-white border-l-4 border-[#0078D4] border border-slate-200 p-3 space-y-1.5">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0078D4]">
                          Selected Calendar Slot
                        </p>
                        <p className="text-xs font-black text-slate-900">{formattedDateLabel}</p>
                        <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#0078D4]" />
                          {formattedTimeRange}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Table {table.label} ({table.isAc ? 'AC' : 'Non-AC'}) • {guests} Guests
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-500 pt-1">
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[#0078D4]" /> Selected
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-xs bg-amber-200 border border-amber-400" /> Busy
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-xs bg-white border border-slate-300" /> Free
                        </span>
                      </div>
                    </div>

                    {/* Right Outlook 7-Day Hourly Scheduling Grid */}
                    <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
                      <div className="overflow-x-auto">
                        <div className="min-w-[560px]">
                          {/* Week Day Headers */}
                          <div className="grid grid-cols-8 border-b border-slate-200 bg-slate-50">
                            <div className="p-2 text-[10px] font-bold text-slate-400 text-center border-r border-slate-200">
                              GMT+5:30
                            </div>
                            {weekDays.map((day) => {
                              const isSel = isSameDay(day, selectedDate)
                              const isPast = day < today
                              return (
                                <button
                                  key={day.toISOString()}
                                  type="button"
                                  disabled={isPast}
                                  onClick={() => handleSelectDay(day)}
                                  className={`p-2 text-center border-r last:border-r-0 border-slate-200 transition-colors ${
                                    isSel
                                      ? 'bg-sky-50 text-[#0078D4]'
                                      : isPast
                                      ? 'opacity-40 cursor-not-allowed'
                                      : 'hover:bg-slate-100'
                                  }`}
                                >
                                  <span className="block text-[10px] font-bold uppercase">
                                    {WEEKDAYS[day.getDay()]}
                                  </span>
                                  <span
                                    className={`inline-flex h-6 w-6 mt-0.5 rounded-full items-center justify-center text-xs font-black ${
                                      isSel ? 'bg-[#0078D4] text-white' : 'text-slate-900'
                                    }`}
                                  >
                                    {day.getDate()}
                                  </span>
                                </button>
                              )
                            })}
                          </div>

                          {/* Time Rows (11:00 AM - 10:00 PM) */}
                          <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-100">
                            {OUTLOOK_HOURS.map((hr) => (
                              <div key={hr} className="grid grid-cols-8 min-h-[38px]">
                                <div className="px-2 py-1.5 text-[10px] font-bold text-slate-500 text-right border-r border-slate-200 bg-slate-50/50 flex items-center justify-end">
                                  {formatHour(hr)}
                                </div>
                                {weekDays.map((day) => {
                                  const isPast = day < today
                                  const busy = !isPast && isSlotBusy(day, hr)
                                  const isPicked = isSameDay(day, selectedDate) && selectedHour === hr
                                  const isSecondSpan =
                                    isSameDay(day, selectedDate) &&
                                    durationHrs > 1 &&
                                    hr === selectedHour + 1

                                  return (
                                    <button
                                      key={`${day.toISOString()}-${hr}`}
                                      type="button"
                                      disabled={isPast || busy}
                                      onClick={() => {
                                        handleSelectDay(day)
                                        setSelectedHour(hr)
                                      }}
                                      className={`relative p-1 border-r last:border-r-0 border-slate-100 text-left transition-colors ${
                                        isPast
                                          ? 'bg-slate-50/70 cursor-not-allowed'
                                          : busy
                                          ? 'bg-amber-50/90 cursor-not-allowed'
                                          : isPicked || isSecondSpan
                                          ? 'bg-[#0078D4]/15'
                                          : 'hover:bg-sky-50/80 cursor-pointer'
                                      }`}
                                    >
                                      {busy && (
                                        <span className="block text-[9px] font-bold text-amber-800 bg-amber-100 border-l-2 border-amber-500 px-1 py-0.5 rounded-r truncate">
                                          Booked
                                        </span>
                                      )}
                                      {isPicked && (
                                        <span className="block text-[9px] font-extrabold text-white bg-[#0078D4] border-l-2 border-[#004578] px-1 py-0.5 rounded-r truncate shadow-xs">
                                          {table.label} • {formatHour(hr)}
                                        </span>
                                      )}
                                      {isSecondSpan && !busy && (
                                        <span className="block text-[9px] font-bold text-[#004578] bg-[#0078D4]/20 border-l-2 border-[#0078D4] px-1 py-0.5 rounded-r truncate">
                                          ↳ ({durationHrs}h)
                                        </span>
                                      )}
                                    </button>
                                  )
                                })}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ═══════════════════════════════════════════════════════ */}
              {/* TAB 2: ALL BOOKING REQUIREMENTS & VENUE ADD-ONS        */}
              {/* ═══════════════════════════════════════════════════════ */}
              {activeTab === 'requirements' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Guest Details &amp; Party Size
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 flex items-center gap-1 mb-1">
                          <User className="h-3.5 w-3.5" /> Guest Full Name
                        </label>
                        <Input
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g., Aarav Sharma"
                          className="h-9 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 flex items-center gap-1 mb-1">
                          <Phone className="h-3.5 w-3.5" /> Mobile / WhatsApp Number
                        </label>
                        <Input
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="e.g., +91 98221 00000"
                          className="h-9 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">
                          Number of Guests (Table {table.label} ideal for {table.capacity} seats)
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            className="h-9 w-9 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center font-bold"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-4 py-1.5 rounded-lg bg-slate-900 text-white text-sm font-black">
                            {guests} Guest{guests > 1 ? 's' : ''}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(20, g + 1))}
                            className="h-9 w-9 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center font-bold"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <label className="text-[11px] font-bold text-slate-600 block">
                        Occasion / Dining Purpose
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'Casual Dining',
                          'Birthday',
                          'Anniversary',
                          'Family Dinner',
                          'Business Meet',
                          'Sunset Drinks',
                        ].map((occ) => (
                          <button
                            key={occ}
                            type="button"
                            onClick={() => setOccasion(occ)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                              occasion === occ
                                ? 'bg-[#0078D4] text-white border-[#0078D4]'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {occ}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Special Requirements &amp; Venue Facilities
                    </h3>

                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-600 block">
                        Seating &amp; Accessibility Requirements
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          'High Chair / Kids Seat',
                          'Wheelchair Accessible',
                          'Window / Sunset View',
                          'Quiet Corner',
                          'Cake / Table Decor',
                          'Pure Veg Cutlery',
                        ].map((req) => {
                          const active = specialReqs.includes(req)
                          return (
                            <button
                              key={req}
                              type="button"
                              onClick={() => toggleSpecialReq(req)}
                              className={`p-2 rounded-xl border text-left text-[11px] font-bold transition-colors flex items-center gap-1.5 ${
                                active
                                  ? 'bg-sky-50 border-[#0078D4] text-[#004578]'
                                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <Sparkles className="h-3 w-3 shrink-0" />
                              <span className="truncate">{req}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Venue Facilities Add-Ons */}
                    <div className="space-y-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-[11px] font-extrabold text-slate-800 uppercase">
                        Venue Facility Reservations
                      </p>

                      {enrichment.hasLuggageCloakroom && (
                        <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-slate-200 cursor-pointer">
                          <span className="text-xs font-bold text-slate-700 flex items-center gap-2">
                            <Luggage className="h-4 w-4 text-sky-600" />
                            Reserve Cloakroom Locker ({enrichment.cloakroomLockers} available)
                          </span>
                          <input
                            type="checkbox"
                            checked={reserveCloakroom}
                            onChange={(e) => setReserveCloakroom(e.target.checked)}
                            className="h-4 w-4 accent-[#0078D4]"
                          />
                        </label>
                      )}

                      <div className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                          <Car className="h-4 w-4 text-emerald-600" />
                          Vehicle Parking Bay Needed?
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {(['None', '2-Wheeler', '4-Wheeler', 'Bus / Tempo'] as const).map((pt) => (
                            <button
                              key={pt}
                              type="button"
                              onClick={() => setParkingType(pt)}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                                parkingType === pt
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-slate-50 text-slate-600 border-slate-200'
                              }`}
                            >
                              {pt}
                              {pt === '2-Wheeler' && parkingCaps ? ` (${parkingCaps.twoWheeler})` : ''}
                              {pt === '4-Wheeler' && parkingCaps ? ` (${parkingCaps.fourWheeler})` : ''}
                              {pt === 'Bus / Tempo' && parkingCaps ? ` (${parkingCaps.heavy})` : ''}
                            </button>
                          ))}
                        </div>
                      </div>

                      {enrichment.acceptsEcoVoucher && (
                        <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 cursor-pointer">
                          <span className="text-xs font-bold text-emerald-800 flex items-center gap-2">
                            <Leaf className="h-4 w-4 text-emerald-600" />
                            Apply Eco Trash-to-Pass ({ecoVoucherPercent}% Off)
                          </span>
                          <input
                            type="checkbox"
                            checked={applyEcoVoucher}
                            onChange={(e) => setApplyEcoVoucher(e.target.checked)}
                            className="h-4 w-4 accent-emerald-600"
                          />
                        </label>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 flex items-center gap-1 mb-1">
                        <MessageSquare className="h-3.5 w-3.5" /> Dietary / Allergy / Chef Notes
                      </label>
                      <Input
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g., Nut allergy, less spicy fish curry, birthday song at 8 PM"
                        className="h-9 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ═══════════════════════════════════════════════════════ */}
              {/* TAB 3: INTERACTIVE MENU PRE-ORDER & PRINTED MENU CARDS */}
              {/* ═══════════════════════════════════════════════════════ */}
              {activeTab === 'menu' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setMenuViewMode('digital')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 ${
                          menuViewMode === 'digital'
                            ? 'bg-[#EA580C] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        <UtensilsCrossed className="h-3.5 w-3.5" />
                        Order Dishes ({restaurant.menu.length})
                      </button>
                      {menuCardImages.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setMenuViewMode('printed')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 ${
                            menuViewMode === 'printed'
                              ? 'bg-[#0078D4] text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <FileImage className="h-3.5 w-3.5" />
                          Printed Menu Cards ({menuCardImages.length})
                        </button>
                      )}
                    </div>

                    {menuViewMode === 'digital' && (
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                          <Input
                            value={menuSearch}
                            onChange={(e) => setMenuSearch(e.target.value)}
                            placeholder="Search dishes..."
                            className="h-8 pl-8 text-xs w-44"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setVegOnly((v) => !v)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                            vegOnly
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-500'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          Veg Only
                        </button>
                      </div>
                    )}
                  </div>

                  {menuViewMode === 'printed' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {menuCardImages.map((img, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-slate-200 bg-slate-50 p-2 overflow-hidden"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img}
                            alt={`Printed Menu Page ${i + 1}`}
                            className="w-full max-h-[420px] object-contain rounded-lg bg-white"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                        {['all', 'goan', 'starters', 'mains', 'tandoor', 'desserts', 'drinks'].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setMenuCat(c)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize whitespace-nowrap ${
                              menuCat === c
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {c === 'all' ? 'All Menu' : c}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto pr-1">
                        {filteredMenu.map((dish: DishItem) => {
                          const qty = orderItems[dish.id] || 0
                          return (
                            <div
                              key={dish.id}
                              className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                {(dish.image || dish.imageUrl) && (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={dish.image || dish.imageUrl}
                                    alt={dish.name}
                                    className="h-12 w-12 rounded-lg object-cover border border-slate-200 shrink-0"
                                  />
                                )}
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className={`h-2.5 w-2.5 rounded-xs border shrink-0 flex items-center justify-center ${
                                        dish.isVeg ? 'border-green-600' : 'border-red-600'
                                      }`}
                                    >
                                      <span
                                        className={`h-1.5 w-1.5 rounded-full ${
                                          dish.isVeg ? 'bg-green-600' : 'bg-red-600'
                                        }`}
                                      />
                                    </span>
                                    <p className="text-xs font-extrabold text-slate-900 truncate">
                                      {dish.name}
                                    </p>
                                  </div>
                                  <p className="text-[10px] text-slate-500 line-clamp-1">{dish.desc}</p>
                                  <p className="text-xs font-black text-[#023E8A] mt-0.5">₹{dish.price}</p>
                                </div>
                              </div>

                              <div className="shrink-0">
                                {qty === 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => updateQty(dish.id, 1)}
                                    className="px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#EA580C] border border-orange-200 text-xs font-extrabold"
                                  >
                                    + Add
                                  </button>
                                ) : (
                                  <div className="flex items-center gap-1.5 bg-[#EA580C] text-white rounded-lg p-1">
                                    <button
                                      type="button"
                                      onClick={() => updateQty(dish.id, -1)}
                                      className="h-5 w-5 rounded bg-black/20 flex items-center justify-center text-xs font-bold"
                                    >
                                      -
                                    </button>
                                    <span className="text-xs font-black px-1">{qty}</span>
                                    <button
                                      type="button"
                                      onClick={() => updateQty(dish.id, 1)}
                                      className="h-5 w-5 rounded bg-black/20 flex items-center justify-center text-xs font-bold"
                                    >
                                      +
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Sticky Bottom Confirmation Footer */}
            <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="text-xs space-y-0.5">
                <p className="font-black text-slate-900">
                  Table {table.label} • {formattedDateLabel} • {formattedTimeRange}
                </p>
                <p className="text-[11px] text-slate-500">
                  {guests} Guests • {occasion}
                  {totalItemsCount > 0 ? ` • ${totalItemsCount} Dishes (Est. ₹${finalTotal})` : ' • No Pre-Order (Pay at Venue)'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {activeTab === 'schedule' && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveTab('requirements')}
                    className="text-xs font-bold"
                  >
                    Next: Requirements →
                  </Button>
                )}
                {activeTab === 'requirements' && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveTab('menu')}
                    className="text-xs font-bold"
                  >
                    Next: Menu Pre-Order →
                  </Button>
                )}
                <Button
                  type="button"
                  onClick={handleConfirm}
                  className="bg-[#EA580C] hover:bg-[#c2410c] text-white text-xs font-extrabold px-5"
                >
                  Confirm Table Booking
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
