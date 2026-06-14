'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FormField } from '@/components/ui/FormField'
import { createClient } from '@/lib/supabase/client'
import type { ProjectFinances } from '@/lib/supabase/types'

export function FinancesForm({
  projectId,
  finances,
}: {
  projectId: string
  finances: ProjectFinances | null
}) {
  const router = useRouter()
  const [data, setData] = useState<Partial<ProjectFinances>>(finances ?? {})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (name: string, value: string | boolean) => {
    const boolFields = ['equity_loan', 'security_interest', 'loan_against_tax_credits']
    const numFields = ['total_budget', 'performer_budget', 'financier_amount', 'bank_loans_count', 'number_of_financiers']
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
    if (finances?.id) {
      await supabase.from('project_finances').update(data).eq('id', finances.id)
    } else {
      await supabase.from('project_finances').insert({ ...data, project_id: projectId })
    }
    setSaving(false)
    setSaved(true)
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormField label="Total Budget ($)" name="total_budget" type="number" value={data.total_budget} onChange={handleChange} required />
        <FormField label="Performer Budget ($)" name="performer_budget" type="number" value={data.performer_budget} onChange={handleChange} required />
        <FormField label="Payroll House" name="payroll_house" value={data.payroll_house} onChange={handleChange} required placeholder="e.g. Cast & Crew, EP Payroll" />
        <FormField label="Payroll Contact" name="payroll_contact" value={data.payroll_contact} onChange={handleChange} />
        <FormField label="Payroll Phone" name="payroll_phone" type="tel" value={data.payroll_phone} onChange={handleChange} />
        <FormField label="Number of Financiers" name="number_of_financiers" type="number" value={data.number_of_financiers} onChange={handleChange} />
        <FormField label="Financier Name" name="financier_name" value={data.financier_name} onChange={handleChange} />
        <FormField label="Financier Amount ($)" name="financier_amount" type="number" value={data.financier_amount} onChange={handleChange} />
        <FormField label="Number of Bank Loans" name="bank_loans_count" type="number" value={data.bank_loans_count} onChange={handleChange} />
      </div>
      <div>
        <FormField label="Workers Compensation Carrier / Info" name="workers_comp_info" value={data.workers_comp_info} onChange={handleChange} textarea />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <FormField label="Equity Loan" name="equity_loan" value={data.equity_loan} onChange={handleChange} yesno />
        <FormField label="Security Interest" name="security_interest" value={data.security_interest} onChange={handleChange} yesno />
        <FormField label="Loan Against Tax Credits" name="loan_against_tax_credits" value={data.loan_against_tax_credits} onChange={handleChange} yesno />
      </div>
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Finance Info'}
        </button>
      </div>
    </div>
  )
}
