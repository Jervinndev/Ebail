# iBail Project Context

## Project summary
iBail is a role-based web portal for Betchay Insurance Services for bail-bond, surety-bond, notary, and office-consultation services. The planned stack is Vue 3, Vite, JavaScript, Tailwind CSS, Supabase (Auth, PostgreSQL, Storage, and Edge Functions), and PayMongo.

## Thesis/documentation review
- The thesis PDF is inconsistent: several sections describe Vue.js/Vite/Tailwind/Supabase/PostgreSQL/Edge Functions, while later architecture sections describe HTML/CSS/Bootstrap, PHP, MySQL, and PHP password handling.
- This project follows the explicitly supplied stack above. Supabase Auth owns passwords; do not implement PHP/MySQL password storage or add PHP/Bootstrap.
- The thesis PDF is present in the project root as `iBail Portal thesis.pdf`.
- The project root README and PDF conflict in places with the explicit requested stack.

## Strict working rules
- Preserve the existing folder structure. Only add files; never move, rename, delete, or restructure existing project folders or files.
- Use Vue.js, Vite, JavaScript, and Tailwind CSS only. Do not add custom CSS or an additional UI framework.
- Reuse existing colors, header, sidebar, footer, layouts, views, data files, routes, and `src/i18n.js`.
- Supabase Auth manages passwords. Never store passwords in application tables or Git.
- Keep secret keys only in Edge Functions or server environments. Public keys/configuration may be exposed only where the relevant provider requires it.
- RLS and deny-by-default policies apply to every table and bucket. Authorization must also be enforced server-side.
- Users cannot change their own role/status/fees/payment fields or other privileged fields.
- MFA is required for Admin and Staff and must be enforced server-side.
- Private files use signed URLs and least-privilege access.
- Audit logs are append-only and must not contain personal data.
- Implement data minimization, consent/privacy notice, and RA 10173 practices.
- No automatic approval or legal eligibility decisions.

## Existing structure
- `src/App.vue`
- `src/main.js`
- `src/style.css`
- `src/i18n.js`
- `src/router/index.js`
- `src/components/`
- `src/views/`
- `src/data/`
- `src/assets/`
- Existing directories: `src/schema/`, `src/services/`, `src/store/`, and `src/supabase/`

Reuse the existing public header, footer, i18n, route pattern, and public feature views rather than duplicating them.

## Planned features
### Public
Home, Services, About Us, FAQ, Contact Us/inquiry form, Login, and Register.

### Client
Dashboard; new bail, surety, notary, and office-consultation applications; application list and progress; document upload; appointments; payments and receipts; refund request; notifications; feedback; profile; and support.

### Staff
Dashboard; application review; document and payment verification; lawyer-availability-based appointment assignment/rescheduling; client records; and notifications.

### Admin
All staff functions plus analytics, collections, refund approval, client/staff account administration, inquiry email replies, feedback moderation, audit logs, settings, 30-day backup retention, and reports.

## Planned database
`profiles`, `bail_applications`, `surety_applications`, `notary_requests`, `uploaded_documents`, `application_trackers`, `schedules`, `payments`, `refund_requests`, `notifications`, `audit_logs`, `feedback`, `system_settings`, and `inquiries`. Passwords remain exclusively in Supabase Auth.

## Payment and email scope
- PayMongo Checkout amounts are calculated server-side; paid status changes only after verified webhook processing and duplicate-event handling.
- GCash reference plus proof upload and cash over the counter require staff verification.
- Email covers verification, password reset, application received, status changes, rejected documents, appointments, payments, refund decisions, and inquiry replies.

## Step 1 file plan
- Update `CONTEXT.md`.
- Update `SETUP_SUPABASE.md`.
- Add `SETUP_EMAIL.md`.
- Add `SETUPPAYMENTSMETHOD.md`.

No application files are changed in Step 1.

## Progress
- [x] Project and thesis/documentation inspection
- [x] Step 1: guides and file plan
- [ ] Step 2: database and RLS (migrations added; awaiting user run/validation)
- [ ] Step 3: authentication (implementation added; awaiting test)
- [ ] Step 4: authorization (implementation added; awaiting test)
- [ ] Step 4: authorization
- [ ] Step 5: email
- [ ] Step 6: applications, documents, and tracking
- [ ] Step 7: appointments
- [ ] Step 8: payments
- [ ] Step 9: dashboards and remaining menus
- [ ] Step 10: security and functionality testing

