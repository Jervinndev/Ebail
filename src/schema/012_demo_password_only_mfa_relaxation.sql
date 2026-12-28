-- DEMO ONLY / TEMPORARY: removes the server-side AAL2 restrictive gate added
-- by 007_ibail_authorization_mfa.sql. Existing permissive role/status RLS
-- policies remain active. Do not use in production.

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
    execute format('drop policy if exists "ibail authorization gate" on public.%I', t);
  end loop;
end $$;

drop policy if exists "ibail storage authorization gate" on storage.objects;
