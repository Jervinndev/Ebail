alter table public.profiles enable row level security;
alter table public.bail_applications enable row level security;
alter table public.surety_applications enable row level security;
alter table public.notary_requests enable row level security;
alter table public.office_consultation_requests enable row level security;
alter table public.uploaded_documents enable row level security;
alter table public.application_trackers enable row level security;
alter table public.schedules enable row level security;
alter table public.payments enable row level security;
alter table public.refund_requests enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;
alter table public.feedback enable row level security;
alter table public.system_settings enable row level security;
alter table public.inquiries enable row level security;

create or replace function public.current_app_role()
returns text language sql stable security definer set search_path=public,pg_temp
as $$ select role::text from public.profiles where id=auth.uid() $$;
create or replace function public.is_staff_or_admin()
returns boolean language sql stable security definer set search_path=public,pg_temp
as $$ select public.current_app_role() in ('staff','admin') $$;
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path=public,pg_temp
as $$ select public.current_app_role()='admin' $$;

create or replace function public.protect_application_fields() returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
  if public.current_app_role()='client' then
    if new.status is distinct from old.status then raise exception 'clients cannot change status'; end if;
    if new.fee_amount is distinct from old.fee_amount then raise exception 'clients cannot change fees'; end if;
  end if;
  return new;
end $$;

create or replace function public.protect_profile_fields() returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
  if public.current_app_role()='client' then
    if new.role is distinct from old.role then raise exception 'clients cannot change role'; end if;
    if new.status is distinct from old.status then raise exception 'clients cannot change status'; end if;
  end if;
  return new;
end $$;

create or replace function public.protect_payment_fields() returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
  if public.current_app_role()='client' then
    if new.amount is distinct from old.amount then raise exception 'clients cannot change payment amount'; end if;
    if new.status is distinct from old.status then raise exception 'clients cannot change payment status'; end if;
    if new.provider_reference is distinct from old.provider_reference or new.receipt_reference is distinct from old.receipt_reference
      or new.verified_by is distinct from old.verified_by or new.verified_at is distinct from old.verified_at
    then raise exception 'clients cannot change payment fields'; end if;
  end if;
  return new;
end $$;

drop trigger if exists protect_profile_fields on public.profiles;
create trigger protect_profile_fields before update on public.profiles for each row execute function public.protect_profile_fields();
drop trigger if exists protect_bail_fields on public.bail_applications;
create trigger protect_bail_fields before update on public.bail_applications for each row execute function public.protect_application_fields();
drop trigger if exists protect_surety_fields on public.surety_applications;
create trigger protect_surety_fields before update on public.surety_applications for each row execute function public.protect_application_fields();
drop trigger if exists protect_notary_fields on public.notary_requests;
create trigger protect_notary_fields before update on public.notary_requests for each row execute function public.protect_application_fields();
drop trigger if exists protect_consultation_fields on public.office_consultation_requests;
create trigger protect_consultation_fields before update on public.office_consultation_requests for each row execute function public.protect_application_fields();
drop trigger if exists protect_payment_fields on public.payments;
create trigger protect_payment_fields before update on public.payments for each row execute function public.protect_payment_fields();

create policy "profiles own read" on public.profiles for select to authenticated
  using (id=auth.uid() or public.is_staff_or_admin());
create policy "profiles own update" on public.profiles for update to authenticated
  using (id=auth.uid() or public.is_admin()) with check (id=auth.uid() or public.is_admin());

create policy "bail own create" on public.bail_applications for insert to authenticated
  with check (client_id=auth.uid() and public.current_app_role()='client');
create policy "bail read" on public.bail_applications for select to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin());
create policy "bail update" on public.bail_applications for update to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin()) with check (client_id=auth.uid() or public.is_staff_or_admin());
create policy "bail admin delete" on public.bail_applications for delete to authenticated using(public.is_admin());

create policy "surety own create" on public.surety_applications for insert to authenticated
  with check (client_id=auth.uid() and public.current_app_role()='client');
create policy "surety read" on public.surety_applications for select to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin());
create policy "surety update" on public.surety_applications for update to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin()) with check (client_id=auth.uid() or public.is_staff_or_admin());
create policy "surety admin delete" on public.surety_applications for delete to authenticated using(public.is_admin());

create policy "notary own create" on public.notary_requests for insert to authenticated
  with check (client_id=auth.uid() and public.current_app_role()='client');
create policy "notary read" on public.notary_requests for select to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin());
create policy "notary update" on public.notary_requests for update to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin()) with check (client_id=auth.uid() or public.is_staff_or_admin());
create policy "notary admin delete" on public.notary_requests for delete to authenticated using(public.is_admin());

create policy "consult own create" on public.office_consultation_requests for insert to authenticated
  with check (client_id=auth.uid() and public.current_app_role()='client');
