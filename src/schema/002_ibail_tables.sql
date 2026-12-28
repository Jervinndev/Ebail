create extension if not exists pgcrypto;

do $$ begin
  create type public.app_role as enum ('client', 'staff', 'admin');
exception when duplicate_object then null;
end $$;
do $$ begin
  create type public.account_status as enum ('active', 'deactivated');
exception when duplicate_object then null;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, email text, phone text,
  role public.app_role not null default 'client',
  status public.account_status not null default 'active',
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bail_applications (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  status text not null default 'draft', fee_amount numeric(12,2),
  case_details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.surety_applications (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  status text not null default 'draft', fee_amount numeric(12,2),
  case_details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.notary_requests (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  status text not null default 'draft', fee_amount numeric(12,2),
  request_details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.office_consultation_requests (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  status text not null default 'draft', fee_amount numeric(12,2),
  request_details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.uploaded_documents (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  application_type text not null check (application_type in ('bail','surety','notary','consultation')),
  application_id uuid not null, storage_path text not null, document_type text,
  status text not null default 'pending', rejection_reason text,
  uploaded_at timestamptz not null default now()
);
create table if not exists public.application_trackers (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  application_type text not null check (application_type in ('bail','surety','notary','consultation')),
  application_id uuid not null, status text not null, note text,
  created_at timestamptz not null default now()
);
create table if not exists public.schedules (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.profiles(id), assigned_staff_id uuid references public.profiles(id),
  starts_at timestamptz not null, ends_at timestamptz not null,
  status text not null default 'pending', appointment_type text not null, notes text,
  created_at timestamptz not null default now(),
  constraint schedules_time_order check (ends_at > starts_at)
);
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  application_type text not null check (application_type in ('bail','surety','notary','consultation')),
  application_id uuid not null, amount numeric(12,2),
  method text not null check (method in ('paymongo','gcash','cash')),
  status text not null default 'pending', provider_reference text, receipt_reference text, proof_path text,
  verified_by uuid references public.profiles(id), verified_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.refund_requests (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  payment_id uuid not null references public.payments(id), reason text not null,
  status text not null default 'pending', decision_note text,
  reviewed_by uuid references public.profiles(id), created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(), recipient_id uuid not null references public.profiles(id),
  title text not null, body text not null, read_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(), actor_id uuid references public.profiles(id),
  action text not null, entity_type text, entity_id uuid,
  created_at timestamptz not null default now()
);
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.profiles(id),
  rating integer check (rating between 1 and 5), comment text,
  status text not null default 'pending', moderation_note text,
  created_at timestamptz not null default now()
);
create table if not exists public.system_settings (
  key text primary key, value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(), updated_by uuid references public.profiles(id)
);
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(), name text, email text, message text not null,
  status text not null default 'unread', reply text, replied_by uuid references public.profiles(id),
  replied_at timestamptz, created_at timestamptz not null default now()
);

create index if not exists bail_applications_client_idx on public.bail_applications(client_id);
create index if not exists surety_applications_client_idx on public.surety_applications(client_id);
create index if not exists notary_requests_client_idx on public.notary_requests(client_id);
create index if not exists office_consultation_requests_client_idx on public.office_consultation_requests(client_id);
create index if not exists uploaded_documents_client_idx on public.uploaded_documents(client_id);
create index if not exists application_trackers_client_idx on public.application_trackers(client_id);
create index if not exists payments_client_idx on public.payments(client_id);
create index if not exists notifications_recipient_idx on public.notifications(recipient_id);
