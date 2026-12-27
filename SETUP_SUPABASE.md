# Supabase Setup

This guide is for account and environment setup. Do not commit keys or service-role secrets.

## 1. Create the project
1. Create a Supabase organization/project for iBail.
2. Record the project reference and region.
3. Under **Project Settings > API**, record the project URL and publishable/anon key. Keep the service-role key only in a trusted setup environment.
4. Never place the service-role key in Vue, `VITE_*` variables, Git, or browser-accessible code/functions.

## 2. Configure environment variables
Create a project-root `.env.local` later:

```text
VITE_SUPABASE_URL=https://PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Confirm the installed Supabase JavaScript client and dashboard key format before choosing the key name. `VITE_SUPABASE_PUBLISHABLE_KEY` may replace `VITE_SUPABASE_ANON_KEY` for publishable-key clients. Ensure `.env.local` is ignored by Git and never add the service-role key.

## 3. Authentication
1. Enable Email/Password in Supabase Auth.
2. Configure email verification and password reset.
3. Set allowed Site URL and redirect URLs for local and production.
4. Add strong password requirements in UI and Auth configuration.
5. Enable a supported CAPTCHA and server-side rate limits.
6. Configure secure session/refresh-token policies.
7. Require MFA for Admin/Staff and require AAL2 for protected operations.
8. Enforce MFA server-side; frontend checks are not authorization.
9. Ensure deactivated users lose access through server-side claims/policies/session checks.

Example hosts:

```text
Local: http://localhost:5173
Production: https://your-production-domain
```

Add each exact verification/password-reset redirect URL.

## 4. Database
Create:

`profiles`, `bail_applications`, `surety_applications`, `notary_requests`, `uploaded_documents`, `application_trackers`, `schedules`, `payments`, `refund_requests`, `notifications`, `audit_logs`, `feedback`, `system_settings`, and `inquiries`.

Do not duplicate Supabase Auth identity/password fields. Link records to `auth.users.id`, typically by `profiles.id`.

For every table:
1. Enable RLS.
2. Grant only required operations.
3. Default to deny.
4. Scope reads/writes to identity and role.
5. Keep role/status/fee/payment changes out of client-writable paths.
6. Make audit-log inserts append-only and reject updates/deletes.

Suggested profile role model:

```sql
create type public.app_role as enum ('client', 'staff', 'admin');

alter table public.profiles enable row level security;

create policy "Users read own profile"
on public.profiles for select
to authenticated
using (id = auth.uid());
```

Role changes and deactivation must use an authorized audited server/Edge Function and verify caller role/MFA. Add workflow policies after the schema is approved in Step 2.

## 5. Storage
Create private buckets, for example:

- `application-documents`
- `payment-proofs`
- `refund-proofs`

For each:
1. Disable public access.
2. Enable object RLS.
3. Limit MIME types and maximum size.
4. Store ownership/application references in paths/metadata.
5. Issue signed URLs only after authorization.
6. Restrict CORS to deployed origins.
7. Avoid secrets/personal data in names and logs.

## 6. Edge Functions
Later additions will include:

- privileged role/account changes
- fee/system-setting updates
- PayMongo checkout creation
- verified webhook processing
- inquiry replies
- backup/export operations

Store provider secrets in Supabase Function secrets, not Git or `.env.local`.

## 7. First admin
1. Create the first person in Supabase Auth by dashboard or approved registration flow.
2. Create/link their `profiles` row.
3. Assign `admin` using an authorized audited bootstrap process or SQL-admin operation.
4. Require email verification.
5. Require MFA enrollment and AAL2.
6. Verify deactivation and self-demotion protections.
7. Remove/disable temporary bootstrap access.

Do not pre-create a password in SQL or Git.

## 8. Validation checklist
- [ ] Browser-safe URL/key work locally.
- [ ] No service-role key appears in browser code or Git.
- [ ] Verification/reset redirects work.
- [ ] Anonymous users cannot read or modify protected tables/buckets.
- [ ] Client cannot change role/status/fees/payment fields.
- [ ] Staff/admin policies are least privilege.
- [ ] Admin/Staff MFA is enforced server-side.
- [ ] Deactivated users are denied.
- [ ] Private files require signed URLs.