// Smart Error-Annotated Excel (.xlsx & .csv) Validation & Template Engine
// Powered by xlsx-js-style for color-coded section headers, borders, and [ERROR REMARKS] sheets.

import * as XLSX from 'xlsx-js-style'

export interface Template1Data {
  // Section 1: Owner & Outlet Contact Credentials (Zomato / goa.app Standard)
  owner_name: string
  owner_username: string
  owner_password: string
  owner_email: string
  owner_phone: string
  reservation_whatsapp: string
  // Section 2: Legal, FSSAI, Excise & Payout Verification Documents + Photo URLs
  fssai_license: string
  fssai_expiry_date: string
  fssai_doc_url: string
  business_pan: string
  pan_card_doc_url: string
  gstin_trade_license: string
  gstin_trade_doc_url: string
  goa_shack_or_trade_permit: string
  shack_noc_doc_url: string
  goa_excise_liquor_license: string
  excise_bar_doc_url: string
  settlement_upi_or_bank_ref: string
  bank_payout_doc_url: string
  // Section 3: Restaurant / Food / Beach Shack Details (Zomato & goa.app Profile)
  trade_name: string
  category: string
  year_established: string
  seasonal_operation: string
  dietary_type: string
  cuisines: string
  signature_dishes: string
  meal_slots_and_service: string
  total_seating_capacity: string
  seating_zones: string
  opening_hours: string
  weekly_off: string
  cost_for_two: string
  partner_offer_discount: string
  alcohol_served: string
  payment_modes: string
  tourist_facilities: string
  vibe: string
  cloakroom_lockers: string
  scooter_parking_bays: string
  four_wheeler_parking_bays: string
  heavy_vehicle_parking_bays: string
  accepts_eco_voucher: string
  website_or_instagram: string
  exterior_signboard_photo_url: string
  interior_dining_photo_url: string
  kitchen_hygiene_photo_url: string
  printed_menu_photo_url: string
  description: string
  // Section 4: Location, Beach Plot & Google Maps GPS Pin
  shack_or_shop_plot_no: string
  address: string
  beach_or_locality: string
  landmark: string
  taluka: string
  region: string
  pincode: string
  latitude: string
  longitude: string
  google_maps_link: string
}

export interface Template1FieldCheck {
  rowIndex: number
  section: string
  fieldKey: keyof Template1Data
  fieldLabel: string
  value: string
  required: boolean
  isValid: boolean
  errorRemark: string
}

export interface Template1ValidationReport {
  totalFields: number
  validCount: number
  errorCount: number
  fields: Template1FieldCheck[]
  data: Template1Data
}

export interface Stage2Row {
  row_type: 'TABLE' | 'MENU' | string
  floor?: string
  zone_or_category: string
  name_or_table_no: string
  capacity_or_price: string
  dietary_or_ac: string
  description: string
  image_url?: string
}

export interface ValidatedRow<T> {
  rowIndex: number
  data: T
  errors: string[]
  isValid: boolean
}

export interface ValidationReport<T> {
  totalRows: number
  validCount: number
  errorCount: number
  rows: ValidatedRow<T>[]
  headers: string[]
}

interface Template1FieldDef {
  section: string
  sectionColor: string
  key: keyof Template1Data
  label: string
  required: boolean
  example: string
  defaultValue: string
}

