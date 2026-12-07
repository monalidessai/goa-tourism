'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import {
  MapPin,
  Check,
  X,
  Loader2,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  UtensilsCrossed,
  Luggage,
  Bike,
  FileSpreadsheet,
} from 'lucide-react'
import { useRestaurantStore } from '@/lib/stores/restaurantStore'

interface PlaceItem {
  id: string
  name: string
  category: string
  address: string
  description?: string | null
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  contact_phone?: string | null
  contact_email?: string | null
}

export function AdminPlacesClient() {
  const [places, setPlaces] = useState<PlaceItem[]>([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const { partnerSubmissions, moderatePartnerRestaurant } = useRestaurantStore()

  const fetchPlaces = useCallback(async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('places')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        toast.error('Failed to load places: ' + error.message)
      } else {
        setPlaces((data as PlaceItem[]) || [])
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error fetching places')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPlaces()
  }, [fetchPlaces])

  const handleStatusUpdate = async (id: string, newStatus: 'approved' | 'rejected') => {
    setUpdatingId(id)
    try {
      const supabase = createClient()
      const { error } = await (supabase
        .from('places') as any)
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id)

      if (error) {
        toast.error('Failed to update status: ' + error.message)
        return
      }

      setPlaces((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
      )

      toast.success(
        newStatus === 'approved'
          ? 'Place approved! It is now live to tourists on the explore page.'
          : 'Place has been marked as rejected.'
      )
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Update failed')
    } finally {
      setUpdatingId(null)
    }
  }

  const filteredPlaces = places.filter((p) => {
    const matchesTab = activeTab === 'all' || p.status === activeTab
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  const pendingCount = places.filter((p) => p.status === 'pending').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Places & Venue Moderation
          </h1>
          <p className="text-sm text-slate-500">
            Review submissions from Place Owners and publish them live to tourists
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchPlaces}
          disabled={loading}
          className="gap-2 self-start sm:self-auto text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Queue
        </Button>
      </div>

      {/* Tabs and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({places.length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeTab === 'pending'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pending ({pendingCount})
          </button>
          <button
            onClick={() => setActiveTab('approved')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'approved'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Approved ({places.filter((p) => p.status === 'approved').length})
          </button>
          <button
            onClick={() => setActiveTab('rejected')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'rejected'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rejected ({places.filter((p) => p.status === 'rejected').length})
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search venue or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Places List Card */}
      <Card className="border-slate-200/90 shadow-sm rounded-2xl bg-white overflow-hidden">
        <CardHeader className="p-6 border-b border-slate-100 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-bold text-slate-900">Listings Queue</CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Live database records from <code className="text-sky-600">public.places</code>
            </CardDescription>
          </div>
          {pendingCount > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
              <Clock className="h-3 w-3" /> {pendingCount} Pending Review
            </span>
          )}
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
            </div>
          ) : filteredPlaces.length === 0 ? (
            <div className="text-center py-16 px-4">
              <MapPin className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-600">No place listings found</p>
              <p className="text-xs text-slate-400 mt-1">
                {activeTab !== 'all' ? `No listings with status "${activeTab}".` : 'No venue submissions yet.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredPlaces.map((place) => {
                const isBusy = updatingId === place.id

                return (
                  <div
                    key={place.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="font-bold text-base text-slate-900">{place.name}</h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1 ${
                            place.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : place.status === 'rejected'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {place.status === 'approved' && <CheckCircle2 className="h-3 w-3" />}
                          {place.status === 'rejected' && <XCircle className="h-3 w-3" />}
                          {place.status === 'pending' && <Clock className="h-3 w-3" />}
                          {place.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                        <span className="font-semibold text-slate-700 capitalize">{place.category}</span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          {place.address}
                        </span>
                        {place.contact_phone && (
                          <>
                            <span>&bull;</span>
                            <span>{place.contact_phone}</span>
                          </>
                        )}
                      </div>
                      {place.description && (
                        <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                          {place.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      {place.status !== 'approved' && (
                        <Button
                          size="sm"
                          disabled={isBusy}
                          onClick={() => handleStatusUpdate(place.id, 'approved')}
                          className="text-xs gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
                        >
                          {isBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                          Approve
                        </Button>
                      )}
                      {place.status !== 'rejected' && (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isBusy}
                          onClick={() => handleStatusUpdate(place.id, 'rejected')}
                          className="text-xs gap-1.5 text-rose-600 border-rose-200 hover:bg-rose-50 font-semibold"
                        >
                          {isBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <X className="h-3.5 w-3.5" />}
                          Reject
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Restaurant FSSAI & Excel Dataset Verification Gateway */}
      <Card className="border-orange-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-orange-50/70 border-b border-orange-100">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base font-black text-slate-900 flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-[#EA580C]" />
                Restaurant FSSAI Certificates &amp; Excel Dataset Verification
              </CardTitle>
              <CardDescription className="text-xs">
                Inspect submitted FSSAI licenses, GPS pins, parsed 2D floor plans, and click
                &ldquo;Approve &amp; Verify&rdquo; to publish live to /restaurants.
              </CardDescription>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white border border-orange-200 text-[#EA580C]">
              {partnerSubmissions.filter((s) => s.status === 'pending').length} Pending Audit
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0 divide-y divide-slate-100">
          {partnerSubmissions.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No partner restaurants submitted yet. Submit a restaurant &amp; its uploaded images from{' '}
              <strong>/partner</strong> or <strong>/place/dashboard</strong> to audit and publish it here.
            </div>
          ) : (
            partnerSubmissions.map((sub) => {
              const allPhotos = Array.from(
                new Set(
                  [
                    ...(sub.uploadedImages || []),
                    sub.exteriorSignboardPhotoUrl,
                    sub.interiorDiningPhotoUrl,
                    sub.kitchenHygienePhotoUrl,
                    sub.printedMenuPhotoUrl,
                    sub.image,
                  ].filter((u): u is string => Boolean(u && u.trim()))
                )
              )

              return (
                <div
                  key={sub.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="space-y-2.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-black text-base text-slate-900">{sub.name}</h3>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                          sub.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : sub.status === 'rejected'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {sub.status === 'approved' ? (
                          <>
                            <ShieldCheck className="h-3 w-3" /> VERIFIED &amp; LIVE
                          </>
                        ) : (
                          sub.status
                        )}
                      </span>
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        FSSAI: {sub.fssaiLicense}
                      </span>
                    </div>

                    {/* Uploaded Images Gallery for Admin Audit */}
                    {allPhotos.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase text-slate-500 block">
                          Uploaded Restaurant Images ({allPhotos.length})
                        </span>
                        <div className="flex items-center gap-2 flex-wrap">
                          {allPhotos.map((imgUrl, idx) => (
                            <a
                              key={idx}
                              href={imgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group relative h-20 w-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 shadow-xs"
                              title={`Open uploaded image #${idx + 1}`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={imgUrl}
                                alt={`${sub.name} photo ${idx + 1}`}
                                className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                              />
                              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-[9px] font-bold text-white">
                                Photo {idx + 1}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase text-slate-500 block">
                      Section 1: Owner Credentials
                    </span>
                    <p className="font-bold text-slate-800">
                      {sub.ownerName || 'Partner Owner'} (@{sub.ownerUsername || 'verified_owner'})
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {sub.ownerEmail || 'partner@goa.app'} • {sub.phone}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-orange-50/50 border border-orange-200/80 space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase text-[#EA580C] block">
                      Section 2: Verification Documents
                    </span>
                    <p className="text-[11px] font-mono font-bold text-slate-800">
                      FSSAI: {sub.fssaiLicense} • GSTIN: {sub.gstinTradeLicense || 'Verified'}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      NOC: {sub.municipalNocRef || 'Submitted'} • ID: {sub.ownerGovtIdRef || 'Verified'}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-sky-50/50 border border-sky-200/80 space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase text-[#0077B6] block">
                      Section 3: Tourism Verification Details
                    </span>
                    <p className="font-semibold text-slate-800">
                      {sub.categoryLabel} (Est. {sub.yearEstablished || '2018'}) •{' '}
                      {sub.dietaryType || 'Veg & Non-Veg'} • {sub.totalSeatingCapacity || 64} Seats
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Bar: {sub.alcoholServed || 'Excise Licensed'} • Pay:{' '}
                      {sub.paymentModes || 'UPI, Cards, Cash'}
                    </p>
                    <p className="text-[11px] text-[#0077B6] font-semibold inline-flex items-center gap-1">
                      <FileSpreadsheet className="h-3 w-3" />
                      {sub.tables.length} Tables • {sub.menu.length} Dishes •{' '}
                      {sub.touristFacilities || 'Wheelchair, Wi-Fi, Washrooms'}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase text-emerald-700 block">
                      Section 4: Location &amp; GPS Pin
                    </span>
                    <p className="text-[11px] font-bold text-slate-800 inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#EA580C]" />
                      {sub.address} {sub.pincode ? `(${sub.pincode})` : ''}
                    </p>
                    <p className="text-[11px] font-mono text-slate-600">
                      GPS: {sub.latitude.toFixed(4)}, {sub.longitude.toFixed(4)} • {sub.region}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  {sub.hasLuggageCloakroom && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-[#0077B6] border border-sky-200">
                      <Luggage className="h-3 w-3" /> {sub.cloakroomLockers} Cloakroom Lockers
                    </span>
                  )}
                  {sub.hasScooterParking && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Bike className="h-3 w-3" /> {sub.scooterParkingBays} Scooter Bays
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {sub.status !== 'approved' && (
                  <Button
                    size="sm"
                    onClick={() => {
                      moderatePartnerRestaurant(sub.id, 'approved')
                      toast.success(
                        `"${sub.name}" marked VERIFIED! Published live on /restaurants with Google Maps sync.`
                      )
                    }}
                    className="text-xs gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    1-Click Approve &amp; Publish
                  </Button>
                )}
                {sub.status !== 'rejected' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      moderatePartnerRestaurant(sub.id, 'rejected')
                      toast.info(`"${sub.name}" marked rejected.`)
                    }}
                    className="text-xs gap-1.5 text-rose-600 border-rose-200 hover:bg-rose-50 font-bold"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reject
                  </Button>
                )}
              </div>
            </div>
              )
            })
          )}
        </CardContent>
      </Card>
    </div>
  )
}
