/* =========================================================
   So'z Galaktikasi — learn.js
   1) Ikki tomonlama yodlash: 🇬🇧→🇺🇿 va 🇺🇿→🇬🇧 alohida takrorlanadi (srs / srs2)
   2) 🧠 Aqlli mashq — o'quvchiga hozir nima kerakligini o'zi tanlaydi
   3) 🇺🇿 O'zbekchadan eslash va ✍️ Tarjimasini yozish o'yinlari
   4) 🤖 AI tarjima tekshiruvi (rasm/avto-tarjima/barcha so'zlar)
   5) 🤖 AI suhbat: yodlangan so'zlarni ishlatishga undash, so'rash, esdan chiqqanini darhol mashq qilish
   ========================================================= */
(()=>{const st=document.createElement('style');st.textContent=`
.lq{max-width:560px;margin:0 auto;text-align:center;width:100%}
.lq .dir{display:inline-block;padding:4px 12px;border-radius:20px;background:rgba(124,92,255,.3);font-size:13px;font-weight:700;margin-bottom:10px}
.lq .bigword{word-break:break-word}
.lq input.ans{text-align:center;font-size:22px;margin-top:14px;width:100%}
.lq .hintl{font:700 22px monospace;letter-spacing:3px;margin-top:10px;color:var(--gold)}
.lq .res{margin-top:14px}
.lq .mn{margin-top:12px;padding:12px;border-radius:14px;background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.35);text-align:left;font-size:14px}
.lq .newtag{display:inline-block;padding:3px 10px;border-radius:12px;background:#16a34a;font-size:12px;font-weight:800;margin-bottom:6px}
.askw{padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,rgba(236,72,153,.22),rgba(124,92,255,.22));border:1px solid rgba(236,72,153,.45);font-size:14px}
.askw .row{margin-top:8px;gap:6px;flex-wrap:wrap}.askw .ex{margin-top:6px;cursor:pointer}
.usedw{align-self:flex-end;font-size:12px;padding:4px 10px;border-radius:12px;background:rgba(74,222,128,.18);border:1px solid rgba(74,222,128,.4)}
.drillbox{margin-top:12px;padding:14px;text-align:left;border:1px solid rgba(236,72,153,.5)}
.aichk .it{display:grid;grid-template-columns:24px 1fr;gap:8px;align-items:start;padding:10px;border-radius:12px;background:rgba(0,0,0,.18);margin-bottom:6px;text-align:left}
.aichk .it input[type=text]{margin-top:4px;width:100%}
`;document.head.appendChild(st)})();