export const TEMPLATE1_SCHEMA: Template1FieldDef[] = [
  // SECTION 1: OWNER CREDENTIALS
  {
    section: 'SECTION 1: OWNER CREDENTIALS',
    sectionColor: '0F172A',
    key: 'owner_name',
    label: 'Owner Name',
    required: true,
    example: 'Full legal name (e.g., Rohan Naik)',
    defaultValue: 'Rohan Naik',
  },
  {
    section: 'SECTION 1: OWNER CREDENTIALS',
    sectionColor: '0F172A',
    key: 'owner_username',
    label: 'Owner Username',
    required: true,
    example: 'Unique handle, min 4 chars, no spaces (e.g., rohan_sunsetpalms)',
    defaultValue: 'rohan_sunsetpalms',
  },
  {
    section: 'SECTION 1: OWNER CREDENTIALS',
    sectionColor: '0F172A',
    key: 'owner_password',
    label: 'Owner Password',
    required: true,
    example: 'Min 8 chars with 1 uppercase & 1 number (e.g., GoaShack123!)',
    defaultValue: 'GoaShack123!',
  },
  {
    section: 'SECTION 1: OWNER CREDENTIALS',
    sectionColor: '0F172A',
    key: 'owner_email',
    label: 'Owner Email',
    required: true,
    example: 'Valid email for admin verification updates',
    defaultValue: 'rohan@sunsetpalmsgoa.in',
  },
  {
    section: 'SECTION 1: OWNER CREDENTIALS',
    sectionColor: '0F172A',
    key: 'owner_phone',
    label: 'Owner Mobile (OTP Verified)',
    required: true,
    example: '10+ digit mobile number (e.g., +91 98221 44556)',
    defaultValue: '+91 98221 44556',
  },
  {
    section: 'SECTION 1: OWNER CREDENTIALS',
    sectionColor: '0F172A',
    key: 'reservation_whatsapp',
    label: 'Restaurant Desk / WhatsApp Booking No',
    required: true,
    example: 'Zomato / goa.app instant table confirmation WhatsApp number',
    defaultValue: '+91 832 248 9110',
  },

  // SECTION 2: LEGAL, FSSAI, EXCISE & PAYOUT VERIFICATION DOCUMENTS
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'fssai_license',
    label: 'FSSAI Hygiene License No (14 Digits)',
    required: true,
    example: 'Exact 14-digit FSSAI registration number (Zomato/Goa mandatory)',
    defaultValue: '10624001009988',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'fssai_expiry_date',
    label: 'FSSAI License Expiry Date (YYYY-MM-DD)',
    required: true,
    example: 'Must be a valid future date (e.g., 2028-03-31)',
    defaultValue: '2028-03-31',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'fssai_doc_url',
    label: 'FSSAI Certificate Image URL',
    required: true,
    example: 'Public https:// or /docs/ image URL of FSSAI Hygiene Certificate',
    defaultValue: 'http://localhost:3000/docs/fssai-sample.svg',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'business_pan',
    label: 'Business / Owner PAN Number (10 Chars)',
    required: true,
    example: 'Valid Indian PAN format (e.g., ABCDE1234F)',
    defaultValue: 'ABCDE1234F',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'pan_card_doc_url',
    label: 'Business / Owner PAN Card Image URL',
    required: true,
    example: 'Public https:// or /docs/ image URL of PAN Card scan',
    defaultValue: 'http://localhost:3000/docs/pan-sample.svg',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'gstin_trade_license',
    label: 'Goa GSTIN (Starts with 30) / Trade License',
    required: true,
    example: '15-char Goa GSTIN (30XXXXXXXXXXXXX) or Municipal Trade License',
    defaultValue: '30AABCS1429B1Z5',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'gstin_trade_doc_url',
    label: 'Goa GSTIN / Trade License Image URL',
    required: true,
    example: 'Public https:// or /docs/ image URL of GSTIN / Municipal Trade License',
    defaultValue: 'http://localhost:3000/docs/gstin-sample.svg',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'goa_shack_or_trade_permit',
    label: 'Goa Tourism Shack / Panchayat NOC Permit',
    required: true,
    example: 'Goa Dept. of Tourism Beach Shack Allotment / Panchayat NOC Ref',
    defaultValue: 'GTDC-SHACK-2026-8841',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'shack_noc_doc_url',
    label: 'Goa Tourism Shack / Panchayat NOC Image URL',
    required: true,
    example: 'Public https:// or /docs/ image URL of Goa Tourism Shack / Panchayat NOC',
    defaultValue: 'http://localhost:3000/docs/shack-noc-sample.svg',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'goa_excise_liquor_license',
    label: 'Goa Excise Liquor / Bar License Ref',
    required: false,
    example: 'Required if serving alcohol/cocktails (leave N/A if non-alcoholic)',
    defaultValue: 'GOA-EXCISE-BAR-2026-412',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'excise_bar_doc_url',
    label: 'Goa Excise Liquor / Bar License Image URL',
    required: false,
    example: 'Public https:// or /docs/ image URL of Goa Excise Bar License',
    defaultValue: 'http://localhost:3000/docs/excise-sample.svg',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'settlement_upi_or_bank_ref',
    label: 'Verified Payout UPI / Bank IFSC Ref',
    required: true,
    example: 'For Zomato/goa.app pre-order & table hold settlements',
    defaultValue: 'sunsetpalms.goa@okhdfcbank',
  },
  {
    section: 'SECTION 2: REQUIRED VERIFICATION DOCUMENTS',
    sectionColor: 'EA580C',
    key: 'bank_payout_doc_url',
    label: 'Cancelled Cheque / Payout UPI QR Image URL',
    required: true,
    example: 'Public https:// or /docs/ image URL of Cancelled Cheque or Merchant UPI QR',
    defaultValue: 'http://localhost:3000/docs/payout-cheque-sample.svg',
  },

  // SECTION 3: PLACE / RESTAURANT DETAILS (TOURISM APP VERIFICATION STANDARD)
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'trade_name',
    label: 'Official Registered / Trade Name',
    required: true,
    example: 'Must match signboard & FSSAI/GST certificate',
    defaultValue: 'Sunset Palms Beach Shack',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'category',
    label: 'Establishment Type / Dining Category',
    required: true,
    example: 'shack | casual | cafe | family | veg | multi | fine',
    defaultValue: 'shack',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'year_established',
    label: 'Year Established (YYYY)',
    required: true,
    example: '4-digit founding year (e.g., 2018) for longevity audit',
    defaultValue: '2018',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'seasonal_operation',
    label: 'Seasonal Status (Goa Shacks)',
    required: true,
    example: 'All-Year Open | Seasonal Beach Shack (Oct–May)',
    defaultValue: 'Seasonal Beach Shack (Oct–May)',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'dietary_type',
    label: 'Dietary Classification',
    required: true,
    example: 'Pure Veg | Veg & Non-Veg | Seafood & Coastal | Vegan & Jain Friendly',
    defaultValue: 'Veg & Non-Veg (Seafood & Coastal)',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'cuisines',
    label: 'Primary Cuisines Served',
    required: true,
    example: 'Comma-separated (e.g., Goan Seafood, Indo-Portuguese, Continental)',
    defaultValue: 'Goan Seafood, Indo-Portuguese, Continental',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'signature_dishes',
    label: 'Must-Try Signature Dishes (Top 3)',
    required: true,
    example: 'Featured on Zomato / goa.app cards (e.g., Kingfish Recheado, Fish Curry, Bebinca)',
    defaultValue: 'Kingfish Recheado, Goan Prawn Curry, Warm 7-Layer Bebinca',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'meal_slots_and_service',
    label: 'Meal Slots & Service Modes',
    required: true,
    example: 'e.g., Breakfast, Lunch, Sunset Tapas, Dinner | Dine-In, Beach Bed Service, Pre-Order',
    defaultValue: 'Lunch, Sunset Tapas, Dinner | Dine-In, Beach Bed Service, Pre-Order',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'total_seating_capacity',
    label: 'Total Seating Capacity (Guests)',
    required: true,
    example: 'Verified against Fire Safety & Floor Plan (e.g., 64)',
    defaultValue: '64',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'seating_zones',
    label: 'Seating Zones Available',
    required: true,
    example: 'e.g., AC Indoor, Non-AC Heritage Porch, Beachfront Deck',
    defaultValue: 'AC Indoor, Non-AC Porch, Beachfront Deck',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'opening_hours',
    label: 'Operating Timings',
    required: true,
    example: 'Daily open & close timings (e.g., 10:00 AM - 11:30 PM)',
    defaultValue: '10:00 AM - 11:30 PM',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'weekly_off',
    label: 'Weekly Off Day',
    required: true,
    example: 'None (Open All 7 Days) or specific day (e.g., Tuesday)',
    defaultValue: 'None (Open All 7 Days)',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'cost_for_two',
    label: 'Average Cost For Two (INR)',
    required: true,
    example: 'Standardized tourist price band in INR (e.g., 1200)',
    defaultValue: '1200',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'partner_offer_discount',
    label: 'goa.app / Dineout Partner Offer (%)',
    required: false,
    example: 'e.g., Flat 15% Off on Dine-In Bills above ₹1500',
    defaultValue: 'Flat 15% Off on Dine-In Bills',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'alcohol_served',
    label: 'Alcohol / Goa Excise Bar License',
    required: true,
    example: 'Yes - Excise Licensed Bar | No - Non-Alcoholic',
    defaultValue: 'Yes - Goa Excise Licensed Bar',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'payment_modes',
    label: 'Accepted Payment Modes',
    required: true,
    example: 'e.g., UPI, Credit/Debit Cards, International Cards, Cash',
    defaultValue: 'UPI, Visa/Mastercard, International Cards, Cash',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'tourist_facilities',
    label: 'Tourist Accessibility & Facilities',
    required: true,
    example: 'e.g., Wheelchair Accessible, Clean Washrooms, Free Wi-Fi, Pet-Friendly',
    defaultValue: 'Wheelchair Accessible, Clean Washrooms, Free Wi-Fi, Pet-Friendly',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'vibe',
    label: 'Live Vibe Classification',
    required: true,
    example: 'High-Energy Party | Chill Acoustic Lounge | Candlelight Romantic | Family & Kids-Friendly',
    defaultValue: 'Chill Acoustic Lounge',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'cloakroom_lockers',
    label: 'Luggage Cloakroom Lockers Count',
    required: false,
    example: 'Integer >= 0 (verified monitored bag storage lockers)',
    defaultValue: '12',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'scooter_parking_bays',
    label: 'Vehicle Parking — 2-Wheeler Capacity (Scooters/Bikes)',
    required: false,
    example: 'Integer >= 0 (number of 2-wheeler parking slots)',
    defaultValue: '24',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'four_wheeler_parking_bays',
    label: 'Vehicle Parking — 4-Wheeler Capacity (Cars/SUVs)',
    required: false,
    example: 'Integer >= 0 (number of car/SUV parking slots)',
    defaultValue: '10',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'heavy_vehicle_parking_bays',
    label: 'Vehicle Parking — 6+ Wheeler Capacity (Bus/Tempo)',
    required: false,
    example: 'Integer >= 0 (tourist bus / tempo traveller slots)',
    defaultValue: '2',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'accepts_eco_voucher',
    label: 'Accepts Eco Trash-to-Pass Voucher',
    required: false,
    example: 'Yes or No (5%-10% Clean Beach reward discount)',
    defaultValue: 'Yes',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'website_or_instagram',
    label: 'Official Website / Instagram Handle',
    required: false,
    example: 'Brand identity proof (e.g., @sunsetpalmsgoa or https://...)',
    defaultValue: '@sunsetpalmsgoa',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'exterior_signboard_photo_url',
    label: 'Geo-Tagged Exterior & Signboard Photo URL',
    required: true,
    example: 'Storefront photo with visible nameboard (required for verification)',
    defaultValue: 'http://localhost:3000/samples/shack-exterior-signboard.jpg',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'interior_dining_photo_url',
    label: 'Interior Dining & Seating Photo URL',
    required: true,
    example: 'Clear seating area photo verifying ambiance',
    defaultValue: 'http://localhost:3000/samples/shack-interior-dining.jpg',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'kitchen_hygiene_photo_url',
    label: 'Kitchen Hygiene Verification Photo URL',
    required: true,
    example: 'Zomato hygiene check — clean prep counter / kitchen photo',
    defaultValue: 'http://localhost:3000/samples/shack-kitchen-hygiene.jpg',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'printed_menu_photo_url',
    label: 'Printed Menu Card Photo URL (Price Audit)',
    required: true,
    example: 'Zomato / OCR Bill Scanner cross-check against printed menu prices',
    defaultValue: 'http://localhost:3000/samples/printed-menu-page1.svg',
  },
  {
    section: 'SECTION 3: PLACE / RESTAURANT DETAILS',
    sectionColor: '0077B6',
    key: 'description',
    label: 'Official Venue Overview / Description',
    required: true,
    example: 'Min 20 characters describing ambiance, heritage & signature dishes',
    defaultValue:
      'Established in 2018 on Anjuna Cliff, Sunset Palms is an Excise-licensed coastal shack serving fresh Goan seafood with wheelchair access, clean washrooms, and monitored cloakroom lockers.',
  },

  // SECTION 4: LOCATION, BEACH PLOT & GOOGLE MAPS GPS PIN
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'shack_or_shop_plot_no',
    label: 'Shack Allotment / Shop Plot Number',
    required: true,
    example: 'Official Goa Tourism Beach Shack Plot No or House/Shop No (e.g., Plot S-14)',
    defaultValue: 'Anjuna Beach Plot S-14',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'address',
    label: 'Full Street Address',
    required: true,
    example: 'Complete street address in Goa',
    defaultValue: 'Anjuna Cliff Road, North Goa 403509',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'beach_or_locality',
    label: 'Beach / Locality Name',
    required: true,
    example: 'e.g., Anjuna Beach, Candolim, Fontainhas Panaji, Palolem Beach',
    defaultValue: 'Anjuna Beach',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'landmark',
    label: 'Nearest Landmark',
    required: true,
    example: 'e.g., Near Curlies & South Anjuna Cliff',
    defaultValue: 'Near Curlies & South Anjuna Cliff',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'taluka',
    label: 'Goa Taluka',
    required: true,
    example: 'Bardez | Tiswadi | Salcete | Pernem | Canacona | Mormugao',
    defaultValue: 'Bardez',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'region',
    label: 'Goa Region',
    required: true,
    example: 'North Goa | South Goa | Panaji',
    defaultValue: 'North Goa',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'pincode',
    label: 'Goa Pin Code (6 Digits)',
    required: true,
    example: 'Must start with 403 (e.g., 403509)',
    defaultValue: '403509',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'latitude',
    label: 'GPS Latitude (Goa: 14.8–15.9)',
    required: true,
    example: 'Decimal latitude for Google Maps sync (e.g., 15.5736)',
    defaultValue: '15.5736',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'longitude',
    label: 'GPS Longitude (Goa: 73.5–74.5)',
    required: true,
    example: 'Decimal longitude for Google Maps sync (e.g., 73.7407)',
    defaultValue: '73.7407',
  },
  {
    section: 'SECTION 4: LOCATION & GOOGLE MAPS PIN',
    sectionColor: '059669',
    key: 'google_maps_link',
    label: 'Google Maps Pin URL',
    required: false,
    example: 'e.g., https://maps.google.com/?q=15.5736,73.7407',
    defaultValue: 'https://maps.google.com/?q=15.5736,73.7407',
  },
]

