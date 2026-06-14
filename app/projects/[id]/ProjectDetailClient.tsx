'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ProjectInfoForm } from '@/components/forms/ProjectInfoForm'
import { SignatoryForm } from '@/components/forms/SignatoryForm'
import { FinancesForm } from '@/components/forms/FinancesForm'
import { ProductionDetailsForm } from '@/components/forms/ProductionDetailsForm'
import { OwnershipForm } from '@/components/forms/OwnershipForm'
import { CastTable } from '@/components/cast/CastTable'
import { MissingInfoChecklist } from '@/components/checklists/MissingInfoChecklist'
import { ExportPanel } from '@/components/forms/ExportPanel'
import { getMissingFields } from '@/lib/validation/requiredFields'
import type {
  Project,
  SignatoryInfo,
  ProjectFinances,
  ProductionDetails,
  OwnershipDistribution,
  CastMember,
  ProjectFile,
} from '@/lib/supabase/types'

const TABS = [
  'Project Info',
  'Signatory',
  'Finances',
  'Production',
  'Ownership',
  'Cast List',
  'Missing Info',
  'Export',
] as const

type Tab = (typeof TABS)[number]

interface Props {
  project: Project
  signatory: SignatoryInfo | null
  finances: ProjectFinances | null
  production: ProductionDetails | null
  ownership: OwnershipDistribution | null
  castMembers: CastMember[]
  files: ProjectFile[]
}

export function ProjectDetailClient({
  project,
  signatory,
  finances,
  production,
  ownership,
  castMembers,
  files,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('Project Info')
  const missing = getMissingFields(project, signatory, finances, production, ownership)

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-[#0a1628]">{project.title}</h1>
              <StatusBadge status={project.status} />
            </div>
            {project.agreement_type && (
              <p className="text-sm text-gray-500 mt-0.5">{project.agreement_type}</p>
            )}
          </div>
        </div>
        {missing.length > 0 && (
          <button
            onClick={() => setActiveTab('Missing Info')}
            className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full hover:bg-amber-100 transition-colors"
          >
            {missing.length} field{missing.length > 1 ? 's' : ''} missing
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-gray-200 overflow-x-auto pb-0">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
            {tab === 'Missing Info' && missing.length > 0 && (
              <span className="ml-1.5 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {missing.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content — all panels stay mounted, only visibility toggles */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className={activeTab === 'Project Info' ? 'block' : 'hidden'}>
          <ProjectInfoForm project={project} />
        </div>
        <div className={activeTab === 'Signatory' ? 'block' : 'hidden'}>
          <SignatoryForm projectId={project.id} signatory={signatory} />
        </div>
        <div className={activeTab === 'Finances' ? 'block' : 'hidden'}>
          <FinancesForm projectId={project.id} finances={finances} />
        </div>
        <div className={activeTab === 'Production' ? 'block' : 'hidden'}>
          <ProductionDetailsForm projectId={project.id} production={production} />
        </div>
        <div className={activeTab === 'Ownership' ? 'block' : 'hidden'}>
          <OwnershipForm projectId={project.id} ownership={ownership} />
        </div>
        <div className={activeTab === 'Cast List' ? 'block' : 'hidden'}>
          <CastTable projectId={project.id} initialMembers={castMembers} />
        </div>
        <div className={activeTab === 'Missing Info' ? 'block' : 'hidden'}>
          <MissingInfoChecklist missing={missing} />
        </div>
        <div className={activeTab === 'Export' ? 'block' : 'hidden'}>
          <ExportPanel
            project={project}
            signatory={signatory}
            finances={finances}
            production={production}
            ownership={ownership}
            castMembers={castMembers}
            files={files}
          />
        </div>
      </div>
    </div>
  )
}
