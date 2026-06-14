'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const AGREEMENT_TYPES = [
  'Ultra Low Budget',
  'Modified Low Budget',
  'Low Budget',
  'Basic Agreement',
]

export default function NewProjectPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [agreementType, setAgreementType] = useState('')
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = async () => {
    if (!title.trim()) {
      setError('Project title is required.')
      return
    }
    setCreating(true)
    setError('')
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/auth/login')
      return
    }
    const { data, error: err } = await supabase
      .from('projects')
      .insert({ title: title.trim(), agreement_type: agreementType || null, user_id: user.id, status: 'Draft' })
      .select()
      .single()
    if (err || !data) {
      setError(err?.message ?? 'Failed to create project.')
      setCreating(false)
      return
    }
    router.push(`/projects/${data.id}`)
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-12">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-8">
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>
      <h1 className="text-2xl font-bold text-[#0a1628] mb-2">New Project</h1>
      <p className="text-sm text-gray-500 mb-8">You can fill in all details after creating the project.</p>

      <div className="space-y-5 bg-white border border-gray-200 rounded-xl p-6">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Project Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. The Long Way Home"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Agreement Type
          </label>
          <select
            value={agreementType}
            onChange={(e) => setAgreementType(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
          >
            <option value="">Select agreement type...</option>
            {AGREEMENT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          onClick={handleCreate}
          disabled={creating}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {creating ? 'Creating...' : 'Create Project'}
        </button>
      </div>
    </div>
  )
}
