'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DishItem } from '../data/restaurantsData'

export type TableStatus = 'available' | 'occupied' | 'reserved'
export type TableZone = 'AC Indoor' | 'Non-AC Porch' | 'Beachfront Deck'
export type LiveVibe =
  | 'High-Energy Party'
  | 'Chill Acoustic Lounge'
  | 'Candlelight Romantic'
  | 'Family & Kids-Friendly'

export interface FloorTable {
  id: string
  label: string
  floor?: string
  section?: string
  isAc?: boolean
  zone: TableZone
  capacity: number
  x: number
  y: number
  status: TableStatus
}

export interface UploadedDocProof {
  key: string
  label: string
  fileName: string
  dataUrl: string
}

export interface PartnerRestaurantSubmission {
  id: string
  slug: string
  // Section 1: Owner Credentials
  ownerName?: string
  ownerUsername?: string
  ownerEmail?: string
  reservationWhatsapp?: string
  // Section 2: Verification Documents (Zomato + Goa Tourism)
  fssaiLicense: string
  fssaiExpiryDate?: string
  fssaiDocUrl?: string
  businessPan?: string
  gstinTradeLicense?: string
  municipalNocRef?: string
  ownerGovtIdRef?: string
  fireCoastalClearanceRef?: string
  goaExciseLicense?: string
  settlementUpiRef?: string
  uploadedDocuments?: UploadedDocProof[]
  // Section 3: Place / Restaurant Details (Zomato & goa.app Standard)
  name: string
  category: 'casual' | 'family' | 'veg' | 'shack' | 'multi' | 'fine' | 'cafe'
  categoryLabel: string
  yearEstablished?: string
  seasonalOperation?: string
  dietaryType?: string
  cuisines?: string
  signatureDishes?: string
  mealSlotsAndService?: string
  totalSeatingCapacity?: number
  seatingZones?: string
  openingHours?: string
  weeklyOff?: string
  costForTwo?: string
  partnerOfferDiscount?: string
  alcoholServed?: string
  paymentModes?: string
  touristFacilities?: string
  websiteOrInstagram?: string
  exteriorSignboardPhotoUrl?: string
  interiorDiningPhotoUrl?: string
  kitchenHygienePhotoUrl?: string
  printedMenuPhotoUrl?: string
  placeImages?: string[]
  menuCardImages?: string[]
  uploadedImages: string[]
  description?: string
  vibe: LiveVibe
  soundLevelDb: number
  hasLuggageCloakroom: boolean
  cloakroomLockers: number
  hasScooterParking: boolean
  scooterParkingBays: number
  fourWheelerParkingBays?: number
  heavyVehicleParkingBays?: number
  acceptsEcoVoucher: boolean
  // Section 4: Location, Beach Plot & Google Maps Pin
  shackOrPlotNo?: string
  address: string
  beachOrLocality?: string
  landmark?: string
  taluka?: string
  region: 'North Goa' | 'South Goa' | 'Panaji'
  pincode?: string
  latitude: number
  longitude: number
  googleMapsLink?: string
  phone: string
  // Stage 2: Floor Plan & Menu
  tables: FloorTable[]
  menu: DishItem[]
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: string
  verifiedAt?: string
  image: string
}

export interface OfflineRestaurantPass {
  passId: string
  restaurantId: string
  restaurantName: string
  restaurantLocation: string
  date: string
  time: string
  durationLabel?: string
  guests: string
  guestName?: string
  guestPhone?: string
  occasion?: string
  specialReqs?: string[]
  notes?: string
  parkingType?: string
  tableId?: string
  tableLabel?: string
  tableZone?: string
  seatingPreference: string
  preOrderItems: { name: string; qty: number; price: number }[]
  preOrderTotal: number
  ecoDiscountApplied?: boolean
  cloakroomReserved?: boolean
  bookingStatus?: 'confirmed' | 'checked-in' | 'completed' | 'cancelled'
  createdAt: string
}

