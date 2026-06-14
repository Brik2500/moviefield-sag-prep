-- Moviefield SAG Prep OS — Database Schema
-- Run this in your Supabase SQL editor

create table if not exists projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  agreement_type text,
  project_type text,
  genre text,
  synopsis text,
  running_time text,
  director text,
  writer text,
  start_date date,
  wrap_date date,
  total_shoot_days integer,
  location text,
  commercial_sponsors boolean default false,
  other_unions text,
  photography_type text,
  voiceover_type text,
  status text default 'Draft' check (status in ('Draft', 'Missing Info', 'Ready to Export')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists signatory_info (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects(id) on delete cascade unique,
  company_name text,
  company_email text,
  company_phone text,
  company_address text,
  federal_id text,
  state_of_formation text,
  producer_admin_name text,
  producer_admin_email text
);

create table if not exists project_finances (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects(id) on delete cascade unique,
  total_budget numeric,
  performer_budget numeric,
  payroll_house text,
  payroll_contact text,
  payroll_phone text,
  workers_comp_info text,
  financier_name text,
  financier_amount numeric,
  equity_loan boolean default false,
  security_interest boolean default false,
  loan_against_tax_credits boolean default false,
  bank_loans_count integer default 0,
  number_of_financiers integer default 1
);

create table if not exists production_details (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects(id) on delete cascade unique,
  sag_members_cast integer default 0,
  stunts boolean default false,
  minors boolean default false,
  filming_location_type text,
  total_us_shoot_days integer,
  location_city_state_date text,
  commercial_sponsors boolean default false,
  other_unions text,
  photography_type text,
  voiceover_type text
);

create table if not exists ownership_distribution (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects(id) on delete cascade unique,
  current_owner text,
  future_owner text,
  current_lien_holder text,
  future_lien_holder text,
  distribution_sales_agreements text,
  collection_agreement boolean default false
);

create table if not exists cast_members (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects(id) on delete cascade,
  character_name text,
  actor_name text,
  actor_phone text,
  sag_id_or_last_four text,
  agent_name text,
  agent_phone text,
  agent_email text,
  days_worked numeric,
  weeks_worked numeric,
  base_salary numeric,
  total_salary numeric,
  created_at timestamptz default now()
);

create table if not exists project_files (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects(id) on delete cascade,
  file_type text,
  file_name text,
  file_url text,
  uploaded_at timestamptz default now()
);

-- Row Level Security
alter table projects enable row level security;
alter table signatory_info enable row level security;
alter table project_finances enable row level security;
alter table production_details enable row level security;
alter table ownership_distribution enable row level security;
alter table cast_members enable row level security;
alter table project_files enable row level security;

-- RLS Policies: users can only access their own data
create policy "Users manage own projects" on projects
  for all using (auth.uid() = user_id);

create policy "Users manage signatory_info" on signatory_info
  for all using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users manage project_finances" on project_finances
  for all using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users manage production_details" on production_details
  for all using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users manage ownership_distribution" on ownership_distribution
  for all using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users manage cast_members" on cast_members
  for all using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users manage project_files" on project_files
  for all using (project_id in (select id from projects where user_id = auth.uid()));

-- Auto-update updated_at on projects
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger projects_updated_at
  before update on projects
  for each row execute function update_updated_at();
