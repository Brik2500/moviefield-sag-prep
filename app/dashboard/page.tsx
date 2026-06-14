import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus, Film } from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { Project } from '@/lib/supabase/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0a1628]">Projects</h1>
          <p className="text-sm text-gray-500 mt-1">{projects?.length ?? 0} project{projects?.length !== 1 ? 's' : ''}</p>
        </div>
        <Link
          href="/projects/new"
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
        >
          <Plus size={16} />
          New Project
        </Link>
      </div>

      {!projects || projects.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project: Project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-red-300 hover:shadow-md transition-all cursor-pointer group">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 bg-[#0a1628] rounded-lg flex items-center justify-center">
            <Film size={18} className="text-red-400" />
          </div>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="font-bold text-[#0a1628] text-base leading-tight group-hover:text-red-700 transition-colors mt-3">
          {project.title}
        </h3>
        {project.agreement_type && (
          <p className="text-xs text-gray-500 mt-1">{project.agreement_type}</p>
        )}
        {(project.start_date || project.wrap_date) && (
          <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
            <span>{project.start_date ?? '—'}</span>
            <span>→</span>
            <span>{project.wrap_date ?? '—'}</span>
          </div>
        )}
        <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-400">
          Updated {new Date(project.updated_at).toLocaleDateString()}
        </div>
      </div>
    </Link>
  )
}

function EmptyState() {
  return (
    <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-xl">
      <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Film size={24} className="text-gray-400" />
      </div>
      <h3 className="font-semibold text-gray-700 text-base">No projects yet</h3>
      <p className="text-sm text-gray-400 mt-1 mb-6">Create your first project to start organizing your SAG paperwork.</p>
      <Link
        href="/projects/new"
        className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
      >
        <Plus size={16} />
        Create First Project
      </Link>
    </div>
  )
}
