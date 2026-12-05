/* =========================================================
   So'z Galaktikasi — cinema.js
   🎬 So'zni "muhit"ga olib kirish:
   1) Multfilm-sahna: ikki personaj gaplashadi, yangi so'z chaqnab chiqadi va 3 marta takrorlanadi
   2) 🎤 Kino-shadowing: har gapni personajdan keyin aytasiz (qisqa "video" shadowing)
   3) 🔁 Ritm takrori: so'z 5 marta ritm bilan — ko'z, quloq va og'iz birga ishlaydi
   4) Har sayyorada o'rganish usulini o'zingiz tanlaysiz; to'g'ri javoblarda 🚀 kombo
   ========================================================= */
(()=>{const st=document.createElement('style');st.textContent=`
.cine{position:relative;height:min(62vh,380px);border-radius:22px;overflow:hidden;box-shadow:var(--sh);user-select:none;max-width:640px;margin:0 auto}
.cine .scen{position:absolute;inset:auto 0 0 0;height:46%;display:flex;justify-content:space-around;align-items:flex-end;font-size:42px;opacity:.55;pointer-events:none}
.cine .scen span{animation:cdrift 6s ease-in-out infinite alternate}.cine .scen span:nth-child(2n){animation-duration:8s}
.cine .floor{position:absolute;left:0;right:0;bottom:0;height:22%;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.35))}
.cine .actor{position:absolute;bottom:9%;font-size:clamp(64px,13vw,92px);transition:transform .3s,filter .3s;filter:saturate(.7) brightness(.85);text-align:center;line-height:1}
.cine .actor small{display:block;font-size:13px;font-weight:800;margin-top:4px;color:#fff;text-shadow:0 1px 3px #000}
.cine .actor.L{left:9%}.cine .actor.R{right:9%}.cine .actor.R .em{display:inline-block;transform:scaleX(-1)}
.cine .actor.on{filter:none;transform:scale(1.08)}.cine .actor.on .em{animation:cbob .32s ease-in-out infinite alternate}
.cine .actor.R.on .em{animation-name:cbobR}
.cine .bub{position:absolute;top:5%;left:6%;right:6%;background:#fff;color:#151030;border-radius:20px;padding:12px 16px;font-size:clamp(16px,3.6vw,21px);font-weight:700;line-height:1.4;box-shadow:0 8px 24px rgba(0,0,0,.35);opacity:0;transform:translateY(-8px);transition:.25s}
.cine .bub.show{opacity:1;transform:none}.cine .bub b{color:#7c3aed;background:#fde68a;border-radius:6px;padding:0 4px}
.cine .bub:after{content:'';position:absolute;bottom:-14px;border:8px solid transparent;border-top:14px solid #fff}.cine .bub.l:after{left:16%}.cine .bub.r:after{right:16%}
.cine .act{position:absolute;bottom:40%;font-size:40px;animation:cpop 1.2s ease-out forwards;pointer-events:none}
.cine .flash{position:absolute;inset:0;display:grid;place-items:center;text-align:center;background:radial-gradient(circle,rgba(124,92,255,.92),rgba(10,6,30,.94));animation:cfade .25s}
.cine .flash .fw{font-family:Fredoka,sans-serif;font-size:clamp(38px,9vw,60px);font-weight:800;color:#fde68a;text-shadow:0 0 24px #f59e0b}
.cine .flash .fw.beat{animation:cbeat .45s}
.cine .flash .fu{font-size:22px;font-weight:700;margin-top:4px}.cine .flash .dots{margin-top:12px;font-size:22px;letter-spacing:6px}
.cine .flash .you{margin-top:10px;font-weight:800;color:#4ade80;min-height:24px}
.cine .ttl{position:absolute;top:8px;left:12px;font-size:12px;font-weight:800;letter-spacing:.5px;opacity:.8}
.cine-sub{text-align:center;min-height:24px;margin:8px auto 0;max-width:640px;color:var(--mut);font-size:15px}
.cine-ctl{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:10px}
.cine-sh{max-width:640px;margin:10px auto 0;text-align:center}
.cine-sh .wd{display:inline-block;margin:2px 3px;padding:1px 4px;border-radius:6px}.cine-sh .ok{color:#4ade80}.cine-sh .no{color:#fb7185;text-decoration:underline wavy}
.methods{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:12px}
.methods button{padding:14px 10px;border-radius:18px;border:1px solid var(--line);background:var(--card2);color:var(--txt,#fff);text-align:center;cursor:pointer;font:inherit;transition:.15s}
.methods button:hover{transform:translateY(-2px);border-color:#a78bfa}.methods button.last{border:2px solid #4ade80}
.methods button b{display:block;font-size:30px;margin-bottom:4px}.methods button span{display:block;font-weight:800}.methods button small{display:block;color:var(--mut);font-size:12px;margin-top:3px}
.chant{max-width:520px;margin:0 auto;text-align:center}
.chant .cw{font-family:Fredoka,sans-serif;font-size:clamp(40px,10vw,64px);font-weight:800;margin-top:10px;transition:transform .15s}
.chant .cw.beat{animation:cbeat .45s}.chant .cu{font-size:24px;color:var(--gold);font-weight:700}
.chant .dots{font-size:24px;letter-spacing:8px;margin:12px 0}.chant .cue{min-height:28px;font-weight:800;font-size:18px}
.combo-fly{position:fixed;left:-60px;top:30%;z-index:1500;font-size:34px;font-weight:900;pointer-events:none;animation:cfly 1.4s ease-in forwards;color:#fde68a;text-shadow:0 0 10px #f59e0b}
@keyframes cbob{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-10px) rotate(3deg)}}
@keyframes cbobR{from{transform:scaleX(-1) translateY(0) rotate(-3deg)}to{transform:scaleX(-1) translateY(-10px) rotate(3deg)}}
@keyframes cdrift{from{transform:translateX(-8px)}to{transform:translateX(8px) translateY(-6px)}}
@keyframes cpop{0%{transform:scale(.3);opacity:0}25%{transform:scale(1.3);opacity:1}100%{transform:translateY(-60px) scale(1);opacity:0}}
@keyframes cfade{from{opacity:0}to{opacity:1}}
@keyframes cbeat{0%{transform:scale(1)}35%{transform:scale(1.25)}100%{transform:scale(1)}}
@keyframes cfly{0%{left:-60px;transform:rotate(10deg)}100%{left:110vw;transform:rotate(-10deg) translateY(-120px)}}
`;document.head.appendChild(st)})();

