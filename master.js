/* =========================================================
   So'z Galaktikasi — master.js
   🎯 MUKAMMAL YODLASH
   1) So'zlar 4 tadan "sayyora"larga bo'linadi; har sayyora kichik hikoya (sahna) bilan boshlanadi
   2) Har guruhda: tanishtirish → 🇬🇧→🇺🇿 → 🇺🇿→🇬🇧 / 🎧 → o'zi eslab yozish
   3) Keyingi guruhga o'tganda oldingi guruhlar yana takrorlanadi (to'planib boruvchi takror)
   4) Xato qilingan so'zlar "qiyin" ro'yxatga tushadi → har 3 guruhdan keyin va oxirida alohida qisqa testlar
   5) Final: 📖 o'qish (gap ichida), 🎧 diktant, ✍️ gap yozish, 🎤 gap aytish
   6) ⏰ 30 daqiqadan keyin nazorat sinovi (eslatma bilan)
   ========================================================= */
(()=>{const st=document.createElement('style');st.textContent=`
.scene{max-width:560px;margin:0 auto;text-align:left}
.scene .pl{font-size:13px;font-weight:800;letter-spacing:.5px;color:var(--gold)}
.scene h2{margin:4px 0 10px}
.scene .story{font-size:18px;line-height:1.6;padding:14px;border-radius:16px;background:rgba(0,0,0,.22);border:1px solid var(--line)}
.scene .story b{color:#fbbf24;background:rgba(251,191,36,.12);padding:0 4px;border-radius:6px}
.scene .uz{margin-top:8px;font-size:14px}
.pmap{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}
.pmap i{font-style:normal;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:16px;background:rgba(255,255,255,.08);border:1px solid var(--line)}
.pmap i.d{background:linear-gradient(135deg,#16a34a,#06b6d4)}.pmap i.c{background:linear-gradient(135deg,#7c5cff,#ec4899);box-shadow:0 0 12px #ec4899}
.cloze{font-size:20px;line-height:1.6;padding:14px;border-radius:14px;background:rgba(0,0,0,.2);margin:10px 0}
.cloze u{text-decoration:none;border-bottom:3px solid var(--gold);padding:0 18px}
.lq textarea.ans{width:100%;min-height:80px;font-size:18px;margin-top:12px}
.mcard{padding:14px 16px;border-radius:18px;margin-bottom:14px;background:linear-gradient(135deg,rgba(16,185,129,.22),rgba(124,92,255,.22));border:1px solid rgba(16,185,129,.45)}
.mcard.rt{background:linear-gradient(135deg,rgba(251,191,36,.25),rgba(236,72,153,.22));border-color:rgba(251,191,36,.5)}
`;document.head.appendChild(st)})();

const MG=4,RETEST=30*60e3;
const mW=id=>S.words.find(w=>w.id===id);
const mGroups=m=>{const g=[];for(let i=0;i<m.ids.length;i+=MG)g.push(m.ids.slice(i,i+MG));if(g.length>1&&g[g.length-1].length<2)g[g.length-2].push(...g.pop());return g};
const mAlive=()=>{const m=S.mset;return m&&m.phase!=='done'&&m.ids.some(mW)?m:null};

/* ---------- 🤖 Sahna: guruh so'zlari bilan kichik hikoya ---------- */
const mAiP={};
/* Bitta AI so'rovi: hikoya + multfilm ssenariysi + eslab qolish usullari */
async function aiPack(ws){if(!navigator.onLine||typeof aiJSON!=='function'||!ws.length)return null;try{
    const j=await aiJSON([{role:'system',content:`You make learning English words EASY and FUN for an Uzbek student. Write ONE short vivid mini-story (4-6 simple sentences, max 75 words, easy grammar, present or past simple) set in a concrete, funny or exciting everyday scene. Use EVERY target word at least once, exactly in the given meaning, and wrap each target word as **word**. The story must make the meaning of each word obvious from context. Then for each word give a memory hook and one extra example. ALSO write a short funny CARTOON dialogue ("cine") for two characters in a vivid place: 6-8 short spoken lines (max 12 words each, natural spoken English), where EVERY target word is said at least TWICE in different lines, in the given meaning, so the meaning is obvious from the situation. Respond ONLY with JSON {"title_uz":"short Uzbek (Latin) title of the scene with an emoji","story":"...","story_uz":"natural Uzbek (Latin script) translation of the story","items":[{"en":"","hook_uz":"vivid, funny Uzbek (Latin) memory hook linking the SOUND of the English word to its meaning, 1 sentence","example":"another simple natural sentence (max 12 words) using the word","example_uz":"Uzbek (Latin) translation"}],"cine":{"place":"one of: cafe, street, school, space, home, park, office, beach, forest, market, kitchen, shop","scenery":"3-4 emojis that draw the place","cast":[{"name":"","emoji":"one person or animal emoji","g":"f or m"},{"name":"","emoji":"","g":""}],"lines":[{"who":0,"en":"","uz":"Uzbek (Latin) translation","act":"one emoji showing the action or emotion"}]}}`},
      {role:'user',content:ws.map(w=>`${w.en}${w.pos?' ('+w.pos+')':''} = ${w.uz}`).join('\n')}],{temp:.8,ms:90000,wait:150000});
    if(!j||!j.story)return null;
    const sc={t:String(j.title_uz||'').slice(0,80),s:String(j.story).slice(0,700),u:String(j.story_uz||'').slice(0,900)};
    const C=j.cine;if(C&&Array.isArray(C.lines)&&C.lines.length>=3){const cast=(Array.isArray(C.cast)?C.cast:[]).slice(0,2).map((c,k)=>({n:String(c.name||['Mia','Tom'][k]).slice(0,16),e:String(c.emoji||['👩','👨'][k]).slice(0,8),g:c.g==='m'?'m':c.g==='f'?'f':(k?'m':'f')}));
      while(cast.length<2)cast.push(cast.length?{n:'Tom',e:'👨',g:'m'}:{n:'Mia',e:'👩',g:'f'});
      sc.c={p:String(C.place||'street').toLowerCase(),bg:String(C.scenery||'').slice(0,24),cast,l:C.lines.slice(0,10).map(x=>({w:x.who==1?1:0,en:String(x.en||'').slice(0,140),uz:String(x.uz||'').slice(0,180),a:String(x.act||'').slice(0,8)})).filter(x=>x.en)}}
    (j.items||[]).forEach(x=>{const w=ws.find(y=>norm(y.en)===norm(x.en||''));if(!w||w.mn||!x.hook_uz)return;
      w.mn={h:String(x.hook_uz).slice(0,240),ex:String(x.example||'').slice(0,140),exUz:String(x.example_uz||'').slice(0,160)};if(!w.ex&&w.mn.ex)w.ex=w.mn.ex});
    /* hikoyadagi gaplar — "o'qish" bosqichi uchun */
    const sents=sc.s.replace(/\*\*/g,'').split(/(?<=[.!?])\s+/);ws.forEach(w=>{const x=sents.find(t=>usesWord(t,w.en));if(x){w.ctx=x;if(!w.ex)w.ex=x}});
    save();return sc}catch(e){return null}}
