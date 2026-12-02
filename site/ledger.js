/* LGU decision dossier: deterministic, page-only fixtures; no backend or persistence. */
'use strict';
(() => {
  const definitions = {
    agriculture: {
      id: 'LGU-EXT-004', title: 'Agriculture extension inquiry', deputy: 'Agriculture service desk · advisory pilot', owner: 'City agriculture officer (fictional role assignment)',
      request: 'Route a community growers’ request for a soil-management information session to an appropriate extension officer. No subsidy, land-rights decision or pesticide recommendation is authorized.',
      facts: ['One group inquiry; no household names or plot coordinates.', 'Preferred session window: next working week.', 'The requested output is an appointment proposal, not agronomic advice.'],
      evidence: [
        ['Request digest', 'Synthetic intake desk / EXT-04', '2026-12-01', 'validated', 'Group topic and availability are recorded without identifying growers.'],
        ['Service-scope checklist', 'Synthetic city service catalog / v1', '2026-12-02', 'validated', 'An information-session referral fits the exercise scope; subsidies and land disputes do not.'],
        ['Extension officer availability', 'Synthetic duty roster / R-04', '2026-11-01', 'stale', 'Roster is older than the fictional seven-day freshness limit. A current schedule is needed.'],
        ['Session-location availability', 'Synthetic venue desk / V-04', '2026-12-02', 'conflicting', 'Two fixture records disagree about room availability. Resolve the conflict before routing.'],
        ['Receiving-office acknowledgment', 'Synthetic extension inbox / ACK-04', '2026-12-02', 'missing', 'No receiving officer has acknowledged the proposed referral.']
      ],
      alternatives: [['A · Propose an officer-led session', 'Preferred after evidence holds clear.', 'Uses an existing information service; requires current availability and acceptance.'], ['B · Provide a general service-directory referral', 'Lower coordination burden.', 'No appointment promise; the group must contact the office independently.'], ['C · Return for clarification', 'Appropriate if scope changes.', 'Adds delay but avoids treating an inquiry as a subsidy or land-rights claim.']],
      recommendation: 'Draft a referral for human approval only after roster, venue and receiving-office evidence are complete. Do not infer entitlement, recommend chemicals or allocate funds.',
      scope: 'An information-session referral only; no expenditure or substantive agricultural determination.'
    },
    transportation: {
      id: 'LGU-SAN-012', title: 'Sanitation pickup schedule', deputy: 'Sanitation service desk · advisory pilot', owner: 'City environment / sanitation supervisor (fictional role assignment)',
      request: 'Prepare a revised pickup window for one fictional collection zone after a missed service. The task is scheduling within an existing service, not procurement, penalties or traffic enforcement.',
      facts: ['One collection zone; no household addresses.', 'One existing vehicle and crew are considered.', 'No additional spending or unapproved route expansion is permitted.'],
      evidence: [
        ['Missed-service digest', 'Synthetic zone service desk / SAN-12', '2026-12-01', 'validated', 'Two aggregate service reports describe one missed pickup. No resident identifiers.'],
        ['Existing route mandate', 'Synthetic route register / ROUTE-12', '2026-12-02', 'validated', 'The zone is inside the fixture’s existing collection service.'],
        ['Vehicle and crew availability', 'Synthetic dispatch board / DIS-12', '2026-11-15', 'stale', 'Dispatch snapshot exceeds the fictional seven-day freshness limit.'],
        ['Disposal-site receiving window', 'Synthetic receiving desk / WIN-12', '2026-12-02', 'conflicting', 'Receiving desk lists 08:00; dispatch copy lists 10:00. Neither is privileged automatically.'],
        ['Supervisor acknowledgment', 'Synthetic sanitation desk / ACK-12', '2026-12-02', 'missing', 'The receiving supervisor has not confirmed the proposed slot.']
      ],
      alternatives: [['A · Next available existing-route slot', 'Preferred after dispatch validation.', 'Avoids extra spending; service is delayed until a verified slot exists.'], ['B · Human dispatch triage', 'Appropriate for an unresolved constraint.', 'Uses staff time but handles conflicting capacity or receiving-window evidence.'], ['C · Add a special collection run', 'Outside this exercise’s authorization.', 'Might be faster but needs separate staffing, spending and safety approval; not executable here.']],
      recommendation: 'Prepare the next verified existing-route slot for supervisor review. Do not dispatch while vehicle capacity or receiving-window evidence is unresolved.',
      scope: 'A proposed adjustment inside an existing route; no dispatch command, procurement or penalty.'
    },
    health: {
      id: 'LGU-CLN-007', title: 'Public clinic supplies request', deputy: 'Health service desk · advisory pilot', owner: 'City health supply officer (fictional role assignment)',
      request: 'Route a clinic request for ten unopened boxes of examination gloves to the authorized supply officer for stock verification. No diagnosis, prescribing, patient prioritization or stock release is automated.',
      facts: ['One clinic-level request, ten synthetic boxes.', 'No patient information or clinical judgment.', 'Existing inventory is considered; this is not a purchase order.'],
      evidence: [
        ['Clinic request digest', 'Synthetic clinic store desk / CLN-07', '2026-12-01', 'validated', 'Requested quantity and item category only; no patient records.'],
        ['Service-scope checklist', 'Synthetic supplies catalog / v1', '2026-12-02', 'validated', 'Routing the request is in scope; releasing medical stock is not.'],
        ['Usable-stock count', 'Synthetic city stock card / STK-07', '2026-11-18', 'stale', 'A count older than the fictional seven-day limit cannot establish available stock.'],
        ['Quantity reconciliation', 'Synthetic clinic tally / QTY-07', '2026-12-02', 'conflicting', 'Request says ten boxes; a supporting tally says eight. Reconcile rather than assume.'],
        ['Supply-officer acknowledgment', 'Synthetic health supplies inbox / ACK-07', '2026-12-02', 'missing', 'No authorized receiving officer has accepted the routing request.']
      ],
      alternatives: [['A · Route for stock verification', 'Preferred once the request is reconciled.', 'Preserves an accountable supply officer’s role; does not promise stock availability.'], ['B · Ask the clinic to reconcile the quantity', 'Required while quantities conflict.', 'Delays routing but prevents a false precision in the request.'], ['C · Purchase replacement stock', 'Outside this exercise’s authorization.', 'Requires separate procurement, budget and supply controls; no purchase is made here.']],
      recommendation: 'Reconcile the requested quantity, obtain a current stock record, then draft a verification referral. The responsible supply officer—not the interface—decides any stock movement.',
      scope: 'Request routing only; no stock release, purchasing or clinical action.'
    },
    education: {
      id: 'LGU-SCH-009', title: 'School facility maintenance routing', deputy: 'Education facilities desk · advisory pilot', owner: 'LGU engineering intake officer, coordinating with the school (fictional role assignment)',
      request: 'Route a report of a leaking classroom roof for a human technical assessment. This does not certify structural safety, close a school, award a contract or authorize repairs.',
      facts: ['One facility-level report; no pupil or staff names.', 'The reported issue is a roof leak, not an engineering finding.', 'School and competent engineering authorities retain their roles.'],
      evidence: [
        ['Facility report digest', 'Synthetic school facilities desk / SCH-09', '2026-12-01', 'validated', 'Aggregate report only. No photos of people or identifying schedules.'],
        ['Referral-scope checklist', 'Synthetic interoffice referral guide / v1', '2026-12-02', 'validated', 'Human inspection referral is in scope; structural certification and contracts are not.'],
        ['Engineering intake availability', 'Synthetic inspection queue / ENG-09', '2026-11-20', 'stale', 'The queue snapshot exceeds the fictional seven-day freshness limit.'],
        ['Location reconciliation', 'Synthetic facility asset register / LOC-09', '2026-12-02', 'conflicting', 'Two fixture records identify different classroom wings; no site is chosen automatically.'],
        ['School acknowledgment', 'Synthetic facilities inbox / ACK-09', '2026-12-02', 'missing', 'The school has not confirmed the referral location and receiving contact role.']
      ],
      alternatives: [['A · Refer for human technical assessment', 'Preferred after location reconciliation.', 'No safety assurance or repair award; a qualified human must inspect.'], ['B · Return for location confirmation', 'Required while records conflict.', 'Adds a coordination step but avoids sending an inspection to the wrong facility wing.'], ['C · Authorize immediate repairs', 'Outside this exercise’s authorization.', 'Needs competent safety, budget and procurement decisions; unavailable in this prototype.']],
      recommendation: 'Reconcile the location, then draft an inspection referral for accountable human review. Escalate any immediate safety concern through the school’s actual emergency procedures, not this page.',
      scope: 'Human-assessment referral only; no safety certification, school closure or repair contract.'
    }
  };
  const create = key => ({ key, version: 1, decisionVersion: null, state: 'review', legalHold: false, revisionHold: false, selected: 0, events: ['v1 · Intake fixture opened; two of five required records marked validated. No authorization.'], evidence: definitions[key].evidence.map(row => ({title:row[0],source:row[1],date:row[2],status:row[3],note:row[4]})) });
  const coverage = dossier => dossier.evidence.filter(e => e.status === 'validated').length;
  const blocked = dossier => dossier.legalHold || dossier.revisionHold || coverage(dossier) !== dossier.evidence.length;
  // Shared pure reducer is exported for Node tests; UI never sends the state off page.
  function transition(dossier, action, value) {
    const next = JSON.parse(JSON.stringify(dossier));
    const record = message => next.events.push(`v${next.version} · ${message}`);
    const change = message => { next.version++; next.decisionVersion=null; next.state='review'; record(message+' Prior authorization invalidated.'); };
    // An appeal is latched: only an explicitly new teaching fixture (or reset) leaves it.
    if(next.state==='appeal' && action!=='preset') return next;
    if (action === 'evidence') {
      if (!['validated','missing','stale','conflicting'].includes(value.status) || !next.evidence[value.index]) return next;
      const item=next.evidence[value.index]; item.status=value.status;
      if(value.status === 'validated') {item.date='2026-12-02';item.note='Replacement fixture record marked current and consistent by the simulated reviewer. This is an exercise assertion, not independent verification.';}
      change(`${item.title}: ${value.status}.`);
    } else if(action === 'preset') {
      if(!['incomplete','ready','legal'].includes(value)) return next;
      next.evidence=definitions[next.key].evidence.map(row=>({title:row[0],source:row[1],date:value==='incomplete'?row[2]:'2026-12-02',status:value==='incomplete'?row[3]:'validated',note:value==='incomplete'?row[4]:'Complete fixture supplied for this exercise; no real verification occurred.'}));
      next.legalHold=value==='legal';next.revisionHold=false;
      change(`New exercise fixture loaded: ${value}. ${next.legalHold?'Unresolved legal/rights scope hold; no reviewer override.':'Scope hold absent in this fixture; this is not a legal determination.'}`);
    } else if(action === 'ask') {
      const index=next.evidence.findIndex(e=>e.status!=='validated');const i=index<0?next.evidence.length-1:index;
      next.evidence[i].status='missing';next.evidence[i].note='Simulated human reviewer requested replacement evidence; a response must be recorded before approval.';
      next.selected=i;change(`Additional evidence requested: ${next.evidence[i].title}.`);
    } else if(action === 'revision') {next.revisionHold=true;change('Human requested a revised recommendation; draft hold opened.');}
    else if(action === 'revised' && next.revisionHold) {next.revisionHold=false;change('A revised fixture draft was recorded; accountable review is required again.');}
    else if(action === 'approve' && next.state==='review' && !blocked(next)) {next.state='approved';next.decisionVersion=next.version;record('Human authorized this version’s bounded referral proposal only. Nothing executed.');}
    else if(action === 'reject' && next.state==='review') {next.state='rejected';next.decisionVersion=next.version;record('Human rejected the draft; no action authorized.');}
    else if(action === 'appeal' && ['approved','rejected'].includes(next.state)) {next.state='appeal';next.decisionVersion=null;record('Appeal recorded; any authorization suspended pending competent independent human review.');}
    return next;
  }
  if(typeof module!=='undefined' && module.exports) module.exports={definitions,create,coverage,blocked,transition};
  if(typeof document==='undefined')return;
  document.addEventListener('DOMContentLoaded', () => {
    const root=document.getElementById('transparency');if(!root)return;
    const $=id=>document.getElementById(id);
    const cases=Object.fromEntries(Object.keys(definitions).map(key=>[key,create(key)]));
    let key='agriculture', restricted=false;
    const list=(id,strings)=>{const el=$(id);el.replaceChildren();strings.forEach(text=>{const li=document.createElement('li');li.textContent=text;el.append(li);});};
    function inspect(index) {
      cases[key].selected=index;const item=cases[key].evidence[index];
      $('ledger-evidence-title').textContent=item.title;
      $('ledger-evidence-source').textContent=item.source;
      $('ledger-evidence-date').textContent=item.date+' · fixed exercise calendar';
      $('ledger-evidence-status').textContent=item.status;
      $('ledger-evidence-note').textContent=item.note;
      root.querySelectorAll('[data-evidence]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.evidence)===index)));
      $('ledger-evidence-controls').hidden=!restricted;
      root.querySelectorAll('[data-evidence-status]').forEach(b=>b.disabled=cases[key].state==='appeal');
    }
    function render() {
      const d=cases[key], def=definitions[key], count=coverage(d), hold=blocked(d);
      root.querySelectorAll('[data-decision]').forEach(b=>{b.classList.toggle('simulator__option--active',b.dataset.decision===key);b.setAttribute('aria-pressed',String(b.dataset.decision===key));});
      $('sim-deputy').textContent=def.deputy;
      $('sim-title').textContent=def.title;
      $('ledger-id').textContent=`${def.id} · v${d.version}`;
      $('ledger-coverage').textContent=`${count} / ${d.evidence.length}`;
      const status=d.state==='appeal'?'APPEAL · AUTHORIZATION SUSPENDED':d.state==='approved'?'HUMAN APPROVED · NOT EXECUTED':d.state==='rejected'?'HUMAN REJECTED':d.legalHold?'LEGAL / RIGHTS HOLD':d.revisionHold?'REVISION HOLD':count<d.evidence.length?'EVIDENCE HOLD':'AWAITING HUMAN REVIEW';
      $('sim-status').textContent=status;
      $('ledger-request').textContent=def.request;
      list('ledger-facts',def.facts);
      $('ledger-owner').textContent=def.owner;
      $('ledger-scope').textContent=def.scope;
      $('ledger-recommendation').textContent=def.recommendation+(d.revisionHold?' Revision requested: the proposal must be rechecked before approval.':'');
      $('ledger-public-summary').textContent=`${def.id}: ${def.title}. ${status.toLowerCase()}. Only a bounded referral proposal is in scope. No real service action or expenditure. Public output would require lawful release and redaction; the case and audit records would remain access-controlled.`;
      $('ledger-review-state').textContent=`${status}. Dossier version ${d.version}; decision recorded for version: ${d.decisionVersion===null?'none':d.decisionVersion}; authorized version: ${d.state==='approved'?d.decisionVersion:'none'}. A human role label is not an authenticated signature.`;
      const evidence=$('ledger-evidence-register');evidence.replaceChildren();
      d.evidence.forEach((e,i)=>{const li=document.createElement('li'),button=document.createElement('button'),title=document.createElement('strong'),meta=document.createElement('span');button.type='button';button.dataset.evidence=i;button.setAttribute('aria-controls','ledger-evidence-inspector');title.textContent=e.title;meta.textContent=`${e.status.toUpperCase()} · ${e.date}`;button.append(title,meta);button.addEventListener('click',()=>inspect(i));li.append(button);evidence.append(li);});
      list('ledger-checks',[
        `${d.legalHold?'HOLD':'PASS (fixture only)'} · Scope gate: ${d.legalHold?'unresolved lawful-authority / rights constraint; approval cannot override it':'referral only, no substantive decision or spending authority'}.`,
        `${count===d.evidence.length?'PASS':'HOLD'} · Evidence gate: ${count}/${d.evidence.length} required records marked validated; missing, stale or conflicting records block approval.`,
        `${d.revisionHold?'HOLD':'PASS (fixture only)'} · Draft gate: ${d.revisionHold?'revised recommendation requested':'no open draft revision request'}.`,
        'LIMIT · Human-authority gate: this browser does not authenticate officials, verify legal mandates or issue a real authorization.'
      ]);
      const alternatives=$('ledger-alternatives');alternatives.replaceChildren();
      def.alternatives.forEach(row=>{const article=document.createElement('article'),h=document.createElement('h5'),tag=document.createElement('strong'),p=document.createElement('p');h.textContent=row[0];tag.textContent=row[1];p.textContent=row[2];article.append(h,tag,p);alternatives.append(article);});
      $('ledger-public-view').setAttribute('aria-pressed',String(!restricted));$('ledger-review-view').setAttribute('aria-pressed',String(restricted));
      $('ledger-internal').hidden=!restricted;
      $('ledger-view-note').textContent=restricted?'Synthetic review view: every record is fictional. This toggle is not authentication or an access-control boundary. In production, private records need server-enforced permissions.':'Public summary view: redacted output is distinct from restricted case evidence. The fictional review view is available below for learning; it is not a real private-data boundary.';
      const actions={approve:hold||d.state!=='review',reject:d.state!=='review',appeal:!['approved','rejected'].includes(d.state),revised:!d.revisionHold||d.state==='appeal',ask:d.state==='appeal',revision:d.state==='appeal'};
      Object.entries(actions).forEach(([action,disabled])=>$('ledger-'+action).disabled=disabled);
      list('ledger-history',[...d.events].reverse());
      $('ledger-event-count').textContent=`${d.events.length} page-only events`;
      inspect(d.selected);
    }
    root.querySelectorAll('[data-decision]').forEach(b=>{b.disabled=false;b.addEventListener('click',()=>{key=b.dataset.decision;render();});});
    root.querySelectorAll('[data-ledger-action]').forEach(b=>{b.disabled=false;b.addEventListener('click',()=>{cases[key]=transition(cases[key],b.dataset.ledgerAction);render();});});
    root.querySelectorAll('[data-ledger-preset]').forEach(b=>{b.disabled=false;b.addEventListener('click',()=>{cases[key]=transition(cases[key],'preset',b.dataset.ledgerPreset);render();});});
    root.querySelectorAll('[data-evidence-status]').forEach(b=>{b.disabled=false;b.addEventListener('click',()=>{cases[key]=transition(cases[key],'evidence',{index:cases[key].selected,status:b.dataset.evidenceStatus});render();});});
    $('ledger-public-view').disabled=false;$('ledger-review-view').disabled=false;$('ledger-reset').disabled=false;
    $('ledger-public-view').addEventListener('click',()=>{restricted=false;render();});
    $('ledger-review-view').addEventListener('click',()=>{restricted=true;render();});
    $('ledger-reset').addEventListener('click',()=>{cases[key]=create(key);render();});
    root.classList.add('ledger-ready');render();
  });
})();
