'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { CastMember } from '@/lib/supabase/types'
import { Plus, Trash2 } from 'lucide-react'

type EditableCastMember = Partial<CastMember> & { _localId?: string }

function newRow(projectId: string): EditableCastMember {
  return {
    _localId: crypto.randomUUID(),
    project_id: projectId,
    character_name: '',
    actor_name: '',
    actor_phone: '',
    sag_id_or_last_four: '',
    agent_name: '',
    agent_phone: '',
    agent_email: '',
    days_worked: null,
    weeks_worked: null,
    base_salary: null,
    total_salary: null,
  }
}

export function CastTable({
  projectId,
  initialMembers,
}: {
  projectId: string
  initialMembers: CastMember[]
}) {
  const router = useRouter()
  const [members, setMembers] = useState<EditableCastMember[]>(
    initialMembers.length > 0 ? initialMembers : [newRow(projectId)]
  )
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const updateRow = (index: number, field: keyof CastMember, value: string) => {
    setMembers((prev) => {
      const next = [...prev]
      const numFields = ['days_worked', 'weeks_worked', 'base_salary', 'total_salary']
      next[index] = {
        ...next[index],
        [field]: numFields.includes(field) ? (value === '' ? null : Number(value)) : value,
      }
      return next
    })
    setSaved(false)
  }

  const addRow = () => {
    setMembers((prev) => [...prev, newRow(projectId)])
  }

  const removeRow = async (index: number) => {
    const supabase = createClient()
    const member = members[index]
    if (member.id) {
      await supabase.from('cast_members').delete().eq('id', member.id)
    }
    setMembers((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    for (const member of members) {
      const { _localId, ...rest } = member
      if (rest.id) {
        await supabase.from('cast_members').update(rest).eq('id', rest.id)
      } else {
        const { data } = await supabase.from('cast_members').insert(rest).select().single()
        if (data) {
          setMembers((prev) =>
            prev.map((m) => (m._localId === _localId ? { ...data } : m))
          )
        }
      }
    }
    setSaving(false)
    setSaved(true)
    router.refresh()
  }

  const input = 'border border-gray-200 rounded px-2 py-1 text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-red-500 w-full bg-white'

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {[
                'Character',
                'Actor Name',
                'Phone',
                'SAG ID / Last 4',
                'Agent Name',
                'Agent Phone',
                'Agent Email',
                'Days',
                'Weeks',
                'Base Salary',
                'Total Salary',
                '',
              ].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {members.map((m, i) => (
              <tr key={m.id ?? m._localId} className="hover:bg-gray-50">
                <td className="px-2 py-1.5"><input className={input} value={m.character_name ?? ''} onChange={(e) => updateRow(i, 'character_name', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} value={m.actor_name ?? ''} onChange={(e) => updateRow(i, 'actor_name', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} value={m.actor_phone ?? ''} onChange={(e) => updateRow(i, 'actor_phone', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} value={m.sag_id_or_last_four ?? ''} onChange={(e) => updateRow(i, 'sag_id_or_last_four', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} value={m.agent_name ?? ''} onChange={(e) => updateRow(i, 'agent_name', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} value={m.agent_phone ?? ''} onChange={(e) => updateRow(i, 'agent_phone', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} value={m.agent_email ?? ''} onChange={(e) => updateRow(i, 'agent_email', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} type="number" value={m.days_worked ?? ''} onChange={(e) => updateRow(i, 'days_worked', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} type="number" value={m.weeks_worked ?? ''} onChange={(e) => updateRow(i, 'weeks_worked', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} type="number" value={m.base_salary ?? ''} onChange={(e) => updateRow(i, 'base_salary', e.target.value)} /></td>
                <td className="px-2 py-1.5"><input className={input} type="number" value={m.total_salary ?? ''} onChange={(e) => updateRow(i, 'total_salary', e.target.value)} /></td>
                <td className="px-2 py-1.5">
                  <button onClick={() => removeRow(i)} className="text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between">
        <button
          onClick={addRow}
          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 font-semibold"
        >
          <Plus size={16} />
          Add Cast Member
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Cast List'}
        </button>
      </div>
    </div>
  )
}