const CBG={cafe:['#78350f','#f59e0b','☕🥐🪴🍰'],street:['#1e3a8a','#60a5fa','🏙️🚕🚦🌳'],school:['#065f46','#34d399','🏫📚✏️🎒'],space:['#0b0420','#4c1d95','🪐🚀⭐🌙'],home:['#7c2d12','#fb923c','🛋️🖼️🪴📺'],
  park:['#14532d','#86efac','🌳🌷🐦⛲'],office:['#334155','#94a3b8','💻📎🗂️☕'],beach:['#0369a1','#fde68a','🌴🌊⛱️🐚'],forest:['#052e16','#4ade80','🌲🍄🦊🌲'],market:['#9a3412','#fbbf24','🍎🥕🧺🍉'],kitchen:['#7f1d1d','#fca5a5','🍳🥘🧂🍞'],shop:['#581c87','#f0abfc','🛍️👗👟🏷️']};
let cineTok=0;
const cAlive=(t,box)=>t===cineTok&&box.isConnected;
const csleep=ms=>new Promise(r=>setTimeout(r,ms));
function cHL(text,ws){const src=ws.map(w=>wordRe(w.en)).filter(Boolean).map(r=>r.source);if(!src.length)return esc(text);
  return esc(text.replace(new RegExp(src.join('|'),'gi'),m=>'\u0001'+m+'\u0002')).replace(/\u0001/g,'<b>').replace(/\u0002/g,'</b>')}
