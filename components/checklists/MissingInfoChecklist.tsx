import { AlertCircle, CheckCircle2 } from 'lucide-react'
import type { MissingField } from '@/lib/validation/requiredFields'

export function MissingInfoChecklist({ missing }: { missing: MissingField[] }) {
  if (missing.length === 0) {
    return (
      <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
        <CheckCircle2 className="text-green-600 shrink-0" size={20} />
        <p className="text-sm font-semibold text-green-700">All required fields are complete. Ready to export.</p>
      </div>
    )
  }

  const sections = missing.reduce<Record<string, MissingField[]>>((acc, f) => {
    if (!acc[f.section]) acc[f.section] = []
    acc[f.section].push(f)
    return acc
  }, {})

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-amber-700">
        <AlertCircle size={18} />
        <p className="text-sm font-semibold">{missing.length} required field{missing.length > 1 ? 's' : ''} missing</p>
      </div>
      {Object.entries(sections).map(([section, fields]) => (
        <div key={section} className="bg-amber-50 rounded-lg border border-amber-200 p-4">
          <p className="text-xs font-bold text-amber-800 uppercase tracking-wide mb-2">{section}</p>
          <ul className="space-y-1">
            {fields.map((f) => (
              <li key={f.field} className="flex items-center gap-2 text-sm text-amber-900">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
