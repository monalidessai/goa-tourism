'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  UtensilsCrossed,
  Landmark,
  Waves,
  Package,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export default function PartnerLoginPage() {
  const router = useRouter()
  const [selectedEntity, setSelectedEntity] = useState<'place' | 'restaurant' | 'activity' | 'package'>('restaurant')
  const [email, setEmail] = useState('owner@sunsetpalmsgoa.in')
  const [password, setPassword] = useState('Partner123!')

  const entities = [
    {
      id: 'place' as const,
      label: 'Place / Attraction Incharge',
      desc: 'Forts, waterfalls, ASI monuments & timings',
      icon: Landmark,
    },
    {
      id: 'restaurant' as const,
      label: 'Restaurant & Shack Owner',
      desc: '2-Stage Excel KYC, 2D SVG floor plans, live table sync & cloakroom',
      icon: UtensilsCrossed,
    },
    {
      id: 'activity' as const,
      label: 'Activity & Water Sports',
      desc: 'Parasailing, scuba, cruises & safety certificates',
      icon: Waves,
    },
    {
      id: 'package' as const,
      label: 'Tour Package Operator',
      desc: 'Multi-day Goa trails, hotels & per-head slabs',
      icon: Package,
    },
  ]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Signed in to ${entities.find((x) => x.id === selectedEntity)?.label} Portal!`)
    router.push('/partner')
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#EA580C] text-[11px] font-bold">
              <Sparkles className="h-3 w-3" /> Option-Based Partner Gateway
            </span>
            <h1 className="text-2xl font-black text-slate-900 mt-2">
              Partner & Vendor Portal Login
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Select your business domain to enter your dedicated GoaSmart operations console.
            </p>
          </div>
          <Link href="/" className="text-xs font-bold text-slate-500 hover:text-slate-900">
            ← Home
          </Link>
        </div>

        {/* Entity Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {entities.map((ent) => {
            const Icon = ent.icon
            const active = selectedEntity === ent.id
            return (
              <button
                key={ent.id}
                type="button"
                onClick={() => setSelectedEntity(ent.id)}
                className={`text-left p-3.5 rounded-2xl border transition-all ${
                  active
                    ? 'border-[#EA580C] bg-orange-50/70 ring-2 ring-orange-200'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`h-8 w-8 rounded-xl flex items-center justify-center ${
                      active ? 'bg-[#EA580C] text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-xs font-extrabold text-slate-900">{ent.label}</p>
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5">{ent.desc}</p>
              </button>
            )
          })}
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-bold">Partner Email</Label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-bold">Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#EA580C] hover:bg-[#c2410c] text-white font-bold gap-2"
          >
            Enter {entities.find((x) => x.id === selectedEntity)?.label} Console
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
            <ShieldCheck className="h-4 w-4" /> Instant Demo Account Pre-Filled
          </span>
          <Link href="/login" className="text-[#0077B6] font-bold hover:underline">
            Switch to Tourist Login
          </Link>
        </div>
      </div>
    </div>
  )
}