const cVoice=g=>{const a=VCH().acc;return(charFor(a,g)||VCH()).id};
const cEmo=s=>(String(s||'').match(/\p{Extended_Pictographic}(‍\p{Extended_Pictographic}|️)*/gu)||[]).slice(0,4);

/* Internetsiz / AI javob bermasa: oddiy, lekin to'g'ri sahna */
function cFallback(ws){const l=[];ws.forEach(w=>{const ex=[w.ctx,w.mn&&w.mn.ex,w.ex].find(t=>t&&usesWord(t,w.en));
  l.push({w:0,en:`Hey! Do you know the word "${w.en}"?`,uz:`Hey! "${w.en}" so'zini bilasanmi?`,a:'🤔'});
  l.push({w:1,en:ex||`Of course! "${w.en}". Say it with me: ${w.en}!`,uz:ex?(w.mn&&w.mn.ex===ex&&w.mn.exUz)||`(${w.en} — ${w.uz})`:`Albatta! "${w.en}" — ${w.uz}.`,a:'💡'})});
  return{p:'space',bg:'',cast:[{n:'Mia',e:'👩‍🚀',g:'f'},{n:'Tom',e:'🧑‍🚀',g:'m'}],l}}

/* ---------- 🎬 Multfilm pleyeri ---------- */
function cinePlay(box,pack,ws,{shadow=false,title='',onDone}={}){const C=(pack&&pack.c)||cFallback(ws),t=++cineTok;
  const bg=CBG[C.p]||CBG[Object.keys(CBG).find(k=>C.p.includes(k))]||CBG.street,scen=cEmo(C.bg).length>=2?cEmo(C.bg):cEmo(bg[2]);
  let spd=1,paused=false,rep=false,cc=S.settings.cineCC!==false,i=0,seen={};
  box.innerHTML=`<div class="stagebox" style="padding:10px"><div class="cine" style="background:linear-gradient(180deg,${bg[0]},${bg[1]})"><div class="ttl">🎬 ${esc(title||pack&&pack.t||'Multfilm')}</div>
      <div class="scen">${scen.map(e=>`<span>${e}</span>`).join('')}</div><div class="floor"></div>
      ${C.cast.map((c,k)=>`<div class="actor ${k?'R':'L'}" id="ca${k}"><span class="em">${esc(c.e)}</span><small>${esc(c.n)}</small></div>`).join('')}
      <div class="bub" id="cbub"></div></div>
    <div class="cine-sub" id="csub"></div><div class="cine-sh" id="csh"></div>
    <div class="cine-ctl"><button class="btn ghost sm" id="cpp">⏸ Pauza</button><button class="btn ghost sm" id="cre">🔁 Qayta</button><button class="btn ghost sm" id="csp">🐢 Sekin</button><button class="btn ghost sm" id="ccc">${cc?'🇺🇿 Tarjima: bor':'🇺🇿 Tarjima: yo\'q'}</button><button class="btn ghost sm" id="csk">⏭ O'tkazib yuborish</button></div></div>`;
  const stage=box.querySelector('.cine'),bub=$('#cbub'),sub=$('#csub'),sh=$('#csh');
  $('#cpp').onclick=e=>{paused=!paused;e.target.textContent=paused?'▶ Davom':'⏸ Pauza';if(paused){try{speechSynthesis.cancel()}catch(x){}stopAudio()}};
  $('#cre').onclick=()=>{rep=true;try{speechSynthesis.cancel()}catch(x){}stopAudio()};
  $('#csp').onclick=e=>{spd=spd===1?.75:1;e.target.textContent=spd===1?'🐢 Sekin':'🐇 Odatiy'};
  $('#ccc').onclick=e=>{cc=!cc;S.settings.cineCC=cc;save();e.target.textContent=cc?'🇺🇿 Tarjima: bor':'🇺🇿 Tarjima: yo\'q';sub.style.visibility=cc?'':'hidden'};sub.style.visibility=cc?'':'hidden';
  let quit=false;$('#csk').onclick=()=>{quit=true;cineTok++;try{speechSynthesis.cancel()}catch(x){}stopAudio();onDone&&onDone({skipped:1})};
  const waitPlay=async()=>{while(paused&&cAlive(t,box))await csleep(150)};
  /* so'z chaqnashi: 3 marta takror (oddiy → sekin → siz aytasiz → yana) */
  const flash=async w=>{const f=document.createElement('div');f.className='flash';f.innerHTML=`<div><div class="mut small">✨ YANGI SO'Z</div><div class="fw">${esc(w.en)}</div><div class="fu">${esc(w.uz)}</div><div class="dots">⚪⚪⚪</div><div class="you"></div></div>`;stage.appendChild(f);
    const fw=f.querySelector('.fw'),dots=f.querySelector('.dots'),you=f.querySelector('.you');const beat=()=>{fw.classList.remove('beat');void fw.offsetWidth;fw.classList.add('beat');sfx.tap()};
    for(let k=0;k<3&&cAlive(t,box)&&!quit;k++){await waitPlay();beat();dots.textContent='🟢'.repeat(k+1)+'⚪'.repeat(2-k);
      if(k===2){you.textContent="🗣️ Endi siz ayting!";await csleep(1700)}else await sayW(w,k===1);await csleep(350)}
    you.textContent='';if(w.mn&&w.mn.h&&!seen['m'+w.id]){seen['m'+w.id]=1;you.innerHTML=`<div style="font-size:14px;color:#fde68a;max-width:440px;margin:0 auto">🧠 ${esc(w.mn.h)}</div>`;await csleep(Math.min(6000,1500+w.mn.h.length*35))}
    f.remove()};
  /* kino-shadowing: gapni ortidan aytish */
  const shadowStep=line=>new Promise(res=>{const T=shToksL(line.en);
    sh.innerHTML=`<div class="mut small">🎤 Endi siz — ${esc(C.cast[line.w].n)} kabi ayting:</div><div class="row" style="justify-content:center;margin-top:6px">${hasSR()?'<button class="mic" id="cmic" style="width:64px;height:64px;font-size:26px">🎤</button>':''}<button class="btn ghost sm" id="cagain">🔊 Yana eshitish</button><button class="btn cy sm" id="cnext">➜ Keyingi</button></div><div id="cres" style="margin-top:6px"></div>`;
    $('#cagain').onclick=()=>speak(line.en,{ch:cVoice(C.cast[line.w].g),rate:.85});$('#cnext').onclick=()=>{sh.innerHTML='';res()};
    if(!hasSR()){$('#cres').innerHTML='<div class="mut small">🗣️ Ovoz chiqarib takrorlang, so\'ng «Keyingi»ni bosing.</div>';return}
    $('#cmic').onclick=async()=>{const m=$('#cmic');if(m.classList.contains('rec')){stopListen();return}m.classList.add('rec');let alts=[];try{alts=await listen()}catch(err){m.classList.remove('rec');$('#cres').textContent='⚠️ '+(MICERR[err]||err);return}m.classList.remove('rec');
      let best=null,bs=-1;alts.forEach(a=>{const H=shToksL(a.t);const hit=T.map(x=>H.some(h=>h===x||sim(h,x)>=.8));const sc=hit.filter(Boolean).length/T.length;if(sc>bs){bs=sc;best=hit}});
      const pct=Math.round(bs*100);(pct>=70?sfx.ok:sfx.bad)();day().speak++;save();
      $('#cres').innerHTML=`<div>${line.en.split(/\s+/).map((x,k)=>`<span class="wd ${best&&best[k]?'ok':'no'}">${esc(x)}</span>`).join('')}</div><div class="fred" style="font-size:20px;color:${pct>=70?'#4ade80':'#fbbf24'}">${pct>=90?'🌟':pct>=70?'✅':'💪'} ${pct}%</div>`;
      if(pct>=85)setTimeout(()=>{if($('#cnext'))$('#cnext').click()},1200)}});
  (async()=>{await csleep(400);
    while(i<C.l.length&&cAlive(t,box)&&!quit){await waitPlay();const line=C.l[i],k=line.w;
      box.querySelectorAll('.actor').forEach((a,j)=>a.classList.toggle('on',j===k));
      const lw=ws.filter(w=>usesWord(line.en,w.en));bub.className='bub show '+(k?'r':'l');bub.innerHTML=cHL(line.en,ws);sub.textContent=line.uz?'🇺🇿 '+line.uz:'';
      if(line.a){const a=document.createElement('div');a.className='act';a.textContent=line.a;a.style[k?'right':'left']='24%';stage.appendChild(a);setTimeout(()=>a.remove(),1300)}
      await speak(line.en,{ch:cVoice(C.cast[k].g),rate:spd*(shadow?.9:1)});if(!cAlive(t,box)||quit)return;
      box.querySelectorAll('.actor').forEach(a=>a.classList.remove('on'));
      if(rep){rep=false;continue}   /* «Qayta» bosildi */
      if(paused){await waitPlay();continue}
      for(const w of lw)if((seen[w.id]=(seen[w.id]||0)+1)<=2)await flash(w);
      if(shadow)await shadowStep(line);else await csleep(450);
      i++}
    if(!cAlive(t,box)||quit)return;bub.classList.remove('show');sub.textContent='';onDone&&onDone({})})()}
