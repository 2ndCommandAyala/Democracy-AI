'use strict';
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const base=process.env.BASE_URL||'http://127.0.0.1:8080/';const out=process.env.TEST_OUTPUT||'test-results';fs.mkdirSync(out,{recursive:true});
const results=[];const check=(name,ok)=>{assert(ok,name);results.push({name,passed:true});};
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 for(const width of [1440,390,320]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});const page=await context.newPage();const errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push({url:r.url(),method:r.method()}));
  await page.goto(base,{waitUntil:'networkidle'});await page.locator('#transparency.ledger-ready').waitFor();
  check(width+' city-first hero',/Start with one city/.test(await page.locator('h1').textContent()));
  check(width+' no partner claim',/no partner city selected/i.test(await page.locator('.city-notice').textContent()));
  check(width+' three conditional phases',await page.locator('.city-phases article').count()===3);
  check(width+' five daily workflow steps',await page.locator('.city-workday li').count()===5);
  check(width+' no autonomous national phase',!await page.locator('#implementation').textContent().then(t=>/Phase III.*Autonomous/.test(t)));
  check(width+' initial BPLO isolation',/outside the initial BPLO/i.test(await page.locator('.ledger-disclosure').first().textContent()));
  const ico=page.locator('link[rel="icon"][href*="favicon.ico"]');check(width+' scoped ICO link',await ico.count()===1);
  const response=await context.request.get(new URL(await ico.getAttribute('href'),base).href);const buf=await response.body();check(width+' ICO valid four sizes',response.status()===200&&buf.readUInt16LE(2)===1&&buf.readUInt16LE(4)===4);
  await page.locator('a.btn[href="#implementation"]').click();check(width+' hero reaches pilot',new URL(page.url()).hash==='#implementation');
  await page.locator('#ledger-review-view').click();
  for(const key of ['agriculture','transportation','health','education']){
   await page.locator(`[data-decision="${key}"]`).click();await page.locator('#ledger-reset').click();
   check(width+' '+key+' five inspectable records',await page.locator('[data-evidence]').count()===5);
   check(width+' '+key+' holds approval',await page.locator('#ledger-approve').isDisabled()&&/2\s*\/\s*5/.test(await page.locator('#ledger-coverage').textContent()));
   await page.locator('[data-evidence="2"]').click();check(width+' '+key+' stale provenance',/stale/.test(await page.locator('#ledger-evidence-status').textContent())&&/Synthetic/i.test(await page.locator('#ledger-evidence-source').textContent()));
   await page.locator('[data-ledger-preset="ready"]').click();await page.locator('#ledger-approve').click();
   check(width+' '+key+' version-specific approval',/HUMAN APPROVED/.test(await page.locator('#sim-status').textContent())&&/authorized version: 2/.test(await page.locator('#ledger-review-state').textContent()));
   await page.locator('[data-evidence-status="conflicting"]').click();
   check(width+' '+key+' revision invalidates and retains audit',await page.locator('#ledger-approve').isDisabled()&&/v3/.test(await page.locator('#ledger-id').textContent())&&/Human authorized/.test(await page.locator('#ledger-history').textContent())&&/authorized version: none/.test(await page.locator('#ledger-review-state').textContent()));
  }
  await page.locator('[data-decision="agriculture"]').click();await page.locator('[data-ledger-preset="legal"]').click();
  await page.locator('[data-evidence-status="validated"]').click();check(width+' rights hold survives record correction',await page.locator('#ledger-approve').isDisabled()&&/RIGHTS HOLD/.test(await page.locator('#sim-status').textContent()));
  await page.locator('[data-decision="health"]').click();await page.locator('[data-decision="agriculture"]').click();check(width+' case switch preserves hold/history',await page.locator('#ledger-approve').isDisabled()&&/legal\/rights/i.test(await page.locator('#ledger-history').textContent()));
  await page.locator('[data-ledger-preset="ready"]').click();await page.locator('#ledger-revision').click();check(width+' draft revision blocks',await page.locator('#ledger-approve').isDisabled());await page.locator('#ledger-revised').click();check(width+' revised draft awaits review',!await page.locator('#ledger-approve').isDisabled());
  await page.locator('#ledger-reject').click();check(width+' rejected version is not authorized',/HUMAN REJECTED/.test(await page.locator('#sim-status').textContent())&&/authorized version: none/.test(await page.locator('#ledger-review-state').textContent()));
  await page.locator('#ledger-appeal').click();check(width+' appeal suspends and latches',await page.locator('#ledger-approve').isDisabled()&&await page.locator('#ledger-ask').isDisabled()&&/SUSPENDED/.test(await page.locator('#sim-status').textContent()));
  await page.locator('[data-decision="education"]').click();await page.locator('[data-decision="agriculture"]').click();check(width+' appeal survives case switch',/SUSPENDED/.test(await page.locator('#sim-status').textContent()));
  await page.locator('[data-ledger-preset="ready"]').click();check(width+' new fixture preserves prior appeal history',/Appeal recorded/.test(await page.locator('#ledger-history').textContent())&&/AWAITING/.test(await page.locator('#sim-status').textContent()));
  await page.locator('#ledger-public-view').click();check(width+' public view hides synthetic dossier',!await page.locator('#ledger-internal').isVisible());await page.locator('#ledger-review-view').focus();await page.keyboard.press('Enter');check(width+' keyboard reveals review with explicit limitation',await page.locator('#ledger-internal').isVisible()&&/not authentication/.test(await page.locator('#ledger-view-note').textContent()));
  await page.locator('#ledger-reset').click();check(width+' reset explicitly resets case history',await page.locator('#ledger-history li').count()===1);
  check(width+' no overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('#ledger-evidence-register').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('#main-nav a[href="#transparency"]').classList.contains('site-nav__link--active'));await page.mouse.move(0,0);await page.locator('#ledger-review-view').evaluate(e=>e.blur());await page.screenshot({path:path.join(out,`city-${width}-ledger.png`)});
  await page.locator('#implementation').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('#main-nav a[href="#implementation"]').classList.contains('site-nav__link--active'));await page.mouse.move(0,0);await page.screenshot({path:path.join(out,`city-${width}-pilot.png`)});
  await page.locator('#theme-toggle').click();await page.locator('#ledger-evidence-register').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('#main-nav a[href="#transparency"]').classList.contains('site-nav__link--active'));await page.mouse.move(0,0);await page.screenshot({path:path.join(out,`city-${width}-ledger-light.png`)});
  check(width+' no script errors',errors.length===0);check(width+' no network mutations',requests.every(r=>r.method==='GET'));check(width+' no runtime third-party assets',requests.every(r=>new URL(r.url).origin===new URL(base).origin));await context.close();
 }
 const context=await browser.newContext({javaScriptEnabled:false,reducedMotion:'reduce',viewport:{width:390,height:844}});const page=await context.newPage();await page.goto(base);
 check('no JS initial dossier readable',await page.locator('#ledger-internal').isVisible());check('no JS ledger actions disabled',await page.locator('#ledger-approve').isDisabled());check('no JS pilot readable',await page.locator('.city-workday').isVisible());check('no JS five evidence descriptions',await page.locator('#ledger-evidence-register li').count()===5);await context.close();
}finally{await browser.close();fs.writeFileSync(path.join(out,'city-results.json'),JSON.stringify({base,checks:results.length,results},null,2));}
console.log(JSON.stringify({cityChecks:results.length,passed:true}));})().catch(e=>{console.error(e);process.exitCode=1;});
