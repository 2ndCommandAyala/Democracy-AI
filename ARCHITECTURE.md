# Reference architecture

## What exists

The website is static HTML, CSS and JavaScript. Existing proposal sections and inspectable institutional roles are retained; the process infographic and two deterministic simulations run in the browser. Text and process stages remain readable without JavaScript. There is no backend, model inference, citizen identity database or real execution adapter.

```
Citizen request → lawful purpose/data checks → AI recommendation
                                            ↓
                         authorized human decision / independent review
                                            ↓
                        bounded execution → audit → appeal / correction
                                            ↑
                         suspension and manual fallback at every stage
```

The diagram is a proposal, not an implementation of these security boundaries.

## A future service would need separate trust boundaries

1. **Intake:** offline and assisted channels; minimal data; authenticated operator authority separate from citizen submissions. Uploaded documents are evidence, never agent instructions.
2. **Analysis:** purpose-scoped read access and cited recommendations; no financial, adjudication or lawmaking credentials.
3. **Authorization:** a separate policy service checking current legal basis, actor authority, expiry, resource scope, version and rights holds. Human review must be meaningful and independent where required.
4. **Execution:** narrow allowlisted adapters, bounded transactions, idempotency, revalidation at commit time, revocation and a tested manual fallback. A model must not mint its own approval.
5. **Oversight:** privacy-preserving public summaries and access-controlled evidence; independent audit and appeals, with correction and retention rules. A public ledger must never be a dump of personal data or hidden model reasoning.

These are requirements, not features delivered by this repository. The governance documents define role contracts and acceptance scenarios; do not load them with privileged tools and assume a secure agent has been created.

## Existing solutions considered

- [Decidim](https://github.com/decidim/decidim): established participatory-democracy framework, AGPL-3.0; useful for real participatory processes but requires a maintained application stack and institutional operation.
- [Polis](https://github.com/compdemocracy/polis): open-ended feedback and opinion-group analysis, AGPL-3.0; could support deliberation but does not confer constitutional authority, representative sampling or binding consent.
- [Three.js](https://threejs.org/): valuable for spatial 3D scenes. Not needed for a six-step governance process or four-part budget. Native HTML/SVG keeps the current static hosting, keyboard access, no-JavaScript reading and low-powered-device performance simpler.

The two repositories were publicly checked for nonarchived state, descriptions and reported licenses on 2026-12-02. This is a fit comparison, not a security audit or dependency approval. No code from them is bundled. Recheck maintenance, advisories, hosting and license obligations before integration. A custom national government platform is not justified by this visual prototype.

## Model limitations

Budget coverage uses fictional linear needs, not empirical outcomes. Routing follows declared thresholds, not learned risk estimates. Human review is represented by buttons without identity checks. Session audit entries are mutable local presentation, not a tamper-resistant public record. None of these simulations establishes lawful, equitable or safe deployment.
