# Prototype verification

## City-first 0.2 update

Verified on 2026-12-02:

- 37 deterministic ledger reducer checks pass, covering all four cases, evidence holds, version-specific approval, superseded approvals, revision holds and latched appeals.
- 121 existing browser checks plus 136 city/ledger checks pass locally and against the served site: **257 browser assertions per environment** at 1440/390/320 CSS pixels, both themes and JavaScript-disabled reading.
- 22 preview/live screenshot pairs are pixel-identical. The new checks exercise evidence provenance, stale records, case-switch persistence, rights holds, revision/rejection/appeal, public/review-view separation, city-pilot content and the four-size ICO.
- All 17 project files match fresh public HTTPS and independent FTPS readbacks. The minimal deployment changed 3 existing files and added 8; fresh rollback backups/absence proofs preceded all writes. The unrelated domain-root favicon was preserved.
- The favicon contains 16/32/48/64-pixel renderings of the existing SVG shield logo, explicitly linked from the project page.
- Independent source review corrected a rejected-decision label that incorrectly called its recorded version “authorized.” The UI now distinguishes the decision version from authorization, and browser tests require rejected decisions to show no authorized version.
- Constitutional/LGU sources and the citizen-service law were retrieved and selected provisions spot-checked; no partner-specific legal opinion, current implementing-rule audit or government endorsement is claimed.

These are software-prototype checks, **not results from a city pilot**. No city partner, production BPLO assistant, real service integration or resident-data collection is established. The 18 future governance acceptance scenarios remain NOT RUN specifications. See [SMART_CITY_PILOT.md](governance/SMART_CITY_PILOT.md) for proposed—not achieved—evaluation targets.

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
