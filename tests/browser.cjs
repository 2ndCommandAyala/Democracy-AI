const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.BASE_URL || 'http://127.0.0.1:8080/';
const output = process.env.TEST_OUTPUT || 'test-results';
fs.mkdirSync(output, { recursive: true });
const results = [];
const check = (name, condition) => { assert(condition, name); results.push({ name, passed: true }); };
(async () => {
 const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try {
  for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:740}]) {
   const context = await browser.newContext({viewport,reducedMotion:'reduce'});
   const page = await context.newPage(); const errors=[],writes=[];
   page.on('pageerror',e=>errors.push(e.message)); page.on('request',r=>{if(r.method()!=='GET')writes.push(r.method());});
   const response = await page.goto(base,{waitUntil:'networkidle'});
   check(`${viewport.width} document HTTP 200`,response.status()===200);
   await page.locator('body.lab-enhanced').waitFor();
   check(`${viewport.width} no horizontal overflow`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   check(`${viewport.width} retained proposal sections`,await page.locator('#structure,#powers,#deputies,#transparency,#safeguards,#implementation').count()===6);
   check(`${viewport.width} synthetic disclaimer`,/synthetic/.test(await page.locator('.lab-disclaimer').first().textContent()));
   for(let i=0;i<6;i++) {await page.locator(`[data-step="${i}"]`).click();check(`${viewport.width} process step ${i+1}`,await page.locator(`[data-step="${i}"]`).getAttribute('aria-pressed')==='true');}
   const range=async(id,value)=>{await page.locator('#'+id).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},value);};
   const allocations=async()=>Promise.all([0,1,2,3].map(i=>page.locator('#budget-value-'+i).textContent().then(Number)));
   for(const value of [0,100,60,25]) {
    await range('budget-health',value);const a=await allocations();
    check(`${viewport.width} budget conserves at ${value}`,Math.abs(a.reduce((s,x)=>s+x,0)-100)<=0.16 && a.every(x=>x>=0&&x<=100) && a[0]===value);
   }
   for(const preset of ['health','resilience','balanced']){await page.locator(`[data-preset="${preset}"]`).click();check(`${viewport.width} ${preset} total`,(await allocations()).reduce((a,b)=>a+b,0)===100);}
   await page.locator('#budget-health').focus();await page.keyboard.press('ArrowRight');check(`${viewport.width} budget keyboard`,(await allocations())[0]===26);
   const state=()=>page.locator('#case-state').textContent();
   await page.locator('#case-reset').click();check(`${viewport.width} reset review`,/AWAITING/.test(await state()));
   await page.locator('#case-approve').click();check(`${viewport.width} simulated approval`,/BOUNDED EXECUTION/.test(await state()));
   await range('case-risk',60);check(`${viewport.width} input invalidates approval`,/ENHANCED/.test(await state()));
   await page.locator('#case-approve').click();check(`${viewport.width} enhanced acknowledgment`,/Enhanced/.test(await page.locator('#case-title').textContent()));
   await page.locator('#case-appeal').click();check(`${viewport.width} appeal suspends`,/APPEAL/.test(await state())&&await page.locator('#case-approve').isDisabled());
   await page.locator('#case-reset').click();await range('case-data',79);check(`${viewport.width} data hold`,/DATA HOLD/.test(await state())&&await page.locator('#case-approve').isDisabled());
   await range('case-data',80);check(`${viewport.width} data boundary`,!(await page.locator('#case-approve').isDisabled()));
   await range('case-risk',50);check(`${viewport.width} review equality boundary`,/ENHANCED/.test(await state()));
   await page.locator('#case-scenario').selectOption('rights');check(`${viewport.width} mandatory rights hold`,/RIGHTS HOLD/.test(await state())&&await page.locator('#case-approve').isDisabled()&&await page.locator('#case-hold').isDisabled());
   await page.locator('#case-stop').click();check(`${viewport.width} stop latched`,/STOPPED/.test(await state())&&await page.locator('#case-scenario').isDisabled());
   await page.locator('#case-reset').click();check(`${viewport.width} reset clears history`,await page.locator('#case-audit li').count()===1);
   await page.locator('#case-reject').click();check(`${viewport.width} human rejection`,/REJECTED/.test(await state()));
   await page.locator('#case-appeal').click();check(`${viewport.width} rejection appeal`,/APPEAL/.test(await state()));
   await page.locator('#case-reset').click();
   await page.locator('[data-node="council"]').focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>/Council/i.test(document.querySelector('#purpose-title').textContent));check(`${viewport.width} architecture keyboard`,/Council/i.test(await page.locator('#purpose-title').textContent()));
   await page.locator('[data-tab="legislative"]').click();await page.keyboard.press('ArrowRight');check(`${viewport.width} branch keyboard tabs`,await page.locator('[data-tab="executive"]').getAttribute('aria-selected')==='true');
   await page.locator('[data-decision="health"]').click();await page.waitForFunction(()=>/Health/.test(document.querySelector('#sim-deputy').textContent));check(`${viewport.width} legacy ledger`,/Health/.test(await page.locator('#sim-deputy').textContent()));
   if(viewport.width<900){await page.locator('#menu-toggle').click();check(`${viewport.width} mobile menu open`,await page.locator('#menu-toggle').getAttribute('aria-expanded')==='true');await page.locator('#main-nav a').first().click();check(`${viewport.width} mobile menu closes`,await page.locator('#menu-toggle').getAttribute('aria-expanded')==='false');}
   await page.evaluate(()=>{document.activeElement.blur();scrollTo(0,0);});await page.waitForFunction(()=>document.querySelector('#main-nav a[href="#about"]').classList.contains('site-nav__link--active'));await page.screenshot({path:path.join(output,`${viewport.width}-hero.png`)});
   await page.locator('#process').screenshot({path:path.join(output,`${viewport.width}-process.png`)});
   await page.locator('#lab').screenshot({path:path.join(output,`${viewport.width}-lab.png`)});
   await page.locator('#theme-toggle').click();check(`${viewport.width} light theme`,await page.locator('html').getAttribute('data-theme')==='light');
   await page.evaluate(()=>{document.activeElement.blur();scrollTo(0,0);});await page.waitForFunction(()=>document.querySelector('#main-nav a[href="#about"]').classList.contains('site-nav__link--active'));await page.screenshot({path:path.join(output,`${viewport.width}-light.png`)});
   check(`${viewport.width} no JS errors`,errors.length===0);check(`${viewport.width} no data writes`,writes.length===0);
   await context.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false,reducedMotion:'reduce',viewport:{width:390,height:844}});const page=await context.newPage();await page.goto(base);
  check('no JS proposal readable',await page.locator('#structure').isVisible());check('no JS six process stages',await page.locator('[data-step]').count()===6);check('no JS limitations visible',await page.locator('#lab noscript').isVisible());
  check('no JS reflection cannot submit',await page.locator('form').count()===0 && await page.locator('.feedback-poll__submit').isDisabled());
  check('no JS overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  check('no JS reduced-motion heading visible',await page.locator('h1').evaluate(e=>Number(getComputedStyle(e).opacity)===1));await page.screenshot({path:path.join(output,'no-js.png')});await context.close();
 } finally {await browser.close();fs.writeFileSync(path.join(output,'results.json'),JSON.stringify({base,checks:results.length,results},null,2));}
 console.log(JSON.stringify({checks:results.length,passed:true}));
})().catch(e=>{console.error(e);process.exitCode=1;});
