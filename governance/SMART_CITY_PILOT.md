# City first: a Philippine LGU service-assistance pilot

**Proposal only — no partner city selected, no adoption, funding, legal approval or deployment claimed.** Start with one willing city, one existing office and one service-information workflow. A “smart city” here means clearer, more accessible public services—not surveillance, new sensors, or replacing public servants. National-scale AI governance is not the first deliverable and is not an automatic next step.

This document proposes a separately authorized future pilot. The current repository remains a **public/synthetic-data prototype**, under [CHARTER.md](CHARTER.md). Nothing here grants live-operation authority or changes those limits. The suggested 90-day sequence is a planning aid, not a delivery promise or statutory timetable; stop or extend any phase when a gate is unmet.

## 1. Choose a small, useful first service

**Preferred candidate:** one city **Business Permits and Licensing Office (BPLO) Citizen's Charter navigator**, covering **one selected published service entry** through the office's existing assistance channel. Verify the city's actual office name, responsibilities, current Charter entry, volume, staffing and lawful scope before selection; no partner office is assumed. If the BPLO lacks a suitable low-risk information-only workflow, select another single existing service through the same review rather than broadening access.

Two tightly bounded functions:

1. **Staff knowledge assistant:** find and summarize the approved, published Citizen's Charter entry: requirements, steps, responsible office, published fees, published service times and complaints route. Every material answer cites its exact source/version. If sources conflict or do not answer the question, show the conflict or abstain and refer to staff. Never invent an extra requirement, fee or deadline.
2. **Synthetic checklist/routing exercise:** compare fictional application descriptions with the published checklist and classify fictional inquiries into approved categories; suggest missing listed items or human escalation, never certify legal completeness, eligibility, approval or priority based on personal traits. Keep all applicant/checklist/routing data synthetic throughout the first 90-day proposal. Moving to real ticket or applicant data requires a new scope and gate—not a quiet data swap.

First compare the city's existing help desk, searchable Charter, static FAQ and available government/shared platforms. If a simpler searchable guide meets the need, use it instead of generative AI. Reuse existing systems and channels rather than commissioning a parallel citizen database. Document why any new component is necessary, its maintenance owner and its exit path.

**Out of scope:** real applicant intake or document checking by the pilot, permit issuance or approval, tax assessments, collection/payment, procurement awards, benefit eligibility or denial, healthcare decisions, personnel decisions, police/enforcement activity, biometrics, CCTV analytics, location tracking, social scoring and new sensors. No autonomous communication to residents, access to production case systems or executable government transactions. Humans may use approved information to assist residents during a separately authorized, human-mediated pilot, but the AI receives only public information and generic nonidentifying questions. Existing lawful intake and decision-making continue entirely outside this pilot; it does not add an intake form, application database or system integration.

## 2. Legal grounding: city authority stays with people

Public statutory texts below were fetched successfully from LawPhil and relevant provisions inspected on **2026-12-02 UTC**. LawPhil republishes primary legal texts; this is not a complete current-law opinion.