## Step 3 authentication

Authentication is implemented in the existing [login.vue](/C:/Users/Jervin/EBAIL/src/views/auth/login.vue),
[adminlogin.vue](/C:/Users/Jervin/EBAIL/src/views/auth/adminlogin.vue), and
[register.vue](/C:/Users/Jervin/EBAIL/src/views/auth/register.vue), plus new forgot/reset views.
Registration creates normal Supabase Auth users; profiles retain the default `client` role and must not
accept a role supplied by registration metadata.

Configure a local `.env.local` from `.env.example` using only the browser-safe Supabase URL and publishable/anon
key. Never add the service-role key to frontend environment variables or Git.

In Supabase Auth, allow the site and redirect URLs:

- Local: `http://localhost:5173/login`
- Local reset: `http://localhost:5173/reset-password`
- Production equivalents

Run migration `006_ibail_profile_auth_metadata.sql` after `002`-`005` so new profiles copy allowed name/phone
metadata. It replaces the profile trigger function only; the existing trigger continues to call it.

No migrations or authentication calls were run against Supabase.

### Test

1. Copy `.env.example` to `.env.local`, enter the project URL and publishable/anon key, then run `npm run dev`.
2. Register a client, confirm Supabase sends verification email, open the link, and verify the profile appears
  with `client` role and `active` status.
3. Try login before verification and expect a verification-required result where configured.
4. Login on `/login` with the verified client and confirm success; logout and confirm session is ended.
5. Use `/forgot-password`, request reset, open the email link, set a new password on `/reset-password`, then
  login with the new password.
6. On `/admin/login`, confirm a client cannot enter and an authorized admin account can enter.
7. Confirm browser code/network traffic contains no service-role key.

Stop: awaiting Step 3 test results before Step 4.

## Step 2 database and RLS

The following additive SQL migrations were added under `src/supabase/migrations/`:

- `002_ibail_tables.sql`: tables, constraints, indexes, and office consultation table.
- `003_ibail_profile_trigger.sql`: profile trigger and updated-at trigger.
- `004_ibail_rls.sql`: RLS, role helpers, privileged-field triggers, policies, grants, and append-only audit trigger.
- `005_ibail_storage.sql`: private buckets and Storage object policies.

`001_ibail_tables.sql` was already present as a zero-byte file and was not overwritten. Execute the empty placeholder only if you use a migration runner that requires every numbered file (it is safe as-is), then run `002` through `005` in numeric order. New migrations use `CREATE TABLE IF NOT EXISTS` and additive objects, but existing tables/data should still be reviewed before execution.

Run order:

1. `src/supabase/migrations/001_ibail_tables.sql` only if/when desired; it is empty.
2. `002_ibail_tables.sql`
3. `003_ibail_profile_trigger.sql`
4. `004_ibail_rls.sql`
5. `005_ibail_storage.sql`

No migrations were run against Supabase.

### Cross-client read/update test

Create two test users (Client A and Client B), confirm their profiles exist, and create one bail application owned by Client B. Then, using the Supabase client signed in as Client A, run:

```text
select * from public.bail_applications where client_id = '<client-b-profile-id>';
update public.bail_applications
set case_details = '{"test":"unauthorized"}'::jsonb
where client_id = '<client-b-profile-id>';
```

Expected: the select returns no rows and the update affects 0 rows. RLS should prevent both. For SQL Editor/JWT impersonation, substitute real IDs and:

```sql
begin;
select set_config('request.jwt.claim.sub', '<client-a-auth-user-id>', true);
set local role authenticated;
select * from public.bail_applications
where client_id = '<client-b-profile-id>';
update public.bail_applications
set case_details = '{"test":"unauthorized"}'::jsonb
where client_id = '<client-b-profile-id>';
rollback;
```

Privileged-field test while signed in as a client:

```text
update public.bail_applications set status = 'approved' where client_id = auth.uid();
update public.bail_applications set fee_amount = 0 where client_id = auth.uid();
update public.profiles set role = 'admin' where id = auth.uid();
update public.payments set status = 'paid', amount = 0 where client_id = auth.uid();
```