function mScene(m,g){const key=m.t0+':'+g;if(m.st&&m.st[g])return Promise.resolve(m.st[g]);if(mAiP[key])return mAiP[key];
  const ws=mGroups(m)[g].map(mW).filter(Boolean);
  return mAiP[key]=aiPack(ws).then(sc=>{if(sc&&S.mset&&S.mset.t0===m.t0){(S.mset.st=S.mset.st||{})[g]=sc;save()}return sc}).finally(()=>{delete mAiP[key]})}
const storyHTML=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const pmapHTML=(m,curG)=>{const n=mGroups(m).length;if(n>40)return`<div class="mut small" style="text-align:center">🪐 ${Math.min(curG,n)}/${n} sayyora</div>`;
  return`<div class="pmap">${Array.from({length:n},(_,i)=>`<i class="${i<curG?'d':i===curG?'c':''}">${i<curG?'⭐':i===curG?'🚀':'🪐'}</i>`).join('')}</div>`};

/* ---------- Yangi mashq turlari ---------- */
LMODES.scene=(it,box,{next})=>{const m=S.mset;if(!m){next();return}const g=it.g,ws=mGroups(m)[g].map(mW).filter(Boolean);let gone=false;
  const draw=sc=>{if(gone||!box.isConnected)return;
    box.innerHTML=`<div class="stagebox scene"><div class="pl">🪐 ${g+1}-SAYYORA · ${ws.length} ta yangi so'z</div>${pmapHTML(m,g)}
      ${sc?`<h2>${esc(sc.t||'🎬 Sahna')}</h2><div class="story">${storyHTML(sc.s)}</div>
        <details class="uz"><summary class="mut">🇺🇿 Tarjimasini ko'rish</summary><div style="margin-top:6px">${esc(sc.u)}</div></details>
        <p class="mut small">📖 Avval hikoyani o'qing: sariq so'zlar ma'nosini gapdan topishga harakat qiling. Keyin har biri bilan tanishamiz.</p>`
      :`<h2>🎒 Bu sayyorada ${ws.length} ta so'z yashiringan</h2><div class="story">${ws.map(w=>`<b>${esc(w.en)}</b>`).join(' · ')}</div>
        ${navigator.onLine&&typeof aiJSON==='function'?`<p class="mut small" id="scw">🤖 Shu so'zlar bilan kichik hikoya tayyorlanmoqda... <span class="spin"></span> (kutmasangiz ham bo'ladi)</p>`:''}`}
      <div class="row" style="justify-content:center;margin-top:12px">${sc?`<button class="btn ghost" id="scs">🔊 Tinglash</button>`:''}<button class="btn cy" id="scn">${sc?"▶ So'zlar bilan tanishamiz":"▶ Hikoyasiz boshlash"}</button></div></div>`;
    $('#scn').onclick=()=>{gone=true;try{speechSynthesis.cancel()}catch(e){}next()};const sp=$('#scs');if(sp)sp.onclick=()=>speak(sc.s.replace(/\*\*/g,''),{rate:.9})};
  const have=m.st&&m.st[g];draw(have||null);if(!have)mScene(m,g).then(sc=>{if(sc)draw(sc);else{const w=$('#scw');if(w)w.remove()}})};

LMODES.note=(it,box,{next})=>{box.innerHTML=`<div class="stagebox lq">${it.html}<div class="row" style="justify-content:center;margin-top:14px">${it.pause?`<button class="btn ghost" id="npz">⏸ Keyinroq davom etaman</button>`:''}<button class="btn cy" id="nnx">${it.btn||'▶ Davom etamiz'}</button></div></div>`;
  $('#nnx').onclick=next;const p=$('#npz');if(p)p.onclick=()=>{mPause();G.close()}};

const mcOpts=(w,key)=>shuffle([w[key],...dist(w,key)]);
function mcBox(it,box,head,key,result){const ans=it.w[key];box.innerHTML=`<div class="stagebox lq">${head}<div class="opts">${mcOpts(it.w,key).map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div><div class="res"></div></div>`;const T0=Date.now();
  $$('#gBody .opt').forEach(b=>b.onclick=()=>{const good=b.textContent===ans;$$('#gBody .opt').forEach(o=>{o.disabled=true;if(o.textContent===ans)o.classList.add('ok')});if(!good)b.classList.add('no');result(it,good,Date.now()-T0<6000?4:3,box.querySelector('.lq'))})}
/* 🎧 Eshitib ma'nosini topish */
LMODES.listen=(it,box,{result})=>{const w=it.w;mcBox(it,box,`<span class="dir">🎧 Tinglang — ma'nosini tanlang</span>${it.retry?'<div class="mut small">🔁 Yana bir bor</div>':''}<div class="pron-act"><button class="mic" id="lsn" style="background:linear-gradient(135deg,#06b6d4,#7c5cff)">🔊</button></div><div class="row" style="justify-content:center"><button class="btn ghost sm" id="lsl">🐢 Sekin</button></div>`,'uz',result);
  setTimeout(()=>sayW(w),250);$('#lsn').onclick=()=>sayW(w);$('#lsl').onclick=()=>sayW(w,true)};
