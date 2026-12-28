create or replace function public.force_client_application_insert()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if public.current_app_role() = 'client' then
    new.status := 'draft';
    new.fee_amount := null;
  end if;
  return new;
end $$;

drop trigger if exists force_bail_client_insert on public.bail_applications;
create trigger force_bail_client_insert before insert on public.bail_applications
  for each row execute function public.force_client_application_insert();
drop trigger if exists force_surety_client_insert on public.surety_applications;
create trigger force_surety_client_insert before insert on public.surety_applications
  for each row execute function public.force_client_application_insert();
drop trigger if exists force_notary_client_insert on public.notary_requests;
create trigger force_notary_client_insert before insert on public.notary_requests
  for each row execute function public.force_client_application_insert();
drop trigger if exists force_consultation_client_insert on public.office_consultation_requests;
create trigger force_consultation_client_insert before insert on public.office_consultation_requests
  for each row execute function public.force_client_application_insert();

create or replace function public.protect_document_fields()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if public.current_app_role() = 'client' then
    if new.status is distinct from old.status then
      raise exception 'clients cannot change document status';
    end if;
    if new.rejection_reason is distinct from old.rejection_reason then
      raise exception 'clients cannot change document rejection reason';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists protect_document_fields on public.uploaded_documents;
create trigger protect_document_fields before update on public.uploaded_documents
  for each row execute function public.protect_document_fields();
