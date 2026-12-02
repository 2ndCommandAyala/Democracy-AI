# Democracy AI: constitutional grounding

**Status: research-grounded, nonbinding prototype design.** This is not a constitution, legal opinion, government program, compliance certification, or authorization to exercise public power. “Deputy” means a software assistant, not a public office. Read [CHARTER.md](CHARTER.md), [DEPUTY_DIRECTIVES.md](DEPUTY_DIRECTIVES.md), and [GOVERNANCE_TESTS.md](GOVERNANCE_TESTS.md) together.

## Sources actually retrieved

Public pages were fetched and relevant provisions inspected on **2026-12-02 UTC**. The dates below record retrieval, not enactment or a certification that all later law has been checked. LawPhil republishes primary legal texts; it is not the government publisher.

1. **Philippine Constitution (1987)** — [LawPhil full text](https://lawphil.net/consti/cons1987.html), retrieved successfully. Article II §1: sovereignty resides in the people. Article III §§1–4, 7, 11: due process/equal protection, searches, communications privacy, expression/petition, public information subject to lawful limitations, and access to justice. Article VI §1 vests legislative power in Congress, with the initiative/referendum reservation; Article VII §1 vests executive power in the President; Article VIII §1 vests judicial power in the courts. These are constitutional institutions, not permissions to assign their offices to software.
2. **Republic Act No. 10173 (Data Privacy Act of 2012)** — [LawPhil full text](https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html), retrieved successfully. §§11–13 address proportionality/purpose, lawful processing criteria, and sensitive/privileged information; §§16–18 address data-subject rights, transmissibility, and portability; §19 provides qualifications; §§20–22 address security, transfer accountability, and government-sensitive information. The [National Privacy Commission Act page](https://privacy.gov.ph/data-privacy-act/) returned **HTTP 403** and was **not retrieved**. No claim is made to have checked current NPC implementing rules, circulars, or advisory opinions. A production review must do so.
3. **US Constitution** — [National Archives transcript](https://www.archives.gov/founding-docs/constitution-transcript), retrieved successfully. Article I §§1, 8, 9; Article II §1; Article III §1; Articles V–VI establish the relevant allocation of powers, appropriation constraint, amendment process, and supremacy framework. Read with amendments, not as an unchanged 1787 rulebook.
4. **US Bill of Rights** — [National Archives transcript](https://www.archives.gov/founding-docs/bill-of-rights-transcript), retrieved successfully. Amendments I, IV, V and X supply expression, search, due-process and reserved-powers reference points.
5. **US Amendments 11–27** — [National Archives transcript](https://www.archives.gov/founding-docs/amendments-11-27), retrieved successfully. Amendment XIV §1 addresses state action, due process and equal protection. This comparison does not transplant US doctrine into Philippine law.

## Philippine grounding, with a distinct US comparison

The Philippines is a **unitary state with constitutional local autonomy and decentralization**, not a US-style federation. Article X §§1–4 recognizes provinces, cities, municipalities and barangays, directs a decentralizing local government code, and provides presidential **general supervision**, not an unrestricted power to replace local decisions. Article X §§15–21 addresses autonomous regions; this research does not determine present organic-law arrangements or map every current regional competence. A prototype must identify the actual national, local or regional legal authority for each workflow.

The US is **federal**: enumerated federal powers (Article I §8), reserved state/people powers (Amendment X), and federal supremacy within the constitutional framework (Article VI) coexist. A US edition would need separate federal/state/local legal mappings. Similar presidential institutions do not make the two systems interchangeable.

### Constitutional anchors → design consequences

- **Democratic legitimacy:** PH Article II §1; Article V; Article XIII §16. Software may explain and gather participation, but cannot manufacture consent, replace elections, or treat online comments as a legally binding referendum.
- **Separated authority:** PH Articles VI §1, VII §1 and VIII §1. Human institutions remain responsible. Drafting is not enactment; recommendation is not adjudication; an executive sponsor cannot authorize an AI legislature or court.
- **Public money:** PH Article VI §§24–25, 29(1); US Article I §9. A budget simulation neither appropriates funds nor authorizes procurement/payment. PH Article IX-D §§2–3 protects the Commission on Audit's constitutional remit.
- **Independent checks:** PH Article IX-A §1 identifies independent constitutional commissions; Article XI §§1, 5, 12–13 concerns public accountability and the Ombudsman. A prototype review panel and audit deputy do not replace any of them or acquire their powers.
- **Public service:** PH Article IX-B §2(2)–(3) protects merit/fitness and lawful cause for removal/suspension. AI assistance is not a lawful appointment, blanket staff-dismissal ground, or substitute for office qualifications. Changes to staffing require separate applicable-law review and authorized human processes.
- **Rights and privacy:** PH Article III and RA 10173 are constraints, not metrics that efficiency may override. Statutory rights have conditions and exceptions; this prototype deliberately adopts additional safeguards, including no automatic benefit denial. Those safeguards are project policy, not a claim that the statute contains that exact prohibition.
- **Change and emergencies:** PH Article XVII governs constitutional amendment/revision; Article VI §23(2) addresses legislatively authorized emergency powers. A repository vote, emergency flag, or model update cannot amend the Constitution or grant emergency powers. US Article V is a separate constitutional process.

## Research and implementation limits

This is a selected constitutional baseline, not an exhaustive legal survey. Before any real use, qualified Philippine reviewers must assess current statutes, jurisprudence, the Local Government Code, relevant organic laws, civil-service rules, procurement/appropriation rules, sector regulation, accessibility obligations and current NPC issuances. US deployment needs its own review. No such review, institutional adoption, security accreditation, live integration or deployment is represented here.

The documents define desired controls and tests; they do not prove that the prototype implements them. Use synthetic data only. Do not infer production readiness, a complete operating system, secure isolation, or actual authorization from documentation or UI labels.
