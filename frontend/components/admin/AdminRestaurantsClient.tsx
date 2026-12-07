'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import {
  UtensilsCrossed,
  ShieldCheck,
  MapPin,
  FileSpreadsheet,
  Luggage,
  Bike,
  Check,
  X,
  Search,
  FileCheck2,
  UserCheck,
  Store,
  Clock,
  ExternalLink,
  Image as ImageIcon,
} from 'lucide-react'
import { useRestaurantStore } from '@/lib/stores/restaurantStore'

export function AdminRestaurantsClient() {
  const { partnerSubmissions, moderatePartnerRestaurant } = useRestaurantStore()
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [previewImage, setPreviewImage] = useState<{ url: string; title: string } | null>(null)

  const filtered = partnerSubmissions.filter((sub) => {
    const matchesTab = activeTab === 'all' || sub.status === activeTab
    const q = searchQuery.toLowerCase().trim()
    const matchesSearch =
      !q ||
      sub.name.toLowerCase().includes(q) ||
      sub.fssaiLicense.toLowerCase().includes(q) ||
      (sub.ownerName || '').toLowerCase().includes(q) ||
      sub.address.toLowerCase().includes(q)
    return matchesTab && matchesSearch
  })

  const pendingCount = partnerSubmissions.filter((s) => s.status === 'pending').length
  const approvedCount = partnerSubmissions.filter((s) => s.status === 'approved').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <UtensilsCrossed className="h-7 w-7 text-[#EA580C]" />
            Restaurants &amp; Dining Verification Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Audit uploaded legal document scans (FSSAI, PAN, GSTIN, Shack NOC, Excise Bar License),
            all 4 verification sections, uploaded photos, 2D floor plans &amp; menus before
            publishing live.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold">
            {pendingCount} Pending
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold">
            {approvedCount} Verified Live
          </span>
        </div>
      </div>

      {/* Filter Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search restaurant, owner, FSSAI..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
          />
        </div>
      </div>

      {/* Submissions List */}
      {filtered.length === 0 ? (
        <Card className="rounded-2xl border-slate-200">
          <CardContent className="p-10 text-center space-y-2">
            <UtensilsCrossed className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-extrabold text-slate-800">
              No restaurant verification requests found
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              When a Restaurant / Beach Shack Owner uploads their verification documents and submits
              from <strong>/partner</strong> or <strong>/place/dashboard</strong>, the complete
              application and document scans will appear here for approval.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {filtered.map((sub) => {
            const allRestaurantPhotos = Array.from(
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
            const docs = sub.uploadedDocuments || []

            return (
              <Card
                key={sub.id}
                className="rounded-3xl border-slate-200 shadow-sm overflow-hidden bg-white"
              >
                {/* Top Action Bar */}
                <CardHeader className="bg-gradient-to-r from-orange-50/80 via-white to-sky-50/60 border-b border-slate-200 p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <CardTitle className="text-xl font-black text-slate-900">
                          {sub.name}
                        </CardTitle>
                        <span
                          className={`text-[11px] font-extrabold uppercase px-3 py-0.5 rounded-full flex items-center gap-1 ${
                            sub.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : sub.status === 'rejected'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {sub.status === 'approved' ? (
                            <>
                              <ShieldCheck className="h-3.5 w-3.5" /> VERIFIED &amp; LIVE
                            </>
                          ) : (
                            <>
                              <Clock className="h-3.5 w-3.5" /> {sub.status}
                            </>
                          )}
                        </span>
                        <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-900 text-white">
                          FSSAI: {sub.fssaiLicense}
                        </span>
                      </div>
                      <CardDescription className="text-xs text-slate-600">
                        Submitted: {new Date(sub.submittedAt).toLocaleString()} • Category:{' '}
                        <strong>{sub.categoryLabel}</strong> • {sub.region}
                      </CardDescription>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {sub.status !== 'approved' && (
                        <Button
                          size="sm"
                          onClick={() => {
                            moderatePartnerRestaurant(sub.id, 'approved')
                            toast.success(
                              `"${sub.name}" approved & marked VERIFIED! Now live on User Dashboard & /restaurants.`
                            )
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs gap-1.5 rounded-xl h-9 px-4"
                        >
                          <Check className="h-4 w-4" />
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
                          className="text-rose-600 border-rose-200 hover:bg-rose-50 font-bold text-xs gap-1.5 rounded-xl h-9 px-4"
                        >
                          <X className="h-4 w-4" />
                          Reject
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-5 space-y-5">
                  {/* 4 Complete Sections Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* SECTION 1: OWNER CREDENTIALS */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-slate-900 pb-1 border-b border-slate-200">
                        <UserCheck className="h-4 w-4 text-slate-700" />
                        Section 1: Owner &amp; Outlet Credentials
                      </div>
                      <p>
                        <strong>Owner Name:</strong> {sub.ownerName || '—'}
                      </p>
                      <p>
                        <strong>Username:</strong> <code>@{sub.ownerUsername || '—'}</code>
                      </p>
                      <p>
                        <strong>Email:</strong> {sub.ownerEmail || '—'}
                      </p>
                      <p>
                        <strong>Owner Mobile:</strong> {sub.phone}
                      </p>
                      <p>
                        <strong>WhatsApp Booking Desk:</strong> {sub.reservationWhatsapp || sub.phone}
                      </p>
                    </div>

                    {/* SECTION 2: LEGAL & VERIFICATION DOCUMENTS */}
                    <div className="p-4 rounded-2xl bg-orange-50/40 border border-orange-200 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#EA580C] pb-1 border-b border-orange-200">
                        <FileCheck2 className="h-4 w-4" />
                        Section 2: Legal, FSSAI &amp; Payout Documents
                      </div>
                      <p>
                        <strong>FSSAI License:</strong>{' '}
                        <code className="font-mono font-bold">{sub.fssaiLicense}</code> (Expires:{' '}
                        {sub.fssaiExpiryDate || '2028-03-31'})
                      </p>
                      <p>
                        <strong>Business PAN:</strong>{' '}
                        <code className="font-mono font-bold">{sub.businessPan || sub.ownerGovtIdRef || '—'}</code>
                      </p>
                      <p>
                        <strong>Goa GSTIN / Trade License:</strong>{' '}
                        <code className="font-mono">{sub.gstinTradeLicense || '—'}</code>
                      </p>
                      <p>
                        <strong>Shack Permit / Panchayat NOC:</strong> {sub.municipalNocRef || '—'}
                      </p>
                      <p>
                        <strong>Goa Excise Liquor License:</strong>{' '}
                        {sub.goaExciseLicense || sub.fireCoastalClearanceRef || 'N/A'}
                      </p>
                      <p>
                        <strong>Payout UPI / Bank Ref:</strong>{' '}
                        <code className="font-mono">{sub.settlementUpiRef || '—'}</code>
                      </p>
                    </div>

                    {/* SECTION 3: RESTAURANT & TOURISM DETAILS */}
                    <div className="p-4 rounded-2xl bg-sky-50/40 border border-sky-200 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#0077B6] pb-1 border-b border-sky-200">
                        <Store className="h-4 w-4" />
                        Section 3: Restaurant, Food &amp; Shack Profile
                      </div>
                      <p>
                        <strong>Est. Year &amp; Season:</strong> {sub.yearEstablished || '2018'} •{' '}
                        {sub.seasonalOperation || 'All-Year'}
                      </p>
                      <p>
                        <strong>Dietary &amp; Cuisines:</strong> {sub.dietaryType || 'Veg & Non-Veg'} •{' '}
                        {sub.cuisines || 'Goan Coastal'}
                      </p>
                      <p>
                        <strong>Must-Try Dishes:</strong> {sub.signatureDishes || '—'}
                      </p>
                      <p>
                        <strong>Meal Slots &amp; Service:</strong> {sub.mealSlotsAndService || 'Dine-In'}
                      </p>
                      <p>
                        <strong>Capacity &amp; Zones:</strong> {sub.totalSeatingCapacity || 64} Guests ({sub.seatingZones || 'AC / Porch / Deck'})
                      </p>
                      <p>
                        <strong>Timings &amp; Cost for Two:</strong> {sub.openingHours || '10 AM – 11:30 PM'} ({sub.weeklyOff || 'Open All Days'}) • {sub.costForTwo || '₹1,200'}
                      </p>
                      <p>
                        <strong>Partner Offer &amp; Bar:</strong> {sub.partnerOfferDiscount || 'Flat 15% Off'} • {sub.alcoholServed || 'Excise Licensed'}
                      </p>
                      <p>
                        <strong>Payments &amp; Accessibility:</strong> {sub.paymentModes || 'UPI, Cards, Cash'} • {sub.touristFacilities || 'Wheelchair, Wi-Fi, Washrooms'}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {sub.hasLuggageCloakroom && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-sky-200 text-[#0077B6] font-bold">
                            <Luggage className="h-3 w-3" /> {sub.cloakroomLockers} Lockers
                          </span>
                        )}
                        {sub.hasScooterParking && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-emerald-200 text-emerald-700 font-bold">
                            <Bike className="h-3 w-3" /> Parking: {sub.scooterParkingBays} (2W) •{' '}
                            {sub.fourWheelerParkingBays ?? 0} (4W) •{' '}
                            {sub.heavyVehicleParkingBays ?? 0} (Bus/6W+)
                          </span>
                        )}
                      </div>
                    </div>

                    {/* SECTION 4: LOCATION & GPS PIN */}
                    <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-emerald-700 pb-1 border-b border-emerald-200">
                        <MapPin className="h-4 w-4" />
                        Section 4: Location, Beach Plot &amp; GPS Pin
                      </div>
                      <p>
                        <strong>Shack / Shop Plot No:</strong> {sub.shackOrPlotNo || '—'}
                      </p>
                      <p>
                        <strong>Full Address:</strong> {sub.address}
                      </p>
                      <p>
                        <strong>Beach / Locality:</strong> {sub.beachOrLocality || '—'} •{' '}
                        <strong>Landmark:</strong> {sub.landmark || '—'}
                      </p>
                      <p>
                        <strong>Taluka / Region / Pin:</strong> {sub.taluka || 'Bardez'} •{' '}
                        {sub.region} • {sub.pincode || '403509'}
                      </p>
                      <p className="font-mono">
                        <strong>GPS Coordinates:</strong> {sub.latitude.toFixed(4)}, {sub.longitude.toFixed(4)}
                      </p>
                      {sub.googleMapsLink && (
                        <a
                          href={sub.googleMapsLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-700 font-bold hover:underline pt-1"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> Open Google Maps Pin
                        </a>
                      )}
                    </div>
                  </div>

                  {/* UPLOADED VERIFICATION DOCUMENT SCANS / PHOTOS */}
                  <div className="p-4 rounded-2xl border border-orange-200 bg-orange-50/30 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase text-[#EA580C] flex items-center gap-1.5">
                        <FileCheck2 className="h-4 w-4" />
                        Uploaded Legal &amp; Verification Document Photos ({docs.length})
                      </span>
                    </div>
                    {docs.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        No scanned document images attached yet — verified via Document IDs above.
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                        {docs.map((doc) => (
                          <button
                            key={doc.key}
                            type="button"
                            onClick={() => setPreviewImage({ url: doc.dataUrl, title: doc.label })}
                            className="group text-left rounded-xl border border-orange-200 bg-white overflow-hidden shadow-xs hover:border-[#EA580C] transition-all"
                          >
                            <div className="h-24 w-full bg-slate-100 overflow-hidden">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={doc.dataUrl}
                                alt={doc.label}
                                className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                              />
                            </div>
                            <div className="p-2">
                              <p className="text-[10px] font-extrabold text-slate-900 line-clamp-1">
                                {doc.label}
                              </p>
                              <p className="text-[9px] text-slate-500 truncate">{doc.fileName}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* IMAGE SECTION 1: RESTAURANT PLACE IMAGES & IMAGE SECTION 2: MENU CARD IMAGES */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl border border-sky-200 bg-sky-50/30 space-y-2.5">
                      <span className="text-xs font-extrabold uppercase text-[#0077B6] flex items-center gap-1.5">
                        <ImageIcon className="h-4 w-4" />
                        Section 1: Restaurant Place Images (
                        {(sub.placeImages && sub.placeImages.length > 0
                          ? sub.placeImages
                          : allRestaurantPhotos
                        ).length}
                        )
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {(sub.placeImages && sub.placeImages.length > 0
                          ? sub.placeImages
                          : allRestaurantPhotos
                        ).map((imgUrl, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setPreviewImage({
                                url: imgUrl,
                                title: `${sub.name} — Place Image ${idx + 1}`,
                              })
                            }
                            className="group relative h-24 rounded-xl overflow-hidden border border-sky-200 bg-white"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imgUrl}
                              alt={`${sub.name} place ${idx + 1}`}
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                            />
                            <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-[9px] font-bold text-white">
                              Place #{idx + 1}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl border border-orange-200 bg-orange-50/30 space-y-2.5">
                      <span className="text-xs font-extrabold uppercase text-[#EA580C] flex items-center gap-1.5">
                        <ImageIcon className="h-4 w-4" />
                        Section 2: Printed Menu Card Images (
                        {(sub.menuCardImages || (sub.printedMenuPhotoUrl ? [sub.printedMenuPhotoUrl] : [])).length}
                        )
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {(sub.menuCardImages || (sub.printedMenuPhotoUrl ? [sub.printedMenuPhotoUrl] : [])).map(
                          (imgUrl, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() =>
                                setPreviewImage({
                                  url: imgUrl,
                                  title: `${sub.name} — Menu Card ${idx + 1}`,
                                })
                              }
                              className="group relative h-24 rounded-xl overflow-hidden border border-orange-200 bg-white"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={imgUrl}
                                alt={`${sub.name} menu ${idx + 1}`}
                                className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                              />
                              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-[9px] font-bold text-white">
                                Menu #{idx + 1}
                              </span>
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* DYNAMIC NON-SVG FLOOR / SECTION / TABLE / AC / NON-AC DATA & MENU WITH DISH IMAGES */}
                  <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-extrabold uppercase text-[#0077B6] flex items-center gap-1.5">
                        <FileSpreadsheet className="h-4 w-4" />
                        Dynamic Floor, Section, Table &amp; AC / Non-AC Layout ({sub.tables.length} Tables)
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {sub.tables.map((t) => (
                          <span
                            key={t.id}
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${
                              t.isAc ?? t.zone === 'AC Indoor'
                                ? 'bg-sky-50 border-sky-200 text-[#0077B6]'
                                : 'bg-orange-50 border-orange-200 text-[#EA580C]'
                            }`}
                          >
                            {t.floor || 'Ground Floor'} • {t.section || t.zone} •{' '}
                            <strong>{t.label}</strong> ({t.capacity} seats •{' '}
                            {t.isAc ?? t.zone === 'AC Indoor' ? 'AC' : 'Non-AC'})
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      <span className="text-xs font-extrabold uppercase text-[#EA580C] block">
                        Menu Items with Individual Dish Images ({sub.menu.length} Dishes)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {sub.menu.map((dish) => (
                          <div
                            key={dish.id}
                            className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center gap-2.5"
                          >
                            {dish.image && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPreviewImage({ url: dish.image!, title: dish.name })
                                }
                                className="h-12 w-14 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={dish.image}
                                  alt={dish.name}
                                  className="h-full w-full object-cover"
                                />
                              </button>
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-slate-900 truncate">
                                {dish.isVeg ? '🟢' : '🔴'} {dish.name}
                              </p>
                              <p className="text-[11px] font-bold text-[#EA580C]">
                                ₹{dish.price} • <span className="uppercase text-slate-500">{dish.category}</span>
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Lightbox Modal for Document & Photo Inspection */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-slate-900">{previewImage.title}</h4>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 bg-slate-950 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewImage.url}
                alt={previewImage.title}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
