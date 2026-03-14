begin;

create extension if not exists pgcrypto;

-- ========================
-- Enum types
-- ========================
do $$
begin
  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type public.user_role as enum (
      'super_admin', 'org_admin', 'site_admin', 'quality_manager', 'ehs_manager',
      'auditor', 'inspector', 'operator', 'viewer'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'record_status') then
    create type public.record_status as enum (
      'draft', 'open', 'in_progress', 'pending_review', 'pending_approval',
      'approved', 'rejected', 'closed', 'overdue', 'cancelled'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'priority_level') then
    create type public.priority_level as enum ('critical', 'high', 'medium', 'low');
  end if;

  if not exists (select 1 from pg_type where typname = 'severity_level') then
    create type public.severity_level as enum ('catastrophic', 'critical', 'major', 'minor', 'negligible');
  end if;

  if not exists (select 1 from pg_type where typname = 'likelihood_level') then
    create type public.likelihood_level as enum ('almost_certain', 'likely', 'possible', 'unlikely', 'rare');
  end if;

  if not exists (select 1 from pg_type where typname = 'audit_type') then
    create type public.audit_type as enum ('internal', 'external', 'supplier', 'regulatory', 'surveillance');
  end if;

  if not exists (select 1 from pg_type where typname = 'incident_type') then
    create type public.incident_type as enum ('injury', 'near_miss', 'property_damage', 'environmental', 'security', 'other');
  end if;

  if not exists (select 1 from pg_type where typname = 'doc_type') then
    create type public.doc_type as enum ('sop', 'work_instruction', 'policy', 'form', 'template', 'record', 'specification', 'manual', 'other');
  end if;

  if not exists (select 1 from pg_type where typname = 'finding_type') then
    create type public.finding_type as enum ('major_nc', 'minor_nc', 'observation', 'opportunity', 'positive');
  end if;

  if not exists (select 1 from pg_type where typname = 'change_type') then
    create type public.change_type as enum ('process', 'product', 'document', 'equipment', 'material', 'personnel', 'other');
  end if;

  if not exists (select 1 from pg_type where typname = 'workflow_action') then
    create type public.workflow_action as enum ('approve', 'reject', 'request_info', 'delegate', 'escalate');
  end if;
end
$$;

-- ========================
-- Core tables
-- ========================
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  logo_url text,
  industry text,
  settings jsonb default '{}'::jsonb,
  subscription_tier text default 'starter',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.sites (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  name text not null,
  code text not null,
  address text,
  city text,
  state text,
  country text,
  timezone text default 'UTC',
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, code)
);

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  site_id uuid references public.sites(id) on delete cascade not null,
  name text not null,
  code text,
  manager_id uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  department_id uuid references public.departments(id),
  full_name text not null,
  email text not null,
  avatar_url text,
  role public.user_role default 'operator',
  job_title text,
  phone text,
  is_active boolean default true,
  last_login_at timestamptz,
  preferences jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ========================
-- Document management
-- ========================
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  doc_number text not null,
  title text not null,
  doc_type public.doc_type not null,
  category text,
  current_version integer default 1,
  status public.record_status default 'draft',
  owner_id uuid references public.profiles(id) not null,
  department_id uuid references public.departments(id),
  effective_date date,
  review_date date,
  expiry_date date,
  description text,
  tags text[] default '{}'::text[],
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, doc_number)
);

create table if not exists public.document_versions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid references public.documents(id) on delete cascade not null,
  version_number integer not null,
  file_path text not null,
  file_name text not null,
  file_size bigint,
  mime_type text,
  change_summary text,
  uploaded_by uuid references public.profiles(id) not null,
  created_at timestamptz default now(),
  unique(document_id, version_number)
);

-- ========================
-- NC + CAPA
-- ========================
create table if not exists public.nonconformances (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  nc_number text not null,
  title text not null,
  description text not null,
  source text,
  status public.record_status default 'open',
  priority public.priority_level default 'medium',
  severity public.severity_level,
  product_id uuid,
  process_area text,
  detected_by uuid references public.profiles(id) not null,
  assigned_to uuid references public.profiles(id),
  detected_date date not null default current_date,
  due_date date,
  closed_date date,
  root_cause text,
  containment_action text,
  cost_impact numeric(12, 2),
  tags text[] default '{}'::text[],
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, nc_number)
);