/* 🎧 Diktant: eshitganini inglizcha yozish */
LMODES.dict=(it,box,{result})=>{const w=it.w;box.innerHTML=`<div class="stagebox lq"><span class="dir">🎧 Diktant — eshitganingizni yozing</span><div class="pron-act"><button class="mic" id="lsn" style="background:linear-gradient(135deg,#06b6d4,#7c5cff)">🔊</button></div>
    <div class="row" style="justify-content:center"><button class="btn ghost sm" id="lsl">🐢 Sekin</button></div><input class="ans" id="lin" placeholder="✍️ Inglizcha yozing..." autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send">
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" id="lno">🤷 Bilmayman</button><button class="btn" id="lck">✔ Tekshirish</button></div><div class="res"></div></div>`;
  const lq=box.querySelector('.lq'),I=$('#lin');let done=false;setTimeout(()=>{sayW(w);I.focus()},250);$('#lsn').onclick=()=>{sayW(w);I.focus()};$('#lsl').onclick=()=>{sayW(w,true);I.focus()};
  $('#lno').onclick=()=>{if(done)return;done=true;result(it,false,1,lq)};
  const ck=()=>{if(done)return;const v=I.value.trim();if(!v)return;done=true;I.disabled=true;const s=enScore(v,w);const good=s>=.86||(s>=.8&&norm(w.en).length>=7);
    result(it,good,good?(s<1?3:4):1,lq,good&&s<1?`<div class="fix">✏️ Imlo: <s>${esc(v)}</s> → <b>${esc(w.en)}</b></div>`:!good?`<div class="diff">${diffHTML(w.en,norm(v))}</div>`:'')};
  $('#lck').onclick=ck;I.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ck()}}};
/* 📖 O'qish: gap ichidagi bo'sh joyni to'ldirish */
const ctxOf=w=>[w.ctx,w.mn&&w.mn.ex,w.ex].find(t=>t&&usesWord(t,w.en));
LMODES.cloze=(it,box,ctx)=>{const w=it.w,t=ctxOf(w);const r=t&&wordRe(w.en);const mt=r&&t.match(r);if(!mt)return LMODES.listen({...it,mode:'listen'},box,ctx);
  const hole=esc(t.slice(0,mt.index))+'<u>&nbsp;?&nbsp;</u>'+esc(t.slice(mt.index+mt[0].length));
  mcBox(it,box,`<span class="dir">📖 O'qish — bo'sh joyga mos so'z</span>${it.retry?'<div class="mut small">🔁 Yana bir bor</div>':''}<div class="cloze">${hole}</div><div class="mut small">💡 Ma'nosi: ${esc(w.uz)}</div>`,'en',ctx.result)};
