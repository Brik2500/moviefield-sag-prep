'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FormField } from '@/components/ui/FormField'
import { createClient } from '@/lib/supabase/client'
import type { ProductionDetails } from '@/lib/supabase/types'

const FILMING_TYPES = [
  { value: 'Within US', label: 'Within US' },
  { value: 'Outside US', label: 'Outside US' },
  { value: 'Both', label: 'Both' },
]

export function ProductionDetailsForm({
  projectId,
  production,
}: {
  projectId: string
  production: ProductionDetails | null
}) {
  const router = useRouter()
  const [data, setData] = useState<Partial<ProductionDetails>>(production ?? {})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (name: string, value: string | boolean) => {
    const boolFields = ['stunts', 'minors', 'commercial_sponsors']
    const numFields = ['sag_members_cast', 'total_us_shoot_days']
    if (boolFields.includes(name)) {
      setData((prev) => ({ ...prev, [name]: value === 'true' }))
    } else if (numFields.includes(name)) {
      setData((prev) => ({ ...prev, [name]: value === '' ? null : Number(value) }))
    } else {
      setData((prev) => ({ ...prev, [name]: value }))
    }
    setSaved(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    if (production?.id) {
      await supabase.from('production_details').update(data).eq('id', production.id)
    } else {
      await supabase.from('production_details').insert({ ...data, project_id: projectId })
    }
    setSaving(false)
    setSaved(true)
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormField label="SAG-AFTRA Members Currently Cast" name="sag_members_cast" type="number" value={data.sag_members_cast} onChange={handleChange} />
        <FormField label="Filmed Within or Outside US" name="filming_location_type" value={data.filming_location_type} onChange={handleChange} select options={FILMING_TYPES} />
        <FormField label="Total US Shoot Days" name="total_us_shoot_days" type="number" value={data.total_us_shoot_days} onChange={handleChange} />
        <FormField label="Other Unions / Guilds" name="other_unions" value={data.other_unions} onChange={handleChange} placeholder="e.g. DGA, WGA" />
        <FormField label="Principal Photography Type" name="photography_type" value={data.photography_type} onChange={handleChange} placeholder="e.g. Digital, Film" />
        <FormField label="Voiceover Work Type" name="voiceover_type" value={data.voiceover_type} onChange={handleChange} placeholder="e.g. None, Narrator only" />
      </div>
      <div>
        <FormField label="Location City / State / Date" name="location_city_state_date" value={data.location_city_state_date} onChange={handleChange} textarea placeholder="List each location with city, state, and shoot dates..." />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <FormField label="Stunts" name="stunts" value={data.stunts} onChange={handleChange} yesno />
        <FormField label="Minors" name="minors" value={data.minors} onChange={handleChange} yesno />
        <FormField label="Commercial Sponsors" name="commercial_sponsors" value={data.commercial_sponsors} onChange={handleChange} yesno />
      </div>
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Production Details'}
        </button>
      </div>
    </div>
  )
}
