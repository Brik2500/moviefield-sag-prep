'use client'

import { useState } from 'react'
import { Download, FileText, FileJson, List } from 'lucide-react'
import { generateCastCSV, downloadCSV } from '@/lib/export/generateCSV'
import { generateProjectJSON, downloadJSON } from '@/lib/export/generateJSON'
import { UploadChecklist } from '@/components/checklists/UploadChecklist'
import type {
  Project,
  SignatoryInfo,
  ProjectFinances,
  ProductionDetails,
  OwnershipDistribution,
  CastMember,
  ProjectFile,
} from '@/lib/supabase/types'

interface Props {
  project: Project
  signatory: SignatoryInfo | null
  finances: ProjectFinances | null
  production: ProductionDetails | null
  ownership: OwnershipDistribution | null
  castMembers: CastMember[]
  files: ProjectFile[]
}

function fmt(val: unknown): string {
  if (val === null || val === undefined || val === '') return '—'
  if (typeof val === 'boolean') return val ? 'Yes' : 'No'
  return String(val)
}

function money(val: number | null | undefined): string {
  if (!val) return '—'
  return `$${val.toLocaleString()}`
}

export function ExportPanel({ project, signatory, finances, production, ownership, castMembers, files }: Props) {
  const [printing, setPrinting] = useState(false)

  const handlePrint = () => {
    setPrinting(true)
    setTimeout(() => {
      window.print()
      setPrinting(false)
    }, 100)
  }

  const handleCSV = () => {
    const csv = generateCastCSV(castMembers)
    downloadCSV(csv, `${project.title.replace(/\s+/g, '_')}_cast_list.csv`)
  }

  const handleJSON = () => {
    const json = generateProjectJSON({ project, signatory, finances, production, ownership, castMembers, files })
    downloadJSON(json, `${project.title.replace(/\s+/g, '_')}_project_data.json`)
  }

  return (
    <div className="space-y-8">
      {/* Export Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={handlePrint}
          disabled={printing}
          className="flex items-center gap-3 bg-[#0a1628] hover:bg-[#0d1f3c] text-white rounded-lg p-4 transition-colors text-left"
        >
          <FileText size={22} className="text-red-400 shrink-0" />
          <div>
            <p className="font-semibold text-sm">SAG Prep Summary</p>
            <p className="text-xs text-gray-400 mt-0.5">Print or save as PDF</p>
          </div>
        </button>
        <button
          onClick={handleCSV}
          className="flex items-center gap-3 bg-[#0a1628] hover:bg-[#0d1f3c] text-white rounded-lg p-4 transition-colors text-left"
        >
          <List size={22} className="text-red-400 shrink-0" />
          <div>
            <p className="font-semibold text-sm">Export Cast List CSV</p>
            <p className="text-xs text-gray-400 mt-0.5">{castMembers.length} member{castMembers.length !== 1 ? 's' : ''}</p>
          </div>
        </button>
        <button
          onClick={handleJSON}
          className="flex items-center gap-3 bg-[#0a1628] hover:bg-[#0d1f3c] text-white rounded-lg p-4 transition-colors text-left"
        >
          <FileJson size={22} className="text-red-400 shrink-0" />
          <div>
            <p className="font-semibold text-sm">Export Project JSON</p>
            <p className="text-xs text-gray-400 mt-0.5">Full data backup</p>
          </div>
        </button>
      </div>

      {/* Upload Checklist */}
      <UploadChecklist
        files={files}
        signatory={signatory}
        finances={finances}
        production={production}
        castMembers={castMembers}
      />

      {/* Print-only SAG Summary */}
      <div id="sag-summary" className="print:block hidden">
        <div className="p-8 font-sans text-gray-900">
          <div className="border-b-2 border-gray-900 pb-4 mb-6">
            <h1 className="text-2xl font-bold">SAG-AFTRA Prep Summary</h1>
            <p className="text-sm text-gray-600 mt-1">Moviefield SAG Prep OS — Pre-Application Package</p>
          </div>

          <Section title="Project Information">
            <Row label="Project Title" value={project.title} />
            <Row label="Agreement Type" value={project.agreement_type} />
            <Row label="Project Type" value={project.project_type} />
            <Row label="Genre" value={project.genre} />
            <Row label="Running Time" value={project.running_time ? `${project.running_time} minutes` : null} />
            <Row label="Director" value={project.director} />
            <Row label="Writer" value={project.writer} />
            <Row label="Start Date" value={project.start_date} />
            <Row label="Wrap Date" value={project.wrap_date} />
            <Row label="Total Shoot Days" value={project.total_shoot_days} />
            <Row label="Shooting Location" value={project.location} />
            <Row label="Commercial Sponsors" value={project.commercial_sponsors} />
            <Row label="Other Unions / Guilds" value={project.other_unions} />
          </Section>

          {project.synopsis && (
            <Section title="Synopsis">
              <p className="text-sm leading-relaxed">{project.synopsis}</p>
            </Section>
          )}

          {signatory && (
            <Section title="Signatory Information">
              <Row label="Company" value={signatory.company_name} />
              <Row label="Email" value={signatory.company_email} />
              <Row label="Phone" value={signatory.company_phone} />
              <Row label="Address" value={signatory.company_address} />
              <Row label="Federal ID" value={signatory.federal_id} />
              <Row label="State of Formation" value={signatory.state_of_formation} />
              <Row label="Producer / Admin" value={signatory.producer_admin_name} />
              <Row label="Admin Email" value={signatory.producer_admin_email} />
            </Section>
          )}

          {finances && (
            <Section title="Project Finances">
              <Row label="Total Budget" value={money(finances.total_budget)} />
              <Row label="Performer Budget" value={money(finances.performer_budget)} />
              <Row label="Payroll House" value={finances.payroll_house} />
              <Row label="Payroll Contact" value={finances.payroll_contact} />
              <Row label="Payroll Phone" value={finances.payroll_phone} />
              <Row label="Workers Comp" value={finances.workers_comp_info} />
              <Row label="Equity Loan" value={finances.equity_loan} />
              <Row label="Security Interest" value={finances.security_interest} />
              <Row label="Loan Against Tax Credits" value={finances.loan_against_tax_credits} />
              <Row label="Financier Name" value={finances.financier_name} />
              <Row label="Financier Amount" value={money(finances.financier_amount)} />
              <Row label="Bank Loans" value={finances.bank_loans_count} />
            </Section>
          )}

          {production && (
            <Section title="Production Details">
              <Row label="SAG-AFTRA Members Cast" value={production.sag_members_cast} />
              <Row label="Stunts" value={production.stunts} />
              <Row label="Minors" value={production.minors} />
              <Row label="Filmed" value={production.filming_location_type} />
              <Row label="US Shoot Days" value={production.total_us_shoot_days} />
              <Row label="Locations" value={production.location_city_state_date} />
            </Section>
          )}

          {ownership && (
            <Section title="Ownership / Distribution">
              <Row label="Current Owner" value={ownership.current_owner} />
              <Row label="Future Owner" value={ownership.future_owner} />
              <Row label="Current Lien Holder" value={ownership.current_lien_holder} />
              <Row label="Future Lien Holder" value={ownership.future_lien_holder} />
              <Row label="Distribution Agreements" value={ownership.distribution_sales_agreements} />
              <Row label="Collection Agreement" value={ownership.collection_agreement} />
            </Section>
          )}

          {castMembers.length > 0 && (
            <Section title="Cast List">
              <table className="w-full text-xs border-collapse mt-2">
                <thead>
                  <tr className="border-b border-gray-400">
                    {['Character', 'Actor', 'SAG ID', 'Agent', 'Days', 'Weeks', 'Total Salary'].map((h) => (
                      <th key={h} className="text-left py-1 pr-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {castMembers.map((m) => (
                    <tr key={m.id} className="border-b border-gray-200">
                      <td className="py-1 pr-3">{fmt(m.character_name)}</td>
                      <td className="py-1 pr-3">{fmt(m.actor_name)}</td>
                      <td className="py-1 pr-3">{fmt(m.sag_id_or_last_four)}</td>
                      <td className="py-1 pr-3">{fmt(m.agent_name)}</td>
                      <td className="py-1 pr-3">{fmt(m.days_worked)}</td>
                      <td className="py-1 pr-3">{fmt(m.weeks_worked)}</td>
                      <td className="py-1 pr-3">{money(m.total_salary)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>
          )}

          <div className="mt-8 pt-4 border-t border-gray-300 text-xs text-gray-400">
            Generated by Moviefield SAG Prep OS — {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="text-base font-bold border-b border-gray-300 pb-1 mb-3">{title}</h2>
      <div className="grid grid-cols-2 gap-x-8 gap-y-1">{children}</div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: unknown }) {
  return (
    <>
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-xs font-medium text-gray-800">{fmt(value)}</span>
    </>
  )
}
