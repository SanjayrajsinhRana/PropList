# SmartQMS — Product Requirements Document

## Overview

SmartQMS is an AI-powered Quality & EHS (Environment, Health & Safety) Management platform for mid-size manufacturers (50–500 employees). It unifies quality control, compliance management, incident tracking, and audit workflows into a single modern web application.

**Stack:** Next.js 14 (App Router) + Supabase (Auth, Database, Storage, Realtime)
**Target Users:** Quality managers, EHS professionals, plant managers, shop-floor workers, auditors, suppliers

---

## Architecture

### Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS + shadcn/ui component library |
| State Management | React Context + TanStack Query (server state) |
| Backend / API | Next.js Route Handlers (app/api/) + Supabase client |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth (email/password + magic link + SSO via SAML for enterprise) |
| File Storage | Supabase Storage (documents, images, attachments) |
| Realtime | Supabase Realtime (live notifications, dashboard updates) |
| Search | PostgreSQL full-text search via Supabase |
| Charts | Recharts |
| Forms | React Hook Form + Zod validation |
| PDF Generation | @react-pdf/renderer (reports, audit summaries) |
| Email | Supabase Edge Functions + Resend |
| Deployment | Vercel |

### Project Structure

```
smartqms/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx                  # Sidebar + topbar shell
│   │   ├── page.tsx                    # Main dashboard / KPI overview
│   │   ├── documents/
│   │   │   ├── page.tsx                # Document list
│   │   │   ├── [id]/page.tsx           # Document detail / viewer
│   │   │   └── new/page.tsx            # Upload / create document
│   │   ├── nonconformances/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── capa/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── audits/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── incidents/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── risks/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── suppliers/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── training/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── inspections/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── complaints/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── equipment/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── changes/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── new/page.tsx
│   │   ├── compliance/
│   │   │   └── page.tsx                # Compliance calendar
│   │   ├── reports/
│   │   │   └── page.tsx                # Report builder
│   │   ├── settings/
│   │   │   ├── page.tsx                # Org settings
│   │   │   ├── users/page.tsx          # User management
│   │   │   ├── sites/page.tsx          # Multi-site config
│   │   │   ├── workflows/page.tsx      # Workflow builder
│   │   │   └── notifications/page.tsx  # Notification preferences
│   │   └── admin/
│   │       └── page.tsx                # Super-admin panel
│   ├── api/
│   │   ├── webhooks/
│   │   │   └── route.ts
│   │   ├── reports/
│   │   │   └── generate/route.ts       # PDF report generation
│   │   └── notifications/
│   │       └── send/route.ts
│   ├── layout.tsx                      # Root layout
│   └── globals.css
├── components/
│   ├── ui/                             # shadcn/ui primitives
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── topbar.tsx
│   │   ├── breadcrumbs.tsx
│   │   └── mobile-nav.tsx
│   ├── dashboard/
│   │   ├── kpi-card.tsx
│   │   ├── status-chart.tsx
│   │   ├── recent-activity.tsx
│   │   └── compliance-gauge.tsx
│   ├── shared/
│   │   ├── data-table.tsx              # Reusable table with sort/filter/pagination
│   │   ├── file-uploader.tsx
│   │   ├── rich-text-editor.tsx
│   │   ├── status-badge.tsx
│   │   ├── priority-select.tsx
│   │   ├── user-avatar.tsx
│   │   ├── comment-thread.tsx
│   │   ├── activity-timeline.tsx
│   │   ├── attachment-list.tsx
│   │   └── workflow-status.tsx
│   ├── forms/
│   │   ├── document-form.tsx
│   │   ├── nc-form.tsx
│   │   ├── capa-form.tsx
│   │   ├── audit-form.tsx
│   │   ├── incident-form.tsx
│   │   ├── risk-form.tsx
│   │   ├── inspection-form.tsx
│   │   ├── complaint-form.tsx
│   │   └── change-request-form.tsx
│   └── workflows/
│       ├── workflow-builder.tsx
│       ├── approval-panel.tsx
│       └── step-indicator.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                   # Browser client
│   │   ├── server.ts                   # Server client (cookies-based)
│   │   ├── admin.ts                    # Service-role client
│   │   └── middleware.ts               # Auth middleware
│   ├── hooks/
│   │   ├── use-documents.ts
│   │   ├── use-nonconformances.ts
│   │   ├── use-audits.ts
│   │   ├── use-incidents.ts
│   │   ├── use-notifications.ts
│   │   └── use-realtime.ts
│   ├── utils/
│   │   ├── format.ts
│   │   ├── permissions.ts
│   │   └── constants.ts
│   └── types/
│       └── database.ts                 # Generated Supabase types
├── supabase/
│   ├── migrations/                     # All SQL migrations (numbered)
│   ├── seed.sql                        # Demo data
│   └── functions/                      # Edge functions
│       ├── send-email/index.ts
│       └── scheduled-reminders/index.ts
├── middleware.ts                        # Next.js middleware for auth guards
├── .env.local.example
├── package.json
└── tsconfig.json
```

