import sys,json
src=open('/home/user/test/index.html',encoding='utf-8-sig').read().split('\n')
names=[l.strip() for l in open('names.txt') if l.strip()]
# insert before the IIFE close at 2nd-to-last '})();'
idx=[i for i,l in enumerate(src) if l=='})();'][-1]
inj='''
;window.__XWDUMP=function(){const NAMES=%s;const out={},err={};
function ser(v,d,seen){if(d>9)return '[depth]';if(v===null||typeof v==='number'||typeof v==='string'||typeof v==='boolean')return (typeof v==='number'&&!isFinite(v))?String(v):v;
if(typeof v==='function')return undefined;if(typeof v!=='object')return undefined;
if(seen.has(v))return '[cycle]';seen.add(v);
if(typeof HTMLElement!=='undefined'&&(v instanceof HTMLElement||v instanceof CanvasRenderingContext2D||v instanceof HTMLCanvasElement||v instanceof Image))return '[dom]';
if(ArrayBuffer.isView(v))return '[typed '+v.length+']';
if(v instanceof Set)v=[...v];else if(v instanceof Map)v=Object.fromEntries([...v].map(([k,x])=>[String(k),x]));
let r;if(Array.isArray(v)){if(v.length>3000)return '[array '+v.length+']';r=v.map(x=>{const s=ser(x,d+1,seen);return s===undefined?null:s;});}
else{r={};let n=0;for(const k of Object.keys(v)){if(++n>3000){r.__trunc=true;break;}const s=ser(v[k],d+1,seen);if(s!==undefined)r[k]=s;}}
seen.delete(v);return r;}
for(const n of NAMES){try{const v=eval(n);const s=ser(v,0,new Set());if(s!==undefined)out[n]=s;}catch(e){err[n]=String(e&&e.message||e);}}
return {out,err};};
'''%json.dumps(names)
src.insert(idx,inj)
open('/home/user/srv/index.html','w',encoding='utf-8').write('\n'.join(src))
