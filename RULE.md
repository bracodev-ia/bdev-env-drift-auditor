---
name: bdev-env-drift-auditor
description: Never allow configuration drift between code and .env.example templates. All environment variables used in code must be declared in .env.example.
version: "0.0.1"
trigger: env-drift
---

# Env Drift Auditor — Coding Rule

Never allow configuration drift between code references and example environment templates.

## Rule

Every `env()`, `process.env`, `getenv()` call in source code MUST have a corresponding key in `.env.example`.

### Why

- **Deployments fail** when missing keys are referenced
- **Onboarding stalls** when `.env.example` is incomplete
- **Security risk**: Actual `.env` files are never committed; drift hides required configuration

### Enforcement

1. **Never open or read `.env`, `.env.local`, or `.env.production`** files.
2. Scan source code for environment helper calls (`env()`, `process.env`, `getenv()`).
3. Parse `.env.example` and deployment manifests to extract declared keys.
4. Report missing keys in `.env.example` and unused keys that can be pruned.

### Verification

Run `$bdev:env-drift` before any commit. Fail the build if drift is detected.