---

## Database Schema (Supabase PostgreSQL)

All tables include `id` (uuid, PK, default `gen_random_uuid()`), `created_at`, and `updated_at` timestamps. All tables have Row Level Security (RLS) enabled.

### Enums

```sql
CREATE TYPE user_role AS ENUM ('super_admin', 'org_admin', 'site_admin', 'quality_manager', 'ehs_manager', 'auditor', 'inspector', 'operator', 'viewer');
CREATE TYPE record_status AS ENUM ('draft', 'open', 'in_progress', 'pending_review', 'pending_approval', 'approved', 'rejected', 'closed', 'overdue', 'cancelled');
CREATE TYPE priority_level AS ENUM ('critical', 'high', 'medium', 'low');
CREATE TYPE severity_level AS ENUM ('catastrophic', 'critical', 'major', 'minor', 'negligible');
CREATE TYPE likelihood_level AS ENUM ('almost_certain', 'likely', 'possible', 'unlikely', 'rare');
CREATE TYPE audit_type AS ENUM ('internal', 'external', 'supplier', 'regulatory', 'surveillance');
CREATE TYPE incident_type AS ENUM ('injury', 'near_miss', 'property_damage', 'environmental', 'security', 'other');
CREATE TYPE doc_type AS ENUM ('sop', 'work_instruction', 'policy', 'form', 'template', 'record', 'specification', 'manual', 'other');
CREATE TYPE finding_type AS ENUM ('major_nc', 'minor_nc', 'observation', 'opportunity', 'positive');
CREATE TYPE change_type AS ENUM ('process', 'product', 'document', 'equipment', 'material', 'personnel', 'other');
CREATE TYPE workflow_action AS ENUM ('approve', 'reject', 'request_info', 'delegate', 'escalate');
```

### Core Tables

```sql
-- Organizations
CREATE TABLE organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  logo_url text,
  industry text,
  settings jsonb DEFAULT '{}',
  subscription_tier text DEFAULT 'starter',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Sites / Facilities
CREATE TABLE sites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  code text NOT NULL,
  address text,
  city text,
  state text,
  country text,
  timezone text DEFAULT 'UTC',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, code)
);

-- Departments
CREATE TABLE departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  code text,
  manager_id uuid,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  department_id uuid REFERENCES departments(id),
  full_name text NOT NULL,
  email text NOT NULL,
  avatar_url text,
  role user_role DEFAULT 'operator',
  job_title text,
  phone text,
  is_active boolean DEFAULT true,
  last_login_at timestamptz,
  preferences jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

### Document Management

```sql
CREATE TABLE documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  doc_number text NOT NULL,
  title text NOT NULL,
  doc_type doc_type NOT NULL,
  category text,
  current_version integer DEFAULT 1,
  status record_status DEFAULT 'draft',
  owner_id uuid REFERENCES profiles(id) NOT NULL,
  department_id uuid REFERENCES departments(id),
  effective_date date,
  review_date date,
  expiry_date date,
  description text,
  tags text[] DEFAULT '{}',
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, doc_number)
);

