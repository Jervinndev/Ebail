# Email Setup

Configure Auth emails and application notifications before feature implementation.

## 1. Choose a provider
Use a transactional email provider supported by Supabase custom SMTP with:

- verified sender/domain
- SPF, DKIM, and DMARC
- TLS/SMTP credentials
- appropriate region and bounce handling

Store SMTP passwords/API secrets in Supabase or the provider; never commit them.

## 2. Supabase Auth SMTP
In **Authentication > SMTP Settings**:
1. Enter the verified sender name/address.
2. Enter provider host, port, username, and secret.
3. Use TLS/STARTTLS as supported.
4. Send test verification and password-reset emails.
5. Configure exact Site URL and allowed redirect URLs.

Test local and production flows. Keep onboarding/reset/verification links tied to allowlisted origins.

## 3. Templates
Configure localized templates for:

- email verification
- password reset
- application received
- status change
- rejected document
- appointment create/reschedule/cancel
- payment received/verified
- refund decision
- inquiry reply

Prefer recipient name, action summary, reference number, status/appointment details, secure action link, support contact, and privacy link. Do not include passwords, secrets, sensitive documents, or unnecessary personal data.

## 4. Auth templates
Customize verification and password-reset templates for iBail branding and English/Filipino needs. Verify the action link is valid/allowlisted, reset links expire and are single-purpose, and invalid/expired links have safe error states.

## 5. Application email delivery
Use an authorized Supabase Edge Function or approved provider integration that:

1. authenticates/authorizes the caller or event
2. uses server-only provider credentials
3. validates recipient and template
4. retries transient failures safely
5. uses an event/idempotency key to avoid duplicate sends
6. records only audit-safe delivery status

Browser code must not call provider APIs or hold SMTP secrets.

## 6. Inquiry replies
Admin/staff replies should originate from authorized server operations, verify the inquiry recipient, support review/approval where required, and use the inquiry thread/reference. Avoid unnecessary personal data.

## 7. Testing
- [ ] Verification email and link work.
- [ ] Password reset email and link work once.
- [ ] Sender authentication/spam checks pass.
- [ ] English and Filipino text are readable.
- [ ] All application email types render.
- [ ] Failed delivery does not expose secrets/personal data.
- [ ] Duplicate events do not duplicate email.

## 8. iBail transactional Edge Function

The Step 5 scaffold is at `supabase/functions/send-notification-email/index.js`, with templates in
`supabase/functions/_shared/emailTemplates.js`. It uses Resend as the initial provider integration.

Set these only in Supabase Function secrets (not frontend environment variables or Git):

```text
RESEND_API_KEY=...
EMAIL_FROM=Verified Sender <email@your-domain>
APP_ORIGIN=https://your-production-domain
```

Deploy with the Supabase CLI from the repository root:

```text
supabase functions deploy send-notification-email
supabase secrets set RESEND_API_KEY=... EMAIL_FROM='...' APP_ORIGIN=...
```

`SUPABASE_URL` and Supabase keys are provided by the Supabase Function environment. The function requires an
active authenticated Staff/Admin caller and restricts browser CORS to `APP_ORIGIN`.

Supported `type` values:

- `application_received`
- `status_change`
- `document_rejected`
- `appointment`
- `payment`
- `refund_decision`
- `inquiry_reply`

Example authorized call payload:

```json
{"to":"recipient@example.com","type":"application_received","data":{"reference":"IB-1001"}}
```

Supabase Auth verification/password-reset emails remain configured through Supabase Auth SMTP/templates.