const hasSR=()=>!!(window.SpeechRecognition||window.webkitSpeechRecognition);
const uzN=s=>String(s||'').toLowerCase().replace(/[ʻʼ‘’`´]/g,"'").replace(/[^a-z' -]/g,' ').replace(/\s+/g,' ').trim();
const uzParts=w=>[...new Set(String(w.uz||'').split(/[,;\/()]/).map(uzN).filter(Boolean).concat([uzN(w.uz)]))];
/* O'zbekcha javobni tekshirish: aniq, qo'shimchasiz yoki kichik imlo xatosi bilan */
function uzScore(v,w){v=uzN(v);if(!v)return 0;const P=uzParts(w);if(P.includes(v))return 1;
  const stem=x=>x.replace(/\s*(bo'lmoq|qilmoq)$/,'').replace(/(moq|mak|ish|lik|ni|ga|da|dan|ning)$/,'');let b=0;
  for(const p of P){if(stem(p)&&stem(p)===stem(v))return 1;b=Math.max(b,sim(v,p))}return b}
/* Inglizcha javobni tekshirish */
const enAlts=w=>{const e=norm(w.en);const out=new Set([e]);e.split(/\s*\/\s*/).forEach(x=>out.add(x));[...out].forEach(x=>out.add(x.replace(/^(to|a|an|the) /,'')));return[...out].filter(Boolean)};
function enScore(v,w){v=norm(v).replace(/^(to|a|an|the) /,'');if(!v)return 0;let b=0;for(const a of enAlts(w)){if(a===v)return 1;b=Math.max(b,sim(v,a))}return b}
/* Matnda so'z ishlatilganmi (qo'shimchalar bilan: -s, -ed, -ing...) */
function usesWord(text,en){const r=wordRe(en);return!!r&&r.test(' '+norm(text)+' ')}
function wordRe(en){let e=norm(en).split(/\s*\/\s*/)[0].replace(/^to /,'').replace(/\b(sb|sth|somebody|something|someone)\b/g,'').replace(/\s+/g,' ').trim();if(!e)return null;
  if(e.includes(' ')){const ws=e.split(' ');return new RegExp('\\b'+ws.map(x=>x.replace(/[^a-z']/g,'')+"[a-z']{0,3}").join("\\s+(?:[a-z']+\\s+){0,2}?")+'\\b','i')}
  const f=[e,e+'s',e+'es',e+'ed',e+'ing',e+'ly',e+'er',e+'est',e+e.slice(-1)+'ed',e+e.slice(-1)+'ing'];
  if(/e$/.test(e))f.push(e+'d',e.slice(0,-1)+'ing',e+'r',e+'st');if(/y$/.test(e))f.push(e.slice(0,-1)+'ies',e.slice(0,-1)+'ied',e.slice(0,-1)+'ily');
  return new RegExp(`\\b(${f.map(x=>x.replace(/[^a-z' -]/g,'')).join('|')})\\b`,'i')}
const lvI=l=>LEVELS.indexOf(String(l||'').toUpperCase().slice(0,2));

/* ---------- Navbat tuzish ---------- */
function weakness(w,dir){const s=srsOf(w,dir);return s.interval+(dir==='uz'?(w.st.rOk||0)-(w.st.rBad||0)*2:(w.st.ok-w.st.bad*2)*.3)-s.lapses*2}
function modeFor(w,dir){const s=srsOf(w,dir);
  if(dir==='en')return s.reps<1||!w.uz?'mc':'type';
  if(s.reps<1&&w.srs.reps<2)return'mc';
  return hasSR()&&s.reps>=2&&Math.random()<.35?'say':'type'}
/* Bir xil so'z ketma-ket chiqmasin */
function spread(q){const out=[];const rest=[...q];while(rest.length){let k=rest.findIndex(x=>!out.slice(-2).some(y=>y.w===x.w));if(k<0)k=0;out.push(rest.splice(k,1)[0])}return out}
function smartQueue(n=15){const P=pool0().filter(w=>w.uz);if(P.length<4){toast("Kamida 4 ta tarjimali so'z kerak. Avval so'z qo'shing!");return null}
  const fq=(S.forgotQ||[]).map(id=>S.words.find(w=>w.id===id)).filter(Boolean);
  let q=[];fq.forEach(w=>q.push({w,dir:'uz',mode:'type'}));
  const due=[];P.forEach(w=>{if(fq.includes(w)||!w.st.seen)return;dueDir(w).forEach(d=>due.push({w,dir:d,t:srsOf(w,d).due}))});
  due.sort((a,b)=>a.t-b.t).slice(0,Math.max(0,n-q.length)).forEach(x=>q.push({w:x.w,dir:x.dir,mode:modeFor(x.w,x.dir)}));
  /* yangi so'zlar: tanishtirish -> ma'nosini tanlash -> keyinroq o'zbekchadan eslash */
  const today=day();const newLeft=Math.max(0,(S.settings.newPerDay||10)-(today.learnN||0));
  const nw=shuffle(P.filter(w=>!w.st.seen)).slice(0,Math.min(5,newLeft,Math.max(0,n-q.length)));
  if(typeof mStart==='function')nw.length=0;
  nw.forEach(w=>{q.push({w,mode:'intro'});q.push({w,dir:'en',mode:'mc'})});
  q=spread(q);nw.forEach(w=>q.push({w,dir:'uz',mode:'mc',late:1}));
  let free=false;if(q.length<5){free=true;const seen=P.filter(w=>w.st.seen&&!q.some(x=>x.w===w));
    const W=[];seen.forEach(w=>['en','uz'].forEach(d=>(d==='en'||w.srs.reps)&&W.push({w,dir:d,k:weakness(w,d)+Math.random()*2})));
    W.sort((a,b)=>a.k-b.k).slice(0,10-q.length).forEach(x=>q.push({w:x.w,dir:x.dir,mode:modeFor(x.w,x.dir)}))}
  q.free=free;return q}
function pickDir(dir,n=10){let P=pool0().filter(w=>w.uz);if(P.length<4){toast("Kamida 4 ta tarjimali so'z kerak. Avval so'z qo'shing!");return null}
  if(dir==='uz'){const seen=P.filter(w=>w.st.seen);if(seen.length>=4)P=seen}
  const now=Date.now();return shuffle(P).sort((a,b)=>{const da=srsOf(a,dir).due<=now,db=srsOf(b,dir).due<=now;if(da!==db)return db-da;return weakness(a,dir)-weakness(b,dir)+(Math.random()-.5)}).slice(0,n)}

/* ---------- AI eslab qolish usuli (qiyin so'zlar uchun) ---------- */
const mnBusy=new Set();
async function aiMnem(w){if(w.mn||mnBusy.has(w.id)||!navigator.onLine||typeof aiJSON!=='function')return w.mn;mnBusy.add(w.id);
  try{const j=await aiJSON([{role:'system',content:`You help an Uzbek student remember English words for life. Respond ONLY with JSON {"hook_uz":"a vivid, funny Uzbek (Latin script) memory hook (keyword method) that links the SOUND of the English word to its meaning, 1-2 short sentences","example":"a simple natural English sentence (max 12 words) using the word","example_uz":"Uzbek (Latin) translation of the sentence"}`},{role:'user',content:`English: ${w.en}\nUzbek meaning: ${w.uz}`}],{temp:.7,ms:40000,wait:90000});
    if(j&&j.hook_uz){w.mn={h:String(j.hook_uz).slice(0,240),ex:String(j.example||'').slice(0,140),exUz:String(j.example_uz||'').slice(0,160)};if(!w.ex&&w.mn.ex)w.ex=w.mn.ex;save()}}catch(e){}
  mnBusy.delete(w.id);return w.mn}
function mnHTML(w){if(w.mn)return`<div class="mn">🧠 <b>Eslab qolish usuli:</b> ${esc(w.mn.h)}${w.mn.ex?`<div style="margin-top:6px">💬 <i>${esc(w.mn.ex)}</i>${w.mn.exUz?`<div class="mut small">${esc(w.mn.exUz)}</div>`:''}</div>`:''}</div>`;
  if(w.ex)return`<div class="mn">💬 <i>${esc(w.ex)}</i></div>`;return''}

/* ---------- Mashq dvigateli ---------- */
let lsTimer=null;
const LMODES={},isQ=x=>!['intro','scene','note'].includes(x.mode);
function lRun(q,{id='smart',title='🧠 Aqlli mashq',done,more,onRes,hudX}={}){if(!q||!q.length)return;
  G.open(title);let ok=0,tot=0,score=0,step=0,total=q.filter(isQ).length;const miss=new Map();
  G.cleanup=()=>{clearTimeout(lsTimer);try{stopListen()}catch(e){}};
  const hud=()=>G.hud(`<span class="chip">${Math.min(step,total)}/${total+[...miss.values()].reduce((a,b)=>a+b,0)}</span><span class="chip">⭐ ${score}</span><span class="chip">✅ ${ok}</span>${hudX?hudX():''}`);
  const fin=()=>{const weak=[...miss.keys()];const nxt=S.words.filter(w=>w.uz&&w.st.seen).reduce((a,w)=>{const t=Date.now()+DAY;if(w.srs.due<=t)a++;if(w.srs.reps&&s2(w).due<=t)a++;return a},0);
    S.forgotQ=(S.forgotQ||[]).filter(id=>!q._done||!q._done.has(id));save();
    G.finish(id,{score,ok,total:tot,extra:`${weak.length&&!['master','retest'].includes(id)?`<div class="glass" style="padding:12px;text-align:left;margin:10px 0"><b>😓 Qiyin bo'lgan so'zlar</b> <span class="mut small">(10 daqiqadan so'ng va ertaga yana chiqadi)</span>${weak.map(w=>`<div style="margin-top:6px">${lvlTag(w.level)} <b>${esc(w.en)}</b> — ${esc(w.uz)}</div>`).join('')}</div>`:''}
      <p class="mut small">🔁 Ertagacha takrorlanadiganlar: <b>${nxt}</b> ta. Har safar to'g'ri topsangiz, keyingi takror uzoqroqqa suriladi (1 → 3 → 8 → 20 kun …) — so'z bir umrlik xotiraga o'tadi.</p>${done?done():''}`})};
  q._done=new Set();
  const next=()=>{clearTimeout(lsTimer);try{stopListen()}catch(e){}if(!q.length){const m=more&&more();if(m&&m.length){total+=m.filter(isQ).length;q.push(...m)}else return fin()}const it=q.shift();if(isQ(it))step++;hud();render(it)};
  /* Javob natijasi */
  const result=(it,good,qv,box,note='')=>{const {w,dir}=it;tot++;
    if(good){ok++;score+=qv>=5?15:qv>=4?12:8;sfx.ok();answer(w,true,{dir,q:qv,xp:qv>=5?12:10});if(dir==='uz')q._done.add(w.id)}
    else{sfx.bad();answer(w,false,{dir});const k=(miss.get(w)||0)+1;miss.set(w,k);
      /* xato so'z shu mashqning o'zida 3 ta savoldan keyin yana chiqadi (osonroq shaklda) */
      if(k<=2){let pos=Math.min(3,q.length);while(pos<q.length&&!isQ(q[pos]))pos++;q.splice(pos,0,{w,dir,mode:k>=2||it.mode==='mc'?'mc':it.mode==='say'?'type':'mc',retry:1})}
      if(k>=2||w.srs.lapses+s2(w).lapses>=3)aiMnem(w).then(()=>{const m=box.querySelector('.mnslot');if(m)m.innerHTML=mnHTML(w)})}
    onRes&&onRes(it,good);save();box.querySelector('.res').innerHTML=`<div class="fred" style="font-size:22px;color:${good?'#4ade80':'#fb7185'}">${good?(qv>=5?'🌟 Zo\'r!':'✅ To\'g\'ri!'):'❌ Javob:'}</div>
      <div class="bigword" style="font-size:30px">${esc(dir==='uz'?w.en:w.uz)}</div><div class="mut">${esc(w.en)} ${esc(w.ipa||'')} — ${esc(w.uz)}</div>${note}<div class="mnslot">${good?'':mnHTML(w)}</div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn cy" id="lnx">Keyingi ➜</button></div>`;
    sayW(w);const b=box.querySelector('#lnx');b.focus();b.onclick=next;if(good&&qv>=4)lsTimer=setTimeout(()=>{if(box.isConnected&&box.querySelector('#lnx'))next()},2200)};
  function render(it){const {w,dir,mode}=it;const box=$('#gBody');if(LMODES[mode])return LMODES[mode](it,box,{next,result});const tag=dir==='uz'?'🇺🇿 → 🇬🇧 Inglizchasini eslang':'🇬🇧 → 🇺🇿 Ma\'nosini eslang';
    if(mode==='intro'){const nw=!w.st.seen;if(nw)day().learnN=(day().learnN||0)+1;
      box.innerHTML=`<div class="stagebox lq"><span class="newtag" ${nw?'':'style="background:#db2777"'}>${nw?"🆕 YANGI SO'Z":"🔁 ESLAB OLAMIZ"}</span><div>${lvlTag(w.level)}</div><div class="bigword" style="margin-top:8px">${esc(w.en)}</div><div class="ipa-big">${esc(w.ipa||'')}</div>
        <div class="bigword" style="font-size:30px;color:var(--gold)">${esc(w.uz)}</div>${w.ru?`<div class="mut small">🇷🇺 ${esc(w.ru)}</div>`:''}${mnHTML(w)}
        <p class="mut small">🔊 Tinglang va 2 marta ovoz chiqarib takrorlang — keyin sizdan so'raymiz.</p>
        <div class="row" style="justify-content:center"><button class="btn ghost" id="lpl">🔊 Tinglash</button><button class="btn cy" id="lnx">Tushundim ➜</button></div></div>`;
      sayW(w);$('#lpl').onclick=()=>sayW(w);$('#lnx').onclick=next;return}
    const prompt=dir==='uz'?`<div class="bigword" style="font-size:34px">${esc(w.uz)}</div>${w.pos?`<div class="mut small">${esc(POSUZ[w.pos]||w.pos)}</div>`:''}`:`<div class="bigword">${esc(w.en)}</div><div class="ipa-big">${esc(w.ipa||'')}</div>`;
    const head=`<span class="dir">${tag}</span>${it.retry?'<div class="mut small">🔁 Yana bir bor</div>':''}<div>${lvlTag(w.level)}</div>${prompt}`;
    if(dir==='en')sayW(w);
    if(mode==='mc'){const key=dir==='uz'?'en':'uz',ans=w[key];const opts=shuffle([ans,...dist(w,key)]);
      box.innerHTML=`<div class="stagebox lq">${head}<div class="opts">${opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div><div class="res"></div></div>`;const T0=Date.now();
      $$('#gBody .opt').forEach(b=>b.onclick=()=>{const good=b.textContent===ans;$$('#gBody .opt').forEach(o=>{o.disabled=true;if(o.textContent===ans)o.classList.add('ok')});if(!good)b.classList.add('no');
        result(it,good,Date.now()-T0<5000?4:3,box.querySelector('.lq'))});return}
    if(mode==='say'){box.innerHTML=`<div class="stagebox lq">${head}<div class="subword">🎤 Inglizchasini ovoz chiqarib ayting</div><div class="pron-act"><button class="mic" id="lmic">🎤</button></div>
        <div class="row" style="justify-content:center"><button class="btn ghost sm" id="ltyp">⌨️ Yozib javob berish</button><button class="btn ghost sm" id="lno">🤷 Bilmayman</button></div><div class="mut small" id="lhd"></div><div class="res"></div></div>`;
      let tries=0;const T0=Date.now(),lq=box.querySelector('.lq');
      $('#ltyp').onclick=()=>render({...it,mode:'type'});$('#lno').onclick=()=>{$('#lmic').disabled=true;result(it,false,1,lq)};
      $('#lmic').onclick=async()=>{const m=$('#lmic');if(m.classList.contains('rec')){stopListen();return}m.classList.add('rec');let alts=[];try{alts=await listen()}catch(err){m.classList.remove('rec');$('#lhd').textContent='⚠️ '+(MICERR[err]||err);return}m.classList.remove('rec');
        const best=Math.max(0,...alts.map(a=>enScore(a.t,w)));tries++;
        if(best>=.8){m.disabled=true;result(it,true,tries===1&&Date.now()-T0<9000?5:4,lq)}
        else if(tries>=2){m.disabled=true;result(it,false,1,lq,alts[0]?`<div class="mut small">Eshitildi: “${esc(alts[0].t)}”</div>`:'')}
        else $('#lhd').innerHTML=`Eshitildi: “<b>${esc(alts[0]?.t||'—')}</b>” — yana urinib ko'ring 💪`};return}
    /* type */
    const ph=dir==='uz'?"✍️ Inglizchasini yozing...":"✍️ O'zbekchasini yozing...";
    box.innerHTML=`<div class="stagebox lq">${head}<input class="ans" id="lin" placeholder="${ph}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send">
      <div class="hintl" id="lhl"></div><div class="row" style="justify-content:center;margin-top:10px">${dir==='uz'?'<button class="btn ghost sm" id="lhn">💡 Yordam</button>':''}<button class="btn ghost sm" id="lno">🤷 Bilmayman</button><button class="btn" id="lck">✔ Tekshirish</button></div><div class="res"></div></div>`;
    const I=$('#lin'),lq=box.querySelector('.lq'),T0=Date.now();let hints=0,done=false;setTimeout(()=>I.focus(),50);
    const H=$('#lhn');if(H)H.onclick=()=>{hints++;const e=w.en;const k=Math.min(e.length-1,hints===1?1:Math.ceil(e.length*.5));$('#lhl').textContent=[...e].map((c,j)=>j<k||c===' '?c:'_').join('');I.focus()};
    $('#lno').onclick=()=>{if(done)return;done=true;result(it,false,1,lq)};
    const check=()=>{if(done)return;const v=I.value.trim();if(!v)return;done=true;I.disabled=true;
      if(dir==='uz'){const s=enScore(v,w);const good=s>=.86||(s>=.8&&norm(w.en).length>=7);const t=(Date.now()-T0)/1e3;
        const qv=!good?1:hints>=2?2:hints===1?3:s<1?3:t<8?5:4;
        if(good&&qv<3){result(it,false,1,lq,`<div class="mut small">Yordam bilan topdingiz — 10 daqiqadan keyin yana so'raymiz.</div>`);return}
        result(it,good,qv,lq,good&&s<1?`<div class="fix">✏️ Imlo: <s>${esc(v)}</s> → <b>${esc(w.en)}</b></div>`:!good?`<div class="diff">${diffHTML(w.en,norm(v))}</div>`:'')}
      else{const s=uzScore(v,w);if(s>=.8)return result(it,true,s<1?3:(Date.now()-T0)/1e3<10?5:4,lq);
        /* noaniq: o'quvchi sinonim yozgan bo'lishi mumkin */
        lq.querySelector('.res').innerHTML=`<div class="fred" style="color:#fbbf24">🤔 Kartochkadagi javob: <b>${esc(w.uz)}</b></div><div class="mut small">Siz yozdingiz: “${esc(v)}”</div>
          <div class="row" style="justify-content:center;margin-top:10px"><button class="btn gr sm" id="lsame">✅ Men ham shuni yozdim (sinonim)</button>${navigator.onLine&&typeof aiJSON==='function'?'<button class="btn ghost sm" id="lai">🤖 AI tekshirsin</button>':''}<button class="btn ghost sm" style="color:#fb7185" id="lbad">❌ Xato qildim</button></div>`;
        $('#lsame').onclick=()=>result(it,true,3,lq);$('#lbad').onclick=()=>result(it,false,1,lq);
        const A=$('#lai');if(A)A.onclick=async()=>{A.disabled=true;aiWaitCb=sec=>{if(A.isConnected)A.textContent=sec?`⏳ ${sec} s`:'🤖 ...'};
          const j=await aiJSON([{role:'system',content:'You check an Uzbek student\'s translation. Respond ONLY with JSON {"ok":true|false,"note_uz":"very short explanation in Uzbek (Latin)"}. ok=true if the student\'s Uzbek is a correct translation (synonym or close meaning) of the English word, small spelling mistakes are fine.'},{role:'user',content:`English: ${w.en}\nDictionary Uzbek: ${w.uz}\nStudent wrote: ${v}`}],{temp:0,ms:30000,wait:60000});aiWaitCb=null;
          if(!lq.isConnected)return;if(!j)return toast("🤖 AI hozir javob bermadi — o'zingiz tanlang");result(it,!!j.ok,3,lq,j.note_uz?`<div class="mut small">🤖 ${esc(j.note_uz)}</div>`:'')}}};
    $('#lck').onclick=check;I.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}}}
  next()}

/* ---------- O'yinlar ---------- */
function gSmart(){const q=smartQueue(15);if(!q)return;if(q.free&&typeof mStart==='function'&&pool0().filter(w=>w.uz&&!w.st.seen).length>=2)return mStart();lRun(q,{id:'smart',title:q.free?"🧠 Aqlli mashq · erkin":"🧠 Aqlli mashq"})}
function gRecall(){const ws=pickDir('uz',10);if(!ws)return;lRun(ws.map(w=>({w,dir:'uz',mode:hasSR()&&s2(w).reps>=2&&Math.random()<.3?'say':'type'})),{id:'recall',title:"🇺🇿 O'zbekchadan eslash"})}
function gUzWrite(){const ws=pickDir('en',10);if(!ws)return;lRun(ws.map(w=>({w,dir:'en',mode:'type'})),{id:'uzwrite',title:"✍️ Tarjimasini yozing"})}
(()=>{const old={...GAMES};Object.keys(GAMES).forEach(k=>delete GAMES[k]);
  Object.assign(GAMES,{
    smart:{e:'🧠',n:'Aqlli mashq',d:"Ilova o'zi tanlaydi: takrorlash, yangi so'z, ikki tomonlama eslash",c:'#06b6d4',run:()=>gSmart()},
    recall:{e:'🇺🇿',n:"O'zbekchadan eslash",d:"O'zbekchasini ko'rib, inglizchasini yozing yoki ayting",c:'#10b981',run:()=>gRecall()},
    uzwrite:{e:'✍️',n:'Tarjimasini yozing',d:"Inglizcha so'zning o'zbekchasini xotiradan yozing",c:'#e11d48',run:()=>gUzWrite()}},old)})();
/* Yangi qo'shilgan so'zlarni darhol o'rganish taklifi */
async function offerLearnNew(ws){ws=ws.filter(w=>w.uz);if(ws.length<2)return;await sleep(600);
  if(typeof mStart==='function'){const k=await ask('🎯',"So'zlarni hozir mukammal yodlaymizmi?",`<b>${ws.length} ta</b> yangi so'z qo'shildi. 4 tadan guruhlab, har guruhni kichik hikoya ichida o'rgatamiz; har yangi guruhda oldingilar ham takrorlanadi. Qiyin so'zlarga alohida testlar, 30 daqiqadan keyin esa nazorat sinovi bo'ladi.`,[["▶ Ha, boshlaymiz",'gr'],['Keyinroq','ghost']]);if(k===0)mStart(ws);return}
  const k=await ask('🚀',"So'zlarni hozir o'rganamizmi?",`<b>${ws.length} ta</b> yangi so'z qo'shildi. Qisqa mashq: har birini tanishtiraman, keyin ham 🇬🇧→🇺🇿, ham 🇺🇿→🇬🇧 so'rayman. Ertaga va keyingi kunlarda o'zim eslataman.`,[["▶ Ha, boshlaymiz",'gr'],['Keyinroq','ghost']]);if(k!==0)return;
  const W=shuffle(ws).slice(0,8);const q=[];W.forEach(w=>{q.push({w,mode:'intro'});q.push({w,dir:'en',mode:'mc'})});const q2=spread(q);W.forEach(w=>q2.push({w,dir:'uz',mode:'mc'}));lRun(q2,{id:'smart',title:"🆕 Yangi so'zlar"})}

/* =========================================================
   🤖 AI TARJIMA TEKSHIRUVI
   ========================================================= */
async function aiVerify(ws){const rows=ws.map((w,i)=>`${i+1}. ${w.en} | ${w.pos||''} | ${w.uz}`).join('\n');
  const j=await aiJSON([{role:'system',content:`You are a careful English–Uzbek lexicographer. Each numbered row is "english | part of speech | uzbek translation" from a student's vocabulary list. Check every row: is the Uzbek a correct meaning of the English word or phrase? Any valid dictionary meaning counts as correct — do NOT change correct translations just to make them more common or more complete. Report ONLY rows where the Uzbek is wrong (wrong meaning, belongs to a different word, left in English, machine-translation nonsense) or badly misspelled. Return JSON {"bad":[{"n":row number,"uz":"correct short Uzbek translation (Latin script)","why":"very short reason in Uzbek (Latin)"}]}; if all rows are correct return {"bad":[]}.`},{role:'user',content:rows}],{temp:.1,ms:80000,wait:120000});
  if(!j||!Array.isArray(j.bad))return null;
  return j.bad.filter(b=>b&&+b.n>=1&&+b.n<=ws.length&&b.uz).map(b=>({w:ws[+b.n-1],uz:String(b.uz).toLowerCase().replace(/[ʻʼ‘’`]/g,"'").trim(),why:String(b.why||'').trim()})).filter(x=>uzN(x.uz)&&uzN(x.uz)!==uzN(x.w.uz))}
/* Qo'shilgan so'zlarni fonda tekshiradi. Avto-tarjima (MyMemory) xatolari avtomatik tuzatiladi */
async function aiFixWords(ws,userGiven){if(userGiven===true)return;ws=ws.filter(w=>w&&w.uz);if(!ws.length||!navigator.onLine||typeof aiJSON!=='function')return;
  for(let i=0;i<ws.length;i+=40){const part=ws.slice(i,i+40);const bad=await aiVerify(part);if(!bad)return;part.forEach(w=>w.chk=w.uz);
    if(!bad.length)continue;
    bad.forEach(b=>{b.old=b.w.uz;b.w.uzOld=b.w.uz;b.w.uz=b.uz;b.w.chk=b.uz});save();
    notify('🤖',`AI ${bad.length} ta tarjimani tuzatdi`,bad.slice(0,8).map(b=>`${b.w.en}: ${b.old} → ${b.uz}${b.why?` (${b.why})`:''}`).join('; ')+". So'z oynasida ↩ bilan qaytarish mumkin.");
    toast(`🤖 AI ${bad.length} ta noto'g'ri tarjimani tuzatdi`);if(cur==='words')go('words')}}
/* So'zlar ro'yxatidagi barcha tarjimalarni tekshirish (taklif ro'yxati) */
async function aiCheckAll(){if(!navigator.onLine)return toast("🤖 AI tekshiruvi uchun internet kerak");
  const all=(typeof wList==='function'?wList():S.words).filter(w=>w.uz);const todo=all.filter(w=>w.chk!==w.uz).slice(0,200);
  G.open('🤖 Tarjimalarni tekshirish');const B=$('#gBody');
  if(!todo.length){B.innerHTML=`<div class="endbox"><div class="trophy">✅</div><h3>Barcha tarjimalar avval tekshirilgan</h3><p class="mut">${all.length} ta so'z — muammo topilmagan. Yangi so'z qo'shsangiz, ular ham avtomatik tekshiriladi.</p><button class="btn" onclick="G.close()">Yopish</button></div>`;return}
  const parts=Math.ceil(todo.length/40);const found=[];let stop=false;G.cleanup=()=>{stop=true;aiWaitCb=null};
  const draw=(k,sec)=>{if(!B.isConnected)return;B.innerHTML=`<div class="stagebox lq"><div class="trophy">🤖</div><h3>AI ${todo.length} ta so'zni tekshirmoqda</h3><div class="prog"><i style="width:${Math.round(k/parts*100)}%"></i></div>
    <p class="mut small">${k}/${parts} qism · ${sec?`⏳ bepul AI navbati: ${sec} s`:"o'ylamoqda..."}<br>Bepul AI har 45 soniyada 1 ta javob beradi — har qismda 40 ta so'z.</p><p>Hozircha topilgan muammolar: <b>${found.length}</b></p></div>`};
  for(let k=0;k<parts&&!stop;k++){draw(k,0);aiWaitCb=sec=>draw(k,sec);const part=todo.slice(k*40,k*40+40);const bad=await aiVerify(part);aiWaitCb=null;if(stop)return;
    if(!bad){toast("🤖 AI javob bermadi — keyinroq qayta urinib ko'ring");break}const badW=new Set(bad.map(b=>b.w));part.forEach(w=>{if(!badW.has(w))w.chk=w.uz});found.push(...bad);save()}
  if(stop||!B.isConnected)return;
  if(!found.length){B.innerHTML=`<div class="endbox"><div class="trophy">✅</div><h3>Xato topilmadi!</h3><p class="mut">${todo.length} ta tarjima to'g'ri.</p><button class="btn" onclick="G.close()">Yopish</button></div>`;return}
  B.innerHTML=`<div class="stagebox aichk" style="max-width:640px;margin:0 auto;width:100%"><h3>🤖 ${found.length} ta shubhali tarjima</h3><p class="mut small">Tuzatishni xohlaganlaringizni belgilang (taklifni tahrirlash ham mumkin).</p>
    ${found.map((f,i)=>`<label class="it"><input type="checkbox" checked data-i="${i}"><div><b>${esc(f.w.en)}</b> ${lvlTag(f.w.level)}<div class="small">Hozir: <s class="mut">${esc(f.w.uz)}</s>${f.why?` <span class="mut">— ${esc(f.why)}</span>`:''}</div><input type="text" value="${esc(f.uz)}" data-t="${i}"></div></label>`).join('')}
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn gr" id="aiApply">✅ Belgilanganlarni tuzatish</button><button class="btn ghost" onclick="G.close()">Bekor</button></div></div>`;
  $('#aiApply').onclick=()=>{let n=0;found.forEach((f,i)=>{const on=B.querySelector(`[data-i="${i}"]`).checked,v=B.querySelector(`[data-t="${i}"]`).value.trim();if(on&&v){f.w.uzOld=f.w.uz;f.w.uz=v;n++}f.w.chk=f.w.uz});save();toast(`✅ ${n} ta tarjima tuzatildi`);G.close();if(cur==='words')go('words')}}

/* =========================================================
   🤖 AI SUHBAT: yodlangan so'zlarni ishlatish
   ========================================================= */
function chatTargets(lv){const L=lvI(lv);
  const fq=(S.forgotQ||[]).map(id=>S.words.find(w=>w.id===id)).filter(w=>w&&w.uz);
  const P=pool0().filter(w=>w.uz&&w.st.seen&&w.srs.reps>0&&!fq.includes(w)&&!/\s.*\s.*\s/.test(w.en));
  const sc=w=>s2(w).interval+(w.st.spk||0)*4+Math.abs(lvI(w.level)-L)*1.5+Math.random()*3;
  const ws=[...fq,...P.sort((a,b)=>sc(a)-sc(b))].slice(0,8);if(!ws.length)return{sys:'',ws:[]};
  return{ws,sys:`
Background info — words the student has learned (do NOT build the conversation around them): ${ws.map(w=>`${w.en} (${w.level}, "${w.uz}")`).join('; ')}.
The SPEAKING PRACTICE ITSELF comes first: keep a natural, interesting, real conversation on the scene's topic, follow what the student says and help them speak more. Do NOT steer every question towards these words and do NOT fish for a specific word. Only occasionally (at most about one question in four), and only when it fits the current topic naturally, you may ask something where one of these words could be useful. Never say these words yourself and never list them.
Also add to the JSON: "used":[target words the student used correctly in the LAST message], "missed":[at most ONE item {"word":"target word","instead":"the word or phrase the student actually used instead","instead_level":"CEFR level of that word/phrase","example":"the student's sentence rewritten naturally with the target word"} — ONLY when the student's last message expressed a meaning where a target word fits naturally and precisely but they used another word; otherwise []].`}}
function chatPre(text){const c=chat;if(!c||!c.pend||text.split(/\s+/).length>6)return false;
  const t=text.toLowerCase();let k=null;
  if(/esim|esd|unut|forg|eslay|yodim|xotira|chiqib/.test(t))k='f';else if(/mos|o'ylamad|bilmadim qayer|not sure|suit|fit|appropr|qanday ishlat/.test(t))k='u';else if(/bilard|bilaman|i knew|ataylab|shunchaki/.test(t))k='k';
  if(!k)return false;$('#chatT').value='';addMsg('me',text);chatAns(k);return true}
function chatAns(k){const c=chat;if(!c||!c.pend)return;const {w,m,el}=c.pend;c.pend=null;el.querySelectorAll('button[data-k]').forEach(b=>b.disabled=true);const R=el.querySelector('.ans');
  if(k==='f'){c.forgot.push(w);answer(w,false,{dir:'uz'});S.forgotQ=[...new Set([...(S.forgotQ||[]),w.id])];save();
    R.innerHTML=`😅 Hechqisi yo'q! «<b>${esc(w.en)}</b>» = ${esc(w.uz)}. Suhbat tugashi bilan uni darhol mustahkamlaymiz 💪 Hozir keyingi gapingizda ishlatib ko'ring!`}
  else if(k==='u'){c.unsure.push(w);R.innerHTML=`🤔 «<b>${esc(w.en)}</b>» aynan shunday vaziyatda ishlatiladi${m.example?`: <i>${esc(m.example)}</i>`:''}. Suhbatdan keyin qisqa mashq qilamiz.`}
  else{c.dare=w;R.innerHTML=`😎 Zo'r! Unda keyingi javobingizda «<b>${esc(w.en)}</b>» ni albatta ishlating — bonus XP bor!`}
  el.scrollIntoView({behavior:'smooth',block:'end'})}
function chatPost(r,text){const c=chat;if(!c||!c.tw||!c.tw.length)return;const L=$('#chatL');if(!L)return;
  /* 1) yodlangan so'zni ishlatdimi — eng kuchli eslash, xotiraga mustahkam o'tadi */
  c.tw.filter(w=>!c.usedS.has(w.id)&&usesWord(text,w.en)).forEach(w=>{c.usedS.add(w.id);w.st.spk=(w.st.spk||0)+1;const bonus=c.dare===w?20:12;
    answer(w,true,{dir:'uz',q:5,xp:bonus});S.forgotQ=(S.forgotQ||[]).filter(x=>x!==w.id);c.forgot=c.forgot.filter(x=>x!==w);
    const d=document.createElement('div');d.className='usedw';d.textContent=`🌟 «${w.en}» so'zini ishlatdingiz! +${bonus} XP`;L.appendChild(d);save()});
  /* 2) javobsiz qolgan savol kartasi — e'tiborsiz qoldirilsa yopamiz */
  if(c.pend){if(c.turn>c.pend.turn+1){c.pend.el.querySelectorAll('button[data-k]').forEach(b=>b.disabled=true);c.pend=null}else return}
  /* 3) ishlatishi mumkin edi, lekin boshqa so'z ishlatdi */
  const ms=Array.isArray(r.missed)?r.missed:r.missed?[r.missed]:[];const m=ms.find(x=>x&&x.word);if(!m)return;
  const w=c.tw.find(x=>norm(x.en)===norm(m.word)||norm(x.en).replace(/^to /,'')===norm(m.word).replace(/^to /,''));if(!w||c.asked.has(w.id)||c.usedS.has(w.id)||usesWord(text,w.en))return;
  const inst=String(m.instead||'').trim();if(!inst||usesWord(inst,w.en))return;
  const lw=lvI(w.level);let lu=lvI(m.instead_level);if(lu<0)lu=lvI(guessLevel(inst));
  /* Yodlangan so'z o'quvchi ishlatgan so'zdan yuqori darajada bo'lmasa — so'ramaymiz (masalan, C1 biladi, B1 ni tashlab ketgan) */
  if(lw<0||lu<0||lw<=lu)return;
  /* Suhbatni bo'lmaslik uchun: bitta suhbatda ko'pi bilan 2 marta, oralarida kamida 3 ta gap */
  if(c.asked.size>=2||(c.lastAsk!=null&&c.turn-c.lastAsk<3))return;c.lastAsk=c.turn;
  c.asked.add(w.id);const el=document.createElement('div');el.className='askw';
  el.innerHTML=`🧠 Siz <b>«${esc(w.en)}»</b> ${lvlTag(w.level)} so'zini yodlagansiz (${esc(w.uz)}), lekin <b>«${esc(inst)}»</b> ${lvlTag(LEVELS[lu])} dedingiz.<br><i>Why didn't you use “${esc(w.en)}” here?</i> <span class="mut small">— Nega bu yerda uni ishlatmadingiz?</span>
    ${m.example?`<div class="ex small" title="Tinglash">✨ 🔊 <i>${esc(m.example)}</i></div>`:''}
    <div class="row"><button class="btn sm" data-k="f">😅 Esimdan chiqdi</button><button class="btn ghost sm" data-k="u">🤔 Mos emas deb o'yladim</button><button class="btn ghost sm" data-k="k">😎 Bilardim</button></div><div class="ans small" style="margin-top:6px"></div>`;
  el.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>chatAns(b.dataset.k));const ex=el.querySelector('.ex');if(ex)ex.onclick=()=>speak(m.example,{ch:c.ch.id});
  L.appendChild(el);c.pend={w,m,el,turn:c.turn};setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'end'}),300)}
const drillW=c=>[...new Set([...(c.forgot||[]),...(c.unsure||[])])].filter(w=>S.words.includes(w));
function chatEndExtra(c){const ws=drillW(c),used=(c.tw||[]).filter(w=>c.usedS&&c.usedS.has(w.id));
  return `${used.length?`<p class="small">🌟 Suhbatda ishlatgan yodlangan so'zlaringiz: <b>${used.map(w=>esc(w.en)).join(', ')}</b> — ular endi uzoq muddatli xotirada mustahkamlandi.</p>`:''}
  ${ws.length?`<div class="glass drillbox" id="drillBox"><b>🔁 Esdan chiqqan so'zlar: ${ws.map(w=>`<span style="color:var(--gold)">${esc(w.en)}</span>`).join(', ')}</b><div class="mut small" style="margin-top:4px">Ular unutilib ketmasligi uchun <b id="drillT">8</b> soniyadan so'ng qisqa mashq avtomatik boshlanadi.</div>
   <div class="row" style="margin-top:8px"><button class="btn pk sm" id="drillGo">▶ Hozir boshlash</button><button class="btn ghost sm" id="drillNo">Keyinroq</button></div></div>`:''}`}
function chatEndAfter(c){const ws=drillW(c);if(!ws.length)return;let t=8,stop=false;const go_=()=>{stop=true;startDrill(ws,c)};
  $('#drillGo').onclick=go_;$('#drillNo').onclick=()=>{stop=true;$('#drillBox').innerHTML=`<span class="small">👌 Bu so'zlar keyingi 🧠 Aqlli mashqda birinchi bo'lib chiqadi.</span>`};
  const tick=()=>{if(stop)return;const T=$('#drillT');if(!T)return;t--;T.textContent=t;if(t<=0)return go_();setTimeout(tick,1000)};setTimeout(tick,1000)}
function startDrill(ws,c){const q=[];ws.forEach(w=>q.push({w,mode:'intro'}));const sh=shuffle(ws);sh.forEach(w=>q.push({w,dir:'uz',mode:'mc'}));shuffle(ws).forEach(w=>q.push({w,dir:'en',mode:w.uz?'type':'mc'}));shuffle(ws).forEach(w=>q.push({w,dir:'uz',mode:'type'}));
  if(hasSR())shuffle(ws).forEach(w=>q.push({w,dir:'uz',mode:'say'}));
  lRun(q,{id:'recall',title:"🔁 Esdan chiqqan so'zlar",done:()=>`<p class="small">🎯 Keyingi AI suhbatda bu so'zlar uchun maxsus vaziyatlar yaratiladi — ishlatib ko'ring!</p>${c&&c.said>=3&&window._evalHTML!==''?`<div class="glass evalbox" id="chatEval">${window._evalHTML||'<b>📊 AI suhbatingizni baholamoqda...</b>'}</div>`:''}`})}