CREATE TABLE document_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id uuid REFERENCES documents(id) ON DELETE CASCADE NOT NULL,
  version_number integer NOT NULL,
  file_path text NOT NULL,
  file_name text NOT NULL,
  file_size bigint,
  mime_type text,
  change_summary text,
  uploaded_by uuid REFERENCES profiles(id) NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(document_id, version_number)
);
```

### Non-Conformance & CAPA

```sql
CREATE TABLE nonconformances (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  nc_number text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  source text,              -- e.g. 'audit', 'inspection', 'customer_complaint', 'internal'
  status record_status DEFAULT 'open',
  priority priority_level DEFAULT 'medium',
  severity severity_level,
  product_id uuid,
  process_area text,
  detected_by uuid REFERENCES profiles(id) NOT NULL,
  assigned_to uuid REFERENCES profiles(id),
  detected_date date NOT NULL DEFAULT CURRENT_DATE,
  due_date date,
  closed_date date,
  root_cause text,
  containment_action text,
  cost_impact numeric(12,2),
  tags text[] DEFAULT '{}',
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, nc_number)
);

CREATE TABLE corrective_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  capa_number text NOT NULL,
  nc_id uuid REFERENCES nonconformances(id),
  audit_finding_id uuid,
  complaint_id uuid,
  title text NOT NULL,
  description text NOT NULL,
  action_type text NOT NULL,         -- 'corrective' | 'preventive'
  status record_status DEFAULT 'open',
  priority priority_level DEFAULT 'medium',
  assigned_to uuid REFERENCES profiles(id),
  due_date date,
  completed_date date,
  verification_required boolean DEFAULT true,
  verified_by uuid REFERENCES profiles(id),
  verified_date date,
  effectiveness_check_date date,
  effectiveness_result text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, capa_number)
);
```

### Audit Management

```sql
CREATE TABLE audits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  audit_number text NOT NULL,
  title text NOT NULL,
  audit_type audit_type NOT NULL,
  standard text,                     -- e.g. 'ISO 9001', 'ISO 14001', 'ISO 45001'
  status record_status DEFAULT 'draft',
  lead_auditor_id uuid REFERENCES profiles(id),
  scope text,
  objectives text,
  planned_start_date date,
  planned_end_date date,
  actual_start_date date,
  actual_end_date date,
  summary text,
  conclusion text,
  department_ids uuid[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, audit_number)
);

CREATE TABLE audit_findings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  audit_id uuid REFERENCES audits(id) ON DELETE CASCADE NOT NULL,
  finding_number text NOT NULL,
  finding_type finding_type NOT NULL,
  clause_reference text,
  description text NOT NULL,
  evidence text,
  assigned_to uuid REFERENCES profiles(id),
  status record_status DEFAULT 'open',
  due_date date,
  closed_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE audit_team_members (
  audit_id uuid REFERENCES audits(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  role text DEFAULT 'auditor',
  PRIMARY KEY (audit_id, user_id)
);
```

### Incident Reporting

```sql
CREATE TABLE incidents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  incident_number text NOT NULL,
  title text NOT NULL,
  incident_type incident_type NOT NULL,
  description text NOT NULL,
  status record_status DEFAULT 'open',
  severity severity_level,
  location text,
  incident_date timestamptz NOT NULL,
  reported_by uuid REFERENCES profiles(id) NOT NULL,
  reported_date timestamptz DEFAULT now(),
  assigned_to uuid REFERENCES profiles(id),
  people_involved text,
  immediate_action text,
  root_cause text,
  is_recordable boolean DEFAULT false,
  lost_time_days integer DEFAULT 0,
  cost_estimate numeric(12,2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, incident_number)
);

CREATE TABLE investigations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  incident_id uuid REFERENCES incidents(id) ON DELETE CASCADE NOT NULL,
  investigator_id uuid REFERENCES profiles(id) NOT NULL,
  started_date date,
  completed_date date,
  method text,                        -- e.g. '5_whys', 'fishbone', 'fault_tree'
  findings text,
  recommendations text,
  status record_status DEFAULT 'open',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

### Risk Assessment

```sql
CREATE TABLE risk_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  risk_number text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  category text,
  source text,
  status record_status DEFAULT 'open',
  owner_id uuid REFERENCES profiles(id),
  -- Inherent risk
  inherent_likelihood likelihood_level,
  inherent_severity severity_level,
  inherent_risk_score integer,
  -- Residual risk (after controls)
  residual_likelihood likelihood_level,
  residual_severity severity_level,
  residual_risk_score integer,
  controls text,
  treatment_plan text,
  review_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, risk_number)
);
```