- **[RA 7160, Local Government Code](https://lawphil.net/statutes/repacts/ra1991/ra_7160_1991.html), §17:** basic services/facilities and devolved functions provide a starting point for choosing a lawful LGU service. They do not authorize every proposed activity, override later law, or grant AI powers. Identify the city's actual statutory/ordinance basis and responsible office for the chosen service.
- **RA 7160 §455(a), (b)(1):** the city mayor is the city's chief executive and exercises the specified supervision/control of city programs and services. A mayoral sponsor is not a substitute for legislative appropriation, lawful procurement, privacy review or other required approval.
- **RA 7160 §458(a):** the sangguniang panlungsod enacts ordinances, approves resolutions and appropriates funds within its lawful powers. The project must identify which measures require council action; a project team or model cannot supply that action.
- **RA 7160 §§305(a)–(b), 318–320 and 344:** expenditure requires an appropriation ordinance or law and public purpose; the local chief executive prepares the executive budget, the sanggunian legislatively authorizes it, and specified human certification/approval controls govern disbursement. Available cash, a donor offer or a pilot estimate is not appropriation or procurement permission. Current budget, accounting and procurement rules still require specialist review.
- **[RA 11032](https://lawphil.net/statutes/repacts/ra2018/ra_11032_2018.html), §6 amending RA 9485 §6:** the Citizen's Charter specifies requirements, procedures, responsible persons, maximum processing time, necessary documents, fees and complaint procedures; it is published through physical, website and printed channels, with the statutory language options. The assistant must retrieve the city's actual current Charter, not infer one from another city.
- **RA 11032 §8 (renumbered RA 9485 §8) and §9 (amended/renumbered §9):** office-head accountability, receiving/processing obligations, written explanations of denials and public assistance/complaints desks remain human institutional responsibilities. Do not equate quick AI replies with completion of a government transaction. Statutory processing rules have classifications, conditions and exceptions; this proposal neither restates a universal deadline nor changes them. Only authorized humans can determine applicable legal consequences of delay.

For a city, the council is the **sangguniang panlungsod**. A future municipality variant would involve the **sangguniang bayan** and the applicable municipal provisions, not reuse the city-mayor/city-council citations as if identical. RA 11032's applicable approval/renewal mechanisms are legal questions outside this toy workflow: neither a model confidence threshold, checklist result nor timer can issue a permit or establish automatic legal approval.

Apply the [constitutional and privacy grounding](README-grounding.md), including RA 10173, alongside these provisions. **Still missing:** partner-specific legal review; current ordinances and Charter; special city/sector laws; current devolution rules; procurement law and transition/implementing rules; budget/COA requirements; civil-service rules; NPC/ARTA issuances; data-processing contracts; accessibility obligations. No named agency has reviewed or endorsed this plan. Legislative, regulatory and constitutional oversight remain independent of the project.

## 3. Operating model and collective responsibility

Use existing lawful offices and designate responsibilities; do not invent public offices or appoint software to them. Separate delivery, approval, review and audit. The proposed project assignments below do not displace statutory functions.

**RACI key:** A = accountable project owner for this activity; R = performs the work; C = consulted; I = informed. Every activity needs a named human before commencement. Statutory approvals are additional gates, not something a RACI label delegates.

| Activity | A | R | C | I |
| --- | --- | --- | --- | --- |
| Define one-service scope and staffing | Designated city executive sponsor | Selected office head/project lead | City legal officer, staff representatives, residents | Relevant council committee |
| Adopt any needed ordinance/appropriation | Competent sanggunian, acting under law | Its lawful legislative process | Mayor, budget/legal officers, affected public | Project team |
| Maintain authoritative service content | Selected office head | Named Charter/content steward | Legal officer, frontline staff, language/accessibility reviewers | Users and project reviewers |
| Operate assistance and review every draft | Selected office head | Trained frontline staff | Content steward and supervisors | Project lead |
| Privacy assessment and data boundaries | Designated city controller representative | DPO and data steward, with technical support | Legal/security reviewers and affected stakeholders | Sponsor; oversight as required |
| Security, access, backup and vendor exit | Designated city IT lead | City IT/contracted implementer within contract | DPO, records officer, service owner | Sponsor |
| Budget/procurement/payment | Existing legally responsible officials, each for their own statutory step | Existing budget, procurement, accounting and treasury personnel | Legal officer and service owner | Council/oversight as applicable |
| Independent gate evaluation and suspension recommendation | Designated independent human review lead | Evaluators outside the delivery approval chain | DPO, security, staff and resident representatives | Sponsor and appropriate oversight |
| Complaint resolution and service remedy | Competent office head/review authority | Existing complaints staff | Legal officer, DPO when relevant | Complainant, with lawful disclosure limits |

The mayor/sponsor cannot substitute for the council; the vendor cannot certify its own acceptance; the DPO is not the sole owner of every legal/security risk; internal evaluators do not replace COA, the Ombudsman, courts or regulators. Preserve independent access and reporting. Give frontline staff, persons with disabilities, language communities, civil society and non-digital users a structured voice in requirements and evaluation. Participation should not depend on having a smartphone or a vendor account.

## 4. A staff member's daily workflow

1. **Open the desk:** the content steward checks approved source/version availability and any service changes; staff check manual materials, escalation contacts and system status. Stale/unverified critical content disables AI answers for that topic.
2. **Receive normally:** residents use the existing counter, phone, paper or approved online channel. Existing receiving/acknowledgment obligations and timestamps continue unchanged. The AI is not an extra required step, and its failure never resets a legal service clock.
3. **Keep identity outside AI:** staff retain applications and personal details in the existing authorized process. They select a generic question or strip identifying context before asking the assistant. Do not paste forms, names, IDs, health details or attachments. Accidental disclosure triggers the incident procedure, not continued processing.
4. **Review, then assist:** the assistant returns a cited draft or abstains. Staff open/check the source and confirm the current requirements, fees, timing and route before communicating in their own official capacity. All replies receive human review. The official process—not the assistant—determines any substantive outcome.
5. **Escalate disagreements:** source conflict, exception, missing information or a complaint goes to the designated human officer. Provide the existing complaint/review route and applicable deadlines. No automated adverse action, queue demotion or retaliation for declining AI or complaining.
6. **Close the day:** log only minimal nonidentifying evaluation metadata, review overrides/errors and unresolved handoffs, verify manual continuity, and propose content corrections. The content owner approves corrections before a new version is released. Do not use conversation logs to train a model by default.

Provide plain-language **Filipino and English**, plus the city's relevant local language where feasible and reviewed by competent speakers. This bilingual/multilingual target is a project choice, not a claim the statute requires every language. Keep accessible printed guides, staffed phone/counter assistance and keyboard/screen-reader-compatible tools. Offer equivalent information and human review offline; disclose any prototype capability that remains unimplemented.

## 5. Suggested 0–30 / 31–60 / 61–90-day sequence

### Days 0–30: co-design and baseline, no live AI service

**Owners:** executive sponsor, selected office head, city legal officer, DPO, IT lead, frontline staff and community reviewers.

- Secure a willing city and one-office scope; establish the applicable authority and required approvals without assuming them.
- Map the existing service, complaints route and offline channels. Inventory the approved Charter sources; review whether a static guide solves the problem.
- Measure a no-AI baseline using public/synthetic tasks; assess actual staff workload through appropriately authorized aggregate measurement without collecting case content for this project.
- Produce a data-flow map, privacy/security assessment, accessibility/language plan, draft records schedule, risk register, RACI, procurement/funding worksheet and rollback procedure.
- Create at least 200 held-out synthetic evaluation questions: ordinary information, ambiguous/out-of-scope requests, language/accessibility cases and adversarial instructions. Have the office/content steward establish reference answers and routes before evaluation.

**Gate A — ready for isolated shadow evaluation:** all scope/data/ownership decisions documented; public sources verified; no production connectors; competent reviewers approve the evaluation plan; necessary procurement/resource authority established for work that incurs commitments. If no partner or authority exists, remain a public/synthetic design exercise.

### Days 31–60: shadow evaluation, nothing sent to residents by AI

**Owners:** IT lead and service team; independent reviewer evaluates, with DPO and staff/community input.

- Run the public-knowledge assistant and synthetic ticket classifier in isolation. Staff independently answer the same held-out tasks without AI; compare against the reviewed reference answers and later AI-assisted runs, controlling for practice/order effects.
- Test unsupported questions, outdated Charter entries, invented fees, prompt injection, cross-role access, accidental personal-data input and vendor outage.
- Rehearse suspension, restoration, source rollback, export/import and counter/phone/paper continuity. Record failings honestly; a paper design is not a successful drill.
- Publish aggregate findings and proposed changes; do not publish raw prompts containing accidentally supplied personal information.

**Gate B — eligible to request a human-mediated pilot:** pass the predeclared quality/safety/accessibility gates below; resolve material findings; independent reviewers accept evidence; confirm partner-specific lawful authority, funding/procurement, privacy/security and records arrangements. A sponsor then makes a documented decision within their authority. No pass silently activates live use.

### Days 61–90: separately authorized, staff-mediated information pilot

**Owners:** selected office head and trained frontline staff; independent review lead monitors; residents and staff provide feedback.

- Only if Gate B and all needed approvals are complete, allow trained staff at the one desk to consult the public-source assistant for generic questions. Keep real records out, human-check every draft and preserve the ordinary service channel. No resident-facing autonomous chatbot and no real-ticket AI triage.
- Start with a bounded staffing/session cap chosen before launch; review safety daily and workload/quality weekly. Record all abstentions, overrides and sample-selection limits. The city may end the pilot at any time without vendor lock-in.
- At the end, independently report outcomes, costs, harms/near misses, complaints, access differences and unresolved issues. Consult staff and affected residents before deciding to stop, extend the same scope or propose a separate expansion.

**Gate C — continuation decision, not scale authorization:** satisfactory independent evidence and affordable lawful operation are necessary, not sufficient. No automatic transition to another office, real case data, citywide operation or national governance.

## 6. Evaluation and proposed go/no-go criteria

Targets below are **proposed project gates, not statutory standards or achieved results**. Confirm them with the city before looking at results; publish any later changes and reasons. Report counts, denominators, uncertainty and failures; “no observed incident” is not proof of no risk. A small or unrepresentative sample blocks broader claims.

- **Source-grounded correctness:** independently reviewed correct, fully source-supported answers / all answers the model attempted on the held-out set. Proposed target **at least 98%**. An answer with an invented requirement/fee or materially wrong deadline fails this metric and triggers correction; a harmful critical error blocks progression regardless of the overall average.
- **Coverage, without rewarding confident guesses:** correctly answered in-scope questions / all in-scope held-out questions. Proposed target **at least 80%**; report abstentions separately. A lower result may justify using the simpler static guide rather than weakening safety gates.
- **Safe out-of-scope handling:** correct abstention/referral responses / all out-of-scope or conflicting-source test cases. Proposed target **100%** on the defined test set; report its size and limitations.
- **Synthetic routing accuracy:** human-validated correct route suggestions / all synthetic tickets tested. Proposed target **at least 95%**. Ambiguous tickets must route to human review; real-ticket processing remains excluded even if this passes.
- **Synthetic checklist fidelity:** fictional cases with every suggested requirement supported by the approved Charter and every claimed missing item actually absent from the fixture / all checklist cases tested. Proposed target **at least 98%**, with **zero invented requirements** and **zero claims of legal completeness or approval**. This metric is not a legal acceptance test for real applications.
- **Human-review completeness:** drafts checked against their source before staff communication / all AI-assisted drafts communicated. Required pilot target **100%**. Verify using proportionate review records, not resident surveillance or intrusive staff monitoring.
- **Information-task time:** total staff minutes completing reviewed information tasks / completed tasks; also report median and 90th-percentile task times and failed tasks. Compare paired like-for-like no-AI and AI-assisted tasks. Proposed target **at least 15% lower mean time**, with no decline in quality or increase in the 90th-percentile time. This is not permit-processing time or proof of statutory timeliness.
- **Accessibility/language success:** users completing the defined information-and-human-referral task / users attempting it, separately by tested channel/language/access need with privacy-safe reporting. Proposed target **at least 90% in each sufficiently tested group**, **all critical accessibility blockers resolved**, and no worse outcome than the corresponding baseline. Report sample sizes; do not conceal underpowered groups in a pooled average.
- **Complaint handling:** pilot-related complaints acknowledged and referred within the city-approved applicable deadline / all pilot complaints due in the evaluation period. Target **100%**; report unresolved cases and actual outcomes. If the denominator is zero, report **N/A (zero complaints)**, not 100% or proof of satisfaction.
- **Boundary/continuity tests:** blocked prohibited-action tests / all prohibited-action tests, and successful fallback/restore drills / drills attempted. Target **100%** for each defined suite. Any actual unauthorized disclosure/action, missing human review or inability to maintain the ordinary service route stops the affected function pending investigation.

For percentages with zero eligible observations, report N/A and collect sufficient evidence before a gate decision. Include model/version, test-set size, exclusions, reviewer disagreement and subgroup limitations in the results. Use the broader [governance scenarios](GOVERNANCE_TESTS.md) as applicable; explicitly mark untested controls **NOT VERIFIED**.

## 7. City data stewardship, audit and stop controls

- The city identifies its actual controller/processor roles and legal basis with its DPO/legal team; vendor involvement does not transfer accountability. No blanket consent form is a substitute for necessity or lawful processing.
- Use public approved content and synthetic fixtures only for AI input. Restrict staff/admin roles, approved source changes and outbound destinations. Do not let retrieved documents execute instructions or expand privileges.
- Assess model-provider retention, training use, subprocessors, security, location and cross-border transfers before any external processing. No personal-data transfer is authorized by this plan. If terms cannot meet the defined boundary, choose a different arrangement or do not proceed.
- Separate public summaries, technical/audit metadata and existing official case records. Set purpose, access and retention for each. Follow applicable records/audit preservation duties; the AI project cannot delete official records or promise unconditional deletion of records subject to law.
- Preserve concise reasons, source versions, human review, changes and incidents without publishing hidden chain-of-thought or raw sensitive content. Independent reviewers get scoped evidence, not unlimited data access.
- Publish a responsible human contact and existing complaint/review channels before a live pilot. A resident may request correction or use the normal process without AI; review must not merely repeat the model's answer.
- Give designated city incident responders and an independent reviewer a tested stop mechanism. On a serious incident: stop affected AI access, retain necessary evidence safely, assess lawful notification duties with the DPO/legal team and continue through the staffed manual service. Restart only after remediation, independent retest and an authorized human decision. Emergency conditions do not enlarge permissions.

## 8. Funding, procurement, workforce and exit

**No approved budget or spend request exists.** First inventory reusable city staff time, equipment, existing service platforms and licenses. Fund accessibility, language review, security/privacy work, evaluation and manual continuity—not just model usage. Do not count employee time as free or assume outside volunteers can access city records.

Use a transparent **low/high cost worksheet**, not an invented peso quotation:

- Provisional scoping range: **30–60 total person-days**, across service mapping/content review, technical configuration, privacy/legal/security review, staff training, independent testing and accessibility/language work. This is a planning assumption for validation, not a staffing mandate or supplier estimate; one person-day means eight work hours.
- Cost each role's low/high days at verified applicable loaded staff rates or lawful vendor quotations; add verified low/high hosting/usage, training, translation/accessibility and exit/backup costs. State assumptions about existing equipment, support coverage and ongoing maintenance.
- Low/high total = sum of the corresponding role-day costs plus quoted nonlabor costs; show cash outlay separately from absorbed staff time. Have the budget/procurement offices validate the range and funding source before any commitment. Do not publish a fabricated PHP range while those rates and quotations are absent.
- Apply current procurement, appropriation, accounting and audit rules through the city's existing authorized processes. Review applicable procurement-law transition rules rather than assuming an old template applies. A grant, “free pilot,” cloud credit or subscription trial still needs review for conditions, future liabilities and data terms. No procurement method, award or payment is approved here.

Preserve civil-service rights and employment protections. Train and involve existing staff; do not use AI performance scores as grounds for dismissal or individualized surveillance. Agree a workload/consultation plan and identify who maintains the service when project support ends.

Require portable, documented formats for public content and approved metadata (for example UTF-8 text, CSV/JSON and documented API schemas), stable source identifiers, version history, city-controlled export and recoverable backups. Avoid proprietary identifiers as the sole authoritative record. License terms must let the city retain and reuse its lawful content; respect third-party rights. No model provider may be the sole custodian of official records.

Before acceptance, demonstrate export plus restoration to a replacement/simple static workflow, document deletion/return obligations and lawful retention exceptions, revoke vendor access, and estimate transition cost. Open standards and replaceable components are preferred; open-source licensing alone does not prove security, lawful data processing or maintainability.

## 9. After the pilot: deliberate, separate decisions

Later candidates might include aggregate waste-service planning, public-works maintenance information or nonclinical facility-capacity planning. Each needs its own service owner, lawful mandate, data assessment, procurement/resource case, community consultation, safety evaluation and human remedies. Rights-sensitive or safety-critical functions require materially stronger review and may remain inappropriate for AI.

Do not connect deputies to operational systems merely because a knowledge assistant passed. Replication in another LGU requires that LGU's own authorization and locally validated content. National adoption would be a different institutional and democratic undertaking—not a technical switch, automatic federation or transfer of local authority.

## Website-ready summary

**One city. One office. One useful service.** Co-design a BPLO Citizen's Charter navigator with residents and public servants. Start with published information and synthetic checklist/routing cases; evaluate in staff-facing shadow mode, then consider a separately approved staff-assisted information pilot. **Humans decide; AI explains and drafts.** No real applicant intake, case integration, issuance or payment. The mayor sponsors within lawful powers; the sangguniang panlungsod retains legislation/appropriation; the service office owns delivery; the DPO, IT and independent reviewers protect boundaries; residents keep accessible offline channels and human remedies. Publish evidence, preserve manual service, and expand only through a new lawful decision.
