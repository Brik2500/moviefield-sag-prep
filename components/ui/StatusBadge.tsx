import clsx from 'clsx'
import type { ProjectStatus } from '@/lib/supabase/types'

const styles: Record<ProjectStatus, string> = {
  Draft: 'bg-gray-100 text-gray-600',
  'Missing Info': 'bg-yellow-100 text-yellow-700',
  'Ready to Export': 'bg-green-100 text-green-700',
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={clsx('px-2.5 py-0.5 rounded-full text-xs font-semibold', styles[status])}>
      {status}
    </span>
  )
}
