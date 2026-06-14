import type { CastMember } from '@/lib/supabase/types'

export function generateCastCSV(castMembers: CastMember[]): string {
  const headers = [
    'Character Name',
    'Actor Name',
    'Actor Phone',
    'SAG-AFTRA ID / Last 4 SSN',
    'Agent Name',
    'Agent Phone',
    'Agent Email',
    'Days Worked',
    'Weeks Worked',
    'Base Salary',
    'Total Salary',
  ]

  const rows = castMembers.map((m) => [
    m.character_name ?? '',
    m.actor_name ?? '',
    m.actor_phone ?? '',
    m.sag_id_or_last_four ?? '',
    m.agent_name ?? '',
    m.agent_phone ?? '',
    m.agent_email ?? '',
    m.days_worked?.toString() ?? '',
    m.weeks_worked?.toString() ?? '',
    m.base_salary?.toString() ?? '',
    m.total_salary?.toString() ?? '',
  ])

  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`
  const lines = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))]
  return lines.join('\n')
}

export function downloadCSV(csv: string, filename: string) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
