# Payment Methods Setup (PayMongo)

Use PayMongo Checkout for online GCash/card flows. GCash reference proof and cash over the counter require staff verification.

## 1. Accounts
1. Create/obtain PayMongo test and live accounts.
2. Restrict live account access and enable MFA.
3. Obtain test/live secret and public keys.
4. Enter secret keys only in Supabase Function secrets or trusted server environment.
5. Enter public/client keys only if and where the official integration requires them.
6. Never put secret keys in Vue, `VITE_*`, Git, logs, or source.

## 2. Secret configuration
Store in Supabase Function secrets or deployment secret store:

```text
PAYMONGO_SECRET_KEY_TEST
PAYMONGO_SECRET_KEY_LIVE
PAYMONGO_WEBHOOK_SECRET_TEST
PAYMONGO_WEBHOOK_SECRET_LIVE
PAYMONGO_MODE=test|live
```

Do not create a project `.env` containing live secrets.

## 3. Checkout
A trusted Edge Function must:

1. authenticate and authorize the payer
2. load the application/payment record
3. calculate amount server-side from approved fees/settings
4. reject browser-submitted fees/payment fields
5. create the PayMongo Checkout session
6. store provider identifiers
7. return a checkout URL to the authorized browser

Browser code must never mark a payment paid or submit the authoritative amount.

## 4. Webhook
1. Configure test and production webhook endpoints to an Edge Function.
2. Verify the official signature/payload using the environment webhook secret.
3. Validate event type and provider identifiers.
4. Store event IDs for duplicate handling.
5. Update payment status only after valid webhook processing or an approved recovery process.
6. Use database constraints/idempotency to prevent duplicate/overpayment records.
7. Return success only after processing completes.
8. Log provider/payment identifiers only, not card details or personal data.

Do not expose webhook secrets or trust unsigned payloads.

## 5. GCash reference and proof
GCash is not automatically paid by reference:

1. Client submits reference and proof to private storage.
2. Enforce MIME type and size limits.
3. Staff verifies against official records.
4. Staff confirmation uses a trusted authorized operation.
5. Client cannot set paid/verified state.

## 6. Cash over the counter
1. Record expected/counter payment as pending.
2. Staff verifies cash against official records.
3. Staff records receipt/reference through an authorized operation.
4. Link official receipt and audit metadata.

## 7. Security and privacy
- RLS on payment records and proof buckets.
- No personal data in payment logs.
- Signed URLs for private proofs.
- Least privilege for staff verification/admin reporting.
- Confirmation for risky verification/refund actions.
- Reconcile PayMongo, GCash, and cash records.
- Do not store card data in application tables.

## 8. Test/live checklist
- [ ] Checkout session creates successfully.
- [ ] Amount comes from server-approved configuration.
- [ ] Success webhook marks paid once.
- [ ] Duplicate/old/unverified webhooks do not change payment.
- [ ] Failed/cancelled/expired states are correct.
- [ ] GCash proof uses private storage.
- [ ] Staff verifies GCash; clients cannot.
- [ ] Cash verification uses staff authorization.
- [ ] Receipts are authorized to owner/staff/admin.
- [ ] Live keys are not in Git/browser code.
- [ ] Live webhook secret and endpoint are verified.