export const DEFAULT_FLOOR_PLAN: FloorTable[] = [
  // Ground Floor — Main AC Hall
  { id: 't-ac1', label: 'A1', floor: 'Ground Floor', section: 'Main Hall', isAc: true, zone: 'AC Indoor', capacity: 2, x: 55, y: 75, status: 'available' },
  { id: 't-ac2', label: 'A2', floor: 'Ground Floor', section: 'Main Hall', isAc: true, zone: 'AC Indoor', capacity: 4, x: 165, y: 75, status: 'occupied' },
  { id: 't-ac3', label: 'A3', floor: 'Ground Floor', section: 'Main Hall', isAc: true, zone: 'AC Indoor', capacity: 4, x: 55, y: 175, status: 'available' },
  { id: 't-ac4', label: 'A4', floor: 'Ground Floor', section: 'VIP Lounge', isAc: true, zone: 'AC Indoor', capacity: 6, x: 165, y: 175, status: 'reserved' },
  // Ground Floor — Heritage Porch (Non-AC)
  { id: 't-p1', label: 'P1', floor: 'Ground Floor', section: 'Heritage Porch', isAc: false, zone: 'Non-AC Porch', capacity: 2, x: 315, y: 75, status: 'available' },
  { id: 't-p2', label: 'P2', floor: 'Ground Floor', section: 'Heritage Porch', isAc: false, zone: 'Non-AC Porch', capacity: 4, x: 425, y: 75, status: 'available' },
  { id: 't-p3', label: 'P3', floor: 'Ground Floor', section: 'Heritage Porch', isAc: false, zone: 'Non-AC Porch', capacity: 4, x: 315, y: 175, status: 'occupied' },
  // 1st Floor — Beachfront Deck (Non-AC)
  { id: 't-b1', label: 'B1', floor: '1st Floor / Deck', section: 'Beachfront Deck', isAc: false, zone: 'Beachfront Deck', capacity: 2, x: 575, y: 75, status: 'available' },
  { id: 't-b2', label: 'B2', floor: '1st Floor / Deck', section: 'Beachfront Deck', isAc: false, zone: 'Beachfront Deck', capacity: 4, x: 575, y: 155, status: 'available' },
  { id: 't-b3', label: 'B3', floor: '1st Floor / Deck', section: 'Beachfront Deck', isAc: false, zone: 'Beachfront Deck', capacity: 6, x: 575, y: 235, status: 'reserved' },
]

// Start empty so ONLY the restaurant place name & uploaded images submitted by the user reflect in Admin & User Dashboard
const SEED_PENDING_PARTNER_RESTAURANTS: PartnerRestaurantSubmission[] = []

interface RestaurantStoreState {
  // Floor plans keyed by restaurant id/slug
  floorPlans: Record<string, FloorTable[]>
  // Partner restaurant submissions (for Admin verification + live publishing)
  partnerSubmissions: PartnerRestaurantSubmission[]
  // Offline booked restaurant passes (persisted in localStorage)
  bookedPasses: OfflineRestaurantPass[]
  // Eco-Tourism Clean Beach Reward Ledger ("Trash-to-Pass")
  ecoVoucherPercent: number
  ecoCleanupsCount: number

  getFloorPlan: (restaurantId: string) => FloorTable[]
  setTableStatus: (restaurantId: string, tableId: string, status: TableStatus) => void
  setFloorPlan: (restaurantId: string, tables: FloorTable[]) => void
  submitPartnerRestaurant: (submission: Omit<PartnerRestaurantSubmission, 'submittedAt' | 'status'>) => void
  moderatePartnerRestaurant: (id: string, status: 'approved' | 'rejected') => void
  addBookedPass: (pass: OfflineRestaurantPass) => void
  updateBookedPassStatus: (
    passId: string,
    status: 'confirmed' | 'checked-in' | 'completed' | 'cancelled'
  ) => void
  claimEcoCleanupReward: () => void
}

