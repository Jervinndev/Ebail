-- Allow an authenticated user to read/update through the existing profiles
-- policies before MFA elevation. Privileged tables remain protected by
-- 007_ibail_authorization_mfa.sql.
drop policy if exists "ibail authorization gate" on public.profiles;