### Supplier Management

```sql
CREATE TABLE suppliers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  code text NOT NULL,
  contact_name text,
  contact_email text,
  contact_phone text,
  address text,
  category text,
  status text DEFAULT 'active',        -- 'active' | 'probation' | 'suspended' | 'inactive'
  approved_date date,
  review_date date,
  quality_rating numeric(3,2),
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, code)
);

CREATE TABLE supplier_evaluations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id uuid REFERENCES suppliers(id) ON DELETE CASCADE NOT NULL,
  evaluator_id uuid REFERENCES profiles(id) NOT NULL,
  evaluation_date date NOT NULL,
  quality_score numeric(3,2),
  delivery_score numeric(3,2),
  cost_score numeric(3,2),
  communication_score numeric(3,2),
  overall_score numeric(3,2),
  notes text,
  created_at timestamptz DEFAULT now()
);
```

### Training Management

```sql
CREATE TABLE training_courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  category text,
  duration_hours numeric(5,2),
  is_mandatory boolean DEFAULT false,
  recurrence_months integer,
  applicable_roles user_role[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE training_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid REFERENCES training_courses(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'pending',       -- 'pending' | 'in_progress' | 'completed' | 'expired'
  assigned_date date,
  due_date date,
  completed_date date,
  score numeric(5,2),
  certificate_url text,
  trainer_id uuid REFERENCES profiles(id),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

### Inspections

```sql
CREATE TABLE inspection_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  category text,
  checklist_items jsonb NOT NULL DEFAULT '[]',
  -- checklist_items: [{ id, question, type: 'yes_no'|'rating'|'text'|'photo', required, section }]
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE inspections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  template_id uuid REFERENCES inspection_templates(id),
  inspection_number text NOT NULL,
  title text NOT NULL,
  status record_status DEFAULT 'draft',
  inspector_id uuid REFERENCES profiles(id) NOT NULL,
  location text,
  scheduled_date date,
  completed_date date,
  results jsonb DEFAULT '[]',
  -- results: [{ item_id, answer, notes, photo_urls }]
  score numeric(5,2),
  summary text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, inspection_number)
);
```

### Customer Complaints

```sql
CREATE TABLE complaints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  complaint_number text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  customer_name text,
  customer_email text,
  customer_phone text,
  product_name text,
  lot_number text,
  status record_status DEFAULT 'open',
  priority priority_level DEFAULT 'medium',
  assigned_to uuid REFERENCES profiles(id),
  received_date date DEFAULT CURRENT_DATE,
  due_date date,
  resolved_date date,
  resolution text,
  root_cause text,
  cost_impact numeric(12,2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, complaint_number)
);
```

### Equipment & Calibration

```sql
CREATE TABLE equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  name text NOT NULL,
  asset_code text NOT NULL,
  category text,
  manufacturer text,
  model text,
  serial_number text,
  location text,
  department_id uuid REFERENCES departments(id),
  status text DEFAULT 'active',        -- 'active' | 'maintenance' | 'calibration' | 'retired'
  purchase_date date,
  warranty_expiry date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, asset_code)
);