create table if not exists public.corrective_actions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  capa_number text not null,
  nc_id uuid references public.nonconformances(id),
  audit_finding_id uuid,
  complaint_id uuid,
  title text not null,
  description text not null,
  action_type text not null,
  status public.record_status default 'open',
  priority public.priority_level default 'medium',
  assigned_to uuid references public.profiles(id),
  due_date date,
  completed_date date,
  verification_required boolean default true,
  verified_by uuid references public.profiles(id),
  verified_date date,
  effectiveness_check_date date,
  effectiveness_result text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, capa_number)
);

-- ========================
-- Audits
-- ========================
create table if not exists public.audits (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  audit_number text not null,
  title text not null,
  audit_type public.audit_type not null,
  standard text,
  status public.record_status default 'draft',
  lead_auditor_id uuid references public.profiles(id),
  scope text,
  objectives text,
  planned_start_date date,
  planned_end_date date,
  actual_start_date date,
  actual_end_date date,
  summary text,
  conclusion text,
  department_ids uuid[] default '{}'::uuid[],
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, audit_number)
);

create table if not exists public.audit_findings (
  id uuid primary key default gen_random_uuid(),
  audit_id uuid references public.audits(id) on delete cascade not null,
  finding_number text not null,
  finding_type public.finding_type not null,
  clause_reference text,
  description text not null,
  evidence text,
  assigned_to uuid references public.profiles(id),
  status public.record_status default 'open',
  due_date date,
  closed_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.audit_team_members (
  audit_id uuid references public.audits(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  role text default 'auditor',
  primary key (audit_id, user_id)
);

-- ========================
-- Incidents
-- ========================
create table if not exists public.incidents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  incident_number text not null,
  title text not null,
  incident_type public.incident_type not null,
  description text not null,
  status public.record_status default 'open',
  severity public.severity_level,
  location text,
  incident_date timestamptz not null,
  reported_by uuid references public.profiles(id) not null,
  reported_date timestamptz default now(),
  assigned_to uuid references public.profiles(id),
  people_involved text,
  immediate_action text,
  root_cause text,
  is_recordable boolean default false,
  lost_time_days integer default 0,
  cost_estimate numeric(12, 2),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, incident_number)
);

create table if not exists public.investigations (
  id uuid primary key default gen_random_uuid(),
  incident_id uuid references public.incidents(id) on delete cascade not null,
  investigator_id uuid references public.profiles(id) not null,
  started_date date,
  completed_date date,
  method text,
  findings text,
  recommendations text,
  status public.record_status default 'open',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ========================
-- Risks
-- ========================
create table if not exists public.risk_assessments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  risk_number text not null,
  title text not null,
  description text not null,
  category text,
  source text,
  status public.record_status default 'open',
  owner_id uuid references public.profiles(id),
  inherent_likelihood public.likelihood_level,
  inherent_severity public.severity_level,
  inherent_risk_score integer,
  residual_likelihood public.likelihood_level,
  residual_severity public.severity_level,
  residual_risk_score integer,
  controls text,
  treatment_plan text,
  review_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, risk_number)
);

-- ========================
-- Suppliers
-- ========================
create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  name text not null,
  code text not null,
  contact_name text,
  contact_email text,
  contact_phone text,
  address text,
  category text,
  status text default 'active',
  approved_date date,
  review_date date,
  quality_rating numeric(3, 2),
  tags text[] default '{}'::text[],
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, code)
);

create table if not exists public.supplier_evaluations (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid references public.suppliers(id) on delete cascade not null,
  evaluator_id uuid references public.profiles(id) not null,
  evaluation_date date not null,
  quality_score numeric(3, 2),
  delivery_score numeric(3, 2),
  cost_score numeric(3, 2),
  communication_score numeric(3, 2),
  overall_score numeric(3, 2),
  notes text,
  created_at timestamptz default now()
);

