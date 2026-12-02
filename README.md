# Democracy AI

**One city. One service. Accountable AI assistance.**

An interactive proposal and reference design for an AI-assisted democratic administration—not an installed government, a production operating system, or an autonomous public authority.


![Democracy AI proposal preview](docs/preview.png)

## City-first, not national-first

Start with one willing Philippine city and one Business Permits and Licensing Office (BPLO) public-information workflow. Begin in staff-facing shadow mode with current published Citizen’s Charter sources and fictional questions. No city has been selected, and no production pilot or access to citizen records is authorized.

Read the [smart-city/LGU operating plan](governance/SMART_CITY_PILOT.md): office ownership, daily workflow, a gated 90-day planning sequence, evaluation protocol, staffing/cost assumptions and stop/manual-fallback procedures. National adoption is a separate policy decision, not an automatic phase.

## Explore

- **Policy laboratory:** allocate a conserved 100-unit fictional budget and inspect its trade-offs; route a synthetic case through human review, rights holds, appeal and emergency stop.
- **Decision ledger:** inspect four synthetic local-service dossiers, evidence provenance, conflicting/stale records, actual legal context versus exercise rules, alternatives, version-bound review and appeals. These later-domain examples are outside the first BPLO pilot.
- **Process infographic:** follow a request from citizen intake to review, bounded execution and appeal.
- [Governance foundations](governance/README-grounding.md): Philippine constitutional system with a US presidential/federal comparison and primary sources.
- [Draft charter](governance/CHARTER.md): a nonbinding project charter, not a replacement constitution or claim of legal authority.
- [AI deputy directives](governance/DEPUTY_DIRECTIVES.md): bounded role contracts, human decisions, evidence requirements and escalation rules.
- [Governance acceptance scenarios](governance/GOVERNANCE_TESTS.md): requirements a future implementation must satisfy; not claims that this static prototype enforces them.
- [Architecture and alternatives](ARCHITECTURE.md).

## Run locally

Use Node.js 22 or newer, Python 3, and a Chromium browser.

```sh
npm ci
npm run build
node tests/ledger.cjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Open `http://127.0.0.1:8080/`. In another terminal:

```sh
CHROMIUM_PATH=/usr/bin/chromium BASE_URL=http://127.0.0.1:8080/ npm test
```

`npm test` uses an already-installed browser; it does not download one. Set `CHROMIUM_PATH` for your platform. Browser evidence is written under ignored `test-results/`. The tests exercise synthetic controls only and never submit real applications or budgets.

## Boundaries

All simulation scores, budgets, cases, laws and audit events are fictional teaching examples. They are not forecasts, calibrated confidence estimates, legal advice or evidence that AI performs better than human administration. No model API or real government data is connected. Case state resets on page reload; only a theme preference is stored locally. The site uses system fonts and has no analytics or third-party runtime assets. Ordinary web-host access logging can still occur; following external source/repository links contacts their respective providers.

The published prototype has no authentication, trustworthy approval signatures, policy-enforcement service, immutable ledger, agency integrations or production security boundary. Clicking “Approve” is a demonstration, **not authorization**. Agent prompts cannot enforce access control; production use needs independent technical and legal review.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for focused legal, synthetic failure-case, accessibility and evaluation contributions. Use synthetic data only. Propose changes through issues or pull requests with rationale, tests and accessibility considerations. Do not attach personal records, credentials, classified material or real case files. Neither popularity nor a model-generated recommendation changes lawful authority. Document disagreements and uncertainty instead of describing this proposal as settled policy.

Implementation and maintenance: [@2ndCommandAyala](https://github.com/2ndCommandAyala). Concept direction is credited in Git coauthor metadata. Not affiliated with or endorsed by any government.

The project favicon reuses the existing shield-and-cross SVG logo. Rebuild its 16/32/48/64-pixel ICO with `npm run icons` and an installed Chromium browser.
