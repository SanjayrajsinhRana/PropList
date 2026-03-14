-- SmartQMS demo seed
-- Assumes at least one auth user exists for profile linkage.

insert into public.organizations (id, name, slug, industry, subscription_tier)
values
  ('11111111-1111-1111-1111-111111111111', 'Acme Manufacturing', 'acme-manufacturing', 'Industrial Equipment', 'starter')
on conflict (id) do nothing;

insert into public.sites (id, org_id, name, code, city, state, country, timezone)
values
  ('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Main Plant', 'MP01', 'Austin', 'TX', 'USA', 'America/Chicago')
on conflict (id) do nothing;

insert into public.departments (id, site_id, name, code)
values
  ('33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', 'Quality', 'QLT')
on conflict (id) do nothing;

insert into public.profiles (id, org_id, site_id, department_id, full_name, email, role)
select
  u.id,
  '11111111-1111-1111-1111-111111111111',
  '22222222-2222-2222-2222-222222222222',
  '33333333-3333-3333-3333-333333333333',
  coalesce(u.raw_user_meta_data->>'full_name', split_part(u.email, '@', 1)),
  u.email,
  'org_admin'::public.user_role
from auth.users u
where not exists (
  select 1 from public.profiles p where p.id = u.id
)
order by u.created_at asc
limit 1;

insert into public.documents (org_id, site_id, doc_number, title, doc_type, owner_id, status, review_date)
select
  '11111111-1111-1111-1111-111111111111',
  '22222222-2222-2222-2222-222222222222',
  'DOC-2026-0001',
  'Safety Operating Procedure',
  'sop'::public.doc_type,
  p.id,
  'approved'::public.record_status,
  current_date + interval '90 days'
from public.profiles p
where p.org_id = '11111111-1111-1111-1111-111111111111'
limit 1
on conflict (org_id, doc_number) do nothing;

insert into public.nonconformances (org_id, site_id, nc_number, title, description, status, priority, detected_by)
select
  '11111111-1111-1111-1111-111111111111',
  '22222222-2222-2222-2222-222222222222',
  'NC-2026-0001',
  'Incoming material label mismatch',
  'Labels did not match purchase order revision.',
  'open'::public.record_status,
  'high'::public.priority_level,
  p.id
from public.profiles p
where p.org_id = '11111111-1111-1111-1111-111111111111'
limit 1
on conflict (org_id, nc_number) do nothing;

insert into public.audits (org_id, site_id, audit_number, title, audit_type, status, planned_start_date, planned_end_date)
values
  ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'AUD-2026-0001', 'ISO 9001 Internal Audit', 'internal', 'open', current_date + interval '14 days', current_date + interval '16 days')
on conflict (org_id, audit_number) do nothing;

insert into public.incidents (org_id, site_id, incident_number, title, incident_type, description, incident_date, reported_by)
select
  '11111111-1111-1111-1111-111111111111',
  '22222222-2222-2222-2222-222222222222',
  'INC-2026-0001',
  'Forklift near miss',
  'near_miss'::public.incident_type,
  'Pedestrian and forklift crossed at blind corner.',
  now() - interval '1 day',
  p.id
from public.profiles p
where p.org_id = '11111111-1111-1111-1111-111111111111'
limit 1
on conflict (org_id, incident_number) do nothing;

insert into public.compliance_items (org_id, site_id, title, regulation, due_date, status)
values
  ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'Quarterly PPE inspection', 'OSHA 1910', current_date + interval '30 days', 'pending')
on conflict do nothing;