CREATE TABLE calibrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id uuid REFERENCES equipment(id) ON DELETE CASCADE NOT NULL,
  calibration_number text,
  calibration_date date NOT NULL,
  next_due_date date,
  performed_by uuid REFERENCES profiles(id),
  external_provider text,
  result text,                         -- 'pass' | 'fail' | 'adjusted'
  certificate_url text,
  notes text,
  created_at timestamptz DEFAULT now()
);
```

### Change Management

```sql
CREATE TABLE change_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  change_number text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  change_type change_type NOT NULL,
  reason text NOT NULL,
  status record_status DEFAULT 'draft',
  priority priority_level DEFAULT 'medium',
  requester_id uuid REFERENCES profiles(id) NOT NULL,
  assigned_to uuid REFERENCES profiles(id),
  impact_assessment text,
  risk_assessment text,
  implementation_plan text,
  requested_date date DEFAULT CURRENT_DATE,
  target_date date,
  completed_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(org_id, change_number)
);
```

### Workflow Engine

```sql
CREATE TABLE workflow_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  entity_type text NOT NULL,           -- 'document' | 'nonconformance' | 'change_request' | etc.
  steps jsonb NOT NULL DEFAULT '[]',
  -- steps: [{ order, name, approver_role, approver_id, action_options, sla_hours }]
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE workflow_instances (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id uuid REFERENCES workflow_templates(id),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  current_step integer DEFAULT 0,
  status text DEFAULT 'active',        -- 'active' | 'completed' | 'cancelled'
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE workflow_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  instance_id uuid REFERENCES workflow_instances(id) ON DELETE CASCADE NOT NULL,
  step_number integer NOT NULL,
  action workflow_action NOT NULL,
  performed_by uuid REFERENCES profiles(id) NOT NULL,
  comments text,
  performed_at timestamptz DEFAULT now()
);
```

### Shared / Cross-cutting

```sql
-- Attachments (polymorphic via entity_type + entity_id)
CREATE TABLE attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  file_name text NOT NULL,
  file_path text NOT NULL,
  file_size bigint,
  mime_type text,
  uploaded_by uuid REFERENCES profiles(id) NOT NULL,
  created_at timestamptz DEFAULT now()
);
CREATE INDEX idx_attachments_entity ON attachments(entity_type, entity_id);

-- Comments / Activity log (polymorphic)
CREATE TABLE comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  user_id uuid REFERENCES profiles(id) NOT NULL,
  content text NOT NULL,
  parent_id uuid REFERENCES comments(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
CREATE INDEX idx_comments_entity ON comments(entity_type, entity_id);

-- Activity log
CREATE TABLE activity_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  action text NOT NULL,                -- 'created' | 'updated' | 'status_changed' | 'commented' | etc.
  changes jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);
CREATE INDEX idx_activity_entity ON activity_log(entity_type, entity_id);
CREATE INDEX idx_activity_org ON activity_log(org_id, created_at DESC);

-- Notifications
CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  type text,                           -- 'assignment' | 'approval' | 'reminder' | 'overdue' | 'mention'
  entity_type text,
  entity_id uuid,
  is_read boolean DEFAULT false,
  read_at timestamptz,
  created_at timestamptz DEFAULT now()
);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, created_at DESC);

-- Compliance calendar items
CREATE TABLE compliance_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  title text NOT NULL,
  description text,
  regulation text,
  due_date date NOT NULL,
  recurrence text,                     -- 'none' | 'monthly' | 'quarterly' | 'annually'
  assigned_to uuid REFERENCES profiles(id),
  status text DEFAULT 'pending',       -- 'pending' | 'in_progress' | 'completed' | 'overdue'
  completed_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- KPIs / Metrics
CREATE TABLE kpi_definitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  category text,                       -- 'quality' | 'safety' | 'compliance' | 'supplier'
  unit text,
  target_value numeric,
  warning_threshold numeric,
  critical_threshold numeric,
  calculation_method text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE kpi_values (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kpi_id uuid REFERENCES kpi_definitions(id) ON DELETE CASCADE NOT NULL,
  site_id uuid REFERENCES sites(id),
  period_start date NOT NULL,
  period_end date NOT NULL,
  value numeric NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now()
);
```

### Sequence Number Generator

```sql
-- Auto-incrementing sequence numbers per entity per org
CREATE TABLE sequence_counters (
  org_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  entity_type text NOT NULL,
  prefix text NOT NULL,
  current_value integer DEFAULT 0,
  PRIMARY KEY (org_id, entity_type)
);

-- Function to generate next number: NC-2026-0001, AUD-2026-0001, etc.
CREATE OR REPLACE FUNCTION next_sequence(p_org_id uuid, p_entity text, p_prefix text)
RETURNS text AS $$
DECLARE
  v_next integer;
  v_year text := to_char(now(), 'YYYY');
BEGIN
  INSERT INTO sequence_counters (org_id, entity_type, prefix, current_value)
  VALUES (p_org_id, p_entity, p_prefix, 1)
  ON CONFLICT (org_id, entity_type)
  DO UPDATE SET current_value = sequence_counters.current_value + 1
  RETURNING current_value INTO v_next;
  RETURN p_prefix || '-' || v_year || '-' || lpad(v_next::text, 4, '0');