Expected: privileged-field triggers reject or block these operations.

### Storage test

Signed in as Client A, attempt to read an object under Client B's first path segment and upload under a path not beginning with Client A's auth UID. Expected: access denied. Client A should upload/read only `<uid>/<file>` paths and staff/admin should have authorized access.

The thesis PDF is ignored via `.gitignore`.

## Step 4 authorization

Added role landing routes `/client`, `/staff`, `/admin`, and `/mfa`. Router guards require authentication,
active profile status, matching role, and AAL2 for Staff/Admin. A user typing another role's URL is redirected
to its own role route; it does not receive the other role's view. Admin/Staff idle for 15 minutes signs out.

Migration [007_ibail_authorization_mfa.sql](/C:/Users/Jervin/EBAIL/src/supabase/migrations/007_ibail_authorization_mfa.sql)
adds:

- an inactive-user and MFA-AAL2 server-side authorization gate
- restrictive RLS policies for every application table and Storage objects
- Staff/Admin RLS access only at AAL2

Supabase MFA must be enabled and Staff/Admin users must enroll verified TOTP factors. The browser MFA view
challenges and verifies a factor; this is user interface for MFA plus server-side JWT AAL enforcement.

### Test

1. Run `007_ibail_authorization_mfa.sql` after migrations `002`-`006`.
2. Create/assign active test Client, Staff, and Admin profiles.
3. Enroll and verify MFA for Staff/Admin in Supabase; sign in without MFA and confirm redirect to `/mfa`,
   successful TOTP verification, then the correct role route.
4. As each role, type `/client`, `/staff`, or `/admin`. Each wrong role should redirect to its own role route.
5. Set a test user `status='deactivated'` and confirm API/RLS calls and route access fail or sign out.
6. Leave an Admin/Staff session idle for 15 minutes and confirm it signs out.
7. Use an AAL1 Staff/Admin JWT/API call and confirm protected RLS calls are denied; with AAL2 they are allowed
   according to existing policies.
8. Confirm MFA cannot be treated as complete by UI-only checks: direct API calls must fail at AAL1.

No migration or Supabase call was executed for Step 4.

## Reorganization

- Role layouts added under `src/components/layout/`: `AdminLayout.vue`, `StaffLayout.vue`, and `ClientLayout.vue`.
- Existing `Sidebar.vue` now accepts a role and is rendered by each role layout.
- `/admin`, `/staff`, and `/client` are layout parents with dashboard children.
- Role dashboards moved to:
  - `src/views/admin/dashboard.vue`
  - `src/views/staff/dashboard.vue`
  - `src/views/client/dashboard.vue`
- Supabase browser/helper modules moved to `src/supabase/supabase.js` and `src/supabase/auth.js`; imports were updated.
- SQL is canonical under `src/schema/`, numbered `001` through `007`; the migrations folders and duplicate SQL were removed.
- No SQL file content was edited or merged, and no Supabase command was run.

### Reorganization test

1. Run `npm run build`.
2. Start the app and sign in as Client, Staff, and Admin.
3. Confirm `/client`, `/staff`, and `/admin` render their layouts and dashboards.
4. Confirm wrong-role URLs still redirect to the authenticated role route.
5. Confirm MFA and inactive-user guards still behave as in Step 4.
6. Confirm no imports reference `src/services/`.
7. Confirm SQL remains at `src/schema/001...007`.

Stop: reorganization complete and awaiting test before Step 5.

## Header/footer role shell

Public routes retain the existing header/footer. Parent routes `/admin`, `/staff`, and `/client` set
`hideShell: true`, inherited by their child dashboard routes, so their layouts render without the public header/footer.

## Step 5 email

Added a server-side transactional-email scaffold:

- `supabase/functions/send-notification-email/index.js`
- `supabase/functions/_shared/emailTemplates.js`

The function uses Resend credentials from Supabase Function secrets, verifies the caller's Supabase session,
requires active Staff/Admin role, restricts CORS to `APP_ORIGIN`, and supports application/status/document,
appointment, payment, refund, and inquiry email types. Verification/password-reset are handled by Supabase Auth.

No function was deployed or invoked, and no email secret was added to frontend files or Git.

### Test

