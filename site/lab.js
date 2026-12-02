/* Transparent local toy models. No network, personal data or persistence. */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('lab-enhanced');
  const $ = id => document.getElementById(id);
  const process = [
    ['Citizen request','The citizen starts the process.','Accessible online and offline channels capture only necessary data under an applicable lawful basis, with consent where appropriate. A person can request assistance or a human-only route.','Applicable law and citizen rights; consent where required. No automatic entitlement decision.'],
    ['Legal & data check','Check the mandate before the model.','Staff verify the legal basis, relevant rights, data quality and necessity. An unresolved legal or rights constraint blocks execution; missing evidence returns to the citizen with an explanation.','Law and protected rights; not a model confidence score.'],
    ['AI recommendation','A recommendation, with its limits attached.','An advisory tool proposes options and records assumptions, source provenance, uncertainty and alternatives. A recommendation cannot create law, determine political priorities or authorize itself.','Advisory only; an accountable human owns the decision.'],
    ['Human review','Name the person responsible.','An authorized official checks evidence, proportionality and the affected person’s circumstances. They can approve within their lawful mandate, reject, seek more evidence or stop the process. Approval cannot remove a legal or rights hold.','Accountable human official, constrained by law.'],
    ['Bounded execution','Act only inside the approved envelope.','A narrowly scoped service carries out the authorized instruction under spending, access and time limits. Execution must be reversible where possible, monitored and capable of being stopped.','Specific delegated permission; never a general mandate.'],
    ['Audit & appeal','The decision must remain contestable.','Privacy-preserving records support independent audits. Affected people receive reasons and accessible human appeal. A contested action can be paused, corrected or reversed by the competent authority.','Independent human review and due process.']
  ];
  document.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
    const i = Number(button.dataset.step), row = process[i];
    document.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const detail = $('process-detail');
    detail.querySelector('span').textContent = `0${i + 1} / ${row[0].toUpperCase()}`;
    detail.querySelector('h3').textContent = row[1];
    detail.querySelector('p').textContent = row[2];
    detail.querySelector('strong').textContent = `Authority: ${row[3]}`;
  }));

  const names = ['Health','Education','Transport','Resilience'];
  const colors = ['#7ddbd9','#a9b8f5','#d7ab65','#c6d6c2'];
  const needs = [35,30,25,20];
  const sliders = [...document.querySelectorAll('[data-budget]')];
  let allocations = [25,25,25,25];
  function renderBudget(message) {
    $('budget-total').textContent = allocations.reduce((a,b) => a+b,0).toFixed(0);
    const ring = $('budget-ring');
    ring.replaceChildren();
    let offset = 0;
    allocations.forEach((value, i) => {
      sliders[i].value = String(value);
      $('budget-value-'+i).textContent = value.toFixed(1);
      $('coverage-'+i).textContent = Math.min(100, value / needs[i] * 100).toFixed(0) + '%';
      const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
      Object.entries({cx:50,cy:50,r:36,fill:'none',stroke:colors[i],'stroke-width':10,pathLength:100,'stroke-dasharray':`${value} ${100-value}`,'stroke-dashoffset':-offset}).forEach(([key,val]) => circle.setAttribute(key,String(val)));
      ring.append(circle); offset += value;
    });
    ring.setAttribute('aria-label', names.map((n,i) => `${n} ${allocations[i].toFixed(1)} units`).join(', '));
    $('budget-tradeoff').textContent = message;
  }
  sliders.forEach((slider, i) => slider.addEventListener('input', () => {
    const requested = Number(slider.value), oldOther = allocations.reduce((sum,v,j) => j === i ? sum : sum+v, 0);
    allocations = allocations.map((v,j) => j === i ? requested : oldOther > 0 ? (100-requested)*v/oldOther : (100-requested)/3);
    renderBudget(`${names[i]} receives ${requested.toFixed(1)} units. The other three services share ${(100-requested).toFixed(1)} units. Total remains 100; no new resources are created.`);
  }));
  document.querySelectorAll('[data-preset]').forEach(button => button.addEventListener('click', () => {
    allocations = button.dataset.preset === 'health' ? [45,20,20,15] : button.dataset.preset === 'resilience' ? [20,20,20,40] : [25,25,25,25];
    renderBudget(button.dataset.preset === 'balanced' ? 'Balanced allocation: 25 units each. Fictional needs total 110, so a 100-unit budget cannot meet every need.' : `${button.textContent} preset. Resources are redistributed, not increased; inspect the coverage tradeoffs below each slider.`);
  }));
  renderBudget('Balanced allocation: 25 units each. Fictional needs total 110, so a 100-unit budget cannot meet every need.');

  // This is a finite-state demonstration, not legal interpretation or AI inference.
  let state = 'review', events = [], serial = 0;
  const inputs = ['case-scenario','case-data','case-risk','case-threshold','case-hold'];
  function rules() {
    const hold = $('case-scenario').value === 'rights' || $('case-hold').checked;
    const incomplete = Number($('case-data').value) < 80;
    const enhanced = Number($('case-risk').value) >= Number($('case-threshold').value);
    return {hold,incomplete,enhanced};
  }
  function log(message) {
    events.unshift(`${String(++serial).padStart(3,'0')} · ${message}`);
    const list = $('case-audit'); list.replaceChildren();
    events.slice(0,40).forEach(text => { const li = document.createElement('li'); li.textContent = text; list.append(li); });
    $('audit-count').textContent = `${serial} event${serial === 1 ? '' : 's'}`;
  }
  function renderCase() {
    const r = rules();
    $('case-data-value').textContent = $('case-data').value + '%';
    $('case-risk-value').textContent = $('case-risk').value + ' / 100';
    $('case-threshold-value').textContent = $('case-threshold').value + ' / 100';
    let status, title, explanation;
    if (state === 'stopped') [status,title,explanation] = ['STOPPED','Execution disabled','Emergency stop is latched. Reset is required before this toy case can proceed.'];
    else if (state === 'appeal') [status,title,explanation] = ['APPEAL PENDING','Independent human review requested','Execution is suspended. This demo has no independent tribunal; reset to explore a new case. Any legal or rights hold remains binding.'];
    else if (state === 'rejected') [status,title,explanation] = ['REJECTED BY HUMAN','No action authorized','The human reviewer rejected this proposal. The citizen can appeal; no execution occurs.'];
    else if (r.hold) [status,title,explanation] = ['LEGAL / RIGHTS HOLD','Approval cannot override this boundary','An unresolved legal or rights issue blocks execution. A human must resolve it through a lawful process outside this demo. The rights scenario always retains this hold.'];
    else if (r.incomplete) [status,title,explanation] = ['DATA HOLD','Request more evidence','Data completeness is below the fictional 80% minimum. Approval is blocked, regardless of risk or threshold.'];
    else if (state === 'approved') [status,title,explanation] = ['BOUNDED EXECUTION · SIMULATED',r.enhanced ? 'Enhanced review acknowledged' : 'Human approval recorded','Only this fictional case is authorized under the displayed constraints. A local audit entry is created; no service, payment or real decision is executed.'];
    else if (r.enhanced) [status,title,explanation] = ['ENHANCED HUMAN REVIEW','Risk meets the review threshold','The toy rule requires an additional review acknowledgment. Approve records that acknowledgment and a bounded authorization; it is not evidence of safety.'];
    else [status,title,explanation] = ['AWAITING HUMAN REVIEW','Ready for standard review','Data meets the minimum; risk is below the threshold. A human decision is still required.'];
    $('case-state').textContent = status; $('case-title').textContent = title; $('case-explanation').textContent = explanation;
    const terminal = ['stopped','appeal','rejected','approved'].includes(state);
    $('case-approve').disabled = r.hold || r.incomplete || terminal;
    $('case-reject').disabled = terminal;
    $('case-appeal').disabled = ['stopped','appeal'].includes(state);
    $('case-stop').disabled = state === 'stopped';
    inputs.forEach(id => $(id).disabled = state === 'stopped' || state === 'appeal');
    if ($('case-scenario').value === 'rights') { $('case-hold').checked = true; $('case-hold').disabled = true; }
  }
  function changed(event) {
    if (event.target.id === 'case-scenario') {
      const defaults = {permit:[90,20,false],grant:[85,65,false],rights:[95,80,true]}[$('case-scenario').value];
      $('case-data').value = defaults[0]; $('case-risk').value = defaults[1]; $('case-hold').checked = defaults[2];
    }
    state = 'review'; renderCase();
  }
  inputs.forEach(id => {
    $(id).addEventListener(id === 'case-scenario' || id === 'case-hold' ? 'change' : 'input', changed);
    $(id).addEventListener('change', () => { log('Inputs changed; prior authorization invalidated. ' + $('case-state').textContent + '.'); });
  });
  $('case-approve').addEventListener('click', () => { const r=rules(); if(r.hold || r.incomplete || state !== 'review') return; state='approved'; log(r.enhanced ? 'Human acknowledged enhanced review and approved bounded simulated execution.' : 'Human approved bounded simulated execution.'); renderCase(); });
  $('case-reject').addEventListener('click', () => { if(state !== 'review') return; state='rejected'; log('Human rejected recommendation. No execution.'); renderCase(); });
  $('case-appeal').addEventListener('click', () => { if(['stopped','appeal'].includes(state)) return; state='appeal'; log('Citizen appeal opened; execution suspended for independent human review.'); renderCase(); });
  $('case-stop').addEventListener('click', () => { if(state==='stopped') return; state='stopped'; log('Emergency stop latched. All execution disabled.'); renderCase(); });
  function reset() {
    state='review'; events=[]; serial=0; $('case-scenario').value='permit'; $('case-data').value=90; $('case-risk').value=20; $('case-threshold').value=50; $('case-hold').checked=false;
    renderCase(); log('Synthetic case opened. Awaiting accountable human review.');
  }
  $('case-reset').addEventListener('click',reset); reset();

  // Make legacy controls expose their existing interactions to assistive tech.
  const menu = $('menu-toggle'); menu.setAttribute('aria-controls','main-nav'); menu.setAttribute('aria-expanded','false');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded',String($('main-nav').classList.contains('site-nav--open'))));
  document.querySelectorAll('#main-nav a').forEach(a => a.addEventListener('click',()=>menu.setAttribute('aria-expanded','false')));
  document.querySelectorAll('.flow-diagram__item').forEach(el => {el.setAttribute('role','button');el.setAttribute('aria-controls','purpose-inspector');});
  const tabButtons=[...document.querySelectorAll('.tabs__button')];
  document.querySelector('.tabs__nav').setAttribute('role','tablist');
  function syncTabs(){tabButtons.forEach(b=>{const active=b.classList.contains('tabs__button--active'); b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1; const panel=$(b.dataset.tab+'-tab');panel.setAttribute('aria-hidden',String(!active));});}
  tabButtons.forEach((b,i)=>{ b.id='tab-'+b.dataset.tab;b.setAttribute('role','tab');b.setAttribute('aria-controls',b.dataset.tab+'-tab');const panel=$(b.dataset.tab+'-tab');panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);b.addEventListener('click',syncTabs);b.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?tabButtons.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabButtons.length)%tabButtons.length;tabButtons[next].click();tabButtons[next].focus();}});});syncTabs();
  document.querySelectorAll('.simulator__option').forEach(button=>{button.setAttribute('aria-pressed',String(button.classList.contains('simulator__option--active')));button.addEventListener('click',()=>document.querySelectorAll('.simulator__option').forEach(b=>b.setAttribute('aria-pressed',String(b===button))));});
});
