import type {
  Project,
  SignatoryInfo,
  ProjectFinances,
  ProductionDetails,
  OwnershipDistribution,
  CastMember,
  ProjectFile,
} from '@/lib/supabase/types'

export function generateProjectJSON(data: {
  project: Project
  signatory: SignatoryInfo | null
  finances: ProjectFinances | null
  production: ProductionDetails | null
  ownership: OwnershipDistribution | null
  castMembers: CastMember[]
  files: ProjectFile[]
}): string {
  return JSON.stringify(data, null, 2)
}

export function downloadJSON(json: string, filename: string) {
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