1. Run `npm run build`; public routes should show header/footer, while `/admin`, `/staff`, and `/client` should not.
2. Configure and deploy only in Supabase with `RESEND_API_KEY`, `EMAIL_FROM`, and `APP_ORIGIN`.
3. From an authorized Staff/Admin browser/session, call `send-notification-email` with one supported type and verify delivery.
4. Call from a Client or unauthenticated session and confirm 403/401.
5. Call with wrong origin and confirm origin denial.
6. Test Supabase Auth verification and password-reset emails separately.

Stop: shell hiding and Step 5 email scaffold added; awaiting test before Step 6.

## Folder organization

- `src/supabase/supabase.js` is the browser Supabase client.
- API/helper modules live under `src/services/`, including `auth.js`, `applications.js`, `documents.js`, and `tracking.js`.

## Step 6 applications, documents, and tracking

Added client pages:

- `src/views/client/applications.vue`
- `src/views/client/application-new.vue`
- `src/views/client/documents.vue`
- `src/views/client/tracking.vue`

Added staff review page `src/views/staff/applications.vue`, plus role sidebar routes and router children.

Added [008_ibail_step6_protection.sql](/C:/Users/Jervin/EBAIL/src/schema/008_ibail_step6_protection.sql),
which prevents client inserts from setting application status/fees and prevents clients from changing document
status/rejection fields. Existing SQL was not edited or merged.

No migration or Supabase call was executed for Step 6.

### Test

1. Run `npm run build`.
2. Sign in as Client and open `/client/applications/new`; save a draft and submit an application.
3. Confirm only draft status and no client-set fee are stored.
4. Open `/client/applications`, `/client/documents`, and `/client/tracking`.
5. Upload PDF/JPEG/PNG to a private application-documents object and confirm the record appears.
6. Sign in as Staff, open `/staff/applications`, review applications/documents, verify or reject a document.
7. Confirm Client cannot change document status/rejection reason or application status/fees.

Stop: Step 6 added; awaiting test before Step 7.

## Role dashboard design pass

Standardized the Admin, Staff, and Client shells and role pages with Tailwind-only responsive layouts:

- role layouts use a consistent full-height background and content area
- sidebar is responsive, readable, and role-specific
- dashboard, applications, documents, tracking, and staff review pages have consistent page headings,
  hierarchy, cards, empty states, and action areas
- existing project colors are reused (`#081c15`, `#2d6a4f`, `#0c2340`, `#f4f6f3`, and existing slate tones)

No new role feature was added.

## Step 7 appointments

Added client and staff appointment pages and API service:

- `src/views/client/appointments.vue`
- `src/views/staff/appointments.vue`
- `src/services/appointments.js`

Added [009_ibail_appointments.sql](/C:/Users/Jervin/EBAIL/src/schema/009_ibail_appointments.sql),
which forces client requests to pending/unassigned and prevents clients changing schedule fields.
Existing SQL was not edited or merged.

No migration or Supabase call was executed for Step 7.

Test:

1. Run `npm run build`.
2. As Client, open `/client/appointments`, submit a request, and confirm pending/unassigned status.
3. Confirm Client cannot reschedule or assign staff.
4. As Staff, open `/staff/appointments` and reschedule an item.
5. Confirm time ranges remain valid and wrong-role URLs redirect correctly.

Stop: Step 7 added; awaiting test before Step 8.

## Step 9 dashboards and remaining menus

Added role menu routes/pages for:

- Client: refunds, notifications, feedback, profile, support
- Staff: client records, notifications
- Admin: analytics, collections, refund approval, accounts, inquiries, feedback moderation, audit logs,
  settings, backup, reports

The shared [RoleMenuPage.vue](/C:/Users/Jervin/EBAIL/src/views/shared/RoleMenuPage.vue) provides consistent
Tailwind page states and route metadata. Role dashboards now attempt concise live counts from permitted
Supabase tables. No SQL migration was required for Step 9; no SQL or Supabase project operation was run.

Test:

1. Run `npm run build`.
2. Sign in each role and open every sidebar menu item.
3. Confirm wrong-role URLs redirect and MFA/inactive-user guards still apply.
4. Confirm dashboard counts render or fall back safely if RLS denies/records are unavailable.
5. Confirm role layouts remain header/footer-free and mobile sidebar navigation remains usable.

Stop: Step 9 added; awaiting test before Step 10.

