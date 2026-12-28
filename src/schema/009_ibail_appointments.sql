create or replace function public.protect_schedule_fields()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if public.current_app_role() = 'client' then
    if new.status is distinct from old.status
      or new.assigned_staff_id is distinct from old.assigned_staff_id
      or new.starts_at is distinct from old.starts_at
      or new.ends_at is distinct from old.ends_at then
      raise exception 'clients cannot change appointment schedule fields';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists protect_schedule_fields on public.schedules;
create trigger protect_schedule_fields before update on public.schedules
  for each row execute function public.protect_schedule_fields();

create or replace function public.force_client_schedule_insert()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if public.current_app_role() = 'client' then
    new.status := 'pending';
    new.assigned_staff_id := null;
  end if;
  return new;
end $$;

drop trigger if exists force_client_schedule_insert on public.schedules;
create trigger force_client_schedule_insert before insert on public.schedules
  for each row execute function public.force_client_schedule_insert();