const shToksL=s=>norm(s).replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);

/* ---------- 🔁 Ritm takrori ---------- */
function chantPlay(box,ws,onDone){const t=++cineTok;let quit=false;
  box.innerHTML=`<div class="stagebox chant"><div class="mut small">🔁 RITM TAKRORI · ko'zingiz bilan ko'ring, qulog'ingiz bilan eshiting, ovoz chiqarib ayting</div><div id="chw"></div>
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost sm" id="chs">⏭ O'tkazib yuborish</button></div></div>`;
  $('#chs').onclick=()=>{quit=true;cineTok++;try{speechSynthesis.cancel()}catch(x){}stopAudio();onDone()};
  (async()=>{for(let n=0;n<ws.length;n++){const w=ws[n];if(!cAlive(t,box)||quit)return;
      $('#chw').innerHTML=`<div class="mut small">${n+1}/${ws.length}</div><div class="cw" id="cw">${esc(w.en)}</div><div class="ipa-big">${esc(w.ipa||'')}</div><div class="cu">${esc(w.uz)}</div><div class="dots" id="cd"></div><div class="cue" id="cue"></div>${w.mn&&w.mn.h?`<div class="mn" style="text-align:left;margin-top:8px;padding:10px;border-radius:12px;background:rgba(251,191,36,.12)">🧠 ${esc(w.mn.h)}</div>`:''}`;
      const cw=$('#cw'),cd=$('#cd'),cue=$('#cue');const beat=()=>{cw.classList.remove('beat');void cw.offsetWidth;cw.classList.add('beat');sfx.tap()};
      const plan=[['🔊 Tinglang',0],['🐢 Sekin',1],['🗣️ Siz ayting!',2],['🔊 Yana',0],['🗣️ Yana bir bor — balandroq!',2]];
      for(let k=0;k<plan.length;k++){if(!cAlive(t,box)||quit)return;cd.textContent='🟣'.repeat(k+1)+'⚪'.repeat(plan.length-k-1);cue.textContent=plan[k][0];cue.style.color=plan[k][1]===2?'#4ade80':'';beat();
        if(plan[k][1]===2)await csleep(1800);else await sayW(w,plan[k][1]===1);await csleep(300)}
      await csleep(400)}
    if(cAlive(t,box)&&!quit)onDone()})()}

