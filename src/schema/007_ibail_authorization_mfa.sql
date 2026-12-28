create or replace function public.authorization_allowed()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and status = 'active'
      and (
        role = 'client'
        or (
          role in ('staff', 'admin')
          and coalesce(auth.jwt()->>'aal', '') = 'aal2'
        )
      )
  )
$$;

create or replace function public.require_active_mfa()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$ select public.authorization_allowed() $$;

do $$
declare t text;
begin
  foreach t in array array[
    'profiles','bail_applications','surety_applications','notary_requests',
    'office_consultation_requests','uploaded_documents','application_trackers',
    'schedules','payments','refund_requests','notifications','audit_logs',
    'feedback','system_settings','inquiries'
  ]
  loop
    execute format(
      'drop policy if exists "ibail authorization gate" on public.%I',
      t
    );
    execute format(
      'create policy "ibail authorization gate" on public.%I as restrictive to authenticated using (public.authorization_allowed())',
      t
    );
  end loop;
end $$;

drop policy if exists "ibail storage authorization gate" on storage.objects;
create policy "ibail storage authorization gate" on storage.objects
as restrictive to authenticated
using (public.authorization_allowed());

drop policy if exists "ibail storage staff insert" on storage.objects;
