create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'paymongo',
  event_id text not null,
  event_type text,
  processed_at timestamptz not null default now(),
  unique(provider, event_id)
);

alter table public.payment_events enable row level security;

create or replace function public.protect_payment_fields()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if public.current_app_role() = 'client' then
    if new.amount is distinct from old.amount
      or new.status is distinct from old.status
      or new.provider_reference is distinct from old.provider_reference
      or new.receipt_reference is distinct from old.receipt_reference
      or new.verified_by is distinct from old.verified_by
      or new.verified_at is distinct from old.verified_at then
      raise exception 'clients cannot change payment fields';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists protect_payment_fields on public.payments;
create trigger protect_payment_fields before update on public.payments
  for each row execute function public.protect_payment_fields();

create or replace function public.force_client_payment_insert()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if public.current_app_role() = 'client' then
    new.status := 'pending';
    new.verified_by := null;
    new.verified_at := null;
  end if;
  return new;
end $$;

drop trigger if exists force_client_payment_insert on public.payments;
create trigger force_client_payment_insert before insert on public.payments
  for each row execute function public.force_client_payment_insert();
