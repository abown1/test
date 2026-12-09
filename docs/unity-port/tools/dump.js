const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html?seed=12345');await p.waitForTimeout(6000);
await p.click('#t_new').catch(e=>console.log('no t_new',e.message));await p.waitForTimeout(2000);
await p.screenshot({path:'s1.png'});
// try to confirm any dialog
await p.click('text=確定').catch(e=>console.log('no ok'));await p.waitForTimeout(1500);
await p.waitForTimeout(15000);await p.screenshot({path:'s2.png'});
console.log(errs.slice(0,5));const r=await p.evaluate(()=>window.__XWDUMP());
require('fs').writeFileSync('dump.json',JSON.stringify(r.out));require('fs').writeFileSync('dump_err.json',JSON.stringify(r.err,null,1));
const st=await p.evaluate(()=>{const S=window.XW&&XW.S;if(!S)return null;const o={};for(const k of Object.keys(S)){const v=S[k];o[k]=Array.isArray(v)?'array['+v.length+']':(v&&typeof v==='object')?'{'+Object.keys(v).slice(0,40).join(',')+'}':typeof v+':'+String(v).slice(0,40);}return o;});require('fs').writeFileSync('state_shape.json',JSON.stringify(st,null,1));console.log('ok',Object.keys(r.out).length,'err',Object.keys(r.err).length,'pageerr',errs.slice(0,5));
await b.close();})();