const thinBorder = {
  top: { style: 'thin', color: { rgb: 'CBD5E1' } },
  bottom: { style: 'thin', color: { rgb: 'CBD5E1' } },
  left: { style: 'thin', color: { rgb: 'CBD5E1' } },
  right: { style: 'thin', color: { rgb: 'CBD5E1' } },
}

function buildStyledTemplate1Workbook(
  valuesMap: Partial<Template1Data>,
  errorMap?: Record<string, string>,
  blankValues = false
) {
  const wb = XLSX.utils.book_new()
  const rows: any[][] = []
  const merges: XLSX.Range[] = []
  const hasErrors = Boolean(errorMap)
  const totalCols = hasErrors ? 5 : 4

  // Title Banner Row (Row 0)
  rows.push([
    'GOASMART TOURISM PWA — TEMPLATE 1: RESTAURANT PARTNER VERIFICATION (PLATFORM ADMIN AUDIT)',
    '',
    '',
    '',
    ...(hasErrors ? [''] : []),
  ])
  merges.push({ s: { r: 0, c: 0 }, e: { r: 0, c: totalCols - 1 } })

  // Subtitle / Instructions Row (Row 1)
  rows.push([
    'Fill Column C ("Your Value") for all 4 sections below and upload this .xlsx file in the Partner Portal. Platform Admin verifies Sections 1–4 before publishing.',
    '',
    '',
    '',
    ...(hasErrors ? [''] : []),
  ])
  merges.push({ s: { r: 1, c: 0 }, e: { r: 1, c: totalCols - 1 } })

  // Column Header Row (Row 2)
  rows.push([
    'Field Key (Do Not Edit)',
    'Field Name',
    'Your Value (Edit Here)',
    'Format & Validation Rule',
    ...(hasErrors ? ['[ERROR REMARKS]'] : []),
  ])

  let currentSection = ''
  const sectionRowIndices: { rowIdx: number; color: string }[] = []
  const fieldRowMeta: { rowIdx: number; hasErr: boolean }[] = []

  for (const field of TEMPLATE1_SCHEMA) {
    if (field.section !== currentSection) {
      currentSection = field.section
      const secRowIdx = rows.length
      rows.push([
        `▸ ${field.section}`,
        '',
        '',
        '',
        ...(hasErrors ? [''] : []),
      ])
      merges.push({ s: { r: secRowIdx, c: 0 }, e: { r: secRowIdx, c: totalCols - 1 } })
      sectionRowIndices.push({ rowIdx: secRowIdx, color: field.sectionColor })
    }

    const rIdx = rows.length
    const val = blankValues ? '' : (valuesMap[field.key] ?? field.defaultValue)
    const errText = errorMap?.[field.key]
    rows.push([
      field.key,
      `${field.label}${field.required ? ' *' : ''}`,
      val,
      field.example,
      ...(hasErrors ? [errText ? `ERROR: ${errText}` : 'OK - VALID'] : []),
    ])
    fieldRowMeta.push({ rowIdx: rIdx, hasErr: Boolean(errText) })
  }

  const ws = XLSX.utils.aoa_to_sheet(rows)
  ws['!merges'] = merges
  ws['!cols'] = [
    { wch: 28 },
    { wch: 36 },
    { wch: 58 },
    { wch: 48 },
    ...(hasErrors ? [{ wch: 46 }] : []),
  ]
  ws['!rows'] = rows.map((_, idx) => ({
    hpt: idx === 0 ? 30 : idx === 1 ? 24 : idx === 2 ? 24 : 22,
  }))

  // Style Title Banner
  ws['A1'].s = {
    font: { bold: true, sz: 13, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: '023E8A' } },
    alignment: { vertical: 'center', horizontal: 'left' },
  }
  // Style Subtitle
  ws['A2'].s = {
    font: { italic: true, sz: 10, color: { rgb: '334155' } },
    fill: { fgColor: { rgb: 'F1F5F9' } },
    alignment: { vertical: 'center', horizontal: 'left', wrapText: true },
  }
  // Style Column Headers
  for (let c = 0; c < totalCols; c++) {
    const ref = XLSX.utils.encode_cell({ r: 2, c })
    if (ws[ref]) {
      ws[ref].s = {
        font: { bold: true, sz: 10, color: { rgb: 'FFFFFF' } },
        fill: { fgColor: { rgb: c === 4 ? 'BE123C' : '1E293B' } },
        alignment: { vertical: 'center', horizontal: 'left' },
        border: thinBorder,
      }
    }
  }
  // Style Section Banners
  for (const sec of sectionRowIndices) {
    const ref = XLSX.utils.encode_cell({ r: sec.rowIdx, c: 0 })
    if (ws[ref]) {
      ws[ref].s = {
        font: { bold: true, sz: 11, color: { rgb: 'FFFFFF' } },
        fill: { fgColor: { rgb: sec.color } },
        alignment: { vertical: 'center', horizontal: 'left' },
      }
    }
  }
  // Style Field Rows & attach clickable Excel hyperlinks for all URL cells
  for (const meta of fieldRowMeta) {
    for (let c = 0; c < totalCols; c++) {
      const ref = XLSX.utils.encode_cell({ r: meta.rowIdx, c })
      if (!ws[ref]) continue
      const isValueCol = c === 2
      const isRemarkCol = c === 4
      const cellStr = String(ws[ref].v ?? '').trim()
      const isUrlCell =
        isValueCol && (cellStr.startsWith('http://') || cellStr.startsWith('https://'))
      if (isUrlCell) {
        ws[ref].l = { Target: cellStr, Tooltip: 'Click to open document / image URL' }
      }
      ws[ref].s = {
        font: {
          bold: c === 1 || (isValueCol && !isUrlCell) || (isRemarkCol && meta.hasErr),
          underline: isUrlCell,
          sz: 10,
          color: {
            rgb: isRemarkCol
              ? meta.hasErr
                ? 'BE123C'
                : '047857'
              : isUrlCell
              ? '0284C7'
              : c === 0
              ? '64748B'
              : '0F172A',
          },
        },
        fill: {
          fgColor: {
            rgb:
              meta.hasErr && (isValueCol || isRemarkCol)
                ? 'FFE4E6'
                : isValueCol
                ? 'FFFBEB'
                : 'FFFFFF',
          },
        },
        alignment: { vertical: 'center', horizontal: 'left', wrapText: true },
        border: thinBorder,
      }
    }
  }

  XLSX.utils.book_append_sheet(wb, ws, 'Template 1 - Admin Verification')
  return wb
}

