---
name: bdev-env-drift-auditor
description: Never allow configuration drift between code and .env.example templates. All environment variables used in code must be declared in .env.example.
version: "0.0.3"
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

## Edge Cases

- **Dynamic keys**: Warn about template literals in env lookups (e.g., `process.env[dynamicKey]`)
- **Conditional defaults**: Detect fallback patterns that might mask missing keys
- **Multiple env files**: Handle `.env.example`, `.env.template`, `env.example`, `.env.schema.json`
- **Nested access**: Handle `process.env.DB.HOST` dot-notation patterns
- **Typescript aliases**: Detect custom env wrappers imported from project files

## Guardrails

- **Never read live .env files**: Only read `.env.example`, `.env.template`, or similar files
- **No modification**: Only report drift, never auto-add keys to .env.example
- **Safe defaults**: If .env.example doesn't exist, warn but don't fail
- **Case insensitive**: Handle KEY, key, and Key as the same variable (with warning)

## Verification

- Run `$bdev:env-drift` before any commit
- Fail build if drift is detected in CI pipelines
- Log each missing key with file path and line number