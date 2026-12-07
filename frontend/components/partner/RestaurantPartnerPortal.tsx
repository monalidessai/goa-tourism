'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  UtensilsCrossed,
  Landmark,
  Waves,
  Package,
  Upload,
  Download,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  ShieldCheck,
  FileSpreadsheet,
  Luggage,
  Bike,
  Leaf,
  Send,
  Sparkles,
  Volume2,
  ExternalLink,
  UserCheck,
  FileCheck2,
  Store,
  Calendar,
  Clock,
  Users,
  Phone,
  Search,
  Car,
  LayoutDashboard,
  Grid2X2,
  Palmtree,
  LogOut,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/lib/stores/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import {
  downloadExcelTemplate,
  parseTemplate1Workbook,
  validateTemplate1Values,
  downloadTemplate1ErrorAnnotatedXlsx,
  parseAndValidateTemplate2Workbook,
  validateStage2Rows,
  downloadTemplate2ErrorAnnotatedXlsx,
  SAMPLE_TEMPLATE1_VALID,
  SAMPLE_TEMPLATE1_WITH_ERRORS,
  SAMPLE_STAGE2_VALID_ROWS,
  SAMPLE_STAGE2_ERROR_ROWS,
  type Template1ValidationReport,
  type ValidationReport,
  type Stage2Row,
} from '@/lib/utils/excelValidator'
import {
  useRestaurantStore,
  DEFAULT_FLOOR_PLAN,
  type FloorTable,
  type LiveVibe,
  type TableZone,
  type UploadedDocProof,
} from '@/lib/stores/restaurantStore'
import { RestaurantFloorPlanSVG } from '@/components/restaurants/RestaurantFloorPlanSVG'
import { RestaurantLiveCrowd } from '@/components/restaurants/RestaurantLiveCrowd'
import type { DishItem } from '@/lib/data/restaurantsData'

type PartnerDomain = 'place' | 'restaurant' | 'activity' | 'package'

