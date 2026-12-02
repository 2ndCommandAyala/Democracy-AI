# Prototype verification

## Initial 0.1 release (historical)

Release verification: 2026-12-02.

- 121 browser assertions pass against both the local preview and the served website.
- Tested widths: 1440, 390 and 320 CSS pixels; dark/light themes, reduced motion, keyboard interactions, and JavaScript-disabled reading with reduced motion.
- Covered budget endpoints/conservation/presets, input-driven approval invalidation, equality thresholds, missing-data and mandatory-rights holds, human rejection, appeal, latched emergency stop, reset, process inspection, legacy diagram/ledger/tabs and mobile navigation.
- Local-only reflection has no form-submission mechanism; its button stays disabled without JavaScript. The test detects script errors and non-GET requests.
- All 9 deployed static files match fresh HTTPS bytes and independent FTPS readback. A verified pre-write backup covers changed originals, with absence proofs for new files.
- All 13 matched preview/live screenshots are pixel-identical after waiting for scroll-state updates and using consistent reduced-motion settings.
- Public-source review covers factual/proposal separation, privacy boundaries and deputy authority. Selected constitutional/privacy provisions were independently retrieved; legal-source limitations are documented in the grounding notes.
- Dependency audit reports zero known vulnerabilities at this check. This is not a security guarantee.

## Limits

Browser results use Chromium desktop/mobile emulation, not physical phones or a full accessibility audit. They do not establish legal compliance, fairness, real model accuracy, trustworthy approvals, backend authorization or production security. The 18 future governance acceptance scenarios remain **NOT RUN specifications**; no deputy-agent runtime or government integration is implemented. Human review of the design is not replaced by these automated results.

Use `npm ci`, `npm run build` and the README test command to reproduce browser checks. Screenshots/test logs stay local by default; the README preview contains only public UI.