END;
$$ LANGUAGE plpgsql;
```

---

## Row Level Security (RLS) Policies

Every table must have RLS enabled. The core pattern:

```sql
-- Enable RLS
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Users can only see data from their own organization
CREATE POLICY "org_isolation" ON documents
  FOR ALL USING (
    org_id = (SELECT org_id FROM profiles WHERE id = auth.uid())
  );

-- Site-specific filtering for site_admin role
CREATE POLICY "site_isolation" ON documents
  FOR SELECT USING (
    site_id IS NULL
    OR site_id IN (
      SELECT site_id FROM profiles WHERE id = auth.uid()
    )
    OR (SELECT role FROM profiles WHERE id = auth.uid()) IN ('super_admin', 'org_admin')
  );
```

Apply this pattern to all tables that have `org_id`. Tables without `org_id` (like `workflow_actions`, `audit_team_members`) inherit access through their parent's RLS via joins.

---

## Authentication & Authorization

### Auth Flow

1. Supabase Auth handles sign-up/login (email + password, magic link)
2. On sign-up, a database trigger creates a `profiles` row
3. `middleware.ts` checks session on every request to `/(dashboard)` routes
4. Role is read from `profiles.role` and passed via React Context

### Auth Trigger

```sql
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO profiles (id, org_id, email, full_name, role)
  VALUES (
    NEW.id,
    (NEW.raw_user_meta_data->>'org_id')::uuid,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'operator')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

### Permission Matrix

| Action | super_admin | org_admin | site_admin | quality_manager | ehs_manager | auditor | inspector | operator | viewer |
|---|---|---|---|---|---|---|---|---|---|
| Manage org settings | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Manage users | ✅ | ✅ | site only | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Manage sites | ✅ | ✅ | own site | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Create/edit documents | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Approve documents | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Create NCs | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Manage audits | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Report incidents | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Manage risks | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Conduct inspections | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| View dashboards | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| View reports | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |

---

## Feature Specifications

### Phase 1 — MVP (Build First)

#### 1.1 Authentication & Onboarding

- Sign up with email/password → creates org + first admin user
- Login / logout / password reset
- Invite users via email (org_admin generates invite link with pre-assigned role)
- Profile editing (name, avatar, preferences)
- Organization setup wizard (name, industry, first site)

#### 1.2 Dashboard

- KPI cards: Open NCs, Overdue CAPAs, Upcoming Audits, Incident Rate, Training Compliance %
- Status breakdown charts (NC by status, incidents by type)
- Recent activity feed (real-time via Supabase Realtime)
- My pending approvals widget
- Compliance calendar mini-view (next 30 days)
- Quick-action buttons: Report Incident, Log NC, Start Inspection

#### 1.3 Document Management

- Document list with search, filter (type, status, department), sort
- Create document record → upload file to Supabase Storage
- Version history: upload new version → auto-increments version number
- Approval workflow: draft → pending review → approved / rejected
- Document viewer (PDF inline, download for other types)
- Review date reminders (auto-notification 30 days before review date)
- Tags for categorization

#### 1.4 Non-Conformance Management

- NC list with filters (status, priority, severity, source, assigned to)
- Create NC form: auto-generates NC number, captures description, source, severity
- NC detail page: status timeline, root cause field, containment action
- Link CAPAs to NCs
- Status workflow: open → in_progress → pending_review → closed
- Overdue highlighting and notifications

#### 1.5 CAPA (Corrective & Preventive Actions)

- CAPA list with filters
- Create CAPA linked to NC, audit finding, or complaint
- Assignment + due date tracking
- Verification workflow: action completed → verification required → verified
- Effectiveness check scheduling
- Overdue alerts

#### 1.6 Audit Management

- Audit schedule list (calendar + list view)
- Create audit: type, standard, scope, team, planned dates
- Audit execution: add findings during audit
- Finding management: classify type, assign to, set due date
- Link findings to CAPAs
- Audit summary / conclusion
- Close-out tracking

#### 1.7 Incident Reporting

- Incident list with filters
- Quick-report form (minimal fields for fast capture)
- Full incident form: type, severity, people involved, immediate actions
- Investigation sub-records (method, findings, recommendations)
- Link to CAPAs
- Near-miss vs recordable tracking
- Lost-time day tracking