function buildStyledTemplate2Workbook(
  tableRows: Stage2Row[],
  menuRows: Stage2Row[],
  errorMap?: Record<number, string[]>
) {
  const wb = XLSX.utils.book_new()
  const hasErrors = Boolean(errorMap)

  // ═══════════════════════════════════════════════════════
  // SHEET 1: Section 1 - Floor Plan
  // ═══════════════════════════════════════════════════════
  const floorCols = hasErrors ? 7 : 6
  const floorAoa: any[][] = []
  floorAoa.push([
    'GOASMART TOURISM PWA — SECTION 1: FLOOR PLAN TABLES (Floors, Sections, Table No, Capacity 1–20, AC / Non-AC)',
    '',
    '',
    '',
    '',
    '',
    ...(hasErrors ? [''] : []),
  ])
  floorAoa.push([
    'Fill one table per row below. Example: Ground Floor | Main Hall | A1 | 4 | AC | Window family booth',
    '',
    '',
    '',
    '',
    '',
    ...(hasErrors ? [''] : []),
  ])
  floorAoa.push([
    'floor',
    'section_or_zone',
    'table_no',
    'seating_capacity',
    'ac_or_non_ac',
    'description',
    ...(hasErrors ? ['[ERROR REMARKS]'] : []),
  ])

  let dataIdx = 0
  const floorMeta: { rIdx: number; hasErr: boolean }[] = []
  for (const r of tableRows) {
    const rIdx = floorAoa.length
    const errs = errorMap?.[dataIdx]
    floorAoa.push([
      r.floor || '',
      r.zone_or_category,
      r.name_or_table_no,
      r.capacity_or_price,
      r.dietary_or_ac,
      r.description,
      ...(hasErrors ? [errs && errs.length ? `ERROR: ${errs.join(' | ')}` : 'OK - VALID'] : []),
    ])
    floorMeta.push({ rIdx, hasErr: Boolean(errs && errs.length) })
    dataIdx++
  }

  const wsFloor = XLSX.utils.aoa_to_sheet(floorAoa)
  wsFloor['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: floorCols - 1 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: floorCols - 1 } },
  ]
  wsFloor['!cols'] = [
    { wch: 20 },
    { wch: 24 },
    { wch: 14 },
    { wch: 18 },
    { wch: 15 },
    { wch: 40 },
    ...(hasErrors ? [{ wch: 44 }] : []),
  ]
  wsFloor['!rows'] = floorAoa.map((_, i) => ({ hpt: i === 0 ? 28 : i === 1 ? 22 : 22 }))
  wsFloor['A1'].s = {
    font: { bold: true, sz: 12, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: '023E8A' } },
    alignment: { vertical: 'center', horizontal: 'left' },
  }
  wsFloor['A2'].s = {
    font: { italic: true, sz: 10, color: { rgb: '334155' } },
    fill: { fgColor: { rgb: 'F1F5F9' } },
    alignment: { vertical: 'center', horizontal: 'left' },
  }
  for (let c = 0; c < floorCols; c++) {
    const ref = XLSX.utils.encode_cell({ r: 2, c })
    if (wsFloor[ref]) {
      wsFloor[ref].s = {
        font: { bold: true, sz: 10, color: { rgb: 'FFFFFF' } },
        fill: { fgColor: { rgb: c === 6 ? 'BE123C' : '0077B6' } },
        alignment: { vertical: 'center', horizontal: 'left' },
        border: thinBorder,
      }
    }
  }
  for (const meta of floorMeta) {
    for (let c = 0; c < floorCols; c++) {
      const ref = XLSX.utils.encode_cell({ r: meta.rIdx, c })
      if (!wsFloor[ref]) continue
      wsFloor[ref].s = {
        font: {
          sz: 10,
          bold: c === 2 || (c === 6 && meta.hasErr),
          color: { rgb: c === 6 ? (meta.hasErr ? 'BE123C' : '047857') : '0F172A' },
        },
        fill: { fgColor: { rgb: meta.hasErr && (c === 3 || c === 6) ? 'FFE4E6' : 'FFFFFF' } },
        alignment: { vertical: 'center', horizontal: 'left' },
        border: thinBorder,
      }
    }
  }
  XLSX.utils.book_append_sheet(wb, wsFloor, 'Section 1 - Floor Plan')

  // ═══════════════════════════════════════════════════════
  // SHEET 2: Section 2 - Menu
  // ═══════════════════════════════════════════════════════
  const menuCols = hasErrors ? 7 : 6
  const menuAoa: any[][] = []
  menuAoa.push([
    'GOASMART TOURISM PWA — SECTION 2: CATEGORIZED MENU & PRICING (Categories: starters / goan / mains / tandoor / desserts / drinks)',
    '',
    '',
    '',
    '',
    '',
    ...(hasErrors ? [''] : []),
  ])
  menuAoa.push([
    'Fill one dish per row below. Example: goan | Goan Kingfish Recheado | 520 | Non-Veg | Fresh catch with red masala | https://...',
    '',
    '',
    '',
    '',
    '',
    ...(hasErrors ? [''] : []),
  ])
  menuAoa.push([
    'category',
    'dish_name',
    'price_inr',
    'veg_or_non_veg',
    'description',
    'dish_image_url',
    ...(hasErrors ? ['[ERROR REMARKS]'] : []),
  ])

  const menuMeta: { rIdx: number; hasErr: boolean }[] = []
  for (const r of menuRows) {
    const rIdx = menuAoa.length
    const errs = errorMap?.[dataIdx]
    menuAoa.push([
      r.zone_or_category,
      r.name_or_table_no,
      r.capacity_or_price,
      r.dietary_or_ac,
      r.description,
      r.image_url || '',
      ...(hasErrors ? [errs && errs.length ? `ERROR: ${errs.join(' | ')}` : 'OK - VALID'] : []),
    ])
    menuMeta.push({ rIdx, hasErr: Boolean(errs && errs.length) })
    dataIdx++
  }

  const wsMenu = XLSX.utils.aoa_to_sheet(menuAoa)
  wsMenu['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: menuCols - 1 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: menuCols - 1 } },
  ]
  wsMenu['!cols'] = [
    { wch: 16 },
    { wch: 30 },
    { wch: 14 },
    { wch: 16 },
    { wch: 42 },
    { wch: 56 },
    ...(hasErrors ? [{ wch: 44 }] : []),
  ]
  wsMenu['!rows'] = menuAoa.map((_, i) => ({ hpt: i === 0 ? 28 : i === 1 ? 22 : 22 }))
  wsMenu['A1'].s = {
    font: { bold: true, sz: 12, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: 'C2410C' } },
    alignment: { vertical: 'center', horizontal: 'left' },
  }
  wsMenu['A2'].s = {
    font: { italic: true, sz: 10, color: { rgb: '334155' } },
    fill: { fgColor: { rgb: 'FFF7ED' } },
    alignment: { vertical: 'center', horizontal: 'left' },
  }
  for (let c = 0; c < menuCols; c++) {
    const ref = XLSX.utils.encode_cell({ r: 2, c })
    if (wsMenu[ref]) {
      wsMenu[ref].s = {
        font: { bold: true, sz: 10, color: { rgb: 'FFFFFF' } },
        fill: { fgColor: { rgb: c === 6 ? 'BE123C' : 'EA580C' } },
        alignment: { vertical: 'center', horizontal: 'left' },
        border: thinBorder,
      }
    }
  }
  for (const meta of menuMeta) {
    for (let c = 0; c < menuCols; c++) {
      const ref = XLSX.utils.encode_cell({ r: meta.rIdx, c })
      if (!wsMenu[ref]) continue
      const cellStr = String(wsMenu[ref].v ?? '').trim()
      const isUrlCell =
        c === 5 && (cellStr.startsWith('http://') || cellStr.startsWith('https://'))
      if (isUrlCell) {
        wsMenu[ref].l = { Target: cellStr, Tooltip: 'Click to open dish photo URL' }
      }
      wsMenu[ref].s = {
        font: {
          sz: 10,
          bold: c === 1 || (c === 6 && meta.hasErr),
          underline: isUrlCell,
          color: {
            rgb:
              c === 6
                ? meta.hasErr
                  ? 'BE123C'
                  : '047857'
                : isUrlCell
                ? '0284C7'
                : '0F172A',
          },
        },
        fill: { fgColor: { rgb: meta.hasErr && (c === 2 || c === 6) ? 'FFE4E6' : 'FFFFFF' } },
        alignment: { vertical: 'center', horizontal: 'left' },
        border: thinBorder,
      }
    }
  }
  XLSX.utils.book_append_sheet(wb, wsMenu, 'Section 2 - Menu')

  return wb
}

