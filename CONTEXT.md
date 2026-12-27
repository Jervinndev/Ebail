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
- [ ] Step 2: database and RLS
- [ ] Step 3: authentication
- [ ] Step 4: authorization
- [ ] Step 5: email
- [ ] Step 6: applications, documents, and tracking
- [ ] Step 7: appointments
- [ ] Step 8: payments
- [ ] Step 9: dashboards and remaining menus
- [ ] Step 10: security and functionality testing