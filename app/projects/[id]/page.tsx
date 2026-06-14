import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { ProjectDetailClient } from './ProjectDetailClient'

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const [
    { data: project },
    { data: signatory },
    { data: finances },
    { data: production },
    { data: ownership },
    { data: castMembers },
    { data: files },
  ] = await Promise.all([
    supabase.from('projects').select('*').eq('id', id).eq('user_id', user.id).single(),
    supabase.from('signatory_info').select('*').eq('project_id', id).maybeSingle(),
    supabase.from('project_finances').select('*').eq('project_id', id).maybeSingle(),
    supabase.from('production_details').select('*').eq('project_id', id).maybeSingle(),
    supabase.from('ownership_distribution').select('*').eq('project_id', id).maybeSingle(),
    supabase.from('cast_members').select('*').eq('project_id', id).order('created_at'),
    supabase.from('project_files').select('*').eq('project_id', id).order('uploaded_at'),
  ])

  if (!project) notFound()

  return (
    <ProjectDetailClient
      project={project}
      signatory={signatory}
      finances={finances}
      production={production}
      ownership={ownership}
      castMembers={castMembers ?? []}
      files={files ?? []}
    />
  )
}