export function downloadExcelTemplate(stage: 1 | 2) {
  if (stage === 1) {
    // Download a clean, blank template (Column C empty) ready for the partner to fill in
    const wb = buildStyledTemplate1Workbook({}, undefined, true)
    XLSX.writeFile(wb, 'GoaSmart_Template1_Restaurant_Admin_Verification.xlsx')
  } else {
    // Download a clean, blank Template 2 with 2 dedicated sheet tabs: Section 1 - Floor Plan & Section 2 - Menu
    const blankTables: Stage2Row[] = Array.from({ length: 10 }, () => ({
      row_type: 'TABLE',
      floor: '',
      zone_or_category: '',
      name_or_table_no: '',
      capacity_or_price: '',
      dietary_or_ac: '',
      description: '',
    }))
    const blankMenu: Stage2Row[] = Array.from({ length: 10 }, () => ({
      row_type: 'MENU',
      zone_or_category: '',
      name_or_table_no: '',
      capacity_or_price: '',
      dietary_or_ac: '',
      description: '',
      image_url: '',
    }))
    const wb = buildStyledTemplate2Workbook(blankTables, blankMenu)
    XLSX.writeFile(wb, 'GoaSmart_Template2_FloorPlan_And_Menu.xlsx')
  }
}

export function validateTemplate1Values(input: Partial<Template1Data>): Template1ValidationReport {
  const data: Template1Data = {
    owner_name: String(input.owner_name ?? '').trim(),
    owner_username: String(input.owner_username ?? '').trim(),
    owner_password: String(input.owner_password ?? '').trim(),
    owner_email: String(input.owner_email ?? '').trim(),
    owner_phone: String(input.owner_phone ?? '').trim(),
    reservation_whatsapp: String(input.reservation_whatsapp ?? '').trim(),
    fssai_license: String(input.fssai_license ?? '').trim(),
    fssai_expiry_date: String(input.fssai_expiry_date ?? '').trim(),
    fssai_doc_url: String(input.fssai_doc_url ?? '').trim(),
    business_pan: String(input.business_pan ?? '').trim().toUpperCase(),
    pan_card_doc_url: String(input.pan_card_doc_url ?? '').trim(),
    gstin_trade_license: String(input.gstin_trade_license ?? '').trim().toUpperCase(),
    gstin_trade_doc_url: String(input.gstin_trade_doc_url ?? '').trim(),
    goa_shack_or_trade_permit: String(input.goa_shack_or_trade_permit ?? '').trim(),
    shack_noc_doc_url: String(input.shack_noc_doc_url ?? '').trim(),
    goa_excise_liquor_license: String(input.goa_excise_liquor_license ?? '').trim(),
    excise_bar_doc_url: String(input.excise_bar_doc_url ?? '').trim(),
    settlement_upi_or_bank_ref: String(input.settlement_upi_or_bank_ref ?? '').trim(),
    bank_payout_doc_url: String(input.bank_payout_doc_url ?? '').trim(),
    trade_name: String(input.trade_name ?? '').trim(),
    category: String(input.category ?? '').trim().toLowerCase(),
    year_established: String(input.year_established ?? '').trim(),
    seasonal_operation: String(input.seasonal_operation ?? '').trim(),
    dietary_type: String(input.dietary_type ?? '').trim(),
    cuisines: String(input.cuisines ?? '').trim(),
    signature_dishes: String(input.signature_dishes ?? '').trim(),
    meal_slots_and_service: String(input.meal_slots_and_service ?? '').trim(),
    total_seating_capacity: String(input.total_seating_capacity ?? '').trim(),
    seating_zones: String(input.seating_zones ?? '').trim(),
    opening_hours: String(input.opening_hours ?? '').trim(),
    weekly_off: String(input.weekly_off ?? '').trim(),
    cost_for_two: String(input.cost_for_two ?? '').trim(),
    partner_offer_discount: String(input.partner_offer_discount ?? '').trim(),
    alcohol_served: String(input.alcohol_served ?? '').trim(),
    payment_modes: String(input.payment_modes ?? '').trim(),
    tourist_facilities: String(input.tourist_facilities ?? '').trim(),
    vibe: String(input.vibe ?? '').trim(),
    cloakroom_lockers: String(input.cloakroom_lockers ?? '0').trim(),
    scooter_parking_bays: String(input.scooter_parking_bays ?? '0').trim(),
    four_wheeler_parking_bays: String(input.four_wheeler_parking_bays ?? '0').trim(),
    heavy_vehicle_parking_bays: String(input.heavy_vehicle_parking_bays ?? '0').trim(),
    accepts_eco_voucher: String(input.accepts_eco_voucher ?? 'Yes').trim(),
    website_or_instagram: String(input.website_or_instagram ?? '').trim(),
    exterior_signboard_photo_url: String(input.exterior_signboard_photo_url ?? '').trim(),
    interior_dining_photo_url: String(input.interior_dining_photo_url ?? '').trim(),
    kitchen_hygiene_photo_url: String(input.kitchen_hygiene_photo_url ?? '').trim(),
    printed_menu_photo_url: String(input.printed_menu_photo_url ?? '').trim(),
    description: String(input.description ?? '').trim(),
    shack_or_shop_plot_no: String(input.shack_or_shop_plot_no ?? '').trim(),
    address: String(input.address ?? '').trim(),
    beach_or_locality: String(input.beach_or_locality ?? '').trim(),
    landmark: String(input.landmark ?? '').trim(),
    taluka: String(input.taluka ?? '').trim(),
    region: String(input.region ?? '').trim(),
    pincode: String(input.pincode ?? '').trim(),
    latitude: String(input.latitude ?? '').trim(),
    longitude: String(input.longitude ?? '').trim(),
    google_maps_link: String(input.google_maps_link ?? '').trim(),
  }

  const fields: Template1FieldCheck[] = TEMPLATE1_SCHEMA.map((def, idx) => {
    const val = data[def.key]
    let err = ''

    if (def.required && !val) {
      err = `Missing required field (${def.label})`
    } else if (val) {
      switch (def.key) {
        case 'owner_username':
          if (val.length < 4 || /\s/.test(val)) err = 'Username must be 4+ chars with no spaces'
          break
        case 'owner_password':
          if (val.length < 8 || !/[A-Z]/.test(val) || !/[0-9]/.test(val)) {
            err = 'Password must be 8+ chars with 1 uppercase & 1 number'
          }
          break
        case 'owner_email':
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) err = 'Invalid email format'
          break
        case 'fssai_license':
          if (!/^\d{14}$/.test(val.replace(/\s+/g, ''))) err = 'FSSAI License must be exactly 14 digits'
          break
        case 'fssai_expiry_date':
          if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) err = 'Use YYYY-MM-DD format (e.g., 2028-03-31)'
          break
        case 'business_pan':
          if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(val)) err = 'Invalid 10-char Indian PAN (e.g., ABCDE1234F)'
          break
        case 'gstin_trade_license':
          if (val.length < 8) err = 'Invalid Goa GSTIN / Trade License number'
          break
        case 'year_established': {
          const yr = Number(val)
          if (!/^\d{4}$/.test(val) || yr < 1900 || yr > 2026) {
            err = 'Year Established must be a valid 4-digit year (1900–2026)'
          }
          break
        }
        case 'total_seating_capacity': {
          const cap = Number(val)
          if (isNaN(cap) || cap <= 0 || cap > 2000) {
            err = 'Total seating capacity must be a positive number (1–2000)'
          }
          break
        }
        case 'fssai_doc_url':
        case 'pan_card_doc_url':
        case 'gstin_trade_doc_url':
        case 'shack_noc_doc_url':
        case 'excise_bar_doc_url':
        case 'bank_payout_doc_url':
          if (
            !val.startsWith('http://') &&
            !val.startsWith('https://') &&
            !val.startsWith('/docs/') &&
            !val.startsWith('data:image/')
          ) {
            err = 'Must be a valid image URL (http(s)://... or /docs/...)'
          }
          break
        case 'exterior_signboard_photo_url':
        case 'interior_dining_photo_url':
        case 'kitchen_hygiene_photo_url':
        case 'printed_menu_photo_url':
          if (!val.startsWith('http://') && !val.startsWith('https://') && !val.startsWith('/')) {
            err = 'Must be a valid public https:// photo URL for visual audit'
          }
          break
        case 'cost_for_two':
          if (isNaN(Number(val)) || Number(val) <= 0) err = 'Cost for two must be a positive INR amount'
          break
        case 'cloakroom_lockers':
          if (isNaN(Number(val)) || Number(val) < 0) err = 'Cloakroom lockers cannot be negative'
          break
        case 'scooter_parking_bays':
          if (isNaN(Number(val)) || Number(val) < 0) err = 'Scooter parking bays cannot be negative'
          break
        case 'description':
          if (val.length < 20) err = 'Description must be at least 20 characters'
          break
        case 'pincode':
          if (!/^403\d{3}$/.test(val)) err = 'Goa pin code must be 6 digits starting with 403'
          break
        case 'latitude': {
          const lat = parseFloat(val)
          if (isNaN(lat) || lat < 14.8 || lat > 15.9) err = 'Out-of-bounds Goa GPS latitude (expected 14.8–15.9)'
          break
        }
        case 'longitude': {
          const lng = parseFloat(val)
          if (isNaN(lng) || lng < 73.5 || lng > 74.5) err = 'Out-of-bounds Goa GPS longitude (expected 73.5–74.5)'
          break
        }
      }
    }

    return {
      rowIndex: idx + 4,
      section: def.section,
      fieldKey: def.key,
      fieldLabel: def.label,
      value: val,
      required: def.required,
      isValid: !err,
      errorRemark: err,
    }
  })

  const validCount = fields.filter((f) => f.isValid).length
  return {
    totalFields: fields.length,
    validCount,
    errorCount: fields.length - validCount,
    fields,
    data,
  }
}