-- ========================
-- Training
-- ========================
create table if not exists public.training_courses (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  title text not null,
  description text,
  category text,
  duration_hours numeric(5, 2),
  is_mandatory boolean default false,
  recurrence_months integer,
  applicable_roles public.user_role[] default '{}'::public.user_role[],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.training_records (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.training_courses(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  status text default 'pending',
  assigned_date date,
  due_date date,
  completed_date date,
  score numeric(5, 2),
  certificate_url text,
  trainer_id uuid references public.profiles(id),
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ========================
-- Inspections
-- ========================
create table if not exists public.inspection_templates (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  title text not null,
  description text,
  category text,
  checklist_items jsonb not null default '[]'::jsonb,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.inspections (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  template_id uuid references public.inspection_templates(id),
  inspection_number text not null,
  title text not null,
  status public.record_status default 'draft',
  inspector_id uuid references public.profiles(id) not null,
  location text,
  scheduled_date date,
  completed_date date,
  results jsonb default '[]'::jsonb,
  score numeric(5, 2),
  summary text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, inspection_number)
);

-- ========================
-- Complaints
-- ========================
create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  complaint_number text not null,
  title text not null,
  description text not null,
  customer_name text,
  customer_email text,
  customer_phone text,
  product_name text,
  lot_number text,
  status public.record_status default 'open',
  priority public.priority_level default 'medium',
  assigned_to uuid references public.profiles(id),
  received_date date default current_date,
  due_date date,
  resolved_date date,
  resolution text,
  root_cause text,
  cost_impact numeric(12, 2),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, complaint_number)
);

-- ========================
-- Equipment
-- ========================
create table if not exists public.equipment (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  name text not null,
  asset_code text not null,
  category text,
  manufacturer text,
  model text,
  serial_number text,
  location text,
  department_id uuid references public.departments(id),
  status text default 'active',
  purchase_date date,
  warranty_expiry date,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, asset_code)
);

create table if not exists public.calibrations (
  id uuid primary key default gen_random_uuid(),
  equipment_id uuid references public.equipment(id) on delete cascade not null,
  calibration_number text,
  calibration_date date not null,
  next_due_date date,
  performed_by uuid references public.profiles(id),
  external_provider text,
  result text,
  certificate_url text,
  notes text,
  created_at timestamptz default now()
);

-- ========================
-- Change management
-- ========================
create table if not exists public.change_requests (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  change_number text not null,
  title text not null,
  description text not null,
  change_type public.change_type not null,
  reason text not null,
  status public.record_status default 'draft',
  priority public.priority_level default 'medium',
  requester_id uuid references public.profiles(id) not null,
  assigned_to uuid references public.profiles(id),
  impact_assessment text,
  risk_assessment text,
  implementation_plan text,
  requested_date date default current_date,
  target_date date,
  completed_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, change_number)
);