/* ✍️ Yozish: so'z bilan o'z gapini tuzish (+ AI izohi) */
LMODES.build=(it,box,{result})=>{const w=it.w;const ex=ctxOf(w);
  box.innerHTML=`<div class="stagebox lq"><span class="dir">✍️ Yozish — o'zingiz gap tuzing</span><div class="bigword" style="margin-top:6px">${esc(w.en)}</div><div class="mut">${esc(w.uz)}</div>
    <p class="mut small">Shu so'z bilan <b>o'zingiz yoki atrofingiz haqida</b> bitta gap yozing (kamida 4 so'z). Hayotingizga bog'langan gap eng yaxshi eslab qolinadi!</p>
    <textarea class="ans" id="lin" placeholder="Masalan: My brother is always ..." autocapitalize="sentences" spellcheck="false"></textarea><div class="mut small" id="lhd"></div>
    <div class="row" style="justify-content:center;margin-top:10px">${ex?'<button class="btn ghost sm" id="lex">💡 Namuna</button>':''}<button class="btn ghost sm" id="lno">🤷 O'tkazish</button><button class="btn" id="lck">✔ Tekshirish</button></div><div class="res"></div></div>`;
  const lq=box.querySelector('.lq'),I=$('#lin');let done=false;setTimeout(()=>I.focus(),50);
  const E=$('#lex');if(E)E.onclick=()=>{$('#lhd').innerHTML=`💬 <i>${esc(ex)}</i>`};
  $('#lno').onclick=()=>{if(done)return;done=true;result(it,false,1,lq)};
  $('#lck').onclick=()=>{if(done)return;const v=I.value.trim();if(!v)return;
    if(!usesWord(v,w.en)){$('#lhd').innerHTML=`⚠️ Gapda <b>${esc(w.en)}</b> so'zi topilmadi — uni gapga qo'shing.`;return}
    if(v.split(/\s+/).length<4){$('#lhd').innerHTML="⚠️ Biroz uzunroq gap yozing (kamida 4 so'z).";return}
    done=true;I.disabled=true;result(it,true,3,lq,`<div class="glass" style="padding:10px;margin-top:8px;text-align:left">✍️ <i>${esc(v)}</i><div class="mut small" id="laif">${navigator.onLine&&typeof aiJSON==='function'?'🤖 AI gapingizni tekshirmoqda...':''}</div></div>`);
    if(navigator.onLine&&typeof aiJSON==='function')aiJSON([{role:'system',content:'You check one English sentence written by an Uzbek learner who must use a target word. Respond ONLY with JSON {"ok":true|false,"fixed":"the corrected sentence (same if already correct)","note_uz":"very short, kind explanation in Uzbek (Latin): is the word used in the right meaning, what grammar was fixed"}'},{role:'user',content:`Target word: ${w.en} (= ${w.uz})\nSentence: ${v}`}],{temp:.2,ms:40000,wait:90000})
      .then(j=>{const f=$('#laif');if(!f||!f.isConnected)return;if(!j){f.textContent='';return}f.innerHTML=`${j.ok?'✅':'✏️'} ${esc(j.note_uz||'')}${j.fixed&&norm(j.fixed)!==norm(v)?`<div style="margin-top:4px">👉 <b>${esc(j.fixed)}</b></div>`:''}`}).catch(()=>{})}};
/* 🎤 Gapirish: so'zni ishlatib gap aytish */
LMODES.saysent=(it,box,ctx)=>{const w=it.w;if(!hasSR())return LMODES.build({...it,mode:'build'},box,ctx);const ex=ctxOf(w);
  box.innerHTML=`<div class="stagebox lq"><span class="dir">🎤 Gapirish — so'zni gapda ayting</span><div class="bigword" style="margin-top:6px">${esc(w.en)}</div><div class="mut">${esc(w.uz)}</div>
    <p class="mut small">Mikrofonni bosing va <b>${esc(w.en)}</b> so'zi qatnashgan bitta gap ayting.${ex?`<br>Namuna: <i>${esc(ex)}</i>`:''}</p><div class="pron-act"><button class="mic" id="lmic">🎤</button></div>
    <div class="row" style="justify-content:center"><button class="btn ghost sm" id="ltyp">⌨️ Yozib berish</button><button class="btn ghost sm" id="lno">🤷 O'tkazish</button></div><div class="mut small" id="lhd"></div><div class="res"></div></div>`;
  const lq=box.querySelector('.lq');let tries=0;$('#ltyp').onclick=()=>LMODES.build({...it,mode:'build'},box,ctx);$('#lno').onclick=()=>{$('#lmic').disabled=true;ctx.result(it,false,1,lq)};
  $('#lmic').onclick=async()=>{const m=$('#lmic');if(m.classList.contains('rec')){stopListen();return}m.classList.add('rec');let alts=[];try{alts=await listen()}catch(err){m.classList.remove('rec');$('#lhd').textContent='⚠️ '+(MICERR[err]||err);return}m.classList.remove('rec');tries++;
    const hit=alts.find(a=>usesWord(a.t,w.en)&&a.t.split(/\s+/).length>=3);
    if(hit){m.disabled=true;ctx.result(it,true,4,lq,`<div class="mut small">🎤 “${esc(hit.t)}”</div>`)}
    else if(tries>=3){m.disabled=true;ctx.result(it,false,1,lq,alts[0]?`<div class="mut small">Eshitildi: “${esc(alts[0].t)}”</div>`:'')}
    else $('#lhd').innerHTML=`Eshitildi: “<b>${esc(alts[0]?.t||'—')}</b>” — <b>${esc(w.en)}</b> so'zi bilan to'liq gap ayting 💪`}};