export function parseTemplate1Workbook(buffer: ArrayBuffer): Template1ValidationReport {
  const wb = XLSX.read(buffer, { type: 'array' })
  const ws = wb.Sheets[wb.SheetNames[0]]
  const aoa: any[][] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' })

  const extracted: Partial<Template1Data> = {}
  const validKeys = new Set(TEMPLATE1_SCHEMA.map((s) => s.key))

  for (const row of aoa) {
    const k = String(row[0] ?? '').trim() as keyof Template1Data
    if (validKeys.has(k)) {
      extracted[k] = String(row[2] ?? '').trim()
    }
  }

  return validateTemplate1Values(extracted)
}

export function downloadTemplate1ErrorAnnotatedXlsx(report: Template1ValidationReport) {
  const errorMap: Record<string, string> = {}
  for (const f of report.fields) {
    if (!f.isValid) errorMap[f.fieldKey] = f.errorRemark
  }
  const wb = buildStyledTemplate1Workbook(report.data, errorMap)
  XLSX.writeFile(wb, 'Template1_Admin_Verification_ERROR_REMARKS.xlsx')
}

export function parseAndValidateTemplate2Workbook(buffer: ArrayBuffer): ValidationReport<Stage2Row> {
  const wb = XLSX.read(buffer, { type: 'array' })
  const dataRows: Stage2Row[] = []

  // Support new 2-sheet format: "Section 1 - Floor Plan" & "Section 2 - Menu"
  const floorSheetName = wb.SheetNames.find((n) => n.toLowerCase().includes('floor'))
  const menuSheetName = wb.SheetNames.find((n) => n.toLowerCase().includes('menu') && n !== floorSheetName)

  if (floorSheetName && menuSheetName) {
    const floorAoa: any[][] = XLSX.utils.sheet_to_json(wb.Sheets[floorSheetName], { header: 1, defval: '' })
    for (let i = 3; i < floorAoa.length; i++) {
      const row = floorAoa[i]
      const floor = String(row[0] ?? '').trim()
      const sectionOrZone = String(row[1] ?? '').trim()
      const tableNo = String(row[2] ?? '').trim()
      const capacity = String(row[3] ?? '').trim()
      const acOrNonAc = String(row[4] ?? '').trim()
      const desc = String(row[5] ?? '').trim()
      if (!floor && !sectionOrZone && !tableNo && !capacity && !acOrNonAc && !desc) continue
      dataRows.push({
        row_type: 'TABLE',
        floor: floor || 'Ground Floor',
        zone_or_category: sectionOrZone,
        name_or_table_no: tableNo,
        capacity_or_price: capacity,
        dietary_or_ac: acOrNonAc || 'Non-AC',
        description: desc,
      })
    }

    const menuAoa: any[][] = XLSX.utils.sheet_to_json(wb.Sheets[menuSheetName], { header: 1, defval: '' })
    for (let i = 3; i < menuAoa.length; i++) {
      const row = menuAoa[i]
      const category = String(row[0] ?? '').trim()
      const dishName = String(row[1] ?? '').trim()
      const price = String(row[2] ?? '').trim()
      const vegOrNonVeg = String(row[3] ?? '').trim()
      const desc = String(row[4] ?? '').trim()
      const imgUrl = String(row[5] ?? '').trim()
      if (!category && !dishName && !price && !vegOrNonVeg && !desc && !imgUrl) continue
      dataRows.push({
        row_type: 'MENU',
        zone_or_category: category,
        name_or_table_no: dishName,
        capacity_or_price: price,
        dietary_or_ac: vegOrNonVeg || 'Veg',
        description: desc,
        image_url: imgUrl,
      })
    }
  } else {
    // Backwards compatibility for legacy single-sheet TABLE/MENU files
    const ws = wb.Sheets[wb.SheetNames[0]]
    const aoa: any[][] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' })
    for (const row of aoa) {
      const first = String(row[0] ?? '').trim().toUpperCase()
      if (first === 'TABLE' || first === 'MENU') {
        const zone = String(row[1] ?? '').trim()
        const name = String(row[2] ?? '').trim()
        const capOrPrice = String(row[3] ?? '').trim()
        const dietaryOrAc = String(row[4] ?? '').trim()
        const desc = String(row[5] ?? '').trim()
        const imgUrl = String(row[6] ?? '').trim()
        if (!zone && !name && !capOrPrice && !dietaryOrAc && !desc && !imgUrl) continue
        dataRows.push({
          row_type: first,
          zone_or_category: zone,
          name_or_table_no: name,
          capacity_or_price: capOrPrice,
          dietary_or_ac: dietaryOrAc,
          description: desc,
          image_url: imgUrl,
        })
      }
    }
  }

  return validateStage2Rows(dataRows)
}