-- ========================
-- Workflows
-- ========================
create table if not exists public.workflow_templates (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  name text not null,
  entity_type text not null,
  steps jsonb not null default '[]'::jsonb,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.workflow_instances (
  id uuid primary key default gen_random_uuid(),
  template_id uuid references public.workflow_templates(id),
  entity_type text not null,
  entity_id uuid not null,
  current_step integer default 0,
  status text default 'active',
  started_at timestamptz default now(),
  completed_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.workflow_actions (
  id uuid primary key default gen_random_uuid(),
  instance_id uuid references public.workflow_instances(id) on delete cascade not null,
  step_number integer not null,
  action public.workflow_action not null,
  performed_by uuid references public.profiles(id) not null,
  comments text,
  performed_at timestamptz default now()
);

-- ========================
-- Shared cross-cutting
-- ========================
create table if not exists public.attachments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  entity_type text not null,
  entity_id uuid not null,
  file_name text not null,
  file_path text not null,
  file_size bigint,
  mime_type text,
  uploaded_by uuid references public.profiles(id) not null,
  created_at timestamptz default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  entity_type text not null,
  entity_id uuid not null,
  user_id uuid references public.profiles(id) not null,
  content text not null,
  parent_id uuid references public.comments(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.activity_log (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  user_id uuid references public.profiles(id),
  entity_type text not null,
  entity_id uuid not null,
  action text not null,
  changes jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  org_id uuid references public.organizations(id) on delete cascade not null,
  title text not null,
  message text not null,
  type text,
  entity_type text,
  entity_id uuid,
  is_read boolean default false,
  read_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.compliance_items (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  title text not null,
  description text,
  regulation text,
  due_date date not null,
  recurrence text,
  assigned_to uuid references public.profiles(id),
  status text default 'pending',
  completed_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.kpi_definitions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade not null,
  name text not null,
  description text,
  category text,
  unit text,
  target_value numeric,
  warning_threshold numeric,
  critical_threshold numeric,
  calculation_method text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.kpi_values (
  id uuid primary key default gen_random_uuid(),
  kpi_id uuid references public.kpi_definitions(id) on delete cascade not null,
  site_id uuid references public.sites(id),
  period_start date not null,
  period_end date not null,
  value numeric not null,
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.sequence_counters (
  org_id uuid references public.organizations(id) on delete cascade,
  entity_type text not null,
  prefix text not null,
  current_value integer default 0,
  primary key (org_id, entity_type)
);

-- Optional late FKs from CAPA
alter table public.corrective_actions
  add constraint corrective_actions_audit_finding_id_fkey
  foreign key (audit_finding_id) references public.audit_findings(id)
  on delete set null;

alter table public.corrective_actions
  add constraint corrective_actions_complaint_id_fkey
  foreign key (complaint_id) references public.complaints(id)
  on delete set null;

-- ========================
-- Indexes
-- ========================
create index if not exists idx_attachments_entity on public.attachments(entity_type, entity_id);
create index if not exists idx_comments_entity on public.comments(entity_type, entity_id);
create index if not exists idx_comments_org on public.comments(org_id, created_at desc);
create index if not exists idx_activity_entity on public.activity_log(entity_type, entity_id);
create index if not exists idx_activity_org on public.activity_log(org_id, created_at desc);
create index if not exists idx_notifications_user on public.notifications(user_id, is_read, created_at desc);

create index if not exists idx_sites_org on public.sites(org_id);
create index if not exists idx_profiles_org on public.profiles(org_id);
create index if not exists idx_documents_org on public.documents(org_id);
create index if not exists idx_nonconformances_org on public.nonconformances(org_id);
create index if not exists idx_corrective_actions_org on public.corrective_actions(org_id);
create index if not exists idx_audits_org on public.audits(org_id);
create index if not exists idx_incidents_org on public.incidents(org_id);
create index if not exists idx_risk_assessments_org on public.risk_assessments(org_id);
create index if not exists idx_suppliers_org on public.suppliers(org_id);
create index if not exists idx_training_courses_org on public.training_courses(org_id);
create index if not exists idx_inspection_templates_org on public.inspection_templates(org_id);
create index if not exists idx_inspections_org on public.inspections(org_id);
create index if not exists idx_complaints_org on public.complaints(org_id);
create index if not exists idx_equipment_org on public.equipment(org_id);
create index if not exists idx_change_requests_org on public.change_requests(org_id);
create index if not exists idx_workflow_templates_org on public.workflow_templates(org_id);
create index if not exists idx_attachments_org on public.attachments(org_id);
create index if not exists idx_notifications_org on public.notifications(org_id);
create index if not exists idx_compliance_items_org on public.compliance_items(org_id);
create index if not exists idx_kpi_definitions_org on public.kpi_definitions(org_id);

-- ========================
-- Functions + triggers
-- ========================
create or replace function public.next_sequence(p_org_id uuid, p_entity text, p_prefix text)
returns text
language plpgsql
as $$
declare
  v_next integer;
  v_year text := to_char(now(), 'YYYY');
begin
  insert into public.sequence_counters (org_id, entity_type, prefix, current_value)
  values (p_org_id, p_entity, p_prefix, 1)
  on conflict (org_id, entity_type)
  do update set current_value = public.sequence_counters.current_value + 1
  returning current_value into v_next;

  return p_prefix || '-' || v_year || '-' || lpad(v_next::text, 4, '0');
end;
$$;

create or replace function public.update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, org_id, email, full_name, role)
  values (
    new.id,
    (new.raw_user_meta_data->>'org_id')::uuid,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'operator')
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

do $$
declare
  r record;
begin
  for r in
    select table_name
    from information_schema.columns
    where table_schema = 'public' and column_name = 'updated_at'
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', r.table_name);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.update_updated_at()',
      r.table_name
    );
  end loop;
end
$$;

-- ========================
-- RLS helpers
-- ========================
create or replace function public.current_profile_org_id()
returns uuid
language sql
stable
as $$
  select p.org_id from public.profiles p where p.id = auth.uid();
$$;

create or replace function public.current_profile_site_id()
returns uuid
language sql
stable
as $$
  select p.site_id from public.profiles p where p.id = auth.uid();
$$;

create or replace function public.current_profile_role()
returns public.user_role
language sql
stable
as $$
  select p.role from public.profiles p where p.id = auth.uid();
$$;

create or replace function public.is_org_admin()
returns boolean
language sql
stable
as $$
  select coalesce(public.current_profile_role() in ('super_admin', 'org_admin'), false);
$$;

-- Enable RLS on all public tables
DO $$
DECLARE
  tbl text;
BEGIN
  FOR tbl IN
    SELECT tablename FROM pg_tables WHERE schemaname = 'public'
  LOOP
    EXECUTE format('alter table public.%I enable row level security', tbl);
  END LOOP;
END
$$;

-- Organizations policy (uses id as org key)
drop policy if exists org_isolation_select on public.organizations;
drop policy if exists org_isolation_modify on public.organizations;

create policy org_isolation_select
  on public.organizations
  for select
  using (id = public.current_profile_org_id());

create policy org_isolation_modify
  on public.organizations
  for all
  using (id = public.current_profile_org_id())
  with check (id = public.current_profile_org_id());

-- Org-based policies for tables with org_id
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'sites',
    'profiles',
    'documents',
    'nonconformances',
    'corrective_actions',
    'audits',
    'incidents',
    'risk_assessments',
    'suppliers',
    'training_courses',
    'inspection_templates',
    'inspections',
    'complaints',
    'equipment',
    'change_requests',
    'workflow_templates',
    'attachments',
    'comments',
    'activity_log',
    'notifications',
    'compliance_items',
    'kpi_definitions',
    'sequence_counters'
  ] LOOP
    EXECUTE format('drop policy if exists org_select on public.%I', tbl);
    EXECUTE format('drop policy if exists org_insert on public.%I', tbl);
    EXECUTE format('drop policy if exists org_update on public.%I', tbl);
    EXECUTE format('drop policy if exists org_delete on public.%I', tbl);

    EXECUTE format(
      'create policy org_select on public.%I for select using (org_id = public.current_profile_org_id())',
      tbl
    );

    EXECUTE format(
      'create policy org_insert on public.%I for insert with check (org_id = public.current_profile_org_id())',
      tbl
    );

    EXECUTE format(
      'create policy org_update on public.%I for update using (org_id = public.current_profile_org_id()) with check (org_id = public.current_profile_org_id())',
      tbl
    );

    EXECUTE format(
      'create policy org_delete on public.%I for delete using (org_id = public.current_profile_org_id())',
      tbl
    );
  END LOOP;
END
$$;

-- Site filter policies on tables that have site_id
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'documents',
    'nonconformances',
    'audits',
    'incidents',
    'risk_assessments',
    'inspections',
    'complaints',
    'equipment',
    'change_requests',
    'compliance_items',
    'kpi_values'
  ] LOOP
    EXECUTE format('drop policy if exists site_select on public.%I', tbl);

    EXECUTE format(
      'create policy site_select on public.%I for select using (site_id is null or site_id = public.current_profile_site_id() or public.is_org_admin())',
      tbl
    );
  END LOOP;
END
$$;

-- Child-table policies inherited via joins
drop policy if exists departments_access on public.departments;
create policy departments_access
  on public.departments
  for all
  using (
    exists (
      select 1
      from public.sites s
      where s.id = departments.site_id
        and s.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.sites s
      where s.id = departments.site_id
        and s.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists document_versions_access on public.document_versions;
create policy document_versions_access
  on public.document_versions
  for all
  using (
    exists (
      select 1
      from public.documents d
      where d.id = document_versions.document_id
        and d.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.documents d
      where d.id = document_versions.document_id
        and d.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists audit_findings_access on public.audit_findings;
create policy audit_findings_access
  on public.audit_findings
  for all
  using (
    exists (
      select 1
      from public.audits a
      where a.id = audit_findings.audit_id
        and a.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.audits a
      where a.id = audit_findings.audit_id
        and a.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists audit_team_members_access on public.audit_team_members;
create policy audit_team_members_access
  on public.audit_team_members
  for all
  using (
    exists (
      select 1
      from public.audits a
      where a.id = audit_team_members.audit_id
        and a.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.audits a
      where a.id = audit_team_members.audit_id
        and a.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists investigations_access on public.investigations;
create policy investigations_access
  on public.investigations
  for all
  using (
    exists (
      select 1
      from public.incidents i
      where i.id = investigations.incident_id
        and i.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.incidents i
      where i.id = investigations.incident_id
        and i.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists supplier_evaluations_access on public.supplier_evaluations;
create policy supplier_evaluations_access
  on public.supplier_evaluations
  for all
  using (
    exists (
      select 1
      from public.suppliers s
      where s.id = supplier_evaluations.supplier_id
        and s.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.suppliers s
      where s.id = supplier_evaluations.supplier_id
        and s.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists training_records_access on public.training_records;
create policy training_records_access
  on public.training_records
  for all
  using (
    exists (
      select 1
      from public.training_courses c
      where c.id = training_records.course_id
        and c.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.training_courses c
      where c.id = training_records.course_id
        and c.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists calibrations_access on public.calibrations;
create policy calibrations_access
  on public.calibrations
  for all
  using (
    exists (
      select 1
      from public.equipment e
      where e.id = calibrations.equipment_id
        and e.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.equipment e
      where e.id = calibrations.equipment_id
        and e.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists workflow_instances_access on public.workflow_instances;
create policy workflow_instances_access
  on public.workflow_instances
  for all
  using (
    exists (
      select 1
      from public.workflow_templates wt
      where wt.id = workflow_instances.template_id
        and wt.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.workflow_templates wt
      where wt.id = workflow_instances.template_id
        and wt.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists workflow_actions_access on public.workflow_actions;
create policy workflow_actions_access
  on public.workflow_actions
  for all
  using (
    exists (
      select 1
      from public.workflow_instances wi
      join public.workflow_templates wt on wt.id = wi.template_id
      where wi.id = workflow_actions.instance_id
        and wt.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.workflow_instances wi
      join public.workflow_templates wt on wt.id = wi.template_id
      where wi.id = workflow_actions.instance_id
        and wt.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists kpi_values_access on public.kpi_values;
create policy kpi_values_access
  on public.kpi_values
  for all
  using (
    exists (
      select 1
      from public.kpi_definitions kd
      where kd.id = kpi_values.kpi_id
        and kd.org_id = public.current_profile_org_id()
    )
  )
  with check (
    exists (
      select 1
      from public.kpi_definitions kd
      where kd.id = kpi_values.kpi_id
        and kd.org_id = public.current_profile_org_id()
    )
  );

drop policy if exists comments_insert_author_guard on public.comments;
drop policy if exists comments_update_author_guard on public.comments;
drop policy if exists comments_delete_author_guard on public.comments;

create policy comments_insert_author_guard
  on public.comments
  as restrictive
  for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and org_id = public.current_profile_org_id()
  );

create policy comments_update_author_guard
  on public.comments
  as restrictive
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and org_id = public.current_profile_org_id()
  );

create policy comments_delete_author_guard
  on public.comments
  as restrictive
  for delete
  to authenticated
  using (user_id = auth.uid());

commit;
