'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FormField } from '@/components/ui/FormField'
import { createClient } from '@/lib/supabase/client'
import type { SignatoryInfo } from '@/lib/supabase/types'

const DEFAULT: Partial<SignatoryInfo> = {}

export function SignatoryForm({
  projectId,
  signatory,
}: {
  projectId: string
  signatory: SignatoryInfo | null
}) {
  const router = useRouter()
  const [data, setData] = useState<Partial<SignatoryInfo>>(signatory ?? DEFAULT)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (name: string, value: string | boolean) => {
    setData((prev) => ({ ...prev, [name]: value }))
    setSaved(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    if (signatory?.id) {
      await supabase.from('signatory_info').update(data).eq('id', signatory.id)
    } else {
      await supabase.from('signatory_info').insert({ ...data, project_id: projectId })
    }
    setSaving(false)
    setSaved(true)
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormField label="Signatory Company" name="company_name" value={data.company_name} onChange={handleChange} required />
        <FormField label="Company Email" name="company_email" type="email" value={data.company_email} onChange={handleChange} required />
        <FormField label="Company Phone" name="company_phone" type="tel" value={data.company_phone} onChange={handleChange} />
        <FormField label="Federal ID (EIN)" name="federal_id" value={data.federal_id} onChange={handleChange} placeholder="XX-XXXXXXX" required />
        <FormField label="State of Formation" name="state_of_formation" value={data.state_of_formation} onChange={handleChange} placeholder="e.g. California" />
        <FormField label="Producer / Admin Name" name="producer_admin_name" value={data.producer_admin_name} onChange={handleChange} />
        <FormField label="Producer / Admin Email" name="producer_admin_email" type="email" value={data.producer_admin_email} onChange={handleChange} />
      </div>
      <div>
        <FormField label="Company Address" name="company_address" value={data.company_address} onChange={handleChange} textarea placeholder="Full mailing address..." />
      </div>
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Signatory Info'}
        </button>
      </div>
    </div>
  )
}