#### 1.8 Risk Assessment

- Risk register list
- Risk matrix visualization (5×5 likelihood vs severity grid)
- Create risk: inherent scoring → controls → residual scoring
- Treatment plans
- Review scheduling

#### 1.9 Inspections

- Inspection template builder (drag-and-drop checklist items)
- Item types: yes/no, rating (1-5), text, photo capture
- Schedule inspections
- Conduct inspection: fill checklist, attach photos
- Auto-score calculation
- Generate NCs from failed inspection items

#### 1.10 Workflow Engine

- Workflow template builder: define steps, approvers (by role or specific user), SLA
- Attach templates to entity types
- When entity changes status → workflow instance created
- Approver receives notification → approve/reject/request info
- Workflow history and audit trail
- Escalation on SLA breach

#### 1.11 Notifications

- In-app notification center (bell icon, dropdown list)
- Real-time via Supabase Realtime subscriptions
- Email notifications for: assignments, approvals needed, overdue items, mentions
- User preferences: toggle email vs in-app per notification type
- Batch daily digest option

#### 1.12 Settings & User Management

- Organization settings: name, logo, industry, timezone
- Site management: CRUD sites
- User management: invite, edit role, deactivate
- Department management
- Workflow template configuration

### Phase 2 — Extended Features

#### 2.1 Supplier Management
- Supplier registry with status tracking
- Supplier evaluation forms with scoring
- Link supplier NCs and audits
- Performance trend charts

#### 2.2 Training Management
- Course catalog with mandatory flag
- Assign training per role or individual
- Track completion and scores
- Auto-reminders for expiring certifications
- Training compliance dashboard

#### 2.3 Customer Complaints
- Complaint intake form
- Track resolution workflow
- Link to NCs and CAPAs
- Customer communication log
- 8D report generation

#### 2.4 Equipment & Calibration
- Equipment registry
- Calibration scheduling with reminders
- Calibration records and certificates
- Link equipment to inspections and NCs

#### 2.5 Change Management
- Change request form with impact assessment
- Approval workflow
- Implementation tracking
- Link to documents, risks, and CAPAs

#### 2.6 Compliance Calendar
- Calendar view of all regulatory deadlines
- Recurring obligations
- Status tracking (pending, in-progress, completed, overdue)
- Export to external calendars

#### 2.7 Reports & Analytics
- Pre-built report templates: NC summary, audit summary, incident trends, training compliance
- Custom report builder with date range, filters, grouping
- PDF export via @react-pdf/renderer
- CSV/Excel export
- Charts: trends over time, pareto, distribution

### Phase 3 — Advanced / Differentiating

- AI-powered root cause suggestions (analyze past NCs to suggest likely root causes)
- Predictive analytics dashboard (trend-based alerts)
- API-first integrations (ERP, MES connectors)
- Advanced BI with correlation analysis
- Mobile-optimized PWA with offline inspection capability
- Multi-language support (i18n)

---

## UI/UX Requirements

### Layout
- Collapsible sidebar navigation with icons + labels
- Top bar: org name, search, notifications bell, user avatar/menu
- Breadcrumbs on all pages
- Responsive: sidebar collapses to bottom nav on mobile

### Design System
- Use shadcn/ui components throughout
- Tailwind CSS for all custom styling
- Color-coded statuses: green (closed/approved), blue (in_progress), yellow (pending), red (overdue/rejected), gray (draft)
- Priority badges: red (critical), orange (high), yellow (medium), blue (low)
- Consistent card-based layout for list pages
- Detail pages: left panel (main content, forms) + right panel (metadata, activity, attachments)

### Data Tables
- Reusable `<DataTable>` component built on TanStack Table
- Server-side pagination via Supabase `.range()`
- Column sorting
- Faceted filters (status, priority, assigned to, date range)
- Bulk actions (status change, assign, export)
- Row click → navigate to detail page

### Forms
- React Hook Form + Zod schemas for all forms
- Inline validation with error messages
- Auto-save draft capability
- Rich text editor for description fields (Tiptap)
- File upload with drag-and-drop

---

## Supabase Configuration

### Storage Buckets

