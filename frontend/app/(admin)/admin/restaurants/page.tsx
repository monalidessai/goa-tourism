import React from 'react'
import { AdminRestaurantsClient } from '@/components/admin/AdminRestaurantsClient'

export const metadata = {
  title: 'Restaurants & Dining Approval — GoaSmart Admin',
  description:
    'Review uploaded FSSAI, PAN, GSTIN, Shack NOC & Excise documents, inspect floor plans & menus, and approve restaurants live.',
}

export default function AdminRestaurantsPage() {
  return <AdminRestaurantsClient />
}