/* ---------- Sessiya rejasi ---------- */
const mSort=(m,ws)=>ws.sort((a,b)=>((m.m[a.id]||0)-(m.miss[a.id]||0)*2)-((m.m[b.id]||0)-(m.miss[b.id]||0)*2)+(Math.random()-.5));
function mGroupItems(m,g){const G_=mGroups(m),ws=G_[g].map(mW).filter(Boolean);const q=[{mode:'scene',g}];
  mScene(m,g);if(G_[g+1])setTimeout(()=>mScene(m,g+1),1500);   /* keyingi sayyora hikoyasi oldindan tayyorlanadi */
  ws.forEach(w=>q.push({w,mode:'intro'}));
  const a=shuffle(ws).map(w=>({w,dir:'en',mode:'mc'}));                             /* 🇬🇧→🇺🇿 tanish */
  const b=shuffle(ws).map((w,i)=>({w,dir:i%2?'en':'uz',mode:i%2?'listen':'mc'}));   /* 🇺🇿→🇬🇧 + 🎧 */
  const c=shuffle(ws).map(w=>({w,dir:'uz',mode:'type'}));                           /* o'zi eslab yozish */
  /* to'planib boruvchi takror: oldingi guruh to'liq + eski guruhlardan eng zaiflari */
  const prev=g>0?G_[g-1].map(mW).filter(Boolean):[],old=mSort(m,G_.slice(0,Math.max(0,g-1)).flat().map(mW).filter(Boolean)).slice(0,3);
  const RM=['type','cloze','listen','dict'];const r=[...prev,...old].map((w,i)=>{const md=RM[(i+g)%RM.length];return{w,dir:md==='listen'||md==='dict'?'en':'uz',mode:md,rev:1}});
  return[...q,...a,...spread(b),...spread([...c,...shuffle(r)])]}
function mHardItems(m){const H=mSort(m,m.hard.map(mW).filter(Boolean)).slice(0,6);if(H.length<2)return null;m.ht=(m.ht||0)+1;m.cur={k:'hard',ids:H.map(w=>w.id),ok:{},bad:{}};
  const q=[{mode:'note',html:`<div style="font-size:54px">🔥</div><h2 class="fred">Qiyin so'zlar testi #${m.ht}</h2><p class="mut">Siz qiynalgan <b>${H.length} ta</b> so'zni alohida mashq qilamiz. Har birini <b>ikki tomondan</b> to'g'ri topsangiz — ro'yxatdan chiqadi.</p><div class="mut small">${H.map(w=>esc(w.en)).join(' · ')}</div>`,btn:'🔥 Boshladik'}];
  H.forEach(w=>q.push({w,mode:'intro'}));const x=[];H.forEach(w=>{x.push({w,dir:'uz',mode:'type'});x.push({w,dir:'en',mode:w.st.bad>1?'mc':'listen'})});return q.concat(spread(shuffle(x)))}
function mSkillItems(m){const all=m.ids.map(mW).filter(Boolean);const pick_=[...all.filter(w=>m.miss[w.id]),...shuffle(all.filter(w=>!m.miss[w.id]))].slice(0,8);
  const SK=['cloze','dict','build','saysent'];const x=pick_.map((w,i)=>{const md=SK[i%4];return{w,dir:md==='dict'?'en':'uz',mode:md}});
  return[{mode:'note',html:`<div style="font-size:54px">🎓</div><h2 class="fred">Final: so'zlarni ishlatamiz</h2><p class="mut">Bilish — yarim ish. Endi so'zlar <b>📖 o'qishda</b>, <b>🎧 tinglashda</b>, <b>✍️ yozishda</b> va <b>🎤 gapirishda</b> ishlatiladi. Shundagina C1/C2 so'zlar ham o'zingizniki bo'ladi.</p>`,btn:'🎓 Boshlash'},...x]}
/* Blok tugagach: qiyin testdan chiqqan so'zlar */
function mCloseBlock(m){const c=m.cur;m.cur=null;if(!c||c.k!=='hard')return;m.hard=m.hard.filter(id=>!(c.ids.includes(id)&&(c.ok[id]||0)>=2&&!c.bad[id]))}
function mPause(){const m=mAlive();if(!m)return;m.cur=null;const learned=mGroups(m).slice(0,m.g).flat();if(learned.length)mRetest(learned);save();toast("⏸ Saqlandi — keyingi safar shu joydan davom etasiz")}