export const useRestaurantStore = create<RestaurantStoreState>()(
  persist(
    (set, get) => ({
      floorPlans: {},
      partnerSubmissions: SEED_PENDING_PARTNER_RESTAURANTS,
      bookedPasses: [],
      ecoVoucherPercent: 10,
      ecoCleanupsCount: 2,

      getFloorPlan: (restaurantId) => {
        const existing = get().floorPlans[restaurantId]
        if (existing && existing.length > 0) return existing
        const fromPartner = get().partnerSubmissions.find(
          (p) => p.id === restaurantId || p.slug === restaurantId
        )
        if (fromPartner && fromPartner.tables.length > 0) return fromPartner.tables
        return DEFAULT_FLOOR_PLAN
      },

      setTableStatus: (restaurantId, tableId, status) =>
        set((state) => {
          const current =
            state.floorPlans[restaurantId] ||
            state.partnerSubmissions.find((p) => p.id === restaurantId || p.slug === restaurantId)
              ?.tables ||
            DEFAULT_FLOOR_PLAN
          return {
            floorPlans: {
              ...state.floorPlans,
              [restaurantId]: current.map((t) => (t.id === tableId ? { ...t, status } : t)),
            },
          }
        }),

      setFloorPlan: (restaurantId, tables) =>
        set((state) => ({
          floorPlans: {
            ...state.floorPlans,
            [restaurantId]: tables,
          },
        })),

      submitPartnerRestaurant: (submission) =>
        set((state) => {
          const newEntry: PartnerRestaurantSubmission = {
            ...submission,
            status: 'pending',
            submittedAt: new Date().toISOString(),
          }
          const filtered = state.partnerSubmissions.filter((s) => s.id !== submission.id)
          return {
            partnerSubmissions: [newEntry, ...filtered],
            floorPlans: {
              ...state.floorPlans,
              [submission.id]: submission.tables,
            },
          }
        }),

      moderatePartnerRestaurant: (id, status) =>
        set((state) => ({
          partnerSubmissions: state.partnerSubmissions.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status,
                  verifiedAt: status === 'approved' ? new Date().toISOString() : undefined,
                }
              : item
          ),
        })),

      addBookedPass: (pass) =>
        set((state) => ({
          bookedPasses: [{ ...pass, bookingStatus: pass.bookingStatus || 'confirmed' }, ...state.bookedPasses],
        })),

      updateBookedPassStatus: (passId, status) =>
        set((state) => {
          const targetPass = state.bookedPasses.find((p) => p.passId === passId)
          const updatedPasses = state.bookedPasses.map((p) =>
            p.passId === passId ? { ...p, bookingStatus: status } : p
          )
          if (!targetPass || !targetPass.tableId) {
            return { bookedPasses: updatedPasses }
          }
          const tableStatusMap: Record<
            'confirmed' | 'checked-in' | 'completed' | 'cancelled',
            TableStatus
          > = {
            confirmed: 'reserved',
            'checked-in': 'occupied',
            completed: 'available',
            cancelled: 'available',
          }
          const nextTableStatus = tableStatusMap[status]
          const currentPlan =
            state.floorPlans[targetPass.restaurantId] ||
            state.partnerSubmissions.find(
              (p) => p.id === targetPass.restaurantId || p.slug === targetPass.restaurantId
            )?.tables ||
            DEFAULT_FLOOR_PLAN
          return {
            bookedPasses: updatedPasses,
            floorPlans: {
              ...state.floorPlans,
              [targetPass.restaurantId]: currentPlan.map((t) =>
                t.id === targetPass.tableId ? { ...t, status: nextTableStatus } : t
              ),
            },
          }
        }),

      claimEcoCleanupReward: () =>
        set((state) => ({
          ecoCleanupsCount: state.ecoCleanupsCount + 1,
          ecoVoucherPercent: Math.min(10, state.ecoVoucherPercent === 0 ? 5 : 10),
        })),
    }),
    {
      name: 'goa-smart-restaurants-store-v2',
    }
  )
)

