'use client'

import React, { useMemo, useState } from 'react'
import { CheckCircle2, Users, RefreshCw, Snowflake, Wind, Layers, Search, X, SlidersHorizontal } from 'lucide-react'
import {
  FloorTable,
  TableStatus,
  useRestaurantStore,
} from '@/lib/stores/restaurantStore'
import { toast } from 'sonner'

interface RestaurantFloorPlanSVGProps {
  restaurantId: string
  mode: 'tourist' | 'owner'
  selectedTableId?: string | null
  onSelectTable?: (table: FloorTable) => void
  tablesOverride?: FloorTable[]
}

/**
 * 100% Dynamic, Non-SVG Floor / Section / Table / AC / Non-AC Seating Grid.
 * Groups tables dynamically by Floor -> Section with live AC/Non-AC filter pills.
 */
export function RestaurantFloorPlanSVG({
  restaurantId,
  mode,
  selectedTableId,
  onSelectTable,
  tablesOverride,
}: RestaurantFloorPlanSVGProps) {
  const getFloorPlan = useRestaurantStore((s) => s.getFloorPlan)
  const setTableStatus = useRestaurantStore((s) => s.setTableStatus)
  const floorPlans = useRestaurantStore((s) => s.floorPlans)

  const [acFilter, setAcFilter] = useState<'all' | 'ac' | 'non-ac'>('all')
  const [floorFilter, setFloorFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'occupied' | 'reserved'>('all')
  const [minSeatsFilter, setMinSeatsFilter] = useState<number>(0)

  const rawTables: FloorTable[] =
    tablesOverride && tablesOverride.length > 0
      ? tablesOverride
      : floorPlans[restaurantId] || getFloorPlan(restaurantId)

  const normalizedTables = useMemo(
    () =>
      rawTables.map((t) => ({
        ...t,
        floor: t.floor || (t.zone === 'Beachfront Deck' ? '1st Floor / Deck' : 'Ground Floor'),
        section: t.section || t.zone,
        isAc: typeof t.isAc === 'boolean' ? t.isAc : t.zone === 'AC Indoor',
      })),
    [rawTables]
  )

  const floors = useMemo(
    () => Array.from(new Set(normalizedTables.map((t) => t.floor))),
    [normalizedTables]
  )

  const filteredTables = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return normalizedTables.filter((t) => {
      if (floorFilter !== 'all' && t.floor !== floorFilter) return false
      if (acFilter === 'ac' && !t.isAc) return false
      if (acFilter === 'non-ac' && t.isAc) return false
      if (statusFilter !== 'all' && t.status !== statusFilter) return false
      if (minSeatsFilter > 0 && t.capacity < minSeatsFilter) return false
      if (q) {
        const hay = `${t.label} ${t.floor} ${t.section} ${t.zone} ${t.isAc ? 'ac' : 'non-ac'} ${t.capacity} seats ${t.status}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [normalizedTables, floorFilter, acFilter, statusFilter, minSeatsFilter, searchQuery])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    floorFilter !== 'all' ||
    acFilter !== 'all' ||
    statusFilter !== 'all' ||
    minSeatsFilter > 0

  const resetFilters = () => {
    setSearchQuery('')
    setFloorFilter('all')
    setAcFilter('all')
    setStatusFilter('all')
    setMinSeatsFilter(0)
  }

  // Group by Floor -> Section
  const groupedByFloor = useMemo(() => {
    const map = new Map<string, Map<string, FloorTable[]>>()
    for (const t of filteredTables) {
      const fl = t.floor || 'Ground Floor'
      const sec = t.section || t.zone
      if (!map.has(fl)) map.set(fl, new Map())
      const secMap = map.get(fl)!
      if (!secMap.has(sec)) secMap.set(sec, [])
      secMap.get(sec)!.push(t)
    }
    return map
  }, [filteredTables])

  const availableCount = normalizedTables.filter((t) => t.status === 'available').length
  const occupiedCount = normalizedTables.filter((t) => t.status === 'occupied').length
  const reservedCount = normalizedTables.filter((t) => t.status === 'reserved').length

  const handleTableClick = (table: FloorTable) => {
    if (mode === 'owner') {
      const nextStatus: Record<TableStatus, TableStatus> = {
        available: 'occupied',
        occupied: 'reserved',
        reserved: 'available',
      }
      const next = nextStatus[table.status]
      setTableStatus(restaurantId, table.id, next)
      toast.success(
        `Table ${table.label} (${table.floor} • ${table.section} • ${table.isAc ? 'AC' : 'Non-AC'}) → ${
          next === 'occupied'
            ? 'Walk-In Occupied'
            : next === 'reserved'
            ? 'Reserved'
            : 'Available'
        }`
      )
      return
    }

    if (table.status !== 'available') {
      toast.error(
        `Table ${table.label} is currently ${
          table.status === 'occupied' ? 'occupied by walk-in guests' : 'reserved'
        }. Please pick an available green table.`
      )
      return
    }
    onSelectTable?.(table)
    toast.success(
      `Selected Table ${table.label} (${table.floor} • ${table.section} • ${
        table.isAc ? 'AC' : 'Non-AC'
      } • ${table.capacity} seats)`
    )
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      {/* Header & Live Legend */}
      <div className="px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              {mode === 'owner'
                ? 'Live Walk-In Table Sync (Dynamic Floor, Section & AC/Non-AC Grid)'
                : 'Live Table Seating Layout — Pick Floor, Section & AC / Non-AC'}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {mode === 'owner'
              ? 'Click any table card to cycle Available ↔ Walk-In Occupied ↔ Reserved in real time'
              : 'Filter by floor or AC/Non-AC and click any green table card to reserve'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available ({availableCount})
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            Walk-In ({occupiedCount})
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Reserved ({reservedCount})
          </span>
        </div>
      </div>

      {/* Search & Multi-Filter Bar (Table Search, Floor, AC/Non-AC, Status, Seat Capacity) */}
      <div className="px-4 sm:px-5 py-3 bg-white border-b border-slate-100 space-y-2.5">
        {/* Top Row: Search Box + Status + Min Seats */}
        <div className="flex flex-wrap items-center gap-2 justify-between">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search table (A1, B2), section (VIP, Porch) or seats..."
              className="w-full pl-8 pr-8 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]/30 focus:border-[#0078D4] text-xs font-medium text-slate-800"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
              <SlidersHorizontal className="h-3 w-3" /> Status:
            </span>
            {([
              { id: 'all', label: 'All' },
              { id: 'available', label: 'Open Only' },
              { id: 'occupied', label: 'Walk-In' },
              { id: 'reserved', label: 'Booked' },
            ] as const).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  statusFilter === st.id
                    ? st.id === 'available'
                      ? 'bg-emerald-600 text-white'
                      : st.id === 'occupied'
                      ? 'bg-rose-600 text-white'
                      : st.id === 'reserved'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st.label}
              </button>
            ))}

            <span className="text-[11px] font-bold text-slate-500 ml-1">Seats:</span>
            {[0, 2, 4, 6].map((cap) => (
              <button
                key={cap}
                type="button"
                onClick={() => setMinSeatsFilter(cap)}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  minSeatsFilter === cap
                    ? 'bg-[#0078D4] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cap === 0 ? 'Any' : `${cap}+`}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-2 py-1 rounded-lg text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Bottom Row: Floor Pills + AC/Non-AC Pills + Match Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mr-1">
              <Layers className="h-3.5 w-3.5" /> Floor:
            </span>
            <button
              type="button"
              onClick={() => setFloorFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                floorFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Floors
            </button>
            {floors.map((fl) => (
              <button
                key={fl}
                type="button"
                onClick={() => setFloorFilter(fl)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  floorFilter === fl
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {fl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(['all', 'ac', 'non-ac'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setAcFilter(f)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors ${
                  acFilter === f
                    ? f === 'ac'
                      ? 'bg-[#0077B6] text-white'
                      : f === 'non-ac'
                      ? 'bg-[#EA580C] text-white'
                      : 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f === 'ac' && <Snowflake className="h-3 w-3" />}
                {f === 'non-ac' && <Wind className="h-3 w-3" />}
                {f === 'all' ? 'All AC/Non-AC' : f === 'ac' ? 'AC Only' : 'Non-AC Only'}
              </button>
            ))}
            <span className="text-[11px] font-bold text-slate-500 ml-1">
              Showing {filteredTables.length}/{normalizedTables.length}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Non-SVG Floor -> Section -> Table Card Grid */}
      <div className="p-4 sm:p-5 bg-[#FAF9F6] space-y-5">
        {groupedByFloor.size === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500 bg-white rounded-xl border border-slate-200">
            No tables match the selected floor / AC filter.
          </div>
        ) : (
          Array.from(groupedByFloor.entries()).map(([floorName, sectionsMap]) => (
            <div key={floorName} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-extrabold tracking-wide">
                  🏢 {floorName}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {Array.from(sectionsMap.entries()).map(([sectionName, sectionTables]) => {
                  const hasAc = sectionTables.some((t) => t.isAc)
                  return (
                    <div
                      key={sectionName}
                      className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                        <span className="text-xs font-black text-slate-900 uppercase tracking-wide">
                          {sectionName}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            hasAc
                              ? 'bg-sky-50 text-[#0077B6] border border-sky-200'
                              : 'bg-orange-50 text-[#EA580C] border border-orange-200'
                          }`}
                        >
                          {hasAc ? (
                            <>
                              <Snowflake className="h-3 w-3" /> AC Zone
                            </>
                          ) : (
                            <>
                              <Wind className="h-3 w-3" /> Non-AC Zone
                            </>
                          )}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {sectionTables.map((table) => {
                          const isSelected = selectedTableId === table.id
                          const statusStyle = isSelected
                            ? 'bg-[#EA580C] text-white border-[#9A3412] ring-2 ring-orange-300'
                            : table.status === 'available'
                            ? 'bg-emerald-50/70 text-emerald-950 border-emerald-300 hover:bg-emerald-100/80'
                            : table.status === 'occupied'
                            ? 'bg-rose-50/80 text-rose-950 border-rose-300'
                            : 'bg-amber-50/80 text-amber-950 border-amber-300'

                          return (
                            <button
                              key={table.id}
                              type="button"
                              onClick={() => handleTableClick(table)}
                              className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${statusStyle}`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-sm font-black">{table.label}</span>
                                <span
                                  className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                                    isSelected
                                      ? 'bg-white/20 text-white'
                                      : table.isAc
                                      ? 'bg-sky-100 text-sky-800'
                                      : 'bg-orange-100 text-orange-800'
                                  }`}
                                >
                                  {table.isAc ? 'AC' : 'Non-AC'}
                                </span>
                              </div>
                              <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold opacity-90">
                                <span className="inline-flex items-center gap-1">
                                  <Users className="h-3 w-3" /> {table.capacity} Seats
                                </span>
                                <span className="text-[10px] uppercase font-extrabold">
                                  {isSelected
                                    ? 'Picked'
                                    : table.status === 'available'
                                    ? 'Open'
                                    : table.status === 'occupied'
                                    ? 'Walk-In'
                                    : 'Booked'}
                                </span>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer status bar */}
      <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        {mode === 'tourist' ? (
          selectedTableId ? (
            <span className="inline-flex items-center gap-1.5 font-bold text-[#EA580C]">
              <CheckCircle2 className="h-4 w-4" />
              Table {normalizedTables.find((t) => t.id === selectedTableId)?.label} locked for your
              reservation
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Users className="h-3.5 w-3.5" />
              Tap any green table card above to lock your exact floor, section &amp; AC preference
            </span>
          )
        ) : (
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
            <RefreshCw className="h-3.5 w-3.5" />
            Synced live with tourist booking page &amp; walk-in desk
          </span>
        )}
        <span className="text-[11px] font-semibold text-slate-400">
          Dynamic Non-SVG Seating Layout ({normalizedTables.length} Tables)
        </span>
      </div>
    </div>
  )
}
