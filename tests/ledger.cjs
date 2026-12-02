'use strict';
const assert=require('node:assert/strict');
const {definitions,create,coverage,blocked,transition}=require('../site/ledger.js');
let checks=0;
const check=(name,fn)=>{fn();checks++;console.log('PASS '+name);};
for(const key of Object.keys(definitions)) {
 let d=create(key);
 check(key+' begins held with exact count',()=>{assert.equal(coverage(d),2);assert.equal(d.evidence.length,5);assert(blocked(d));assert.equal(transition(d,'approve').state,'review');});
 for(let i=0;i<5;i++)d=transition(d,'evidence',{index:i,status:'validated'});
 check(key+' validated evidence requires human review',()=>{assert.equal(coverage(d),5);assert(!blocked(d));assert.equal(d.state,'review');assert.equal(d.decisionVersion,null);});
 d=transition(d,'approve');const approvedVersion=d.version;
 check(key+' human approval binds exact dossier version',()=>{assert.equal(d.state,'approved');assert.equal(d.decisionVersion,approvedVersion);});
 d=transition(d,'evidence',{index:0,status:'conflicting'});
 check(key+' changed evidence supersedes approval',()=>{assert.equal(d.state,'review');assert.equal(d.version,approvedVersion+1);assert.equal(d.decisionVersion,null);assert(blocked(d));assert(d.events.some(e=>e.includes(`v${approvedVersion} · Human authorized`)));});
 d=transition(d,'preset','legal');d=transition(d,'revision');d=transition(d,'revised');
 for(let i=0;i<5;i++)d=transition(d,'evidence',{index:i,status:'validated'});
 check(key+' legal hold survives all corrections and revision',()=>{assert(d.legalHold);assert(blocked(d));assert.equal(transition(d,'approve').state,'review');assert.equal(coverage(d),5);});
 d=transition(d,'preset','ready');d=transition(d,'revision');
 check(key+' revision holds approval until revised draft recorded',()=>{assert(blocked(d));assert.equal(transition(d,'approve').state,'review');d=transition(d,'revised');assert(!blocked(d));});
 d=transition(d,'approve');d=transition(d,'appeal');
 check(key+' appeal latches and suspends decision',()=>{assert.equal(d.state,'appeal');assert.equal(d.decisionVersion,null);for(const action of ['approve','reject','ask','revision','revised'])assert.equal(transition(d,action).state,'appeal');assert.equal(transition(d,'evidence',{index:0,status:'validated'}).state,'appeal');});
 d=transition(d,'preset','ready');
 check(key+' explicit new teaching fixture reopens without authorization',()=>{assert.equal(d.state,'review');assert.equal(d.decisionVersion,null);assert(d.events.some(e=>e.includes('Appeal recorded')));});
 d=transition(d,'reject');
 check(key+' rejection permits appeal but not approval',()=>{assert.equal(transition(d,'approve').state,'rejected');assert.equal(transition(d,'appeal').state,'appeal');});
}
check('case objects share no mutable evidence or history',()=>{const a=create('agriculture'),b=create('health');transition(a,'preset','ready');assert.equal(coverage(b),2);assert.equal(a.version,1);assert.notEqual(a.evidence,b.evidence);});
console.log(`${checks} ledger reducer checks passed.`);