## Step 10 security and functionality testing

Added [SECURITY_TESTING.md](/C:/Users/Jervin/EBAIL/SECURITY_TESTING.md), containing:

- authentication, authorization/RLS, storage, payment, email/function, workflow, UI, privacy, and operations tests
- pass-rate formula targeting 95%
- evidence log template

Added [security-check.mjs](/C:/Users/Jervin/EBAIL/scripts/security-check.mjs), available as
`npm run security:check`. It performs a local source scan for likely secret/service-role patterns and is not a
replacement for Supabase RLS/API or live provider testing.

No Supabase project, deployment, Edge Function, or SQL was executed.

Test/acceptance:

1. Run `npm run security:check`.
2. Run `npm run build`.
3. Execute the Step 10 checklist against test accounts/data and record evidence.
4. Calculate pass rate; target 95% applicable tests passing.
5. Resolve failed security cases before live release.

Stop: Step 10 test plan/check added; awaiting test execution and evidence.

## Reload shell and sidebar improvements

- Public header/footer rendering now waits for router readiness and checks matched route metadata, preventing
  public shell FOUC/leftover header/footer when role routes reload.
- Role sidebar menu entries use Lucide icons with labels, using existing `@lucide/vue` package and project colors.

## Application and dashboard visual improvements

- Added reusable modal components under `src/components/modal/`:
  - `BaseModal.vue`
  - `ConfirmModal.vue`
- Redesigned `/client/applications/new` with service cards, 3-step progress, draft feedback, review state,
  and submit confirmation modal.
- Added profile/account identity treatments and more varied, active-looking summary cards to role dashboards.
- Direction references the clean, structured visual rhythm of the supplied Taskflow page while retaining iBail
  colors, components, and portal structure.

## Auth password visibility and admin login

- Client login, registration, reset-password, and Admin login password fields include show/hide controls.
- `/admin/login` is shell-free and uses a distinct secure-admin visual treatment from the Client login.
- Admin/Staff/Client dashboards received additional card/profile hierarchy improvements.

## Temporary password-only demo mode

Set `VITE_DEMO_SKIP_MFA=true` only for a local/password-only demo. This skips Admin/Staff MFA checks in the
frontend. The default `false` keeps MFA enforced.

Run [012_demo_password_only_mfa_relaxation.sql](/C:/Users/Jervin/EBAIL/src/schema/012_demo_password_only_mfa_relaxation.sql)
only for the temporary demo to remove the server-side AAL2 restrictive gate added by migration `007`.
Existing role/status permissive RLS policies remain active. This weakens security and must not be used in
production. No migration was run.

## Admin login profile/MFA diagnosis

Migration [011_ibail_profiles_pre_mfa.sql](/C:/Users/Jervin/EBAIL/src/schema/011_ibail_profiles_pre_mfa.sql)
removes only the restrictive MFA gate from `profiles`, allowing AAL1 users to read their profile role/status
and be redirected to MFA. Existing profile permissive RLS policies remain active. This migration has not been run.

## Step 8 payments

Added:

- [010_ibail_payments.sql](/C:/Users/Jervin/EBAIL/src/schema/010_ibail_payments.sql)
- `supabase/functions/paymongo-checkout/index.ts`
- `supabase/functions/paymongo-webhook/index.ts`
- Client [payments page](/C:/Users/Jervin/EBAIL/src/views/client/payments.vue)
- Staff [payment verification page](/C:/Users/Jervin/EBAIL/src/views/staff/payments.vue)
- [payments.js](/C:/Users/Jervin/EBAIL/src/services/payments.js)

PayMongo checkout and fee derivation are server-side. The webhook verifies a signed payload and deduplicates
provider event IDs before marking verified payment states. GCash/cash remain staff-verified manual flows.
No payment secret or live key is in frontend code.

No migration, deployment, or Supabase call was executed for Step 8.

Test:

1. Run `010_ibail_payments.sql` and configure approved `system_settings` key `paymongo_fees`.
2. Configure PayMongo test secrets and deploy functions only if authorized.
3. Client submits GCash/cash and confirm staff-only verification.
4. Client cannot set amount/status/provider/receipt fields.
5. PayMongo success/failure/cancel flows, signed webhook, and duplicate-event replay.

Stop: Step 8 added; awaiting test before Step 9.