/* ---------- Sayyora boshida: usulni tanlash ---------- */
const CM=[['cine','🎬','Multfilm-sahna',"Personajlar gaplashadi, so'z chaqnab 3 marta takrorlanadi"],['cineS','🎤','Kino-shadowing',"Har gapni personajdan keyin o'zingiz aytasiz"],['chant','🔁','Ritm takrori',"Har so'z 5 marta: eshitish, ko'rish, aytish"],['story','📖','Qisqa hikoya',"Hikoyani o'qib, ma'nosini topasiz"]];
const storyScene=LMODES.scene;
LMODES.scene=(it,box,ctx)=>{const m=S.mset;if(!m)return ctx.next();const g=it.g,ws=mGroups(m)[g].map(mW).filter(Boolean);mScene(m,g);const last=S.settings.mMeth||'cine';
  box.innerHTML=`<div class="stagebox lq"><div class="pl" style="font-size:13px;font-weight:800;color:var(--gold)">🪐 ${g+1}-SAYYORA · ${ws.length} ta yangi so'z</div>${pmapHTML(m,g)}
    <div style="margin:6px 0">${ws.map(w=>`<span class="chip" style="display:inline-block;margin:2px;font-size:15px">${esc(w.en)}</span>`).join('')}</div>
    <h2 class="fred" style="margin:8px 0 0">Bu so'zlarni qanday o'rganamiz?</h2>
    <div class="methods">${CM.map(([k,e,n,d])=>`<button data-k="${k}" class="${k===last?'last':''}"><b>${e}</b><span>${n}</span><small>${d}</small></button>`).join('')}</div></div>`;
  box.querySelectorAll('.methods button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S.settings.mMeth=k;save();
    if(k==='story')return storyScene(it,box,ctx);
    if(k==='chant')return chantPlay(box,ws,ctx.next);
    const go=pack=>cinePlay(box,pack,ws,{shadow:k==='cineS',onDone:ctx.next});
    const have=m.st&&m.st[g];if(have&&have.c)return go(have);
    if(!navigator.onLine||typeof aiJSON!=='function')return go(null);
    box.innerHTML=`<div class="stagebox lq"><div style="font-size:64px" class="spinE">🎬</div><h2 class="fred">Multfilm tayyorlanmoqda...</h2><p class="mut">AI shu ${ws.length} ta so'z bilan kulgili sahna yozyapti va personajlarni tanlayapti. Odatda 10-40 soniya.</p><div class="mut small" id="cwt"></div>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" id="cnow">⏭ Kutmasdan oddiy sahna</button></div></div>`;
    let done=false;const t0=Date.now(),iv=setInterval(()=>{const e=$('#cwt');if(!e||done)return clearInterval(iv);e.textContent=`⏳ ${Math.round((Date.now()-t0)/1000)} s`},1000);
    $('#cnow').onclick=()=>{done=true;go(null)};mScene(m,g).then(sc=>{if(done||!box.isConnected||!$('#cnow'))return;done=true;go(sc&&sc.c?sc:null)})})};