function mRun(m){let started=false;m.cur=null;
  const boundary=(html)=>{const rt=mDueRt(m);const n={mode:'note',html,pause:1};return rt?[n,...rt]:[n]};
  const more=()=>{const first=!started;started=true;
    if(first){if(m.phase==='learn')return[...(m.g>0?[{mode:'note',html:`<div style="font-size:54px">🚀</div><h2 class="fred">Davom etamiz!</h2>${pmapHTML(m,m.g)}<p class="mut">Oldingi safar <b>${m.g}</b> ta sayyora zabt etildi. Avval ularni bir eslab olamiz.</p>`,btn:'▶ Uchdik'},...mWarm(m)]:[]),...mGroupItems(m,m.g)]}
    else{mCloseBlock(m);
      if(m.phase==='learn'){(m.gt=m.gt||{})[m.g]=Date.now();(mGroups(m)[m.g]||[]).forEach(id=>{const w=mW(id);if(w)w.ms=Date.now()});m.g++;save();const n=mGroups(m).length;
        if(m.g<n){const hd=`<div style="font-size:48px">⭐</div><h2 class="fred">${m.g}-sayyora zabt etildi!</h2>${pmapHTML(m,m.g)}<p class="mut">Keyingi sayyorada yana ${mGroups(m)[m.g].length} ta so'z. Oldingi so'zlar ham yo'l-yo'lakay qayta so'raladi.</p>`;
          const hard=m.g%3===0&&m.hard.length>=2?mHardItems(m):null;return[...(hard||[]),...boundary(hd),...mGroupItems(m,m.g)]}
        m.phase='hard';m.hl=0;save()}}
    if(m.phase==='hard'){const rt=mDueRt(m)||[];if(m.hl<3&&m.hard.length>=2){m.hl++;const h=mHardItems(m);if(h){save();return rt.concat(h)}}m.phase='skill';save();return rt.concat(mSkillItems(m))}
    if(m.phase==='skill'){if(first)return mSkillItems(m);m.ids.forEach(id=>{const w=mW(id);if(w&&!w.ms)w.ms=Date.now()});m.phase='done';mRetest(m.ids);save();return null}
    return null};
  const onRes=(it,good)=>{if(!it.w)return;const id=it.w.id;m.m[id]=Math.max(0,Math.min(6,(m.m[id]||0)+(good?1:-1)));
    if(!good){m.miss[id]=(m.miss[id]||0)+1;if(!m.hard.includes(id))m.hard.push(id)}
    if(m.cur&&m.cur.k==='hard'&&m.cur.ids.includes(id)){good?(m.cur.ok[id]=(m.cur.ok[id]||0)+1):(m.cur.bad[id]=1)}};
  const hudX=()=>{const n=mGroups(m).length;return`<span class="chip">🪐 ${Math.min(m.g+1,n)}/${n}</span>${m.hard.length?`<span class="chip">🔥 ${m.hard.length}</span>`:''}`};
  const done=()=>{const all=m.ids.map(mW).filter(Boolean),hardEver=all.filter(w=>m.miss[w.id]);
    return`<div class="glass" style="padding:12px;text-align:left;margin:10px 0"><b>🎯 To'plam o'zlashtirildi: ${all.length} ta so'z</b>${pmapHTML(m,mGroups(m).length)}
      ${hardEver.length?`<div class="mut small">🔥 Qiynalgan so'zlar (${hardEver.length}): ${hardEver.map(w=>esc(w.en)).join(', ')}</div>`:'<div class="mut small">🌟 Birorta ham xato yo\'q!</div>'}
      <div style="margin-top:8px">⏰ <b>30 daqiqadan keyin</b> nazorat sinovi bo'ladi — o'zim eslataman. So'ng ertaga, 3 kundan, bir haftadan keyin takrorlanadi.</div></div>`};
  lRun(more()||[],{id:'master',title:`🎯 ${m.title||"Mukammal yodlash"}`,more,onRes,hudX,done})}
/* uzoq sessiyada: 25-30 daqiqa oldin o'tilgan sayyoralar shu yerning o'zida qayta tekshiriladi */
function mDueRt(m){m.gt=m.gt||{};m.rt=m.rt||{};const now=Date.now(),gs=Object.keys(m.gt).filter(g=>!m.rt[g]&&now-m.gt[g]>=25*60e3);if(!gs.length)return null;gs.forEach(g=>m.rt[g]=1);
  const ws=mSort(m,gs.flatMap(g=>mGroups(m)[g]||[]).map(mW).filter(Boolean)).slice(0,10);if(!ws.length)return null;
  return[{mode:'note',html:`<div style="font-size:54px">⏰</div><h2 class="fred">30 daqiqalik nazorat</h2><p class="mut">Yarim soat oldin o'rgangan <b>${ws.length} ta</b> so'zingiz hali esdami? Xotiradan yozib ko'ring — bu ularni uzoq xotiraga mixlaydi.</p>`,btn:'⏰ Tekshiramiz'},...spread(shuffle(ws.map((w,i)=>({w,dir:i%3===2?'en':'uz',mode:i%3===2?'dict':'type'}))))]}
/* qaytganda: oldin o'rganilganlardan qisqa isinish */
function mWarm(m){const ws=mSort(m,mGroups(m).slice(0,m.g).flat().map(mW).filter(Boolean)).slice(0,6);return spread(ws.map((w,i)=>({w,dir:i%2?'en':'uz',mode:i%2?'listen':'type',rev:1})))}

