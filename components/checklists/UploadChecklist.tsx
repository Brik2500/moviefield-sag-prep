import { CheckCircle2, Circle } from 'lucide-react'
import type { ProjectFile, SignatoryInfo, ProjectFinances, ProductionDetails, CastMember } from '@/lib/supabase/types'

interface Props {
  files: ProjectFile[]
  signatory: SignatoryInfo | null
  finances: ProjectFinances | null
  production: ProductionDetails | null
  castMembers: CastMember[]
}

function CheckItem({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
      {done ? (
        <CheckCircle2 size={18} className="text-green-600 shrink-0" />
      ) : (
        <Circle size={18} className="text-gray-300 shrink-0" />
      )}
      <span className={`text-sm ${done ? 'text-gray-700' : 'text-gray-400'}`}>{label}</span>
    </div>
  )
}

export function UploadChecklist({ files, signatory, finances, production, castMembers }: Props) {
  const hasFile = (type: string) => files.some((f) => f.file_type === type)

  const items = [
    { label: 'Script uploaded', done: hasFile('script') },
    { label: 'Budget top sheet uploaded', done: hasFile('budget') },
    { label: 'Articles of incorporation uploaded', done: hasFile('articles_of_incorporation') },
    { label: 'Insurance files uploaded', done: hasFile('insurance') },
    { label: 'Signatory documents uploaded', done: hasFile('signatory_documents') },
    { label: 'Cast list complete (at least 1 member)', done: castMembers.length > 0 },
    { label: 'Signatory info complete', done: !!(signatory?.company_name && signatory?.federal_id && signatory?.company_email) },
    { label: 'Finance info complete', done: !!(finances?.total_budget && finances?.performer_budget && finances?.payroll_house) },
    { label: 'Production details complete', done: !!(production && production.stunts !== null && production.minors !== null) },
  ]

  const doneCount = items.filter((i) => i.done).length

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-gray-700">Upload-Ready Checklist</p>
        <span className="text-xs font-bold text-gray-500">{doneCount}/{items.length}</span>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 px-4 py-2">
        {items.map((item) => (
          <CheckItem key={item.label} label={item.label} done={item.done} />
        ))}
      </div>
    </div>
  )
}
