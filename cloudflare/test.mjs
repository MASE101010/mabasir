// להרצה: cp worker.js worker.mjs && node test.mjs
import {slotStart,tick} from './worker.mjs';import assert from 'assert';
const z=s=>new Date(s),iso=d=>d&&d.toISOString();
assert.equal(slotStart(z('2027-01-03T04:20:00Z')),null);
assert.equal(iso(slotStart(z('2027-01-03T04:30:30Z'))),'2027-01-03T04:30:00.000Z');
assert.equal(iso(slotStart(z('2027-07-03T16:35:00Z'))),'2027-07-03T16:30:00.000Z'); // שעון קיץ
assert.equal(iso(slotStart(z('2027-01-03T21:59:00Z'))),'2027-01-03T17:30:00.000Z');
const mk=(upd,runs,code=204)=>{const c=[];const f=async(u,o)=>{c.push([u,o]);if(u.endsWith('commits/data'))return{ok:true,json:async()=>({commit:{committer:{date:upd}}})};if(u.includes('/runs'))return{ok:true,json:async()=>({workflow_runs:runs})};return{ok:code<300,status:code}};f.c=c;return f};
const n=z('2027-01-03T10:00:00Z');
assert.equal(await tick(n,'t',mk('2027-01-03T09:50:00Z',[])),'כבר עודכן בחלון הזה');
assert.equal(await tick(n,'t',mk('2027-01-03T05:00:00Z',[{status:'queued',created_at:'2027-01-03T09:45:00Z'}])),'איסוף כבר רץ');
let f=mk('2027-01-03T05:00:00Z',[{status:'completed',created_at:'2027-01-03T09:45:00Z'}]);
assert.equal(await tick(n,'t',f),'הופעל');assert.equal(f.c[2][1].body,'{"ref":"main","inputs":{"auto":"true"}}');
assert.equal(await tick(n,'t',mk('2027-01-03T05:00:00Z',[],401)),'ההפעלה נכשלה: 401');
assert.equal(await tick(n,'',f),'חסר GH_TOKEN');console.log('worker ok');
