'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FormField } from '@/components/ui/FormField'
import { createClient } from '@/lib/supabase/client'
import type { Project } from '@/lib/supabase/types'

const AGREEMENT_TYPES = [
  { value: 'Ultra Low Budget', label: 'Ultra Low Budget' },
  { value: 'Modified Low Budget', label: 'Modified Low Budget' },
  { value: 'Low Budget', label: 'Low Budget' },
  { value: 'Basic Agreement', label: 'Basic Agreement' },
]

const PROJECT_TYPES = [
  { value: 'Feature Film', label: 'Feature Film' },
  { value: 'Short Film', label: 'Short Film' },
  { value: 'Documentary', label: 'Documentary' },
  { value: 'Web Series', label: 'Web Series' },
]

const GENRES = [
  { value: 'Drama', label: 'Drama' },
  { value: 'Comedy', label: 'Comedy' },
  { value: 'Horror', label: 'Horror' },
  { value: 'Thriller', label: 'Thriller' },
  { value: 'Action', label: 'Action' },
  { value: 'Romance', label: 'Romance' },
  { value: 'Sci-Fi', label: 'Sci-Fi' },
  { value: 'Documentary', label: 'Documentary' },
  { value: 'Other', label: 'Other' },
]

export function ProjectInfoForm({ project }: { project: Project }) {
  const router = useRouter()
  const [data, setData] = useState<Partial<Project>>(project)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (name: string, value: string | boolean) => {
    setData((prev) => ({ ...prev, [name]: value }))
    setSaved(false)
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    await supabase.from('projects').update(data).eq('id', project.id)
    setSaving(false)
    setSaved(true)
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormField label="Project Title" name="title" value={data.title} onChange={handleChange} required />
        <FormField label="Agreement Type" name="agreement_type" value={data.agreement_type} onChange={handleChange} select options={AGREEMENT_TYPES} required />
        <FormField label="Project Type" name="project_type" value={data.project_type} onChange={handleChange} select options={PROJECT_TYPES} />
        <FormField label="Genre" name="genre" value={data.genre} onChange={handleChange} select options={GENRES} />
        <FormField label="Running Time (minutes)" name="running_time" value={data.running_time} onChange={handleChange} placeholder="e.g. 90" required />
        <FormField label="Director" name="director" value={data.director} onChange={handleChange} required />
        <FormField label="Writer" name="writer" value={data.writer} onChange={handleChange} required />
        <FormField label="Principal Photography Start Date" name="start_date" type="date" value={data.start_date} onChange={handleChange} required />
        <FormField label="Wrap Date" name="wrap_date" type="date" value={data.wrap_date} onChange={handleChange} required />
        <FormField label="Total Shoot Days" name="total_shoot_days" type="number" value={data.total_shoot_days} onChange={handleChange} required />
        <FormField label="Shooting Location (City, State)" name="location" value={data.location} onChange={handleChange} placeholder="e.g. Los Angeles, CA" />
        <FormField label="Other Unions / Guilds" name="other_unions" value={data.other_unions} onChange={handleChange} placeholder="e.g. DGA, WGA" />
        <FormField label="Principal Photography Type" name="photography_type" value={data.photography_type} onChange={handleChange} placeholder="e.g. 35mm, Digital" />
        <FormField label="Voiceover Work Type" name="voiceover_type" value={data.voiceover_type} onChange={handleChange} placeholder="e.g. None, Narrator only" />
      </div>
      <div>
        <FormField label="Synopsis" name="synopsis" value={data.synopsis} onChange={handleChange} textarea required placeholder="Brief description of the project..." />
      </div>
      <div>
        <FormField label="Commercial Sponsors" name="commercial_sponsors" value={data.commercial_sponsors} onChange={handleChange} yesno />
      </div>
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Project Info'}
        </button>
      </div>
    </div>
  )
}
