export type ProjectStatus = 'Draft' | 'Missing Info' | 'Ready to Export'

export interface Project {
  id: string
  user_id: string
  title: string
  agreement_type: string | null
  project_type: string | null
  genre: string | null
  synopsis: string | null
  running_time: string | null
  director: string | null
  writer: string | null
  start_date: string | null
  wrap_date: string | null
  total_shoot_days: number | null
  location: string | null
  commercial_sponsors: boolean
  other_unions: string | null
  photography_type: string | null
  voiceover_type: string | null
  status: ProjectStatus
  created_at: string
  updated_at: string
}

export interface SignatoryInfo {
  id: string
  project_id: string
  company_name: string | null
  company_email: string | null
  company_phone: string | null
  company_address: string | null
  federal_id: string | null
  state_of_formation: string | null
  producer_admin_name: string | null
  producer_admin_email: string | null
}

export interface ProjectFinances {
  id: string
  project_id: string
  total_budget: number | null
  performer_budget: number | null
  payroll_house: string | null
  payroll_contact: string | null
  payroll_phone: string | null
  workers_comp_info: string | null
  financier_name: string | null
  financier_amount: number | null
  equity_loan: boolean
  security_interest: boolean
  loan_against_tax_credits: boolean
  bank_loans_count: number
  number_of_financiers: number
}

export interface ProductionDetails {
  id: string
  project_id: string
  sag_members_cast: number
  stunts: boolean
  minors: boolean
  filming_location_type: string | null
  total_us_shoot_days: number | null
  location_city_state_date: string | null
  commercial_sponsors: boolean
  other_unions: string | null
  photography_type: string | null
  voiceover_type: string | null
}

export interface OwnershipDistribution {
  id: string
  project_id: string
  current_owner: string | null
  future_owner: string | null
  current_lien_holder: string | null
  future_lien_holder: string | null
  distribution_sales_agreements: string | null
  collection_agreement: boolean
}

export interface CastMember {
  id: string
  project_id: string
  character_name: string | null
  actor_name: string | null
  actor_phone: string | null
  sag_id_or_last_four: string | null
  agent_name: string | null
  agent_phone: string | null
  agent_email: string | null
  days_worked: number | null
  weeks_worked: number | null
  base_salary: number | null
  total_salary: number | null
}

export interface ProjectFile {
  id: string
  project_id: string
  file_type: string | null
  file_name: string | null
  file_url: string | null
  uploaded_at: string
}
