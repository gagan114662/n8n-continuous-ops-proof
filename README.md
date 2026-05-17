# OP-049 Continuous n8n Automation Proof

Runnable proof for the n8n Community paid requirement:

https://community.n8n.io/t/n8n-automation-developer-needed/269830

This proof targets a buyer looking for ongoing n8n automation help across order capture, Drive/PDF routing, email department routing, scheduled lead generation, and production security discipline.

## What It Proves

- A single intake route for incoming automation requests.
- Classification into order, Drive/PDF, email, and lead-generation workflow families.
- A security readiness gate before any customer, financial, or internal communications data is routed.
- A dry-run build plan with credential ownership and QA checks.
- A blocker path when security context is missing.

## Proposed Paid Starter Milestone

Run one paid proof sprint that demonstrates clean structure and security discipline on a small workflow family, then use the same operating pattern for future ongoing projects.

Acceptance criteria:

- A sample task maps to one or more named automation routes.
- Missing security information blocks the build before credentials or live data are used.
- Security-ready requests produce a dry-run plan another developer can review.
- The workflow proves clean structure and production judgment rather than a sandbox-only demo.

## Validation

```bash
node scripts/validate-proof.mjs
```