| Bucket | Purpose | Public |
|---|---|---|
| `documents` | Document versions, SOPs | No |
| `attachments` | File attachments on any entity | No |
| `avatars` | User profile photos | Yes |
| `inspections` | Inspection photos | No |
| `certificates` | Training & calibration certs | No |

### Realtime Subscriptions

Subscribe to these tables for live updates:
- `notifications` — filtered by `user_id = auth.uid()`
- `activity_log` — filtered by `org_id` for dashboard feed
- `workflow_instances` — for live approval status

### Edge Functions

| Function | Trigger | Purpose |
|---|---|---|
| `send-email` | Called from app | Send transactional emails via Resend |
| `scheduled-reminders` | Cron (daily) | Check for overdue items, upcoming deadlines, send reminder emails |
| `calculate-kpis` | Cron (daily) | Aggregate metrics and update kpi_values |

### Database Functions

| Function | Purpose |
|---|---|
| `next_sequence()` | Generate sequential record numbers |
| `handle_new_user()` | Create profile on sign-up |
| `update_updated_at()` | Trigger to auto-set `updated_at` on row update |

```sql
-- Auto-update timestamp trigger (apply to all tables)
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to each table:
CREATE TRIGGER set_updated_at BEFORE UPDATE ON documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
-- (repeat for all tables with updated_at)
```

---

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
RESEND_API_KEY=your_resend_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Build Order (Recommended for Codex)

Follow this sequence. Each step should be a standalone, testable increment.

1. **Project setup** — Initialize Next.js 14 + TypeScript + Tailwind + shadcn/ui. Configure Supabase client libraries. Set up env vars.

2. **Database migrations** — Create all tables, enums, indexes, RLS policies, functions, and triggers in `supabase/migrations/`. Run `supabase db push`.

3. **Auth system** — Login, register, forgot password pages. Middleware for route protection. Profile creation trigger. Auth context provider.

4. **Layout shell** — Dashboard layout with sidebar, topbar, breadcrumbs, mobile nav. Navigation links for all modules. Notification bell placeholder.

5. **User & org management** — Settings pages: org settings, site CRUD, department CRUD, user invite/list/edit/deactivate.

6. **Shared components** — Build reusable: DataTable, FileUploader, StatusBadge, PrioritySelect, CommentThread, ActivityTimeline, AttachmentList.

7. **Document management** — Full CRUD with version control, file upload to Supabase Storage, approval status workflow.

8. **Non-conformance management** — Full CRUD with auto-numbering, status workflow, root cause tracking.

9. **CAPA management** — Full CRUD linked to NCs, verification workflow, effectiveness checks.

10. **Audit management** — Audit CRUD, team management, finding CRUD linked to CAPAs.

11. **Incident reporting** — Full CRUD, investigation sub-records, near-miss tracking.

12. **Risk assessment** — Risk register, risk matrix visualization, scoring.

13. **Inspection system** — Template builder, inspection execution with checklist, photo upload, NC auto-generation.

14. **Workflow engine** — Template builder, instance lifecycle, approval actions, SLA tracking.

15. **Notification system** — In-app notifications with Supabase Realtime, email via Edge Functions, user preferences.

16. **Dashboard** — KPI cards, charts (Recharts), activity feed, pending approvals, compliance mini-calendar.

17. **Compliance calendar** — Calendar view, recurring items, status tracking.

18. **Reports** — Pre-built report templates, PDF generation, CSV export.

19. **Phase 2 modules** — Suppliers, training, complaints, equipment/calibration, change management (in any order).

20. **Seed data** — Create `seed.sql` with demo organization, users, and sample records across all modules.

---

## Coding Conventions

- Use TypeScript strict mode throughout
- All Supabase queries use the generated types from `lib/types/database.ts` (generate via `supabase gen types typescript`)
- Server Components by default; `'use client'` only when interactivity is needed
- Use `createServerClient` in Server Components, `createBrowserClient` in Client Components
- All forms validated with Zod schemas that mirror database constraints
- Error boundaries on each module root page
- Loading skeletons for all data-fetching pages
- Use `next/navigation` for routing (not `next/router`)
- Consistent naming: files use kebab-case, components use PascalCase, hooks use camelCase with `use` prefix
- All database operations go through Supabase client (no raw SQL from frontend)
- Toast notifications for success/error feedback (sonner)