/* ---------- Boshlash ---------- */
async function mStart(ws){
  if(ws&&ws.length){ws=ws.filter(w=>w.uz)}
  else{const a=mAlive();if(a){const n=mGroups(a).length;const k=await ask('🎯',"Davom etamizmi?",`<b>${esc(a.title||"To'plam")}</b>: ${a.ids.length} ta so'z, ${Math.min(a.g,n)}/${n} sayyora o'tildi.`,[['▶ Davom etish','gr'],["🆕 Yangi to'plam",'ghost'],['Bekor','ghost']]);
      if(k===0)return mRun(a);if(k!==1)return}
    const P=pool0().filter(w=>w.uz),nw=P.filter(w=>!w.st.seen);let src=nw,title=S.focusUnit||"Yangi so'zlar";
    if(nw.length<2){src=P.filter(w=>w.st.seen).sort((a,b)=>(b.st.bad+b.srs.lapses*2+s2(b).lapses*2)-(a.st.bad+a.srs.lapses*2+s2(a).lapses*2)).filter(w=>w.st.bad||w.srs.lapses||s2(w).lapses);title="Qiyin so'zlar";
      if(src.length<2)return toast(P.length<4?"Kamida 4 ta tarjimali so'z kerak. Avval so'z qo'shing!":"Yangi so'z yo'q 🎉 Rasmdan yoki qo'lda yangi so'z qo'shing");}
    let n=src.length;if(n>12){const opts=[12,24,n].filter((x,i,a)=>x<=n&&a.indexOf(x)===i);const k=await ask('🎯',"Nechta so'z o'rganamiz?",`${title==="Qiyin so'zlar"?"Yangi so'z yo'q — <b>qiyin so'zlarni</b> mukammal qilamiz.":`<b>${n} ta</b> hali o'rganilmagan so'z bor.`} So'zlar 4 tadan bo'linadi; har 4 tasi bitta sayyora. Istalgan payt to'xtab, keyin davom etishingiz mumkin.`,opts.map((x,i)=>[x===n&&i?`Hammasi (${x})`:`${x} ta`,i?'ghost':'gr']));if(k<0||k==null||!opts[k])return;n=opts[k]}
    ws=src.slice(0,n);S._mTitle=title}
  if(!ws.length)return toast("Yodlanmagan so'z yo'q 🎉");
  S.mset={ids:ws.map(w=>w.id),g:0,m:{},miss:{},hard:[],st:{},t0:Date.now(),phase:'learn',title:S._mTitle||(ws[0].unit||"Yangi so'zlar")};delete S._mTitle;save();mRun(S.mset)}

/* ---------- ⏰ 30 daqiqalik sinov ---------- */
function mRetest(ids){const R=S.retest&&!S.retest.done?S.retest:{ids:[],n:0};R.ids=[...new Set([...R.ids,...ids])];R.at=Date.now()+RETEST;R.nt=0;S.retest=R;save()}
function mRetestItems(){const R=S.retest;if(!R)return null;const ws=R.ids.map(mW).filter(w=>w&&w.uz);if(!ws.length)return null;
  const m=S.mset&&S.mset.miss||{};const ord=[...ws.filter(w=>m[w.id]),...shuffle(ws.filter(w=>!m[w.id]))].slice(0,15);
  return spread(shuffle(ord.flatMap((w,i)=>[{w,dir:'uz',mode:'type'},...(i<6?[{w,dir:'en',mode:i%2?'type':'listen'}]:[])])))}
function gRetest(){const q=mRetestItems();if(!q){S.retest=null;save();return toast("Sinov uchun so'z yo'q")}const bad=new Set(),R=S.retest;
  lRun(q,{id:'retest',title:"⏰ 30 daqiqalik sinov",onRes:(it,good)=>{if(!good)bad.add(it.w.id)},done:()=>{R.n=(R.n||0)+1;
    if(bad.size&&R.n<3){S.retest={ids:[...bad],at:Date.now()+RETEST,n:R.n,nt:0}}else S.retest=null;save();
    return bad.size?`<div class="glass" style="padding:12px;margin:10px 0;text-align:left">😓 <b>${bad.size} ta</b> so'z hali mustahkam emas: ${[...bad].map(mW).filter(Boolean).map(w=>esc(w.en)).join(', ')}${S.retest?'<div class="mut small">⏰ Ular yana 30 daqiqadan keyin so\'raladi.</div>':''}</div>`:'<div class="glass" style="padding:12px;margin:10px 0">🏆 Hammasi xotirada! Endi so\'zlar ertaga va keyingi kunlarda takrorlanadi.</div>'}})}
setInterval(()=>{const R=S.retest;if(!R||R.nt||R.at>Date.now())return;R.nt=1;save();sfx.ok&&sfx.ok();
  notify('⏰',"30 daqiqalik sinov vaqti!",`${R.ids.length} ta so'zni xotiradan eslash vaqti keldi — 2-3 daqiqa.`,true);toast("⏰ 30 daqiqalik sinov tayyor — Bosh sahifada «Boshlash»ni bosing",5000);if(cur==='home'&&!$('#ov').classList.contains('on'))go('home')},20000);