export function validateStage2Rows(dataRows: Stage2Row[]): ValidationReport<Stage2Row> {
  const rows: ValidatedRow<Stage2Row>[] = dataRows.map((data, idx) => {
    const errors: string[] = []
    if (data.row_type !== 'TABLE' && data.row_type !== 'MENU') {
      errors.push('row_type must be TABLE or MENU')
    }
    if (!data.name_or_table_no) errors.push('Missing table number or dish name')
    if (!data.zone_or_category) errors.push('Missing zone or menu category')

    const numVal = Number(data.capacity_or_price)
    if (data.row_type === 'TABLE') {
      if (isNaN(numVal) || numVal <= 0 || numVal > 20 || !Number.isInteger(numVal)) {
        errors.push(`Invalid table capacity "${data.capacity_or_price}" (must be integer 1–20)`)
      }
    } else if (data.row_type === 'MENU') {
      if (isNaN(numVal) || numVal <= 0) {
        errors.push(`Negative or invalid menu price "${data.capacity_or_price}" (must be > ₹0)`)
      }
    }

    return {
      rowIndex: idx + 1,
      data,
      errors,
      isValid: errors.length === 0,
    }
  })

  const validCount = rows.filter((r) => r.isValid).length
  return {
    totalRows: rows.length,
    validCount,
    errorCount: rows.length - validCount,
    rows,
    headers: ['row_type', 'zone_or_category', 'name_or_table_no', 'capacity_or_price', 'dietary_or_ac', 'description', 'image_url'],
  }
}