export function RestaurantPartnerPortal() {
  const [selectedDomain, setSelectedDomain] = useState<PartnerDomain>('restaurant')
  const [activeSidebarTab, setActiveSidebarTab] = useState<
    'all' | 'bookings' | 'walkin' | 'profile' | 'menu'
  >('all')

  // TEMPLATE 1 — SECTION 1: OWNER CREDENTIALS
  const [ownerName, setOwnerName] = useState('Rohan Naik')
  const [ownerUsername, setOwnerUsername] = useState('rohan_sunsetpalms')
  const [ownerPassword, setOwnerPassword] = useState('GoaShack123!')
  const [ownerEmail, setOwnerEmail] = useState('rohan@sunsetpalmsgoa.in')
  const [phone, setPhone] = useState('+91 98221 44556')
  const [reservationWhatsapp, setReservationWhatsapp] = useState('+91 832 248 9110')

  // TEMPLATE 1 — SECTION 2: REQUIRED VERIFICATION DOCUMENTS (ZOMATO + GOA TOURISM)
  const [fssaiLicense, setFssaiLicense] = useState('10624001009988')
  const [fssaiExpiryDate, setFssaiExpiryDate] = useState('2028-03-31')
  const [fssaiDocUrl, setFssaiDocUrl] = useState('/docs/fssai-sample.svg')
  const [businessPan, setBusinessPan] = useState('ABCDE1234F')
  const [gstinTradeLicense, setGstinTradeLicense] = useState('30AABCS1429B1Z5')
  const [municipalNocRef, setMunicipalNocRef] = useState('GTDC-SHACK-2026-8841')
  const [fireCoastalClearanceRef, setFireCoastalClearanceRef] = useState('GOA-EXCISE-BAR-2026-412')
  const [settlementUpiRef, setSettlementUpiRef] = useState('sunsetpalms.goa@okhdfcbank')
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, UploadedDocProof>>({
    fssai_cert: {
      key: 'fssai_cert',
      label: 'FSSAI Hygiene License Certificate',
      fileName: 'fssai_certificate_10624001009988.svg',
      dataUrl: '/docs/fssai-sample.svg',
    },
    pan_card: {
      key: 'pan_card',
      label: 'Business / Owner PAN Card',
      fileName: 'pan_card_ABCDE1234F.svg',
      dataUrl: '/docs/pan-sample.svg',
    },
    gstin_trade: {
      key: 'gstin_trade',
      label: 'Goa GSTIN / Municipal Trade License',
      fileName: 'gst_reg06_30AABCS1429B1Z5.svg',
      dataUrl: '/docs/gstin-sample.svg',
    },
    shack_noc: {
      key: 'shack_noc',
      label: 'Goa Tourism Shack / Panchayat NOC',
      fileName: 'gtdc_shack_noc_S14.svg',
      dataUrl: '/docs/shack-noc-sample.svg',
    },
    excise_bar: {
      key: 'excise_bar',
      label: 'Goa Excise Liquor / Bar License',
      fileName: 'goa_excise_bar_license.svg',
      dataUrl: '/docs/excise-sample.svg',
    },
    bank_payout: {
      key: 'bank_payout',
      label: 'Cancelled Cheque / Payout UPI QR',
      fileName: 'hdfc_cancelled_cheque_upi.svg',
      dataUrl: '/docs/payout-cheque-sample.svg',
    },
  })

  const REQUIRED_DOC_SLOTS = [
    { key: 'fssai_cert', label: 'FSSAI Hygiene License Certificate' },
    { key: 'pan_card', label: 'Business / Owner PAN Card' },
    { key: 'gstin_trade', label: 'Goa GSTIN / Municipal Trade License' },
    { key: 'shack_noc', label: 'Goa Tourism Shack / Panchayat NOC' },
    { key: 'excise_bar', label: 'Goa Excise Liquor / Bar License' },
    { key: 'bank_payout', label: 'Cancelled Cheque / Payout UPI QR' },
  ]

  const handleDocPhotoUpload = (
    docKey: string,
    docLabel: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const dataUrl = String(ev.target?.result || '')
      if (!dataUrl) return
      setUploadedDocs((prev) => ({
        ...prev,
        [docKey]: {
          key: docKey,
          label: docLabel,
          fileName: file.name,
          dataUrl,
        },
      }))
      toast.success(`Uploaded ${docLabel} (${file.name})`)
    }
    reader.readAsDataURL(file)
  }

  // TEMPLATE 1 — SECTION 3: PLACE / RESTAURANT DETAILS (ZOMATO & GOA.APP STANDARD)
  const [tradeName, setTradeName] = useState('Sunset Palms Beach Shack')
  const [category, setCategory] = useState<'casual' | 'family' | 'veg' | 'shack' | 'multi' | 'fine' | 'cafe'>('shack')
  const [yearEstablished, setYearEstablished] = useState('2018')
  const [seasonalOperation, setSeasonalOperation] = useState('Seasonal Beach Shack (Oct–May)')
  const [dietaryType, setDietaryType] = useState('Veg & Non-Veg (Seafood & Coastal)')
  const [cuisines, setCuisines] = useState('Goan Seafood, Indo-Portuguese, Continental')
  const [signatureDishes, setSignatureDishes] = useState('Kingfish Recheado, Goan Prawn Curry, Warm 7-Layer Bebinca')
  const [mealSlotsAndService, setMealSlotsAndService] = useState('Lunch, Sunset Tapas, Dinner | Dine-In, Beach Bed Service, Pre-Order')
  const [totalSeatingCapacity, setTotalSeatingCapacity] = useState('64')
  const [seatingZones, setSeatingZones] = useState('AC Indoor, Non-AC Porch, Beachfront Deck')
  const [openingHours, setOpeningHours] = useState('10:00 AM - 11:30 PM')
  const [weeklyOff, setWeeklyOff] = useState('None (Open All 7 Days)')
  const [costForTwo, setCostForTwo] = useState('1200')
  const [partnerOfferDiscount, setPartnerOfferDiscount] = useState('Flat 15% Off on Dine-In Bills')
  const [alcoholServed, setAlcoholServed] = useState('Yes - Goa Excise Licensed Bar')
  const [paymentModes, setPaymentModes] = useState('UPI, Visa/Mastercard, International Cards, Cash')
  const [touristFacilities, setTouristFacilities] = useState(
    'Wheelchair Accessible, Clean Washrooms, Free Wi-Fi, Pet-Friendly'
  )
  const [websiteOrInstagram, setWebsiteOrInstagram] = useState('@sunsetpalmsgoa')
  const [exteriorSignboardPhotoUrl, setExteriorSignboardPhotoUrl] = useState(
    '/samples/shack-exterior-signboard.jpg'
  )
  const [interiorDiningPhotoUrl, setInteriorDiningPhotoUrl] = useState(
    '/samples/shack-interior-dining.jpg'
  )
  const [kitchenHygienePhotoUrl, setKitchenHygienePhotoUrl] = useState(
    '/samples/shack-kitchen-hygiene.jpg'
  )
  const [printedMenuPhotoUrl, setPrintedMenuPhotoUrl] = useState(
    '/samples/printed-menu-page1.svg'
  )
  const [deviceUploadedPhotos, setDeviceUploadedPhotos] = useState<string[]>([])

  // SECTION A: Dynamic Restaurant Place Image URLs
  const [placeImageUrls, setPlaceImageUrls] = useState<string[]>([
    '/samples/shack-exterior-signboard.jpg',
    '/samples/shack-interior-dining.jpg',
    '/samples/shack-kitchen-hygiene.jpg',
  ])
  const [newPlaceImageUrl, setNewPlaceImageUrl] = useState('')

  // SECTION B1: Dynamic Printed Menu Card Image URLs
  const [menuCardImageUrls, setMenuCardImageUrls] = useState<string[]>([
    '/samples/printed-menu-page1.svg',
    '/samples/printed-menu-page2.svg',
  ])
  const [newMenuCardImageUrl, setNewMenuCardImageUrl] = useState('')

  // Dynamic Non-SVG Floor / Section / Table / AC-Non-AC Builder inputs
  const [newTableFloor, setNewTableFloor] = useState('Ground Floor')
  const [newTableSection, setNewTableSection] = useState('Main Hall')
  const [newTableLabel, setNewTableLabel] = useState('T5')
  const [newTableCapacity, setNewTableCapacity] = useState(4)
  const [newTableIsAc, setNewTableIsAc] = useState(true)

  // Dynamic Menu Dish (with Per-Dish Image URL) Builder inputs
  const [newDishName, setNewDishName] = useState('')
  const [newDishCategory, setNewDishCategory] = useState<DishItem['category']>('goan')
  const [newDishPrice, setNewDishPrice] = useState('380')
  const [newDishIsVeg, setNewDishIsVeg] = useState(false)
  const [newDishDesc, setNewDishDesc] = useState('')
  const [newDishImageUrl, setNewDishImageUrl] = useState('')

  const [description, setDescription] = useState(
    'Established in 2018 on Anjuna Cliff, Sunset Palms is an Excise-licensed coastal shack serving fresh Goan seafood with wheelchair access, clean washrooms, and monitored cloakroom lockers.'
  )
  const [vibe, setVibe] = useState<LiveVibe>('Chill Acoustic Lounge')
  const [soundLevelDb, setSoundLevelDb] = useState(62)
  const [hasLuggageCloakroom, setHasLuggageCloakroom] = useState(true)
  const [cloakroomLockers, setCloakroomLockers] = useState(12)
  const [hasScooterParking, setHasScooterParking] = useState(true)
  const [scooterParkingBays, setScooterParkingBays] = useState(24)
  const [fourWheelerParkingBays, setFourWheelerParkingBays] = useState(10)
  const [heavyVehicleParkingBays, setHeavyVehicleParkingBays] = useState(2)
  const [acceptsEcoVoucher, setAcceptsEcoVoucher] = useState(true)

  // TEMPLATE 1 — SECTION 4: LOCATION, BEACH PLOT & GOOGLE MAPS GPS PIN
  const [shackOrPlotNo, setShackOrPlotNo] = useState('Anjuna Beach Plot S-14')
  const [address, setAddress] = useState('Anjuna Cliff Road, North Goa 403509')
  const [beachOrLocality, setBeachOrLocality] = useState('Anjuna Beach')
  const [landmark, setLandmark] = useState('Near Curlies & South Anjuna Cliff')
  const [taluka, setTaluka] = useState('Bardez')
  const [region, setRegion] = useState<'North Goa' | 'South Goa' | 'Panaji'>('North Goa')
  const [pincode, setPincode] = useState('403509')
  const [latitude, setLatitude] = useState('15.5736')
  const [longitude, setLongitude] = useState('73.7407')
  const [googleMapsLink, setGoogleMapsLink] = useState('https://maps.google.com/?q=15.5736,73.7407')

  // Validation Reports
  const [template1Report, setTemplate1Report] = useState<Template1ValidationReport | null>(null)
  const [stage2Report, setStage2Report] = useState<ValidationReport<Stage2Row> | null>(null)

  // Parsed Stage 2 Tables & Menu
  const [parsedTables, setParsedTables] = useState<FloorTable[]>(DEFAULT_FLOOR_PLAN)
  const [parsedMenu, setParsedMenu] = useState<DishItem[]>([
    {
      id: 'm1',
      name: 'Goan Kingfish Recheado',
      price: 520,
      desc: 'Fresh catch stuffed with tangy red recheado masala',
      isVeg: false,
      isBestseller: true,
      category: 'goan',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800',
    },
    {
      id: 'm2',
      name: 'Crispy Mushroom Xacuti Bites',
      price: 290,
      desc: 'Roasted coconut & Goan spice glazed mushrooms',
      isVeg: true,
      category: 'starters',
      image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800',
    },
    {
      id: 'm3',
      name: 'Kokum Sunset Cooler',
      price: 160,
      desc: 'Fresh coastal kokum infused with mint & lime',
      isVeg: true,
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800',
    },
  ])

  const [syncTargetId, setSyncTargetId] = useState('')
  const [bookingFilter, setBookingFilter] = useState<'all' | 'confirmed' | 'checked-in' | 'completed' | 'cancelled'>('all')
  const [bookingSearch, setBookingSearch] = useState('')
  const {
    submitPartnerRestaurant,
    partnerSubmissions,
    setFloorPlan,
    bookedPasses,
    updateBookedPassStatus,
  } = useRestaurantStore()
  const clearAuth = useAuthStore((s) => s.clearAuth)

  const handleSignOut = async () => {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
    } catch {
      // Proceed with local sign-out even if Supabase session is already cleared
    }
    clearAuth()
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem('partner-session')
        window.localStorage.removeItem('partner-session')
      } catch {
        // ignore storage errors
      }
      toast.success('Signed out of Restaurant Admin Console')
      window.location.replace('/partner/login')
    }
  }

  const currentDraftVenueId = `partner-${(tradeName || 'my-restaurant')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`
  const activeSyncId = syncTargetId || currentDraftVenueId

  const applyTemplate1Report = (report: Template1ValidationReport) => {
    setTemplate1Report(report)
    const d = report.data
    if (d.owner_name) setOwnerName(d.owner_name)
    if (d.owner_username) setOwnerUsername(d.owner_username)
    if (d.owner_password) setOwnerPassword(d.owner_password)
    if (d.owner_email) setOwnerEmail(d.owner_email)
    if (d.owner_phone) setPhone(d.owner_phone)
    if (d.reservation_whatsapp) setReservationWhatsapp(d.reservation_whatsapp)
    if (d.fssai_license) setFssaiLicense(d.fssai_license)
    if (d.fssai_expiry_date) setFssaiExpiryDate(d.fssai_expiry_date)
    if (d.fssai_doc_url) setFssaiDocUrl(d.fssai_doc_url)
    if (d.business_pan) setBusinessPan(d.business_pan)
    if (d.gstin_trade_license) setGstinTradeLicense(d.gstin_trade_license)
    if (d.goa_shack_or_trade_permit) setMunicipalNocRef(d.goa_shack_or_trade_permit)
    if (d.goa_excise_liquor_license) setFireCoastalClearanceRef(d.goa_excise_liquor_license)
    if (d.settlement_upi_or_bank_ref) setSettlementUpiRef(d.settlement_upi_or_bank_ref)

    // Sync all 6 Verification Document Image URLs from uploaded Template 1 (.xlsx)
    const excelDocPairs: [string, string, string][] = [
      ['fssai_cert', 'FSSAI Hygiene License Certificate', d.fssai_doc_url],
      ['pan_card', 'Business / Owner PAN Card', d.pan_card_doc_url],
      ['gstin_trade', 'Goa GSTIN / Municipal Trade License', d.gstin_trade_doc_url],
      ['shack_noc', 'Goa Tourism Shack / Panchayat NOC', d.shack_noc_doc_url],
      ['excise_bar', 'Goa Excise Liquor / Bar License', d.excise_bar_doc_url],
      ['bank_payout', 'Cancelled Cheque / Payout UPI QR', d.bank_payout_doc_url],
    ]
    setUploadedDocs((prev) => {
      const next = { ...prev }
      for (const [k, label, url] of excelDocPairs) {
        if (url && url.trim()) {
          const cleanUrl = url.trim()
          const derivedName = cleanUrl.split('/').pop()?.split('?')[0] || 'from_excel_url.svg'
          next[k] = { key: k, label, fileName: derivedName, dataUrl: cleanUrl }
        }
      }
      return next
    })
    if (d.trade_name) setTradeName(d.trade_name)
    if (['casual', 'family', 'veg', 'shack', 'multi', 'fine', 'cafe'].includes(d.category)) {
      setCategory(d.category as any)
    }
    if (d.year_established) setYearEstablished(d.year_established)
    if (d.seasonal_operation) setSeasonalOperation(d.seasonal_operation)
    if (d.dietary_type) setDietaryType(d.dietary_type)
    if (d.cuisines) setCuisines(d.cuisines)
    if (d.signature_dishes) setSignatureDishes(d.signature_dishes)
    if (d.meal_slots_and_service) setMealSlotsAndService(d.meal_slots_and_service)
    if (d.total_seating_capacity) setTotalSeatingCapacity(d.total_seating_capacity)
    if (d.seating_zones) setSeatingZones(d.seating_zones)
    if (d.opening_hours) setOpeningHours(d.opening_hours)
    if (d.weekly_off) setWeeklyOff(d.weekly_off)
    if (d.cost_for_two) setCostForTwo(d.cost_for_two)
    if (d.partner_offer_discount) setPartnerOfferDiscount(d.partner_offer_discount)
    if (d.alcohol_served) setAlcoholServed(d.alcohol_served)
    if (d.payment_modes) setPaymentModes(d.payment_modes)
    if (d.tourist_facilities) setTouristFacilities(d.tourist_facilities)
    if (d.website_or_instagram) setWebsiteOrInstagram(d.website_or_instagram)
    if (d.exterior_signboard_photo_url) setExteriorSignboardPhotoUrl(d.exterior_signboard_photo_url)
    if (d.interior_dining_photo_url) setInteriorDiningPhotoUrl(d.interior_dining_photo_url)
    if (d.kitchen_hygiene_photo_url) setKitchenHygienePhotoUrl(d.kitchen_hygiene_photo_url)
    if (d.printed_menu_photo_url) setPrintedMenuPhotoUrl(d.printed_menu_photo_url)
    const syncedPlaceUrls = [
      d.exterior_signboard_photo_url,
      d.interior_dining_photo_url,
      d.kitchen_hygiene_photo_url,
    ].filter((u) => Boolean(u && u.trim()))
    if (syncedPlaceUrls.length > 0) {
      setPlaceImageUrls(Array.from(new Set(syncedPlaceUrls)))
    }
    if (d.printed_menu_photo_url) {
      setMenuCardImageUrls((prev) => Array.from(new Set([d.printed_menu_photo_url, ...prev])))
    }
    if (d.description) setDescription(d.description)
    if (d.shack_or_shop_plot_no) setShackOrPlotNo(d.shack_or_shop_plot_no)
    if (d.address) setAddress(d.address)
    if (d.beach_or_locality) setBeachOrLocality(d.beach_or_locality)
    if (d.landmark) setLandmark(d.landmark)
    if (d.taluka) setTaluka(d.taluka)
    if (d.region === 'North Goa' || d.region === 'South Goa' || d.region === 'Panaji') {
      setRegion(d.region)
    }
    if (d.pincode) setPincode(d.pincode)
    if (d.latitude) setLatitude(d.latitude)
    if (d.longitude) setLongitude(d.longitude)
    if (d.google_maps_link) setGoogleMapsLink(d.google_maps_link)
    if (d.cloakroom_lockers && !isNaN(Number(d.cloakroom_lockers))) {
      const n = Math.max(0, Number(d.cloakroom_lockers))
      setCloakroomLockers(n)
      setHasLuggageCloakroom(n > 0)
    }
    if (d.scooter_parking_bays && !isNaN(Number(d.scooter_parking_bays))) {
      const n = Math.max(0, Number(d.scooter_parking_bays))
      setScooterParkingBays(n)
      if (n > 0) setHasScooterParking(true)
    }
    if (d.four_wheeler_parking_bays && !isNaN(Number(d.four_wheeler_parking_bays))) {
      const n = Math.max(0, Number(d.four_wheeler_parking_bays))
      setFourWheelerParkingBays(n)
      if (n > 0) setHasScooterParking(true)
    }
    if (d.heavy_vehicle_parking_bays && !isNaN(Number(d.heavy_vehicle_parking_bays))) {
      const n = Math.max(0, Number(d.heavy_vehicle_parking_bays))
      setHeavyVehicleParkingBays(n)
      if (n > 0) setHasScooterParking(true)
    }

    if (report.errorCount > 0) {
      toast.error(
        `Template 1 found ${report.errorCount} error(s) across Sections 1–4. Download the [ERROR REMARKS] .xlsx file to fix.`
      )
    } else {
      toast.success(
        `Template 1 validated cleanly (${report.validCount}/${report.totalFields} fields)! Ready for Platform Admin verification.`
      )
    }
  }

  const applyStage2Report = (report: ValidationReport<Stage2Row>) => {
    setStage2Report(report)
    if (report.errorCount > 0) {
      toast.error(
        `Template 2 found ${report.errorCount} error row(s) (invalid capacities / negative prices). Download [ERROR REMARKS] .xlsx.`
      )
      return
    }

    const validRows = report.rows.filter((r) => r.isValid).map((r) => r.data)
    const tableRows = validRows.filter((r) => r.row_type === 'TABLE')
    const menuRows = validRows.filter((r) => r.row_type === 'MENU')

    if (tableRows.length > 0) {
      const zoneOffsets: Record<TableZone, { startX: number; count: number }> = {
        'AC Indoor': { startX: 45, count: 0 },
        'Non-AC Porch': { startX: 285, count: 0 },
        'Beachfront Deck': { startX: 545, count: 0 },
      }
      const generatedTables: FloorTable[] = tableRows.map((row, idx) => {
        const zRaw = row.zone_or_category.toLowerCase()
        let zone: TableZone = 'AC Indoor'
        if (zRaw.includes('beach')) zone = 'Beachfront Deck'
        else if (zRaw.includes('porch') || zRaw.includes('non-ac')) zone = 'Non-AC Porch'
        const slot = zoneOffsets[zone]
        const col = slot.count % 2
        const r = Math.floor(slot.count / 2)
        slot.count += 1
        const isAc = row.dietary_or_ac.toLowerCase() === 'ac' || zone === 'AC Indoor'
        return {
          id: `ingested-t-${idx + 1}`,
          label: row.name_or_table_no,
          floor: row.floor || (zone === 'Beachfront Deck' ? '1st Floor / Deck' : 'Ground Floor'),
          section: row.zone_or_category || zone,
          isAc,
          zone,
          capacity: Number(row.capacity_or_price) || 4,
          x: zone === 'Beachfront Deck' ? slot.startX + 15 : slot.startX + col * 105,
          y: 65 + r * 85,
          status: 'available',
        }
      })
      setParsedTables(generatedTables)
    }

    if (menuRows.length > 0) {
      const generatedMenu: DishItem[] = menuRows.map((row, idx) => {
        const cat = (['starters', 'goan', 'mains', 'tandoor', 'desserts', 'drinks'].includes(
          row.zone_or_category.toLowerCase()
        )
          ? row.zone_or_category.toLowerCase()
          : 'mains') as DishItem['category']
        return {
          id: `ingested-m-${idx + 1}`,
          name: row.name_or_table_no,
          price: Number(row.capacity_or_price) || 250,
          desc: row.description || 'Chef special curated Goan preparation',
          isVeg: row.dietary_or_ac.toLowerCase() === 'veg',
          category: cat,
          imageUrl: row.image_url || undefined,
        }
      })
      setParsedMenu(generatedMenu)
    }

    toast.success(
      `Template 2 validated! Parsed ${tableRows.length} floor-plan tables & ${menuRows.length} menu dishes.`
    )
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, stage: 1 | 2) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => {
      const buf = evt.target?.result as ArrayBuffer
      if (!buf) return
      try {
        if (stage === 1) {
          applyTemplate1Report(parseTemplate1Workbook(buf))
        } else {
          applyStage2Report(parseAndValidateTemplate2Workbook(buf))
        }
      } catch {
        toast.error('Could not parse file. Please use our downloaded .xlsx template.')
      }
    }
    reader.readAsArrayBuffer(file)
  }

  const handleSubmitToAdmin = () => {
    const liveReport = validateTemplate1Values({
      owner_name: ownerName,
      owner_username: ownerUsername,
      owner_password: ownerPassword,
      owner_email: ownerEmail,
      owner_phone: phone,
      reservation_whatsapp: reservationWhatsapp,
      fssai_license: fssaiLicense,
      fssai_expiry_date: fssaiExpiryDate,
      fssai_doc_url: uploadedDocs.fssai_cert?.dataUrl || fssaiDocUrl,
      business_pan: businessPan,
      pan_card_doc_url: uploadedDocs.pan_card?.dataUrl || '',
      gstin_trade_license: gstinTradeLicense,
      gstin_trade_doc_url: uploadedDocs.gstin_trade?.dataUrl || '',
      goa_shack_or_trade_permit: municipalNocRef,
      shack_noc_doc_url: uploadedDocs.shack_noc?.dataUrl || '',
      goa_excise_liquor_license: fireCoastalClearanceRef,
      excise_bar_doc_url: uploadedDocs.excise_bar?.dataUrl || '',
      settlement_upi_or_bank_ref: settlementUpiRef,
      bank_payout_doc_url: uploadedDocs.bank_payout?.dataUrl || '',
      trade_name: tradeName,
      category,
      year_established: yearEstablished,
      seasonal_operation: seasonalOperation,
      dietary_type: dietaryType,
      cuisines,
      signature_dishes: signatureDishes,
      meal_slots_and_service: mealSlotsAndService,
      total_seating_capacity: totalSeatingCapacity,
      seating_zones: seatingZones,
      opening_hours: openingHours,
      weekly_off: weeklyOff,
      cost_for_two: costForTwo,
      partner_offer_discount: partnerOfferDiscount,
      alcohol_served: alcoholServed,
      payment_modes: paymentModes,
      tourist_facilities: touristFacilities,
      vibe,
      cloakroom_lockers: String(hasLuggageCloakroom ? cloakroomLockers : 0),
      scooter_parking_bays: String(hasScooterParking ? scooterParkingBays : 0),
      four_wheeler_parking_bays: String(hasScooterParking ? fourWheelerParkingBays : 0),
      heavy_vehicle_parking_bays: String(hasScooterParking ? heavyVehicleParkingBays : 0),
      accepts_eco_voucher: acceptsEcoVoucher ? 'Yes' : 'No',
      website_or_instagram: websiteOrInstagram,
      exterior_signboard_photo_url: exteriorSignboardPhotoUrl,
      interior_dining_photo_url: interiorDiningPhotoUrl,
      kitchen_hygiene_photo_url: kitchenHygienePhotoUrl,
      printed_menu_photo_url: printedMenuPhotoUrl,
      description,
      shack_or_shop_plot_no: shackOrPlotNo,
      address,
      beach_or_locality: beachOrLocality,
      landmark,
      taluka,
      region,
      pincode,
      latitude,
      longitude,
      google_maps_link: googleMapsLink,
    })

    setTemplate1Report(liveReport)
    if (liveReport.errorCount > 0) {
      toast.error(
        `Please fix ${liveReport.errorCount} validation error(s) before submitting to Platform Admin.`
      )
      return
    }

    const slug = tradeName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    const categoryLabels: Record<typeof category, string> = {
      casual: 'Casual Dining',
      family: 'Family Style',
      veg: 'Pure Vegetarian',
      shack: 'Beach Shack',
      multi: 'Multi Cuisine',
      fine: 'Fine Dining',
      cafe: 'Boutique Cafe',
    }

    const cleanPlaceImages = Array.from(
      new Set(
        [
          ...placeImageUrls.map((u) => u.trim()),
          ...deviceUploadedPhotos,
          exteriorSignboardPhotoUrl.trim(),
          interiorDiningPhotoUrl.trim(),
          kitchenHygienePhotoUrl.trim(),
        ].filter(Boolean)
      )
    )
    const cleanMenuCardImages = Array.from(
      new Set(
        [...menuCardImageUrls.map((u) => u.trim()), printedMenuPhotoUrl.trim()].filter(Boolean)
      )
    )
    const allUploadedImages = Array.from(new Set([...cleanPlaceImages, ...cleanMenuCardImages]))

    submitPartnerRestaurant({
      id: `partner-${slug}`,
      slug,
      ownerName: ownerName.trim(),
      ownerUsername: ownerUsername.trim(),
      ownerEmail: ownerEmail.trim(),
      reservationWhatsapp: reservationWhatsapp.trim(),
      fssaiLicense: fssaiLicense.trim(),
      fssaiExpiryDate: fssaiExpiryDate.trim(),
      fssaiDocUrl: fssaiDocUrl.trim(),
      businessPan: businessPan.trim(),
      gstinTradeLicense: gstinTradeLicense.trim(),
      municipalNocRef: municipalNocRef.trim(),
      ownerGovtIdRef: businessPan.trim(),
      fireCoastalClearanceRef: fireCoastalClearanceRef.trim(),
      goaExciseLicense: fireCoastalClearanceRef.trim(),
      settlementUpiRef: settlementUpiRef.trim(),
      uploadedDocuments: Object.values(uploadedDocs),
      name: tradeName.trim(),
      category,
      categoryLabel: categoryLabels[category],
      yearEstablished: yearEstablished.trim(),
      seasonalOperation: seasonalOperation.trim(),
      dietaryType: dietaryType.trim(),
      cuisines: cuisines.trim(),
      signatureDishes: signatureDishes.trim(),
      mealSlotsAndService: mealSlotsAndService.trim(),
      totalSeatingCapacity: Number(totalSeatingCapacity) || 64,
      seatingZones: seatingZones.trim(),
      openingHours: openingHours.trim(),
      weeklyOff: weeklyOff.trim(),
      costForTwo: `₹${costForTwo}`,
      partnerOfferDiscount: partnerOfferDiscount.trim(),
      alcoholServed: alcoholServed.trim(),
      paymentModes: paymentModes.trim(),
      touristFacilities: touristFacilities.trim(),
      websiteOrInstagram: websiteOrInstagram.trim(),
      exteriorSignboardPhotoUrl: exteriorSignboardPhotoUrl.trim(),
      interiorDiningPhotoUrl: interiorDiningPhotoUrl.trim(),
      kitchenHygienePhotoUrl: kitchenHygienePhotoUrl.trim(),
      printedMenuPhotoUrl: printedMenuPhotoUrl.trim(),
      placeImages: cleanPlaceImages,
      menuCardImages: cleanMenuCardImages,
      uploadedImages: allUploadedImages,
      description: description.trim(),
      shackOrPlotNo: shackOrPlotNo.trim(),
      address: address.trim(),
      beachOrLocality: beachOrLocality.trim(),
      landmark: landmark.trim(),
      taluka: taluka.trim(),
      region,
      pincode: pincode.trim(),
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      googleMapsLink: googleMapsLink.trim(),
      phone: phone.trim(),
      vibe,
      soundLevelDb,
      hasLuggageCloakroom,
      cloakroomLockers: hasLuggageCloakroom ? cloakroomLockers : 0,
      hasScooterParking,
      scooterParkingBays: hasScooterParking ? scooterParkingBays : 0,
      fourWheelerParkingBays: hasScooterParking ? fourWheelerParkingBays : 0,
      heavyVehicleParkingBays: hasScooterParking ? heavyVehicleParkingBays : 0,
      acceptsEcoVoucher,
      tables: parsedTables,
      menu: parsedMenu,
      image:
        allUploadedImages[0] ||
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200',
    })

    setFloorPlan(`partner-${slug}`, parsedTables)
    setSyncTargetId(`partner-${slug}`)
    toast.success(
      `All 4 Sections + ${Object.keys(uploadedDocs).length} Document Scans for "${tradeName}" submitted to Platform Admin (/admin/restaurants)!`
    )
  }

  const domainOptions = [
    {
      id: 'restaurant' as const,
      title: 'Restaurant & Beach Shack Owner',
      desc: 'Section-wise .xlsx Templates (Owner, Docs, Details, Location), Dynamic Floor/Table Seating, Guest Bookings & Walk-In Sync',
      icon: UtensilsCrossed,
      badge: 'Restaurant Admin Active',
    },
  ]

  const activeBookingsCount = bookedPasses.filter(
    (b) => (b.bookingStatus || 'confirmed') === 'confirmed' || b.bookingStatus === 'checked-in'
  ).length

  const sidebarLinks = [
    { id: 'all' as const, label: 'Overview (All)', icon: LayoutDashboard },
    {
      id: 'bookings' as const,
      label: 'Guest Table Bookings',
      icon: Calendar,
      badge: activeBookingsCount > 0 ? activeBookingsCount : undefined,
    },
    { id: 'walkin' as const, label: 'Live Walk-In Table Sync', icon: Grid2X2 },
    { id: 'profile' as const, label: 'Docs & Profile (Template 1)', icon: FileCheck2 },
    { id: 'menu' as const, label: 'Floor Plan & Menu (Template 2)', icon: UtensilsCrossed },
  ]

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex">
      {/* Restaurant Admin Left Sidebar (Matches Platform Admin Sidebar) */}
      <aside className="hidden md:flex w-64 shrink-0 border-r border-slate-200 bg-white flex-col justify-between sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5 px-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#0077B6] to-[#023E8A] flex items-center justify-center text-white shadow-sm">
              <Palmtree className="h-5 w-5 text-amber-200" />
            </div>
            <div>
              <span className="font-extrabold text-base text-slate-900 block leading-tight">
                Goa<span className="text-[#EA580C]">Partner</span>
              </span>
              <span className="text-[10px] font-bold text-orange-700 bg-orange-100 px-1.5 py-0.5 rounded uppercase">
                Restaurant Admin
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {sidebarLinks.map((item) => {
              const Icon = item.icon
              const isActive = activeSidebarTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedDomain('restaurant')
                    setActiveSidebarTab(item.id)
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-left ${
                    isActive
                      ? 'bg-[#0077B6] text-white shadow-sm shadow-blue-500/20'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                        isActive ? 'bg-white text-[#0077B6]' : 'bg-[#EA580C] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </nav>

          {/* Quick Links */}
          <div className="pt-3 border-t border-slate-100 space-y-1">
            <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Quick Links
            </p>
            <Link
              href="/restaurants"
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Live Restaurants
            </Link>
            <Link
              href="/admin/restaurants"
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#EA580C]" />
              Platform Admin Approval
            </Link>
          </div>
        </div>

        {/* Footer / Owner Profile & Sign Out */}
        <div className="p-4 border-t border-slate-100 space-y-3">
          <div className="flex items-center gap-2.5 px-2">
            <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
              {(ownerName || 'R').charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">{ownerName || 'Rohan Naik'}</p>
              <p className="text-[10px] text-slate-500 truncate">
                {tradeName || 'Sunset Palms Beach Shack'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Mobile Sidebar Nav Strip */}
        <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1">
          {sidebarLinks.map((item) => {
            const Icon = item.icon
            const isActive = activeSidebarTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedDomain('restaurant')
                  setActiveSidebarTab(item.id)
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0077B6] text-white'
                    : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
                {item.badge ? (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#EA580C] text-white text-[10px] font-black">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            )
          })}
          <button
            type="button"
            onClick={handleSignOut}
            className="px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap bg-red-50 border border-red-200 text-red-600"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#023E8A] to-[#0077B6] text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              Restaurant &amp; Beach Shack Partner Dashboard
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
              GoaSmart Restaurant Admin Console
            </h1>
            <p className="text-sm text-sky-100 max-w-2xl">
              Download our color-coded, section-wise <strong>.xlsx Excel Templates</strong>, upload
              for automated schema validation with <code>[ERROR REMARKS]</code>, and submit directly
              for Platform Admin verification.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/restaurants">
              <Button variant="secondary" size="sm" className="rounded-xl text-xs font-bold gap-1.5">
                <ExternalLink className="h-3.5 w-3.5" />
                View Live Restaurants
              </Button>
            </Link>
            <Link href="/admin/restaurants">
              <Button
                size="sm"
                className="rounded-xl text-xs font-bold bg-[#EA580C] hover:bg-[#c2410c] text-white gap-1.5"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Restaurants Approval
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Restaurant & Beach Shack Owner Active Module Card */}
      <div className="grid grid-cols-1 gap-3.5">
        {domainOptions.map((opt) => {
          const Icon = opt.icon
          return (
            <div
              key={opt.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-[#EA580C] bg-orange-50/70 ring-1 ring-orange-200 shadow-xs"
            >
              <div className="flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{opt.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{opt.desc}</p>
                </div>
              </div>
              {opt.badge && (
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 self-start sm:self-center shrink-0">
                  {opt.badge}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Restaurant & Beach Shack Owner Complete Workflow */}
      <div className="space-y-8">
          {/* TEMPLATE 1: 4-SECTION ADMIN VERIFICATION WORKBOOK */}
          {(activeSidebarTab === 'all' || activeSidebarTab === 'profile') && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C]">
                  Template 1 (.xlsx) — Verified First by Platform Admin
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  4-Section Partner Verification Workbook
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Section 1: Owner Credentials • Section 2: Verification Documents • Section 3: Place
                  Details • Section 4: Location &amp; GPS Pin
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    downloadExcelTemplate(1)
                    toast.success('Downloaded styled Template 1 (.xlsx) with 4 color-coded sections!')
                  }}
                  className="text-xs rounded-xl h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Template 1 (.xlsx)
                </Button>
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  Upload Template 1 (.xlsx)
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={(e) => handleFileUpload(e, 1)}
                    className="hidden"
                  />
                </label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => applyTemplate1Report(validateTemplate1Values(SAMPLE_TEMPLATE1_VALID))}
                  className="text-xs rounded-xl h-8"
                >
                  Load Valid Sample
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    applyTemplate1Report(validateTemplate1Values(SAMPLE_TEMPLATE1_WITH_ERRORS))
                  }
                  className="text-xs rounded-xl h-8 border-rose-200 text-rose-700 hover:bg-rose-50"
                >
                  Test Error Remarks
                </Button>
              </div>
            </div>

            {/* Template 1 Validation Engine Report */}
            {template1Report && (
              <div
                className={`rounded-2xl p-4 border space-y-3 ${
                  template1Report.errorCount > 0
                    ? 'bg-rose-50/70 border-rose-200'
                    : 'bg-emerald-50/70 border-emerald-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {template1Report.errorCount > 0 ? (
                      <AlertTriangle className="h-4 w-4 text-rose-600" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    )}
                    <p className="text-xs font-extrabold text-slate-900">
                      Template 1 Schema Validation: {template1Report.validCount} Valid •{' '}
                      {template1Report.errorCount} Errors (Total {template1Report.totalFields} fields)
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => downloadTemplate1ErrorAnnotatedXlsx(template1Report)}
                    className="h-8 rounded-xl text-xs bg-slate-900 hover:bg-slate-800 text-white gap-1.5"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download [ERROR REMARKS] .xlsx
                  </Button>
                </div>

                {template1Report.errorCount > 0 && (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    {template1Report.fields
                      .filter((f) => !f.isValid)
                      .map((f) => (
                        <div
                          key={f.fieldKey}
                          className="text-xs px-3 py-2 rounded-xl bg-white border border-rose-200 flex flex-wrap items-center justify-between gap-2"
                        >
                          <span className="font-bold text-slate-800">
                            {f.section.split(':')[0]} → {f.fieldLabel} (Value:{' '}
                            <code>{f.value || 'empty'}</code>)
                          </span>
                          <span className="text-rose-700 font-bold">
                            [ERROR REMARKS]: {f.errorRemark}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* SECTION 1: OWNER CREDENTIALS */}
            <div className="rounded-2xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                <UserCheck className="h-4 w-4 text-amber-300" />
                Section 1: Owner Credentials
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50/40">
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Owner Name *</Label>
                  <Input value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Owner Username *</Label>
                  <Input value={ownerUsername} onChange={(e) => setOwnerUsername(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Owner Password *</Label>
                  <Input
                    type="password"
                    value={ownerPassword}
                    onChange={(e) => setOwnerPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <Label className="text-xs font-bold">Owner Email *</Label>
                  <Input value={ownerEmail} onChange={(e) => setOwnerEmail(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Owner Phone *</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </div>
            </div>

            {/* SECTION 2: REQUIRED VERIFICATION DOCUMENTS */}
            <div className="rounded-2xl border border-orange-200 overflow-hidden">
              <div className="px-4 py-2.5 bg-[#EA580C] text-white flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                <FileCheck2 className="h-4 w-4" />
                Section 2: Required Verification Documents (Audited by Platform Admin)
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-orange-50/20">
                <div className="space-y-1">
                  <Label className="text-xs font-bold">FSSAI Hygiene License (14 Digits) *</Label>
                  <Input value={fssaiLicense} onChange={(e) => setFssaiLicense(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">FSSAI Expiry Date (YYYY-MM-DD) *</Label>
                  <Input value={fssaiExpiryDate} onChange={(e) => setFssaiExpiryDate(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Business PAN (10 Chars) *</Label>
                  <Input value={businessPan} onChange={(e) => setBusinessPan(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Goa GSTIN (Starts 30) / Trade Lic *</Label>
                  <Input
                    value={gstinTradeLicense}
                    onChange={(e) => setGstinTradeLicense(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Goa Tourism Shack / Panchayat NOC *</Label>
                  <Input
                    value={municipalNocRef}
                    onChange={(e) => setMunicipalNocRef(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Goa Excise Liquor / Bar License</Label>
                  <Input
                    value={fireCoastalClearanceRef}
                    onChange={(e) => setFireCoastalClearanceRef(e.target.value)}
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <Label className="text-xs font-bold">FSSAI Certificate PDF / Photo URL *</Label>
                  <Input value={fssaiDocUrl} onChange={(e) => setFssaiDocUrl(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Verified Payout UPI / Bank Ref *</Label>
                  <Input value={settlementUpiRef} onChange={(e) => setSettlementUpiRef(e.target.value)} />
                </div>

                {/* Photo / Scan Uploads for ALL 6 Important Verification Documents */}
                <div className="md:col-span-3 pt-2 border-t border-orange-200/70 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-extrabold text-[#EA580C] uppercase tracking-wider">
                      Upload Photo / Scan Proofs for All Required Documents ({Object.keys(uploadedDocs).length}/6 Uploaded)
                    </Label>
                    <span className="text-[11px] text-slate-500">
                      All uploaded scans reflect directly in Platform Admin → Restaurants / Dining Approval
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {REQUIRED_DOC_SLOTS.map((slot) => {
                      const uploaded = uploadedDocs[slot.key]
                      return (
                        <div
                          key={slot.key}
                          className={`p-3 rounded-xl border bg-white flex flex-col justify-between gap-2 ${
                            uploaded ? 'border-emerald-300 ring-1 ring-emerald-100' : 'border-orange-200/80'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-extrabold text-slate-900">{slot.label}</p>
                              <p className="text-[10px] text-slate-500">
                                {uploaded ? uploaded.fileName : 'JPG, PNG, WebP scan'}
                              </p>
                            </div>
                            {uploaded && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-extrabold">
                                ✓ READY
                              </span>
                            )}
                          </div>

                          {uploaded && (
                            <div className="relative h-36 w-full rounded-lg overflow-hidden border border-slate-200 bg-white p-1">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={uploaded.dataUrl}
                                alt={slot.label}
                                className="h-full w-full object-contain"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setUploadedDocs((prev) => {
                                    const copy = { ...prev }
                                    delete copy[slot.key]
                                    return copy
                                  })
                                }
                                className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 text-white text-[10px] font-bold flex items-center justify-center"
                              >
                                ×
                              </button>
                            </div>
                          )}

                          <Input
                            value={uploaded?.dataUrl || ''}
                            onChange={(e) => {
                              const val = e.target.value
                              setUploadedDocs((prev) => ({
                                ...prev,
                                [slot.key]: {
                                  key: slot.key,
                                  label: slot.label,
                                  fileName: 'image_url.jpg',
                                  dataUrl: val,
                                },
                              }))
                            }}
                            placeholder="Paste document image URL (https://...)"
                            className="h-7 text-[10px]"
                          />

                          <label className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold cursor-pointer">
                            <Upload className="h-3 w-3" />
                            {uploaded ? 'Replace Photo' : 'Upload Photo'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleDocPhotoUpload(slot.key, slot.label, e)}
                              className="hidden"
                            />
                          </label>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: PLACE / RESTAURANT DETAILS */}
            <div className="rounded-2xl border border-sky-200 overflow-hidden">
              <div className="px-4 py-2.5 bg-[#0077B6] text-white flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                <Store className="h-4 w-4" />
                Section 3: Details About the Place / Restaurant
              </div>
              <div className="p-4 space-y-4 bg-sky-50/20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Trade Name *</Label>
                    <Input value={tradeName} onChange={(e) => setTradeName(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Dining Category *</Label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full h-10 px-3 rounded-md border border-slate-200 bg-white text-sm"
                    >
                      <option value="shack">Beach Shack</option>
                      <option value="casual">Casual Dining</option>
                      <option value="cafe">Boutique Cafe</option>
                      <option value="family">Family Style</option>
                      <option value="veg">Pure Vegetarian</option>
                      <option value="multi">Multi Cuisine</option>
                      <option value="fine">Fine Dining</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold flex items-center gap-1">
                      <Volume2 className="h-3.5 w-3.5 text-sky-600" /> Live Vibe ({soundLevelDb} dB)
                    </Label>
                    <select
                      value={vibe}
                      onChange={(e) => {
                        const v = e.target.value as LiveVibe
                        setVibe(v)
                        setSoundLevelDb(
                          v === 'High-Energy Party'
                            ? 86
                            : v === 'Chill Acoustic Lounge'
                            ? 62
                            : v === 'Candlelight Romantic'
                            ? 48
                            : 58
                        )
                      }}
                      className="w-full h-10 px-3 rounded-md border border-slate-200 bg-white text-sm"
                    >
                      <option value="High-Energy Party">High-Energy Party (86 dB)</option>
                      <option value="Chill Acoustic Lounge">Chill Acoustic Lounge (62 dB)</option>
                      <option value="Candlelight Romantic">Candlelight Romantic (48 dB)</option>
                      <option value="Family & Kids-Friendly">Family &amp; Kids-Friendly (58 dB)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Year Established (YYYY) *</Label>
                    <Input value={yearEstablished} onChange={(e) => setYearEstablished(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Dietary Classification *</Label>
                    <Input value={dietaryType} onChange={(e) => setDietaryType(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Total Seating Capacity *</Label>
                    <Input value={totalSeatingCapacity} onChange={(e) => setTotalSeatingCapacity(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Primary Cuisines *</Label>
                    <Input value={cuisines} onChange={(e) => setCuisines(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Operating Timings *</Label>
                    <Input value={openingHours} onChange={(e) => setOpeningHours(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Weekly Off Day *</Label>
                    <Input value={weeklyOff} onChange={(e) => setWeeklyOff(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Average Cost For Two (INR) *</Label>
                    <Input value={costForTwo} onChange={(e) => setCostForTwo(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Alcohol / Goa Excise Bar License *</Label>
                    <Input value={alcoholServed} onChange={(e) => setAlcoholServed(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Accepted Payment Modes *</Label>
                    <Input value={paymentModes} onChange={(e) => setPaymentModes(e.target.value)} />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <Label className="text-xs font-bold">Tourist Accessibility &amp; Facilities *</Label>
                    <Input value={touristFacilities} onChange={(e) => setTouristFacilities(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Website / Instagram Handle</Label>
                    <Input value={websiteOrInstagram} onChange={(e) => setWebsiteOrInstagram(e.target.value)} />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <Label className="text-xs font-bold">Geo-Tagged Exterior &amp; Signboard Photo URL *</Label>
                    <Input
                      value={exteriorSignboardPhotoUrl}
                      onChange={(e) => setExteriorSignboardPhotoUrl(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Interior Dining Photo URL *</Label>
                    <Input
                      value={interiorDiningPhotoUrl}
                      onChange={(e) => setInteriorDiningPhotoUrl(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <Label className="text-xs font-bold">Kitchen Hygiene Photo URL *</Label>
                    <Input
                      value={kitchenHygienePhotoUrl}
                      onChange={(e) => setKitchenHygienePhotoUrl(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Printed Menu Photo URL *</Label>
                    <Input
                      value={printedMenuPhotoUrl}
                      onChange={(e) => setPrintedMenuPhotoUrl(e.target.value)}
                    />
                  </div>
                  {/* IMAGE SECTION 1: Restaurant Place Images (Image URL Format) */}
                  <div className="space-y-2.5 md:col-span-3 p-4 rounded-xl border border-sky-200 bg-sky-50/30">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <Label className="text-xs font-extrabold text-[#0077B6] uppercase tracking-wider">
                          Image Section 1: Restaurant Place Images (URL Format) — {placeImageUrls.length} Added
                        </Label>
                        <p className="text-[11px] text-slate-500">
                          Add public image URLs (exterior, dining hall, beach deck, ambiance) — reflected in Platform Admin &amp; User App
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Paste restaurant place image URL (https://...jpg)"
                        value={newPlaceImageUrl}
                        onChange={(e) => setNewPlaceImageUrl(e.target.value)}
                        className="bg-white text-xs h-9"
                      />
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const url = newPlaceImageUrl.trim()
                          if (!url) return
                          setPlaceImageUrls((prev) => Array.from(new Set([...prev, url])))
                          setNewPlaceImageUrl('')
                          toast.success('Added restaurant place image URL!')
                        }}
                        className="bg-[#0077B6] hover:bg-[#023E8A] text-white text-xs font-bold h-9 shrink-0"
                      >
                        + Add Place Image
                      </Button>
                    </div>
                    {placeImageUrls.length > 0 && (
                      <div className="flex items-center gap-2.5 flex-wrap pt-1">
                        {placeImageUrls.map((url, idx) => (
                          <div
                            key={idx}
                            className="relative h-20 w-28 rounded-xl overflow-hidden border border-sky-200 bg-white shadow-xs"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={url} alt={`Place ${idx + 1}`} className="h-full w-full object-cover" />
                            <button
                              type="button"
                              onClick={() =>
                                setPlaceImageUrls((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/75 text-white text-[10px] font-bold flex items-center justify-center"
                            >
                              ×
                            </button>
                            <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-[9px] font-bold text-white">
                              Place #{idx + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* IMAGE SECTION 2: Menu Card Images (URL Format) */}
                  <div className="space-y-2.5 md:col-span-3 p-4 rounded-xl border border-orange-200 bg-orange-50/30">
                    <div>
                      <Label className="text-xs font-extrabold text-[#EA580C] uppercase tracking-wider">
                        Image Section 2: Printed Menu Card Images (URL Format) — {menuCardImageUrls.length} Added
                      </Label>
                      <p className="text-[11px] text-slate-500">
                        Paste image URL(s) of your printed menu pages (you can also set per-dish images in the Menu Builder below)
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Paste menu card image URL (https://...jpg)"
                        value={newMenuCardImageUrl}
                        onChange={(e) => setNewMenuCardImageUrl(e.target.value)}
                        className="bg-white text-xs h-9"
                      />
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const url = newMenuCardImageUrl.trim()
                          if (!url) return
                          setMenuCardImageUrls((prev) => Array.from(new Set([...prev, url])))
                          setNewMenuCardImageUrl('')
                          toast.success('Added menu card image URL!')
                        }}
                        className="bg-[#EA580C] hover:bg-[#c2410c] text-white text-xs font-bold h-9 shrink-0"
                      >
                        + Add Menu Image
                      </Button>
                    </div>
                    {menuCardImageUrls.length > 0 && (
                      <div className="flex items-center gap-2.5 flex-wrap pt-1">
                        {menuCardImageUrls.map((url, idx) => (
                          <div
                            key={idx}
                            className="relative h-44 w-36 rounded-xl overflow-hidden border border-orange-200 bg-white p-1 shadow-xs"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={url} alt={`Menu Card ${idx + 1}`} className="h-full w-full object-contain" />
                            <button
                              type="button"
                              onClick={() =>
                                setMenuCardImageUrls((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/75 text-white text-[10px] font-bold flex items-center justify-center"
                            >
                              ×
                            </button>
                            <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-[9px] font-bold text-white">
                              Menu #{idx + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Upload Multiple Restaurant Photos from Device */}
                  <div className="space-y-2 md:col-span-3 p-3.5 rounded-xl border border-dashed border-sky-300 bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <Label className="text-xs font-extrabold text-slate-900">
                          Upload Restaurant Photos from Device (Reflected in Admin &amp; User Dashboard)
                        </Label>
                        <p className="text-[11px] text-slate-500">
                          Select one or multiple photos of your restaurant, food, seating, or signboard
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0077B6] hover:bg-[#023E8A] text-white text-xs font-bold cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        Upload Images
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            const files = Array.from(e.target.files || [])
                            files.forEach((file) => {
                              const reader = new FileReader()
                              reader.onload = (ev) => {
                                const dataUrl = String(ev.target?.result || '')
                                if (dataUrl) {
                                  setDeviceUploadedPhotos((prev) => [...prev, dataUrl])
                                }
                              }
                              reader.readAsDataURL(file)
                            })
                            if (files.length > 0) {
                              toast.success(`Added ${files.length} image(s) for ${tradeName}!`)
                            }
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {deviceUploadedPhotos.length > 0 && (
                      <div className="flex items-center gap-2 flex-wrap pt-1">
                        {deviceUploadedPhotos.map((src, idx) => (
                          <div
                            key={idx}
                            className="relative h-16 w-24 rounded-lg overflow-hidden border border-slate-200"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={src} alt={`Upload ${idx + 1}`} className="h-full w-full object-cover" />
                            <button
                              type="button"
                              onClick={() =>
                                setDeviceUploadedPhotos((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-black/70 text-white text-[10px] font-bold flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1 md:col-span-3">
                    <Label className="text-xs font-bold">Official Venue Overview / Description *</Label>
                    <Input value={description} onChange={(e) => setDescription(e.target.value)} />
                  </div>
                </div>

                {/* Amenities Toggles: Cloakroom, Vehicle Parking (By Wheelers) & Eco Voucher */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                  <div className="p-3.5 rounded-xl border border-sky-200 bg-white flex flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                          <Luggage className="h-4 w-4 text-[#0077B6]" /> Luggage Cloakroom
                        </span>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          Secure locker room for storing guest suitcases, bags &amp; helmets
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={hasLuggageCloakroom}
                        onChange={(e) => setHasLuggageCloakroom(e.target.checked)}
                        className="h-4 w-4 accent-[#0077B6] mt-0.5"
                      />
                    </div>
                    {hasLuggageCloakroom && (
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="text-[11px] font-semibold text-slate-600">Lockers:</span>
                        <Input
                          type="number"
                          min={0}
                          value={cloakroomLockers}
                          onChange={(e) => setCloakroomLockers(Number(e.target.value))}
                          className="h-7 w-16 text-xs"
                        />
                      </div>
                    )}
                  </div>

                  <div className="p-3.5 rounded-xl border border-emerald-200 bg-white flex flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                          <Bike className="h-4 w-4 text-emerald-700" /> Vehicle Parking (By Wheelers)
                        </span>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          Allot parking capacity for 2W, 4W &amp; 6W+ vehicles
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={hasScooterParking}
                        onChange={(e) => setHasScooterParking(e.target.checked)}
                        className="h-4 w-4 accent-emerald-600 mt-0.5"
                      />
                    </div>
                    {hasScooterParking && (
                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        <div>
                          <span className="text-[10px] font-bold text-slate-600 block">2-Wheeler</span>
                          <Input
                            type="number"
                            min={0}
                            value={scooterParkingBays}
                            onChange={(e) => setScooterParkingBays(Number(e.target.value))}
                            className="h-7 text-xs px-2"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-600 block">4-Wheeler</span>
                          <Input
                            type="number"
                            min={0}
                            value={fourWheelerParkingBays}
                            onChange={(e) => setFourWheelerParkingBays(Number(e.target.value))}
                            className="h-7 text-xs px-2"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-600 block">6W+ / Bus</span>
                          <Input
                            type="number"
                            min={0}
                            value={heavyVehicleParkingBays}
                            onChange={(e) => setHeavyVehicleParkingBays(Number(e.target.value))}
                            className="h-7 text-xs px-2"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-3.5 rounded-xl border border-teal-200 bg-white flex items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                        <Leaf className="h-4 w-4 text-teal-700" /> Eco Trash-to-Pass
                      </span>
                      <p className="text-[10px] text-slate-500 mt-1">Accepts 5%–10% Eco Vouchers</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={acceptsEcoVoucher}
                      onChange={(e) => setAcceptsEcoVoucher(e.target.checked)}
                      className="h-4 w-4 accent-teal-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 4: LOCATION & GOOGLE MAPS GPS PIN */}
            <div className="rounded-2xl border border-emerald-200 overflow-hidden">
              <div className="px-4 py-2.5 bg-emerald-600 text-white flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                Section 4: Location &amp; Google Maps GPS Pin
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-emerald-50/20">
                <div className="space-y-1 md:col-span-2">
                  <Label className="text-xs font-bold">Full Street Address *</Label>
                  <Input value={address} onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Nearest Landmark *</Label>
                  <Input value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Goa Region *</Label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as any)}
                    className="w-full h-10 px-3 rounded-md border border-slate-200 bg-white text-sm"
                  >
                    <option value="North Goa">North Goa</option>
                    <option value="South Goa">South Goa</option>
                    <option value="Panaji">Panaji</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Goa Pin Code (403XXX) *</Label>
                  <Input value={pincode} onChange={(e) => setPincode(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Google Maps Pin Link</Label>
                  <Input value={googleMapsLink} onChange={(e) => setGoogleMapsLink(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">GPS Latitude (14.8–15.9) *</Label>
                  <Input value={latitude} onChange={(e) => setLatitude(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">GPS Longitude (73.5–74.5) *</Label>
                  <Input value={longitude} onChange={(e) => setLongitude(e.target.value)} />
                </div>
              </div>
            </div>
          </section>
          )}

          {/* TEMPLATE 2: ARCHITECTURAL FLOOR PLANS & CATEGORIZED MENUS */}
          {(activeSidebarTab === 'all' || activeSidebarTab === 'menu') && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0077B6]">
                  Template 2 (.xlsx) — Architectural Floor Plans &amp; Categorized Menus
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  Tables, AC/Non-AC Zones &amp; Menu Excel Ingestion
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    downloadExcelTemplate(2)
                    toast.success('Downloaded styled Template 2 (.xlsx) for Floor Plan & Menu!')
                  }}
                  className="text-xs rounded-xl h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Template 2 (.xlsx)
                </Button>
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer">
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Upload Template 2 (.xlsx)
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={(e) => handleFileUpload(e, 2)}
                    className="hidden"
                  />
                </label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => applyStage2Report(validateStage2Rows(SAMPLE_STAGE2_VALID_ROWS))}
                  className="text-xs rounded-xl h-8"
                >
                  Load Valid Tables &amp; Menu
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => applyStage2Report(validateStage2Rows(SAMPLE_STAGE2_ERROR_ROWS))}
                  className="text-xs rounded-xl h-8 border-rose-200 text-rose-700 hover:bg-rose-50"
                >
                  Test Negative Price / Capacity Errors
                </Button>
              </div>
            </div>

            {stage2Report && (
              <div
                className={`rounded-2xl p-4 border space-y-3 ${
                  stage2Report.errorCount > 0
                    ? 'bg-rose-50/70 border-rose-200'
                    : 'bg-emerald-50/70 border-emerald-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {stage2Report.errorCount > 0 ? (
                      <AlertTriangle className="h-4 w-4 text-rose-600" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    )}
                    <p className="text-xs font-extrabold text-slate-900">
                      Template 2 Schema Validator: {stage2Report.validCount} Valid •{' '}
                      {stage2Report.errorCount} Errors
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => downloadTemplate2ErrorAnnotatedXlsx(stage2Report)}
                    className="h-8 rounded-xl text-xs bg-slate-900 hover:bg-slate-800 text-white gap-1.5"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download [ERROR REMARKS] .xlsx
                  </Button>
                </div>

                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {stage2Report.rows.map((r) => (
                    <div
                      key={r.rowIndex}
                      className="text-xs px-3 py-2 rounded-xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="font-bold text-slate-800">
                        Row {r.rowIndex} [{r.data.row_type}]: {r.data.name_or_table_no} (
                        {r.data.zone_or_category}) — Val: {r.data.capacity_or_price}
                      </span>
                      {r.isValid ? (
                        <span className="text-emerald-700 font-bold">✓ OK - VALID</span>
                      ) : (
                        <span className="text-rose-700 font-bold">
                          [ERROR REMARKS]: {r.errors.join(' | ')}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DYNAMIC NON-SVG FLOOR / SECTION / TABLE / AC / NON-AC BUILDER */}
            <div className="p-4 rounded-2xl border border-sky-200 bg-sky-50/30 space-y-3">
              <div>
                <h3 className="text-xs font-extrabold uppercase text-[#0077B6]">
                  Dynamic Floor, Section, Table &amp; AC / Non-AC Builder ({parsedTables.length} Tables)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Add or remove tables dynamically by Floor, Section, AC/Non-AC &amp; Capacity (No-SVG live layout)
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 items-end">
                <div>
                  <Label className="text-[10px] font-bold">Floor</Label>
                  <Input
                    value={newTableFloor}
                    onChange={(e) => setNewTableFloor(e.target.value)}
                    placeholder="Ground Floor"
                    className="h-8 text-xs bg-white"
                  />
                </div>
                <div>
                  <Label className="text-[10px] font-bold">Section</Label>
                  <Input
                    value={newTableSection}
                    onChange={(e) => setNewTableSection(e.target.value)}
                    placeholder="Main Hall"
                    className="h-8 text-xs bg-white"
                  />
                </div>
                <div>
                  <Label className="text-[10px] font-bold">Table No</Label>
                  <Input
                    value={newTableLabel}
                    onChange={(e) => setNewTableLabel(e.target.value)}
                    placeholder="T5"
                    className="h-8 text-xs bg-white"
                  />
                </div>
                <div>
                  <Label className="text-[10px] font-bold">Seats</Label>
                  <Input
                    type="number"
                    min={1}
                    max={20}
                    value={newTableCapacity}
                    onChange={(e) => setNewTableCapacity(Number(e.target.value))}
                    className="h-8 text-xs bg-white"
                  />
                </div>
                <div>
                  <Label className="text-[10px] font-bold">AC / Non-AC</Label>
                  <select
                    value={newTableIsAc ? 'AC' : 'Non-AC'}
                    onChange={(e) => setNewTableIsAc(e.target.value === 'AC')}
                    className="w-full h-8 px-2 rounded-md border border-slate-200 bg-white text-xs font-bold"
                  >
                    <option value="AC">AC</option>
                    <option value="Non-AC">Non-AC</option>
                  </select>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    if (!newTableLabel.trim()) return
                    const zone: TableZone = newTableIsAc
                      ? 'AC Indoor'
                      : newTableSection.toLowerCase().includes('beach')
                      ? 'Beachfront Deck'
                      : 'Non-AC Porch'
                    const nextTable: FloorTable = {
                      id: `dyn-t-${Date.now()}`,
                      label: newTableLabel.trim(),
                      floor: newTableFloor.trim() || 'Ground Floor',
                      section: newTableSection.trim() || 'Main Hall',
                      isAc: newTableIsAc,
                      zone,
                      capacity: Math.max(1, Math.min(20, newTableCapacity || 4)),
                      x: 0,
                      y: 0,
                      status: 'available',
                    }
                    const updated = [...parsedTables, nextTable]
                    setParsedTables(updated)
                    setFloorPlan(activeSyncId, updated)
                    toast.success(
                      `Added Table ${nextTable.label} (${nextTable.floor} • ${nextTable.section} • ${
                        nextTable.isAc ? 'AC' : 'Non-AC'
                      })`
                    )
                  }}
                  className="h-8 bg-[#0077B6] hover:bg-[#023E8A] text-white text-xs font-bold"
                >
                  + Add Table
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {parsedTables.map((t) => (
                  <span
                    key={t.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-700"
                  >
                    {t.floor || 'Ground Floor'} • {t.section || t.zone} • <strong>{t.label}</strong> (
                    {t.capacity}p, {t.isAc ?? t.zone === 'AC Indoor' ? 'AC' : 'Non-AC'})
                    <button
                      type="button"
                      onClick={() => {
                        const updated = parsedTables.filter((x) => x.id !== t.id)
                        setParsedTables(updated)
                        setFloorPlan(activeSyncId, updated)
                      }}
                      className="text-rose-500 hover:text-rose-700 font-black ml-0.5"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* DYNAMIC MENU ITEMS BUILDER (WITH PER-ITEM DISH IMAGE URL) */}
            <div className="p-4 rounded-2xl border border-orange-200 bg-orange-50/30 space-y-3">
              <div>
                <h3 className="text-xs font-extrabold uppercase text-[#EA580C]">
                  Menu Items Builder — Image URL Against Each Dish ({parsedMenu.length} Dishes)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Add dishes with their individual dish image URLs — reflected in Platform Admin &amp; User Restaurant Menu
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-6 gap-2 items-end">
                <div className="sm:col-span-2">
                  <Label className="text-[10px] font-bold">Dish Name</Label>
                  <Input
                    value={newDishName}
                    onChange={(e) => setNewDishName(e.target.value)}
                    placeholder="e.g., Goan Prawn Balchao"
                    className="h-8 text-xs bg-white"
                  />
                </div>
                <div>
                  <Label className="text-[10px] font-bold">Category</Label>
                  <select
                    value={newDishCategory}
                    onChange={(e) => setNewDishCategory(e.target.value as DishItem['category'])}
                    className="w-full h-8 px-2 rounded-md border border-slate-200 bg-white text-xs"
                  >
                    <option value="goan">Goan</option>
                    <option value="starters">Starters</option>
                    <option value="mains">Mains</option>
                    <option value="tandoor">Tandoor</option>
                    <option value="desserts">Desserts</option>
                    <option value="drinks">Drinks</option>
                  </select>
                </div>
                <div>
                  <Label className="text-[10px] font-bold">Price (₹)</Label>
                  <Input
                    type="number"
                    min={1}
                    value={newDishPrice}
                    onChange={(e) => setNewDishPrice(e.target.value)}
                    className="h-8 text-xs bg-white"
                  />
                </div>
                <div>
                  <Label className="text-[10px] font-bold">Diet</Label>
                  <select
                    value={newDishIsVeg ? 'Veg' : 'Non-Veg'}
                    onChange={(e) => setNewDishIsVeg(e.target.value === 'Veg')}
                    className="w-full h-8 px-2 rounded-md border border-slate-200 bg-white text-xs font-bold"
                  >
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                  </select>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    if (!newDishName.trim() || Number(newDishPrice) <= 0) {
                      toast.error('Enter a dish name and valid positive price.')
                      return
                    }
                    const item: DishItem = {
                      id: `dish-${Date.now()}`,
                      name: newDishName.trim(),
                      category: newDishCategory,
                      price: Number(newDishPrice),
                      isVeg: newDishIsVeg,
                      desc: newDishDesc.trim() || 'Freshly prepared signature dish',
                      image:
                        newDishImageUrl.trim() ||
                        'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800',
                    }
                    setParsedMenu((prev) => [...prev, item])
                    setNewDishName('')
                    setNewDishDesc('')
                    setNewDishImageUrl('')
                    toast.success(`Added "${item.name}" with dish photo!`)
                  }}
                  className="h-8 bg-[#EA580C] hover:bg-[#c2410c] text-white text-xs font-bold"
                >
                  + Add Dish
                </Button>
                <div className="sm:col-span-3">
                  <Label className="text-[10px] font-bold">Dish Image URL (https://...)</Label>
                  <Input
                    value={newDishImageUrl}
                    onChange={(e) => setNewDishImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="h-8 text-xs bg-white"
                  />
                </div>
                <div className="sm:col-span-3">
                  <Label className="text-[10px] font-bold">Short Dish Description</Label>
                  <Input
                    value={newDishDesc}
                    onChange={(e) => setNewDishDesc(e.target.value)}
                    placeholder="e.g., Fresh tiger prawns tossed in Goan spices"
                    className="h-8 text-xs bg-white"
                  />
                </div>
              </div>

              {/* Per-Dish List with Live Image Thumbnail & Editable Image URL */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                {parsedMenu.map((dish) => (
                  <div
                    key={dish.id}
                    className="p-2.5 rounded-xl bg-white border border-orange-200/80 flex items-center gap-3"
                  >
                    <div className="h-14 w-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          dish.image ||
                          'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800'
                        }
                        alt={dish.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-extrabold text-slate-900 truncate">
                          {dish.isVeg ? '🟢' : '🔴'} {dish.name} — ₹{dish.price}
                        </p>
                        <button
                          type="button"
                          onClick={() => setParsedMenu((prev) => prev.filter((d) => d.id !== dish.id))}
                          className="text-rose-500 hover:text-rose-700 text-xs font-black px-1"
                        >
                          ×
                        </button>
                      </div>
                      <Input
                        value={dish.image || ''}
                        onChange={(e) =>
                          setParsedMenu((prev) =>
                            prev.map((d) => (d.id === dish.id ? { ...d, image: e.target.value } : d))
                          )
                        }
                        placeholder="Dish image URL (https://...)"
                        className="h-7 text-[11px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit to Platform Admin Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <p className="text-sm font-extrabold text-slate-900">
                  Submit Template 1 (4 Sections) + Template 2 ({parsedTables.length} Tables &amp;{' '}
                  {parsedMenu.length} Dishes)
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Platform Admin verifies Owner Credentials, Verification Docs (FSSAI/GSTIN/NOC),
                  Place Details, and GPS Pin before publishing live.
                </p>
              </div>
              <Button
                type="button"
                onClick={handleSubmitToAdmin}
                className="bg-[#EA580C] hover:bg-[#c2410c] text-white font-bold rounded-xl gap-2 shrink-0"
              >
                <Send className="h-4 w-4" />
                Submit for Platform Admin Verification
              </Button>
            </div>
          </section>
          )}

          {/* LIVE INCOMING GUEST TABLE BOOKINGS (SYNCED FROM TOURIST APP) */}
          {(activeSidebarTab === 'all' || activeSidebarTab === 'bookings') && (
          <section className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#004578] via-[#0078D4] to-[#0077B6] text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-sky-200" />
                  <h2 className="text-base sm:text-lg font-black tracking-tight">
                    Live Incoming Guest Table Bookings
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-extrabold">
                    {bookedPasses.length} Total
                  </span>
                </div>
                <p className="text-xs text-sky-100 mt-0.5">
                  Real-time reservations placed by tourists via Outlook Calendar Table Booking (auto-syncs with your live table floor plan below)
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-sky-200 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    placeholder="Search guest, pass, table..."
                    className="h-8 pl-8 pr-3 rounded-lg bg-white/15 border border-white/25 text-xs text-white placeholder:text-sky-200 focus:outline-none focus:bg-white/20 w-48"
                  />
                </div>
                {(['all', 'confirmed', 'checked-in', 'completed', 'cancelled'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setBookingFilter(st)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize transition-colors ${
                      bookingFilter === st
                        ? 'bg-white text-[#004578]'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-[#FAF9F6]">
              {(() => {
                const filteredBookings = bookedPasses.filter((b) => {
                  const st = b.bookingStatus || 'confirmed'
                  if (bookingFilter !== 'all' && st !== bookingFilter) return false
                  if (bookingSearch.trim()) {
                    const q = bookingSearch.toLowerCase()
                    const hay = `${b.guestName || ''} ${b.guestPhone || ''} ${b.passId} ${b.restaurantName} ${b.tableLabel || ''} ${b.seatingPreference} ${b.occasion || ''}`.toLowerCase()
                    if (!hay.includes(q)) return false
                  }
                  return true
                })

                if (filteredBookings.length === 0) {
                  return (
                    <div className="p-8 text-center rounded-2xl border border-dashed border-slate-300 bg-white space-y-1.5">
                      <Calendar className="h-7 w-7 text-slate-400 mx-auto" />
                      <p className="text-sm font-extrabold text-slate-800">
                        {bookedPasses.length === 0
                          ? 'No guest table bookings yet'
                          : 'No bookings match the current filter'}
                      </p>
                      <p className="text-xs text-slate-500">
                        When a tourist books a table on any restaurant page, their name, Outlook calendar slot, special requirements, and pre-ordered menu appear here instantly.
                      </p>
                    </div>
                  )
                }

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredBookings.map((b) => {
                      const status = b.bookingStatus || 'confirmed'
                      const statusBadge =
                        status === 'checked-in'
                          ? 'bg-sky-100 text-[#004578] border-sky-200'
                          : status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                          : status === 'cancelled'
                          ? 'bg-rose-100 text-rose-800 border-rose-200'
                          : 'bg-amber-100 text-amber-800 border-amber-200'

                      return (
                        <div
                          key={b.passId}
                          className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-xs"
                        >
                          {/* Top Row: Guest + Pass + Status */}
                          <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm font-black text-slate-900">
                                  {b.guestName || 'Verified Tourist Guest'}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-extrabold">
                                  {b.passId}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                                {b.guestPhone && (
                                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                                    <Phone className="h-3 w-3 text-[#0078D4]" /> {b.guestPhone}
                                  </span>
                                )}
                                <span>• {b.restaurantName}</span>
                              </p>
                            </div>
                            <span
                              className={`px-2.5 py-1 rounded-full border text-[10px] font-extrabold uppercase ${statusBadge}`}
                            >
                              {status}
                            </span>
                          </div>

                          {/* Outlook Date/Time & Table Details */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-200/80 space-y-0.5">
                              <span className="text-[10px] font-extrabold uppercase text-[#0078D4] flex items-center gap-1">
                                <Clock className="h-3 w-3" /> Outlook Schedule
                              </span>
                              <p className="font-black text-slate-900">{b.date}</p>
                              <p className="text-[11px] font-bold text-slate-700">
                                {b.time} {b.durationLabel ? `(${b.durationLabel})` : ''}
                              </p>
                            </div>
                            <div className="p-2.5 rounded-xl bg-orange-50/70 border border-orange-200/80 space-y-0.5">
                              <span className="text-[10px] font-extrabold uppercase text-[#EA580C] flex items-center gap-1">
                                <Users className="h-3 w-3" /> Table &amp; Party
                              </span>
                              <p className="font-black text-slate-900">
                                {b.tableLabel ? `Table ${b.tableLabel}` : 'Auto-Assigned'} • {b.guests} Guests
                              </p>
                              <p className="text-[11px] font-semibold text-slate-600 truncate">
                                {b.seatingPreference}
                              </p>
                            </div>
                          </div>

                          {/* Requirements, Occasion & Add-Ons */}
                          <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
                            {b.occasion && (
                              <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200">
                                🎉 {b.occasion}
                              </span>
                            )}
                            {b.cloakroomReserved && (
                              <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 inline-flex items-center gap-1">
                                <Luggage className="h-3 w-3" /> Cloakroom Locker
                              </span>
                            )}
                            {b.parkingType && b.parkingType !== 'None' && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 inline-flex items-center gap-1">
                                <Car className="h-3 w-3" /> {b.parkingType} Parking
                              </span>
                            )}
                            {b.ecoDiscountApplied && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 inline-flex items-center gap-1">
                                <Leaf className="h-3 w-3" /> Eco Voucher
                              </span>
                            )}
                            {(b.specialReqs || []).map((req) => (
                              <span
                                key={req}
                                className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                              >
                                ✓ {req}
                              </span>
                            ))}
                          </div>

                          {b.notes && (
                            <p className="text-[11px] text-slate-600 bg-amber-50/70 border border-amber-200/70 rounded-lg px-2.5 py-1.5">
                              <span className="font-extrabold text-amber-900">Guest Note:</span> {b.notes}
                            </p>
                          )}

                          {/* Pre-Ordered Menu Items */}
                          {b.preOrderItems && b.preOrderItems.length > 0 && (
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 space-y-1">
                              <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-800">
                                <span>🍽️ Pre-Ordered Menu ({b.preOrderItems.reduce((s, i) => s + i.qty, 0)} items)</span>
                                <span className="text-[#EA580C]">Est. Bill: ₹{b.preOrderTotal}</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {b.preOrderItems.map((item, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-700"
                                  >
                                    {item.qty}× {item.name} (₹{item.price * item.qty})
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Admin Action Buttons */}
                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                            {status === 'confirmed' && (
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => {
                                  updateBookedPassStatus(b.passId, 'checked-in')
                                  toast.success(
                                    `${b.guestName || 'Guest'} checked in at ${b.tableLabel ? `Table ${b.tableLabel}` : 'venue'}!`
                                  )
                                }}
                                className="bg-[#0078D4] hover:bg-[#005A9E] text-white text-[11px] font-bold h-8"
                              >
                                ✓ Check-In Guest
                              </Button>
                            )}
                            {(status === 'confirmed' || status === 'checked-in') && (
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => {
                                  updateBookedPassStatus(b.passId, 'completed')
                                  toast.success(
                                    `Booking ${b.passId} completed & Table ${b.tableLabel || ''} freed!`
                                  )
                                }}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold h-8"
                              >
                                ✓ Complete &amp; Free Table
                              </Button>
                            )}
                            {status !== 'cancelled' && status !== 'completed' && (
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  updateBookedPassStatus(b.passId, 'cancelled')
                                  toast.info(`Booking ${b.passId} cancelled & table released.`)
                                }}
                                className="text-rose-600 border-rose-200 hover:bg-rose-50 text-[11px] font-bold h-8"
                              >
                                ✕ Cancel
                              </Button>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )
              })()}
            </div>
          </section>
          )}

          {/* LIVE WALK-IN TABLE SYNC */}
          {(activeSidebarTab === 'all' || activeSidebarTab === 'walkin') && (
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  Live Walk-In Table Sync Console —{' '}
                  <span className="text-[#EA580C]">
                    {partnerSubmissions.find((s) => s.id === activeSyncId)?.name || tradeName}
                  </span>
                </h2>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                  {partnerSubmissions.find((s) => s.id === activeSyncId)?.address || address} (
                  {partnerSubmissions.find((s) => s.id === activeSyncId)?.region || region}) •
                  Click any table to sync live availability with the tourist booking widget.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600">Your Venue:</span>
                <select
                  value={activeSyncId}
                  onChange={(e) => setSyncTargetId(e.target.value)}
                  className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                >
                  {!partnerSubmissions.some((s) => s.id === currentDraftVenueId) && (
                    <option value={currentDraftVenueId}>
                      {tradeName} ({beachOrLocality || address}, {region})
                    </option>
                  )}
                  {partnerSubmissions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.beachOrLocality || s.address}, {s.region}) — {s.status.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <RestaurantLiveCrowd
              restaurantId={activeSyncId}
              restaurantName={
                partnerSubmissions.find((s) => s.id === activeSyncId)?.name || tradeName
              }
              soundLevelDb={soundLevelDb}
              compact
            />

            <RestaurantFloorPlanSVG restaurantId={activeSyncId} mode="owner" />
          </section>
          )}
        </div>
      </div>
    </div>
  )
}