/* ---------- Bosh sahifa kartasi ---------- */
/* ---------- 📚 Lug'atdagi hali to'liq yodlanmagan so'zlar ---------- */
/* So'z "yodlangan" hisoblanadi: mukammal yodlashda guruhi o'tilgan YOKI ikki tomondan ham kamida bir marta xotiradan topilgan */
const mPending=w=>!!w.uz&&!w.ms&&(w.srs.reps<1||s2(w).reps<1);
const mDay0=()=>{const d=new Date();d.setHours(0,0,0,0);return+d};
function mPendList(){const t=mDay0();return S.words.filter(mPending).sort((a,b)=>((b.added||0)>=t)-((a.added||0)>=t)||(a.added||0)-(b.added||0))}
/* Bitta tugma: tugallanmagan to'plam bo'lsa — davom (yangi qo'shilganlar oxiriga qo'shiladi), bo'lmasa — barcha yodlanmaganlar */
function mGo(){const P=mPendList(),a=mAlive();
  if(a){const add=P.filter(w=>!a.ids.includes(w.id)).map(w=>w.id);if(add.length){a.ids.push(...add);a.phase='learn'}save();return mRun(a)}
  if(!P.length)return mStart();
  S._mTitle="Lug'atdagi yodlanmagan so'zlar";return mStart(P)}
function masterHTML(){const R=S.retest,a=mAlive(),P=mPendList(),t=mDay0(),td=P.filter(w=>(w.added||0)>=t).length;let h='';
  if(R&&R.ids.length){const left=R.at-Date.now();h+=left<=0?`<section class="mcard rt row" style="justify-content:space-between"><div><h3 style="margin:0">⏰ 30 daqiqalik sinov tayyor!</h3><div class="mut small">${R.ids.length} ta yangi so'zni xotiradan eslaymiz — shunda ular uzoq xotiraga o'tadi.</div></div><button class="btn pk" onclick="gRetest()">▶ Boshlash</button></section>`
    :`<section class="mcard rt"><b>⏳ Nazorat sinovi ${Math.ceil(left/60e3)} daqiqadan keyin</b> <span class="mut small">· ${R.ids.length} ta so'z. Vaqti kelganda eslataman.</span></section>`}
  if(P.length||a){const n=a?mGroups(a).length:0;
    h+=`<section class="mcard" style="border-width:2px"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px"><div style="flex:1;min-width:200px">
      <h3 style="margin:0">📚 Lug'atingizda <b style="color:#fbbf24;font-size:22px">${P.length}</b> ta so'z hali to'liq yodlanmagan</h3>
      <div class="mut small" style="margin-top:4px">${td?`🆕 Bugun qo'shilgan: <b>${td}</b> ta · `:''}Ular 100% yodlanmaguncha har safar shu yerdan boshlaymiz.${a?`<br>🎯 Joriy to'plam: ${Math.min(a.g,n)}/${n} sayyora o'tildi${a.hard.length?` · 🔥 ${a.hard.length} ta qiyin`:''}`:''}</div>
      <div class="mut small" style="margin-top:6px">${P.slice(0,10).map(w=>`<span class="chip" style="display:inline-block;margin:2px">${esc(w.en)}</span>`).join('')}${P.length>10?` +${P.length-10}`:''}</div></div>
      <button class="btn gr" style="font-size:17px" onclick="mGo()">▶ ${a&&a.g?'Davom etish':'Hozir yodlash'}</button></div></section>`}
  return h}
/* Ilova ochilganda (yoki 20+ daqiqadan keyin qaytilganda) birinchi navbatda shu so'raladi */
let mNagT=0;
async function mNag(){if(Date.now()-mNagT<20*60e3||document.hidden||$('#ov').classList.contains('on')||document.querySelector('.ask-bg'))return;
  const R=S.retest,rDue=R&&R.ids.length&&R.at<=Date.now(),P=mPendList();if(!rDue&&!P.length)return;mNagT=Date.now();
  if(rDue){const k=await ask('⏰',"30 daqiqalik sinov vaqti!",`<b>${R.ids.length} ta</b> yaqinda o'rgangan so'zingizni xotiradan tekshiramiz — 2-3 daqiqa.`,[['▶ Boshlash','gr'],['Keyinroq','ghost']]);if(k===0)return gRetest()}
  if(!P.length)return;const td=P.filter(w=>(w.added||0)>=mDay0()).length,a=mAlive();
  const k=await ask('📚',"Avval so'zlaringizni yodlaymiz",`Lug'atingizda <b>${P.length} ta</b> so'z hali to'liq yodlanmagan${td?` (bugun qo'shilgan: <b>${td}</b>)`:''}.${a&&a.g?" Oldingi safar to'xtagan joydan davom etamiz.":''}<br><span class="mut small">4 tadan, hikoya ichida, takror bilan. Istalgan payt to'xtab, keyin davom etish mumkin.</span>`,[['▶ Hozir yodlash','gr'],['Keyinroq','ghost']]);if(k===0)mGo()}
setTimeout(()=>{if(cur==='home')mNag()},1800);
let mHid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)mHid=Date.now();else if(mHid&&Date.now()-mHid>20*60e3){mNagT=0;setTimeout(mNag,800)}});

(()=>{const old={...GAMES};Object.keys(GAMES).forEach(k=>delete GAMES[k]);
  Object.assign(GAMES,{master:{e:'🎯',n:'Mukammal yodlash',d:"4 tadan guruhlab, hikoya ichida, takror va qiyin so'zlar testlari bilan",c:'#16a34a',run:()=>mGo()},
    retest:{e:'⏰',n:'30 daqiqalik sinov',d:"Yaqinda o'rganilgan so'zlarni xotiradan tekshirish",c:'#f59e0b',run:()=>gRetest(),hide:1}},old)})();