/* ---------- 🚀 Kombo: ketma-ket to'g'ri javoblar ---------- */
function comboFly(n){const d=document.createElement('div');d.className='combo-fly';d.textContent=`🚀 ×${n}`;document.body.appendChild(d);setTimeout(()=>d.remove(),1500);if(n%5===0)confetti(40)}
(()=>{const orig=mRun;window.mRun=mRun=function(m){let combo=0;const _lRun=lRun;
  window.lRun=lRun=function(q,opts){window.lRun=lRun=_lRun;const or=opts.onRes;opts.onRes=(it,good)=>{or&&or(it,good);combo=good?combo+1:0;if(combo>=3)comboFly(combo)};
    const oh=opts.hudX;opts.hudX=()=>(oh?oh():'')+(combo>=2?`<span class="chip">🔥 ×${combo}</span>`:'');return _lRun(q,opts)};
  return orig(m)}})();

/* ---------- 🎬 Alohida o'yin: So'z multfilmi (+ qisqa shadowing videolar) ---------- */
function cinePick(){const P=typeof mPendList==='function'?mPendList():[];let ws=P.slice(0,4);
  if(ws.length<4){const seen=S.words.filter(w=>w.uz&&!ws.includes(w)).sort((a,b)=>weakness(a,'uz')-weakness(b,'uz')+(Math.random()-.5)*2);ws=ws.concat(seen.slice(0,4-ws.length))}return ws}
