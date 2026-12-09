;window.__XWPROBE=function(){const R={},E={};const T=(k,f)=>{try{R[k]=f();}catch(e){E[k]=String(e&&e.message||e);}};
T('needAt',()=>{const o={};for(let r=0;r<=10;r++){o[r]=[];for(let s=0;s<12;s++){let v;try{v=needAt(r,s);}catch(e){v=null;}o[r].push(v);}}return o;});
T('subLayers',()=>{const o={};for(let r=0;r<=10;r++){try{o[r]=(typeof v52Lay==='function'&&v52Lay(r))?TUNE.v52.layers:SUB_N;}catch(e){o[r]=null;}}return o;});
T('enemyStats',()=>{const o={};for(const t in ENEMY){o[t]=[];for(let r=0;r<=10;r++){try{const e=makeEnemy(t,0,0,{realm:r});o[t].push({hp:e.maxhp,atk:e.atk,spd:e.speed});}catch(err){o[t].push(null);}}}return o;});
T('discipleBase',()=>BODIES.map((B,bi)=>{const u=makeDisciple(0,0,bi);return {body:B.n,hp:u.maxhp,atk:u.atk,speed:u.speed,gat:u.gat};}));
T('playerBase',()=>{const u=makePlayer(0,0);return {hp:u.maxhp,atk:u.atk,speed:u.speed,gat:u.gat,wu:u.wu,xy:u.xy,luck:u.luck,body:u.body};});
T('elMul',()=>{const m=[];for(let a=0;a<5;a++){m.push([]);for(let b=0;b<5;b++)m[a].push(elMul(a,b));}return m;});
T('xnSupp',()=>{const o=[];for(let d=-6;d<=6;d++)o.push({d,dmg:XN.dmgMul(d),hit:XN.hit(d),fear:XN.fear(d)});return o;});
T('upCost',()=>{const o={};for(const t in BUILD){o[t]={};for(let lv=2;lv<=6;lv++){try{o[t][lv]=upCost({type:t,lv:lv-1},lv);}catch(e){o[t][lv]=null;}}}return o;});
T('jobSlots',()=>{const o={};for(const t in BUILD){o[t]=[];for(let lv=1;lv<=6;lv++){try{o[t].push(jobSlots({type:t,lv}));}catch(e){o[t].push(null);}}}return o;});
T('lvPop',()=>{const o={};for(const t in BUILD){o[t]=[];for(let lv=1;lv<=6;lv++){try{o[t].push((BUILD[t].pop||0)+lvPop({type:t,lv}));}catch(e){o[t].push(null);}}}return o;});
T('skillMul',()=>{const o={};for(const k in SKILL_MUL)o[k]=SKILL_MUL[k];o.jindan=[6,7,8,9,10,11].map(r=>abilMul({realm:r},'jindan'));return o;});
T('campSide',()=>{const o={};for(const t in CAMP_TIER){o[t]=[];for(let lv=1;lv<=5;lv++)o[t].push({side:campSide(t,lv),ring:campRing(t,lv),tents:campTentN(t,lv)});}return o;});
T('cultMulWu',()=>{const p=player();const o=[];const sv=p.wu;for(const wu of [10,50,80,100,200,500,1000]){p.wu=wu;o.push({wu,mul:cultMul(p)});}p.wu=sv;return o;});
T('progression',()=>{const o={};for(const bi of [0,6]){const u=makeDisciple(0,0,bi);u.x=-50;u.y=-50;const steps=[];const snap=()=>steps.push({realm:u.realm,sub:u.sub||0,hp:u.maxhp,atk:u.atk,spd:u.speed});snap();
  for(let k=0;k<90&&u.realm<10;k++){try{const L=(typeof v52Lay==='function'&&v52Lay(u.realm))?TUNE.v52.layers:SUB_N;if((u.sub||0)<L-1)advanceSub(u);else doBreak(u);}catch(e){steps.push({err:String(e.message)});break;}snap();}
  o[BODIES[bi].n]=steps;}return o;});
T('lianqiFail',()=>{const o=[];for(const wu of [20,60,95])for(const luck of [10,50,95])o.push({wu,luck,xw:false,f:lianqiFail({wu,luck,body:0,lg:null})});return o;});
return {R,E};};