create policy "consult read" on public.office_consultation_requests for select to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin());
create policy "consult update" on public.office_consultation_requests for update to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin()) with check (client_id=auth.uid() or public.is_staff_or_admin());
create policy "consult admin delete" on public.office_consultation_requests for delete to authenticated using(public.is_admin());

create policy "documents own create" on public.uploaded_documents for insert to authenticated
  with check (client_id=auth.uid());
create policy "documents read" on public.uploaded_documents for select to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin());
create policy "documents update" on public.uploaded_documents for update to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin()) with check (client_id=auth.uid() or public.is_staff_or_admin());

create policy "trackers read" on public.application_trackers for select to authenticated
  using (client_id=auth.uid() or public.is_staff_or_admin());
create policy "trackers staff write" on public.application_trackers for insert to authenticated with check(public.is_staff_or_admin());
create policy "trackers staff update" on public.application_trackers for update to authenticated
  using(public.is_staff_or_admin()) with check(public.is_staff_or_admin());

create policy "schedules read" on public.schedules for select to authenticated
  using(client_id=auth.uid() or assigned_staff_id=auth.uid() or public.is_staff_or_admin());
create policy "schedules staff write" on public.schedules for insert to authenticated with check(public.is_staff_or_admin());
create policy "schedules staff update" on public.schedules for update to authenticated
  using(public.is_staff_or_admin()) with check(public.is_staff_or_admin());

create policy "payments read" on public.payments for select to authenticated
  using(client_id=auth.uid() or public.is_staff_or_admin());
create policy "payments client create" on public.payments for insert to authenticated
  with check(client_id=auth.uid() and status='pending');
create policy "payments staff update" on public.payments for update to authenticated
  using(public.is_staff_or_admin()) with check(public.is_staff_or_admin());

create policy "refunds read" on public.refund_requests for select to authenticated
  using(client_id=auth.uid() or public.is_staff_or_admin());
create policy "refunds own create" on public.refund_requests for insert to authenticated with check(client_id=auth.uid());
create policy "refunds staff update" on public.refund_requests for update to authenticated
  using(public.is_staff_or_admin()) with check(public.is_staff_or_admin());

create policy "notifications own" on public.notifications for select to authenticated using(recipient_id=auth.uid());
create policy "notifications staff create" on public.notifications for insert to authenticated with check(public.is_staff_or_admin());
create policy "notifications own update" on public.notifications for update to authenticated
  using(recipient_id=auth.uid()) with check(recipient_id=auth.uid());

create policy "audit staff read" on public.audit_logs for select to authenticated using(public.is_staff_or_admin());
create policy "audit staff insert" on public.audit_logs for insert to authenticated with check(public.is_staff_or_admin());

create policy "feedback read" on public.feedback for select to authenticated
  using(client_id=auth.uid() or public.is_staff_or_admin());
create policy "feedback own create" on public.feedback for insert to authenticated with check(client_id=auth.uid());
create policy "feedback staff update" on public.feedback for update to authenticated
  using(public.is_staff_or_admin()) with check(public.is_staff_or_admin());

create policy "settings read" on public.system_settings for select to authenticated using(true);
create policy "settings admin write" on public.system_settings for insert to authenticated with check(public.is_admin());
create policy "settings admin update" on public.system_settings for update to authenticated
  using(public.is_admin()) with check(public.is_admin());

create policy "inquiries public create" on public.inquiries for insert to anon, authenticated with check(true);
create policy "inquiries staff read" on public.inquiries for select to authenticated using(public.is_staff_or_admin());
create policy "inquiries staff update" on public.inquiries for update to authenticated
  using(public.is_staff_or_admin()) with check(public.is_staff_or_admin());

grant usage on schema public to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.bail_applications to authenticated;
grant select, insert, update, delete on public.surety_applications to authenticated;
grant select, insert, update, delete on public.notary_requests to authenticated;
grant select, insert, update, delete on public.office_consultation_requests to authenticated;
grant select, insert, update on public.uploaded_documents to authenticated;
grant select, insert, update on public.application_trackers to authenticated;
grant select, insert, update on public.schedules to authenticated;
grant select, insert, update on public.payments to authenticated;
grant select, insert, update on public.refund_requests to authenticated;
grant select, insert, update on public.notifications to authenticated;
grant select, insert on public.audit_logs to authenticated;
grant select, insert, update on public.feedback to authenticated;
grant select, insert, update on public.system_settings to authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select, update on public.inquiries to authenticated;

revoke update, delete on public.audit_logs from authenticated;

create or replace function public.prevent_audit_log_changes()
returns trigger language plpgsql as $$
begin raise exception 'audit logs are append-only'; end $$;

drop trigger if exists audit_logs_no_update on public.audit_logs;
create trigger audit_logs_no_update before update or delete on public.audit_logs
  for each row execute function public.prevent_audit_log_changes();