export function downloadTemplate2ErrorAnnotatedXlsx(report: ValidationReport<Stage2Row>) {
  const tableRows = report.rows.filter((r) => r.data.row_type === 'TABLE').map((r) => r.data)
  const menuRows = report.rows.filter((r) => r.data.row_type !== 'TABLE').map((r) => r.data)
  const ordered = [...tableRows, ...menuRows]
  const errorMap: Record<number, string[]> = {}
  ordered.forEach((item, idx) => {
    const match = report.rows.find((r) => r.data === item)
    if (match && !match.isValid) errorMap[idx] = match.errors
  })
  const wb = buildStyledTemplate2Workbook(tableRows, menuRows, errorMap)
  XLSX.writeFile(wb, 'Template2_FloorPlan_Menu_ERROR_REMARKS.xlsx')
}

export const SAMPLE_TEMPLATE1_VALID: Partial<Template1Data> = Object.fromEntries(
  TEMPLATE1_SCHEMA.map((f) => [f.key, f.defaultValue])
)

export const SAMPLE_TEMPLATE1_WITH_ERRORS: Partial<Template1Data> = {
  ...SAMPLE_TEMPLATE1_VALID,
  owner_username: 'bad user',
  owner_password: 'weak',
  fssai_license: '12345',
  business_pan: 'INVALIDPAN',
  pincode: '110001',
  latitude: '99.12',
  longitude: '',
  cloakroom_lockers: '-4',
}

export const SAMPLE_STAGE2_VALID_ROWS: Stage2Row[] = [
  { row_type: 'TABLE', zone_or_category: 'AC Indoor', name_or_table_no: 'A1', capacity_or_price: '2', dietary_or_ac: 'AC', description: 'Window couple table' },
  { row_type: 'TABLE', zone_or_category: 'AC Indoor', name_or_table_no: 'A2', capacity_or_price: '4', dietary_or_ac: 'AC', description: 'Center family booth' },
  { row_type: 'TABLE', zone_or_category: 'Beachfront Deck', name_or_table_no: 'B1', capacity_or_price: '4', dietary_or_ac: 'Non-AC', description: 'Direct sunset sea view' },
  { row_type: 'TABLE', zone_or_category: 'Beachfront Deck', name_or_table_no: 'B2', capacity_or_price: '6', dietary_or_ac: 'Non-AC', description: 'Group sunset cabana' },
  { row_type: 'TABLE', zone_or_category: 'Non-AC Porch', name_or_table_no: 'P1', capacity_or_price: '2', dietary_or_ac: 'Non-AC', description: 'Breezy palm porch' },
  { row_type: 'MENU', zone_or_category: 'goan', name_or_table_no: 'Goan Kingfish Recheado', capacity_or_price: '520', dietary_or_ac: 'Non-Veg', description: 'Fresh catch stuffed with tangy red recheado masala', image_url: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=800' },
  { row_type: 'MENU', zone_or_category: 'starters', name_or_table_no: 'Crispy Mushroom Xacuti Bites', capacity_or_price: '290', dietary_or_ac: 'Veg', description: 'Roasted coconut & Goan spice glazed mushrooms', image_url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800' },
  { row_type: 'MENU', zone_or_category: 'mains', name_or_table_no: 'Prawn Balchao Rice Bowl', capacity_or_price: '460', dietary_or_ac: 'Non-Veg', description: 'Spicy pickled prawns served with red Goan ukde rice', image_url: 'https://images.unsplash.com/photo-1631292784640-2b24be784d5d?q=80&w=800' },
  { row_type: 'MENU', zone_or_category: 'drinks', name_or_table_no: 'Kokum Sunset Cooler', capacity_or_price: '160', dietary_or_ac: 'Veg', description: 'Fresh coastal kokum infused with mint & lime', image_url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800' },
]

export const SAMPLE_STAGE2_ERROR_ROWS: Stage2Row[] = [
  { row_type: 'TABLE', zone_or_category: 'AC Indoor', name_or_table_no: 'A1', capacity_or_price: '4', dietary_or_ac: 'AC', description: 'Valid booth' },
  { row_type: 'TABLE', zone_or_category: 'Beachfront Deck', name_or_table_no: 'B9', capacity_or_price: '0', dietary_or_ac: 'Non-AC', description: 'Invalid zero capacity table' },
  { row_type: 'TABLE', zone_or_category: 'Non-AC Porch', name_or_table_no: 'P2', capacity_or_price: '45', dietary_or_ac: 'Non-AC', description: 'Exceeds max capacity of 20' },
  { row_type: 'MENU', zone_or_category: 'goan', name_or_table_no: 'Goan Fish Curry', capacity_or_price: '-250', dietary_or_ac: 'Non-Veg', description: 'Negative price error' },
  { row_type: 'MENU', zone_or_category: 'starters', name_or_table_no: 'Garlic Prawns', capacity_or_price: '420', dietary_or_ac: 'Non-Veg', description: 'Valid starter' },
]