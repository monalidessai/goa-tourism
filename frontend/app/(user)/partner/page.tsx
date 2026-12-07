import React from 'react'
import { RestaurantPartnerPortal } from '@/components/partner/RestaurantPartnerPortal'

export const metadata = {
  title: 'Partner & Restaurant Onboarding Portal — GoaSmart Tourism',
  description:
    '2-stage Excel KYC & floor plan ingestion, interactive 2D SVG seating map, live walk-in table sync, and cloakroom/parking toggles for Goa restaurants & shacks.',
}

export default function PartnerPortalPage() {
  return <RestaurantPartnerPortal />
}

