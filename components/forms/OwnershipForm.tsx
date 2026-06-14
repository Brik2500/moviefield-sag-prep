'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FormField } from '@/components/ui/FormField'
import { createClient } from '@/lib/supabase/client'
import type { OwnershipDistribution } from '@/lib/supabase/types'

export function OwnershipForm({
  projectId,
  ownership,
}: {
  projectId: string
  ownership: OwnershipDistribution | null
}) {
  const router = useRouter()
  const [data, setData] = useState<Partial<OwnershipDistribution>>(ownership ?? {})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (name: string, value: string | boolean) => {
    if (name === 'collection_agreement') {
      setData((prev) => ({ ...prev, [name]: value === 'true' }))
    } else {
      setData((prev) => ({ ...prev, [name]: value }))
    }
    setSaved(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    if (ownership?.id) {
      await supabase.from('ownership_distribution').update(data).eq('id', ownership.id)
    } else {
      await supabase.from('ownership_distribution').insert({ ...data, project_id: projectId })
    }
    setSaving(false)
    setSaved(true)
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormField label="Current Owner of Picture" name="current_owner" value={data.current_owner} onChange={handleChange} required placeholder="Company or individual name" />
        <FormField label="Future Owner of Picture" name="future_owner" value={data.future_owner} onChange={handleChange} required placeholder="If different from current owner" />
        <FormField label="Current Security Interest / Lien Holder" name="current_lien_holder" value={data.current_lien_holder} onChange={handleChange} />
        <FormField label="Future Security Interest / Lien Holder" name="future_lien_holder" value={data.future_lien_holder} onChange={handleChange} />
      </div>
      <div>
        <FormField label="Pending / Finalized Distribution or Sales Agreements" name="distribution_sales_agreements" value={data.distribution_sales_agreements} onChange={handleChange} textarea placeholder="Describe any distribution or sales agreements..." />
      </div>
      <div>
        <FormField label="Collection Agreement" name="collection_agreement" value={data.collection_agreement} onChange={handleChange} yesno />
      </div>
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Ownership Info'}
        </button>
      </div>
    </div>
  )
}
