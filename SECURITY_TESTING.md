# iBail Step 10: Security and Functionality Testing

Target: 95% pass rate (95 of 100 test cases). Record environment, date, tester, and evidence for each run.

## Pass-rate formula

```text
Pass rate = Passed test cases / Applicable test cases * 100
```

Do not count not-applicable cases or claim 95% until evidence is recorded.

## 1. Authentication

- [ ] Register creates only a Client profile.
- [ ] Email verification is required where configured.
- [ ] Login/logout works.
- [ ] Forgot-password email and reset flow work.
- [ ] Inactive account cannot sign in or access data.
- [ ] Admin/Staff MFA enrollment and AAL2 are required.
- [ ] Idle Admin/Staff logout occurs.

## 2. Authorization and RLS

- [ ] Client cannot read/edit another Client's records.
- [ ] Client cannot change role/status/fees/payment fields.
- [ ] Staff/Admin cannot access data beyond approved policy scope.
- [ ] Typing another role URL redirects to the authorized role.
- [ ] Direct API calls enforce the same rules as UI routes.
- [ ] AAL1 Staff/Admin API calls are denied; AAL2 calls follow role policy.

## 3. Storage

- [ ] Application/payment/refund buckets are private.
- [ ] Object paths enforce owner access.
- [ ] Staff/Admin access follows least privilege.
- [ ] PDF/JPEG/PNG limits are enforced.
- [ ] Oversized/disallowed files are denied.
- [ ] Signed URLs expire and cannot access another owner's private file.

## 4. Payments

- [ ] Browser cannot submit/modify authoritative PayMongo amount.
- [ ] PayMongo success marks paid only after verified webhook.
- [ ] Duplicate/unsigned/invalid webhook events are ignored or denied.
- [ ] GCash/cash remain pending until Staff verification.
- [ ] Client cannot set payment paid/status/verification fields.
- [ ] No card data or secret keys are stored in app tables/logs/Git.

## 5. Email and Edge Functions

- [ ] Auth verification/reset emails work.
- [ ] Transactional email templates render safely.
- [ ] Secret keys exist only in Function secrets/server environment.
- [ ] Function CORS allows only approved origin.
- [ ] Unauthenticated/Client calls are denied where required.
- [ ] Failed provider calls do not leak secrets or personal data.

## 6. Applications, documents, tracking

- [ ] Client can create its own application.
- [ ] Client cannot set privileged status/fee fields.
- [ ] Staff can review and verify/reject documents.
- [ ] Client cannot change document verification/rejection fields.
- [ ] Tracker updates are visible only to authorized users.

## 7. Appointments

- [ ] Client request is pending/unassigned.
- [ ] Client cannot reschedule or assign Staff.
- [ ] Staff can assign/reschedule within authorized workflows.
- [ ] Invalid time ranges are rejected.

## 8. UI/functionality

- [ ] Public header/footer show on public routes.
- [ ] Header/footer are hidden on role layouts.
- [ ] Role pages load and mobile layouts remain usable.
- [ ] Loading, empty, error, and success states are understandable.
- [ ] Search/filter/pagination where implemented work correctly.
- [ ] English/Filipino i18n remains consistent.
- [ ] No broken routes or console errors.

## 9. Privacy and operations

- [ ] Privacy/consent notice is present where personal data is collected.
- [ ] Logs/audit records contain no unnecessary personal data.
- [ ] Audit logs cannot be updated/deleted by application roles.
- [ ] Backup retention configuration is documented and tested by authorized operations.
- [ ] No thesis PDF, `.env.local`, key, password, or personal data is committed.

## 10. Local automated checks

Run:

```text
npm run security:check
npm run build
```

The local check scans tracked/working source for likely service-role/private key patterns and forbidden
frontend secret variable names. It is a safeguard, not a substitute for Supabase RLS/API testing.

## Evidence log

| Area | Test | Result | Evidence/location | Notes |
|---|---|---|---|---|
| Auth |  |  |  |  |
| RLS |  |  |  |  |
| Storage |  |  |  |  |
| Payments |  |  |  |  |
| Email/functions |  |  |  |  |
| UI |  |  |  |  |
