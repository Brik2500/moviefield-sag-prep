import type { Project, SignatoryInfo, ProjectFinances, ProductionDetails, OwnershipDistribution } from '@/lib/supabase/types'

export interface MissingField {
  field: string
  label: string
  section: string
}

export function getMissingFields(
  project: Project | null,
  signatory: SignatoryInfo | null,
  finances: ProjectFinances | null,
  production: ProductionDetails | null,
  ownership: OwnershipDistribution | null
): MissingField[] {
  const missing: MissingField[] = []

  const check = (value: unknown, field: string, label: string, section: string) => {
    if (value === null || value === undefined || value === '') {
      missing.push({ field, label, section })
    }
  }

  if (project) {
    check(project.title, 'title', 'Project Title', 'Project Info')
    check(project.agreement_type, 'agreement_type', 'Agreement Type', 'Project Info')
    check(project.running_time, 'running_time', 'Running Time', 'Project Info')
    check(project.synopsis, 'synopsis', 'Synopsis', 'Project Info')
    check(project.director, 'director', 'Director', 'Project Info')
    check(project.writer, 'writer', 'Writer', 'Project Info')
    check(project.start_date, 'start_date', 'Principal Photography Start Date', 'Project Info')
    check(project.wrap_date, 'wrap_date', 'Wrap Date', 'Project Info')
    check(project.total_shoot_days, 'total_shoot_days', 'Total Shoot Days', 'Project Info')
  }

  if (signatory) {
    check(signatory.company_name, 'company_name', 'Signatory Company', 'Signatory Info')
    check(signatory.company_email, 'company_email', 'Company Email', 'Signatory Info')
    check(signatory.federal_id, 'federal_id', 'Federal ID', 'Signatory Info')
  } else {
    missing.push({ field: 'company_name', label: 'Signatory Company', section: 'Signatory Info' })
    missing.push({ field: 'company_email', label: 'Company Email', section: 'Signatory Info' })
    missing.push({ field: 'federal_id', label: 'Federal ID', section: 'Signatory Info' })
  }

  if (finances) {
    check(finances.total_budget, 'total_budget', 'Total Budget', 'Project Finances')
    check(finances.performer_budget, 'performer_budget', 'Performer Budget', 'Project Finances')
    check(finances.payroll_house, 'payroll_house', 'Payroll House', 'Project Finances')
  } else {
    missing.push({ field: 'total_budget', label: 'Total Budget', section: 'Project Finances' })
    missing.push({ field: 'performer_budget', label: 'Performer Budget', section: 'Project Finances' })
    missing.push({ field: 'payroll_house', label: 'Payroll House', section: 'Project Finances' })
  }

  if (production) {
    if (production.stunts === null || production.stunts === undefined) {
      missing.push({ field: 'stunts', label: 'Stunts (Yes/No)', section: 'Production Details' })
    }
    if (production.minors === null || production.minors === undefined) {
      missing.push({ field: 'minors', label: 'Minors (Yes/No)', section: 'Production Details' })
    }
  } else {
    missing.push({ field: 'stunts', label: 'Stunts (Yes/No)', section: 'Production Details' })
    missing.push({ field: 'minors', label: 'Minors (Yes/No)', section: 'Production Details' })
  }

  if (ownership) {
    check(ownership.current_owner, 'current_owner', 'Current Owner of Picture', 'Ownership / Distribution')
    check(ownership.future_owner, 'future_owner', 'Future Owner of Picture', 'Ownership / Distribution')
  } else {
    missing.push({ field: 'current_owner', label: 'Current Owner of Picture', section: 'Ownership / Distribution' })
    missing.push({ field: 'future_owner', label: 'Future Owner of Picture', section: 'Ownership / Distribution' })
  }

  return missing
}

export function computeStatus(missing: MissingField[]): 'Draft' | 'Missing Info' | 'Ready to Export' {
  if (missing.length === 0) return 'Ready to Export'
  if (missing.length < 5) return 'Missing Info'
  return 'Draft'
}
