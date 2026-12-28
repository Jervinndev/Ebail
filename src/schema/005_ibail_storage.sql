insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values
 ('application-documents','application-documents',false,20971520,array['application/pdf','image/jpeg','image/png']),
 ('payment-proofs','payment-proofs',false,10485760,array['application/pdf','image/jpeg','image/png']),
 ('refund-proofs','refund-proofs',false,10485760,array['application/pdf','image/jpeg','image/png'])
on conflict (id) do update set public=false;

create policy "ibail documents own insert" on storage.objects for insert to authenticated
  with check(bucket_id='application-documents' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "ibail documents read" on storage.objects for select to authenticated
  using(bucket_id='application-documents'
    and ((storage.foldername(name))[1]=auth.uid()::text or public.is_staff_or_admin()));
create policy "ibail documents staff delete" on storage.objects for delete to authenticated
  using(bucket_id='application-documents' and public.is_staff_or_admin());

create policy "ibail payment proofs own insert" on storage.objects for insert to authenticated
  with check(bucket_id='payment-proofs' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "ibail payment proofs read" on storage.objects for select to authenticated
  using(bucket_id='payment-proofs'
    and ((storage.foldername(name))[1]=auth.uid()::text or public.is_staff_or_admin()));

create policy "ibail refund proofs own insert" on storage.objects for insert to authenticated
  with check(bucket_id='refund-proofs' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "ibail refund proofs read" on storage.objects for select to authenticated
  using(bucket_id='refund-proofs'
    and ((storage.foldername(name))[1]=auth.uid()::text or public.is_staff_or_admin()));
