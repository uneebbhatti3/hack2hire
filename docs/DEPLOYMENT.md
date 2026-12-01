# Deployment and Event Operations

Hosting, production database and email provider are **undecided** (D20). Docker here is for the local database only.

## Choose hosting by

Cost, database connection limits, backups, region, logs, rollback and who owns the accounts. Use society-owned accounts with at least two trusted people.

## Environments

Local, staging (test data), production. Separate databases and secrets. Do not let preview deployments use the production database.

## Release

1. `npm run check`; QA report ready.
2. Back up the database.
3. Run `npx prisma migrate deploy` (never `migrate dev` or `reset` in production).
4. Ensure the build runs `prisma generate`.
5. Deploy; smoke test sign-in, event page and one safe flow.
6. Know the rollback step. Database changes may not roll back with the code.

## Checklist

HTTPS · production auth URL and trusted origins · strong secret · secure cookies · rate limit on · headers · email delivery · no demo accounts or fake content · privacy notice · logs checked.

## Event week

Freeze features. Only reviewed fixes. Restore-test a backup.

## Event day

Named maintainer and backup. Watch errors and email. Back up before opening, after submissions close and after judging.

## Fallback

Prepare a form and spreadsheet. Agree who declares fallback, how participants are told and how timestamps are recorded.

## Handover

Repository, domain, hosting, database, email, secrets owner list (not the secrets), runbook and next maintainer.