async function gCinema(){const ws=cinePick();if(ws.length<2)return toast("Kamida 2 ta tarjimali so'z kerak. Avval so'z qo'shing!");
  G.open("🎬 So'z multfilmi");G.hud(`<span class="chip">🎬 ${ws.length} ta so'z</span>`);const box=$('#gBody');const t=++cineTok;
  box.innerHTML=`<div class="stagebox lq"><div style="font-size:64px">🎬</div><h2 class="fred">Multfilm tayyorlanmoqda...</h2><div style="margin:6px 0">${ws.map(w=>`<span class="chip" style="display:inline-block;margin:2px">${esc(w.en)}</span>`).join('')}</div>
    <p class="mut">AI shu so'zlar bilan kulgili sahna yozyapti. Odatda 10-40 soniya.</p><div class="row" style="justify-content:center"><button class="btn ghost sm" id="cnow">⏭ Kutmasdan oddiy sahna</button></div></div>`;
  let pack=null,done=false;$('#cnow').onclick=()=>{done=true;play()};
  function play(){if(!box.isConnected)return;cinePlay(box,pack,ws,{onDone:end})}
  function end(){if(!box.isConnected)return;const C=(pack&&pack.c)||cFallback(ws);
    box.innerHTML=`<div class="stagebox lq"><div style="font-size:54px">🍿</div><h2 class="fred">Multfilm tugadi!</h2><p class="mut">Endi shu sahnani <b>o'zingiz gapiring</b> — bu eng kuchli usul: so'z og'zingizga "o'rnashib" qoladi.</p>
      <div class="methods"><button id="e1"><b>🎤</b><span>Kino-shadowing</span><small>Har gapni personajdan keyin ayting</small></button><button id="e2"><b>🎧</b><span>PRO soya mashqi</span><small>Shu gaplar bo'laklab, tezlik va urg'u bahosi bilan</small></button>
      <button id="e3"><b>🧠</b><span>So'zlarni tekshirish</span><small>Ikki tomonlama qisqa test</small></button><button id="e4"><b>🔁</b><span>Yangi multfilm</span><small>Boshqa so'zlar bilan</small></button></div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost" onclick="G.close()">🏠 Chiqish</button></div></div>`;
    $('#e1').onclick=()=>cinePlay(box,pack,ws,{shadow:true,onDone:end});
    $('#e2').onclick=()=>{window.shCustom=C.l.map(x=>({en:x.en,uz:'🎬 '+(x.uz||''),acc:VCH().acc}));if(typeof shRun==='function'){G.open('🎧 Soya mashqi');shRun()}};
    $('#e3').onclick=()=>{const q=[];ws.forEach(w=>q.push({w,dir:'en',mode:'mc'}));const q2=shuffle(ws).map(w=>({w,dir:'uz',mode:'type'}));lRun(spread(q).concat(q2),{id:'cinema',title:"🎬 So'z multfilmi"})};
    $('#e4').onclick=()=>gCinema()}
  pack=await aiPack(ws);if(t!==cineTok||done||!box.isConnected)return;done=true;play()}
(()=>{const old={...GAMES};Object.keys(GAMES).forEach(k=>delete GAMES[k]);
  Object.assign(GAMES,{cinema:{e:'🎬',n:"So'z multfilmi",d:"AI yangi so'zlaringiz bilan multfilm-sahna yasaydi + qisqa shadowing",c:'#db2777',run:()=>gCinema()}},old)})();
