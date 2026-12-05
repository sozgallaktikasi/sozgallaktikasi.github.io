/* =========================================================
   So'z Galaktikasi — kino.js
   🎞️ KINO-LAVHALAR: haqiqiy kino va seriallardan AI tanlagan qisqa lavhalar
   - Katalog: Telegram bot (SozKino server) R2 ga yuklagan kino/index.json
   - Tomosha: karaoke-subtitr, sizning so'zlaringiz sariq, so'zni bosib lug'atga qo'shish
   - 🎤 Shadowing (har gapni aktyordan keyin), 👂 Listening (eshitib bo'sh joyni yozish),
     🗣️ Speaking (lavha bo'yicha savol + AI izohi), ➕ iboralarni lug'atga qo'shish
   - AI suhbat: "qaysi kino/serialni yoqtirasiz?" → javobdagi kino kutubxonada bo'lsa, lavha chatning o'zida chiqadi
   ========================================================= */
(()=>{const st=document.createElement('style');st.textContent=`
.kshelf{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;scroll-snap-type:x mandatory}
.kshelf::-webkit-scrollbar{height:6px}.kshelf::-webkit-scrollbar-thumb{background:var(--line);border-radius:6px}
.kcard{flex:0 0 172px;scroll-snap-align:start;border-radius:16px;overflow:hidden;background:var(--card2);border:1px solid var(--line);cursor:pointer;text-align:left;padding:0;color:inherit;font:inherit;transition:.15s}
.kcard:hover{transform:translateY(-3px);border-color:#a78bfa}
.kcard .kt{position:relative;aspect-ratio:16/9;background:#111 center/cover no-repeat}
.kcard .kt i{position:absolute;right:6px;bottom:6px;font-style:normal;font-size:11px;font-weight:800;background:rgba(0,0,0,.7);padding:2px 6px;border-radius:8px}
.kcard .kt u{position:absolute;left:6px;top:6px;text-decoration:none;font-size:11px;font-weight:800;background:#7c3aed;padding:2px 6px;border-radius:8px}
.kcard .kb{padding:8px 10px;font-size:13px}.kcard .kb b{display:block;font-size:14px;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kcard .kb small{color:var(--mut);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.kgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}.kgrid .kcard{flex:none}
.kplayer{position:relative;max-width:760px;margin:0 auto;border-radius:18px;overflow:hidden;background:#000;box-shadow:var(--sh)}
.kplayer video{width:100%;display:block;max-height:56vh;background:#000}
.kplayer .ksub{position:absolute;left:4%;right:4%;bottom:5%;text-align:center;pointer-events:auto}
.kplayer .ksub .en{display:inline;background:rgba(0,0,0,.72);color:#fff;font-size:clamp(16px,3.4vw,24px);font-weight:700;line-height:1.55;padding:3px 10px;border-radius:8px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.kplayer .ksub .en span{cursor:pointer;border-radius:5px}.kplayer .ksub .en span:hover{background:rgba(167,139,250,.5)}
.kplayer .ksub .en span.mine{color:#fde68a;text-shadow:0 0 8px #f59e0b}
.kplayer .ksub .uz{display:block;margin-top:6px;color:#e9d5ff;font-size:clamp(13px,2.6vw,16px);text-shadow:0 1px 3px #000}
.kplayer .kbig{position:absolute;inset:0;display:grid;place-items:center;background:rgba(0,0,0,.35);font-size:64px;cursor:pointer}
.klines{max-width:760px;margin:10px auto 0;text-align:left}.klines div{padding:6px 10px;border-radius:10px;cursor:pointer;font-size:15px}
.klines div.on{background:rgba(124,92,255,.25)}.klines div small{display:block;color:var(--mut);font-size:12px}
.kmeta{max-width:760px;margin:8px auto 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;font-size:13px}
.kpop{position:fixed;z-index:1600;background:var(--card2,#1e1b4b);border:1px solid #a78bfa;border-radius:14px;padding:10px 12px;box-shadow:var(--sh);max-width:260px;font-size:14px}
.kchat{align-self:stretch;margin:6px 0;border-radius:16px;overflow:hidden;border:1px solid rgba(236,72,153,.5);background:rgba(0,0,0,.25)}
.kchat video{width:100%;max-height:240px;display:block;background:#000}.kchat .kc-b{padding:8px 10px;font-size:13px}
.kask{max-width:640px;margin:12px auto 0;text-align:center}.kask textarea{width:100%;min-height:70px;font-size:17px;margin-top:8px}
`;document.head.appendChild(st)})();

/* R2 dagi ochiq manzil (SozKino serveri PUBLIC_BASE bilan bir xil). Ulanganda shu yerga yoziladi. */
const KINO_BASE_DEFAULT='';
const kBase=()=>String(S.settings.kinoBase||KINO_BASE_DEFAULT||'').replace(/\/+$/,'');
const kUrl=k=>!k?'':/^(https?:|blob:|data:)/.test(k)?k:kBase()+'/'+String(k).replace(/^\/+/,'');
let KC=null,kcAt=0;
async function kinoLoad(force){if(KC&&!force&&Date.now()-kcAt<10*60e3)return KC;const b=kBase();
  if(b)try{const r=await fetch(b+'/kino/index.json?t='+Math.floor(Date.now()/300000),{cache:'no-store'});if(r.ok){const j=await r.json();if(j&&Array.isArray(j.clips)){KC=j;kcAt=Date.now();try{const s=JSON.stringify(j);if(s.length<1.5e6)localStorage.setItem('sg_kino',s)}catch(e){}}}}catch(e){}
  if(!KC)try{KC=JSON.parse(localStorage.getItem('sg_kino')||'null')}catch(e){}if(GAMES.kino)GAMES.kino.hide=!(KC&&KC.clips&&KC.clips.length);return KC}
const kFilm=id=>KC&&KC.films.find(f=>f.id===id);
const kNameN=s=>norm(String(s||'')).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
/* Matnda kutubxonadagi qaysi kino tilga olingan */
function kFind(text){if(!KC)return[];const t=' '+kNameN(text)+' ',toks=t.trim().split(' ');
  return KC.films.filter(f=>{const n=kNameN(f.title);if(!n)return false;if(t.includes(' '+n+' '))return true;
    const nt=n.split(' ');if(nt.length===1)return n.length>=5&&toks.some(x=>x.length>=5&&sim(x,n)>=.82);
    for(let i=0;i+nt.length<=toks.length;i++)if(sim(toks.slice(i,i+nt.length).join(' '),n)>=.85)return true;return false})}
/* Lavhada foydalanuvchining qaysi so'zlari bor */
const kText=c=>c._t||(c._t=c.lines.map(l=>l.en).join(' '));
function kHits(c){const t=kText(c);return S.words.filter(w=>w.uz&&usesWord(t,w.en))}
const kFav=()=>S.profile.films||(S.profile.films=[]);
function kClipsFor(fid){return KC?KC.clips.filter(c=>c.film===fid):[]}
function kBestClips(n=10,fids){if(!KC)return[];const P=(fids?KC.clips.filter(c=>fids.includes(c.film)):KC.clips).map(c=>({c,h:kHits(c).length+Math.random()*.5}));return P.sort((a,b)=>b.h-a.h).slice(0,n).map(x=>x.c)}

const kCard=(c,tag)=>{const f=kFilm(c.film)||{};const h=kHits(c);return`<button class="kcard" data-clip="${esc(c.id)}"><div class="kt" style="background-image:url('${esc(kUrl(c.thumb))}')">${tag?`<u>${tag}</u>`:''}<i>${c.level||''} · ${Math.round(c.dur||0)}s</i></div>
  <div class="kb"><b>${esc(f.title||c.film)}${c.ep?' · '+esc(c.ep):''}</b><small>“${esc((c.lines[0]||{}).en||'')}”</small>${h.length?`<small style="color:#fde68a">⭐ ${h.slice(0,3).map(w=>esc(w.en)).join(', ')}</small>`:''}</div></button>`};
const fCard=f=>`<button class="kcard" data-film="${esc(f.id)}"><div class="kt" style="background-image:url('${esc(kUrl(f.thumb))}')"><u>${f.kind==='series'?'📺 serial':'🎬 kino'}</u><i>${kClipsFor(f.id).length} lavha</i></div><div class="kb"><b>${esc(f.title)}</b><small>${f.year||''}</small></div></button>`;
function kWire(box){box.querySelectorAll('[data-clip]').forEach(b=>b.onclick=()=>{const c=KC.clips.find(x=>x.id===b.dataset.clip);if(c)kPlay(c)});box.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>kFilmPage(b.dataset.film))}

/* ---------- 🎞️ Kutubxona ---------- */
async function gKino(){G.open('🎞️ Kino-lavhalar');G.hud('');const box=$('#gBody');box.innerHTML=`<div class="stagebox lq"><div style="font-size:54px">🎞️</div><h3>Kino kutubxonasi yuklanmoqda...</h3></div>`;
  await kinoLoad();if(!box.isConnected)return;
  if(!KC||!KC.clips.length){box.innerHTML=`<div class="stagebox lq"><div style="font-size:64px">🎬</div><h2 class="fred">Kino kutubxonasi hali bo'sh</h2>
    <p class="mut">Ustoz Telegram botga kino yoki serial yuborgach, AI ulardan eng zo'r gaplashish joylarini qirqib oladi va shu yerda chiqadi: tomosha, shadowing, listening va speaking.</p>
    <details style="text-align:left;margin-top:12px"><summary class="mut small">⚙️ Ustoz uchun: kutubxona manzili</summary><input id="kbase" placeholder="https://pub-xxxx.r2.dev" value="${esc(S.settings.kinoBase||'')}" style="width:100%;margin-top:6px"><button class="btn sm" style="margin-top:6px" id="kbs">Saqlash</button></details></div>`;
    $('#kbs').onclick=()=>{S.settings.kinoBase=$('#kbase').value.trim();save();KC=null;gKino()};return}
  if(!kFav().length&&!S.profile.filmsAsked)return kAskFav(box,gKino);
  const fav=KC.films.filter(f=>kFav().includes(f.id)),mine=kBestClips(10).filter(c=>kHits(c).length),favC=fav.length?kBestClips(10,fav.map(f=>f.id)):[];
  box.innerHTML=`<div style="max-width:900px;margin:0 auto">
    ${favC.length?`<h3>⭐ Sevimlilaringizdan</h3><div class="kshelf">${favC.map(c=>kCard(c)).join('')}</div>`:''}
    ${mine.length?`<h3>🧠 Sizning so'zlaringiz uchraydigan lavhalar</h3><div class="kshelf">${mine.map(c=>kCard(c,'⭐ so\'zingiz')).join('')}</div>`:''}
    <h3>🎬 Kino va seriallar <span style="flex:1"></span><button class="btn ghost sm" id="kfav">❤️ Sevimlilarni o'zgartirish</button></h3><div class="kgrid">${KC.films.map(fCard).join('')}</div></div>`;
  kWire(box);$('#kfav').onclick=()=>kAskFav(box,gKino)}
function kFilmPage(fid){const f=kFilm(fid),box=$('#gBody');if(!f)return;const C=kClipsFor(fid).sort((a,b)=>kHits(b).length-kHits(a).length);
  box.innerHTML=`<div style="max-width:900px;margin:0 auto"><div class="row"><button class="btn ghost sm" id="kbk">← Kutubxona</button><h2 class="fred" style="margin:0 8px">${f.kind==='series'?'📺':'🎬'} ${esc(f.title)}</h2></div>
    <p class="mut small">${C.length} ta lavha · AI eng tushunarli va foydali gaplashish joylarini tanlagan</p><div class="kgrid">${C.map(c=>kCard(c)).join('')}</div></div>`;
  kWire(box);$('#kbk').onclick=gKino}
/* "Qaysi kino/serialni yoqtirasiz?" */
function kAskFav(box,after){const T=KC?KC.films:[];
  box.innerHTML=`<div class="stagebox lq"><div style="font-size:54px">🍿</div><h2 class="fred">Qaysi kino yoki serialni yaxshi ko'rasiz?</h2><p class="mut">Inglizcha yozing yoki ayting — o'sha kinolardan lavhalar bilan mashq qilamiz.</p>
    <div style="margin:8px 0">${T.map(f=>`<button class="chip kfp ${kFav().includes(f.id)?'on':''}" data-id="${esc(f.id)}" style="margin:3px;cursor:pointer;${kFav().includes(f.id)?'background:#7c3aed':''}">${f.kind==='series'?'📺':'🎬'} ${esc(f.title)}</button>`).join('')}</div>
    <input class="ans" id="kfin" placeholder="Masalan: I love Interstellar and Friends" style="width:100%"><div class="mut small" id="kfres"></div>
    <div class="row" style="justify-content:center;margin-top:10px">${hasSR()?'<button class="btn ghost" id="kfmic">🎤 Aytish</button>':''}<button class="btn cy" id="kfok">✔ Tayyor</button></div></div>`;
  box.querySelectorAll('.kfp').forEach(b=>b.onclick=()=>{const id=b.dataset.id,F=kFav();const k=F.indexOf(id);k<0?F.push(id):F.splice(k,1);save();kAskFav(box,after)});
  const take=v=>{const f=kFind(v);S.profile.filmsAsked=1;(S.profile.filmTalk=S.profile.filmTalk||[]).push(String(v).slice(0,120));f.forEach(x=>{if(!kFav().includes(x.id))kFav().push(x.id)});save();
    $('#kfres').innerHTML=f.length?`✅ Topildi: ${f.map(x=>'<b>'+esc(x.title)+'</b>').join(', ')}`:`🙂 Bu hali kutubxonada yo'q — ustozga aytamiz. Hozircha boshqalaridan boshlaymiz.`;return f};
  const M=$('#kfmic');if(M)M.onclick=async()=>{try{const a=await listen();if(a[0]){$('#kfin').value=a[0].t;take(a[0].t)}}catch(e){toast('⚠️ '+(MICERR[e]||e))}};
  $('#kfok').onclick=()=>{const v=$('#kfin').value.trim();if(v)take(v);S.profile.filmsAsked=1;save();setTimeout(after,v?900:0)}}

/* ---------- ▶ Lavha pleyeri ---------- */
let kTok=0;
function kPlay(c,{after}={}){const box=$('#gBody'),f=kFilm(c.film)||{},t=++kTok;const mine=kHits(c);let cc=S.settings.kinoCC||'both';
  G.hud(`<span class="chip">🎬 ${esc(f.title||'')}</span><span class="chip">${c.level||''}</span>`);
  box.innerHTML=`<div><div class="kplayer"><video id="kv" playsinline preload="auto" src="${esc(kUrl(c.url))}" poster="${esc(kUrl(c.thumb))}"></video><div class="ksub" id="ksub"></div><div class="kbig" id="kbig">▶</div></div>
    <div class="kmeta"><button class="btn ghost sm" id="kpp">⏯</button><button class="btn ghost sm" id="krp">🔁</button><button class="btn ghost sm" id="ksl">🐢 0.75×</button><button class="btn ghost sm" id="kcc">💬 ${cc==='both'?'EN+UZ':cc==='en'?'EN':'—'}</button>
      ${mine.length?`<span class="chip">⭐ ${mine.map(w=>esc(w.en)).join(', ')}</span>`:''}</div>
    <div class="klines" id="kln">${c.lines.map((l,i)=>`<div data-i="${i}">${esc(l.en)}<small>${esc(l.uz||'')}</small></div>`).join('')}</div>
    ${c.why_uz?`<p class="mut small" style="text-align:center">💡 ${esc(c.why_uz)}</p>`:''}
    <div id="kact" style="max-width:760px;margin:10px auto"></div></div>`;
  const v=$('#kv'),sub=$('#ksub');let curI=-1,stopAt=null,onStop=null;
  const draw=i=>{if(i===curI)return;curI=i;box.querySelectorAll('#kln div').forEach(d=>d.classList.toggle('on',+d.dataset.i===i));const l=c.lines[i];
    if(!l||cc==='none'){sub.innerHTML='';return}
    const words=l.en.split(/(\s+)/).map(x=>/\s/.test(x)?x:`<span class="${mine.some(w=>usesWord(x,w.en))?'mine':''}">${esc(x)}</span>`).join('');
    sub.innerHTML=`<div class="en">${words}</div>${cc==='both'&&l.uz?`<span class="uz">${esc(l.uz)}</span>`:''}`;sub.querySelectorAll('span[class]').forEach(s=>s.onclick=e=>{e.stopPropagation();kWordPop(s.textContent,l,c,e)})};
  v.ontimeupdate=()=>{const x=v.currentTime;draw(c.lines.findIndex(l=>x>=l.s-.05&&x<=l.e+.15));if(stopAt!=null&&x>=stopAt){v.pause();stopAt=null;const f_=onStop;onStop=null;f_&&f_()}};
  v.onplay=()=>$('#kbig')&&($('#kbig').style.display='none');v.onpause=()=>{};
  v.onended=()=>{if(stopAt==null&&t===kTok&&!$('#kact').innerHTML)kAfter(c,v,box)};v.onerror=()=>toast("⚠️ Video yuklanmadi — internetni tekshiring");
  const play=()=>{v.play().catch(()=>{})};$('#kbig').onclick=play;$('#kpp').onclick=()=>v.paused?play():v.pause();$('#krp').onclick=()=>{v.currentTime=0;play()};
  $('#ksl').onclick=e=>{v.playbackRate=v.playbackRate===1?.75:1;e.target.textContent=v.playbackRate===1?'🐢 0.75×':'🐇 1×'};
  $('#kcc').onclick=e=>{cc=cc==='both'?'en':cc==='en'?'none':'both';S.settings.kinoCC=cc;save();e.target.textContent='💬 '+(cc==='both'?'EN+UZ':cc==='en'?'EN':'—');curI=-2;v.ontimeupdate()};
  box.querySelectorAll('#kln div').forEach(d=>d.onclick=()=>{v.currentTime=c.lines[+d.dataset.i].s;play()});
  /* boshqa rejimlar uchun: bitta gapni qo'yish */
  c._seg=(i,cb)=>{const l=c.lines[i];v.currentTime=Math.max(0,l.s-.15);stopAt=l.e+.25;onStop=cb;play()};c._cc=x=>{cc=x;curI=-2;v.ontimeupdate()};
  G.cleanup=()=>{kTok++;try{v.pause()}catch(e){}try{stopListen()}catch(e){}};play();
  S.profile.kinoSeen=(S.profile.kinoSeen||0)+1;save()}
function kWordPop(raw,l,c,e){document.querySelectorAll('.kpop').forEach(x=>x.remove());const wd=norm(raw).replace(/[^a-z'-]/g,'');if(!wd)return;
  const have=S.words.find(w=>usesWord(raw,w.en)),ph=(c.phrases||[]).find(p=>norm(p.en).includes(wd));
  const p=document.createElement('div');p.className='kpop';p.style.left=Math.min(innerWidth-270,e.clientX-40)+'px';p.style.top=Math.max(10,e.clientY-120)+'px';
  p.innerHTML=have?`<b>${esc(have.en)}</b> — ${esc(have.uz)}<div class="mut small">✅ Lug'atingizda bor</div>`:`<b>${esc(wd)}</b>${ph?`<div class="small">💬 ${esc(ph.en)} — ${esc(ph.uz)}</div>`:''}<div class="mut small" id="kpu">🤖 tarjima...</div><button class="btn gr sm" id="kpadd" style="margin-top:6px">➕ Lug'atga</button>`;
  document.body.appendChild(p);setTimeout(()=>document.addEventListener('click',function h(ev){if(!p.contains(ev.target)){p.remove();document.removeEventListener('click',h)}}),0);sayW({en:wd});
  if(have)return;let uz='';
  if(navigator.onLine&&typeof aiJSON==='function')aiJSON([{role:'system',content:'Translate the English word as used in the sentence into Uzbek (Latin). Respond ONLY with JSON {"uz":"1-3 word translation","pos":"noun|verb|adj|adv|phrase"}'},{role:'user',content:`Word: ${wd}\nSentence: ${l.en}`}],{temp:0,ms:25000,wait:40000}).then(j=>{uz=j&&j.uz||'';const u=document.getElementById('kpu');if(u)u.textContent=uz?'🇺🇿 '+uz:''}).catch(()=>{});
  p.querySelector('#kpadd').onclick=()=>{const f=kFilm(c.film)||{};const w=mkWord({en:wd,uz:uz,ex:l.en,unit:'🎬 '+(f.title||'Kino')});S.words.unshift(w);save();toast(`➕ «${wd}» lug'atga qo'shildi`);p.remove();if(!uz&&typeof aiFixWords==='function')aiFixWords([w])}}

/* ---------- Tomoshadan keyin: mashq turlari ---------- */
function kAfter(c,v,box){const A=$('#kact');if(!A)return;const U=c.use&&c.use.length?c.use:['shadowing','listening','speaking'];
  A.innerHTML=`<h3 style="text-align:center">🎯 Endi shu lavha bilan nima qilamiz?</h3><div class="methods">
    ${hasSR()||1?`<button data-m="sh"><b>🎤</b><span>Shadowing</span><small>Har gapni aktyordan keyin xuddi shunday ayting</small></button>`:''}
    <button data-m="li"><b>👂</b><span>Listening</span><small>Eshitib, tushib qolgan so'zni yozing</small></button>
    ${c.ask?`<button data-m="sp"><b>🗣️</b><span>Speaking</span><small>${esc(c.ask_uz||'Lavha bo\'yicha savolga javob bering')}</small></button>`:''}
    ${(c.phrases||[]).length?`<button data-m="ad"><b>➕</b><span>Iboralarni olish</span><small>${(c.phrases||[]).length} ta foydali ibora lug'atga</small></button>`:''}
    <button data-m="nx"><b>⏭</b><span>Keyingi lavha</span><small>Sizga mos yana bittasi</small></button></div>`;
  A.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==='sh')kShadow(c);if(m==='li')kListen(c);if(m==='sp')kSpeak(c);if(m==='ad')kAddPh(c);if(m==='nx'){const n=kBestClips(6).filter(x=>x.id!==c.id);kPlay(n[Math.floor(Math.random()*n.length)]||c)}});
  A.scrollIntoView({behavior:'smooth',block:'nearest'})}
const kToks=s=>norm(s).replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);
/* 🎤 Shadowing */
function kShadow(c){const A=$('#kact');let i=0,sum=0,n=0;c._cc('en');
  const step=()=>{if(!A.isConnected)return;if(i>=c.lines.length){const avg=n?Math.round(sum/n):0;addXP(Math.max(3,Math.round(avg/10)));day().speak+=n;save();if(avg>=70){sfx.win();confetti(60)}
      A.innerHTML=`<div class="stagebox lq"><div style="font-size:54px">${avg>=85?'🏆':avg>=70?'🌟':'💪'}</div><h2 class="fred">Shadowing: ${avg}%</h2><p class="mut">${avg>=85?"Aktyordek gapirdingiz!":avg>=70?"Zo'r! Yana bir marta — va mukammal bo'ladi.":"Yana 1-2 marta takrorlang — har safar osonlashadi."}</p><div class="row" style="justify-content:center"><button class="btn" id="kag">🔁 Yana</button><button class="btn ghost" id="kbk2">🎯 Boshqa mashq</button></div></div>`;
      $('#kag').onclick=()=>kShadow(c);$('#kbk2').onclick=()=>kAfter(c);return}
    const l=c.lines[i],T=kToks(l.en);
    A.innerHTML=`<div class="stagebox lq"><div class="mut small">🎤 SHADOWING · ${i+1}/${c.lines.length}</div><div class="bigword" style="font-size:24px;margin:8px 0">${esc(l.en)}</div><div class="mut small">${esc(l.uz||'')}</div>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" id="kh">🔊 Eshitish</button>${hasSR()?'<button class="mic" id="kmic" style="width:64px;height:64px;font-size:26px">🎤</button>':''}<button class="btn cy sm" id="knx">➜</button></div><div id="kres" style="margin-top:8px"></div></div>`;
    $('#kh').onclick=()=>c._seg(i);$('#knx').onclick=()=>{i++;step()};c._seg(i,()=>{const m=$('#kmic');if(m)m.classList.add('pulse')});
    if(!hasSR()){$('#kres').innerHTML='<div class="mut small">🗣️ Ovoz chiqarib takrorlang, keyin ➜</div>';return}
    $('#kmic').onclick=async()=>{const m=$('#kmic');if(m.classList.contains('rec')){stopListen();return}m.classList.add('rec');let al=[];try{al=await listen()}catch(err){m.classList.remove('rec');$('#kres').textContent='⚠️ '+(MICERR[err]||err);return}m.classList.remove('rec');
      let best=null,bs=-1;al.forEach(a=>{const H=kToks(a.t);const hit=T.map(x=>H.some(h=>h===x||sim(h,x)>=.8));const s=hit.filter(Boolean).length/Math.max(1,T.length);if(s>bs){bs=s;best=hit}});
      const pct=Math.round(bs*100);sum+=pct;n++;(pct>=70?sfx.ok:sfx.bad)();
      $('#kres').innerHTML=`<div>${l.en.split(/\s+/).map((x,k)=>`<span style="color:${best&&best[k]?'#4ade80':'#fb7185'}">${esc(x)}</span>`).join(' ')}</div><div class="fred" style="font-size:22px">${pct>=90?'🌟':pct>=70?'✅':'💪'} ${pct}%</div>`;
      if(pct>=80)setTimeout(()=>{if($('#knx')){i++;step()}},1300)}};
  step()}
/* 👂 Listening: eshitib tushib qolgan so'zni yozish */
function kListen(c){const A=$('#kact');c._cc('none');const mine=kHits(c);let i=0,ok=0,tot=0;
  const L=c.lines.map((l,k)=>({l,k})).filter(x=>kToks(x.l.en).length>=3);
  const step=()=>{if(!A.isConnected)return;if(i>=L.length){c._cc(S.settings.kinoCC||'both');addXP(ok*3);save();A.innerHTML=`<div class="stagebox lq"><div style="font-size:54px">${ok===tot?'🏆':'👂'}</div><h2 class="fred">Listening: ${ok}/${tot}</h2><div class="row" style="justify-content:center"><button class="btn" id="kag">🔁 Yana</button><button class="btn ghost" id="kbk2">🎯 Boshqa mashq</button></div></div>`;$('#kag').onclick=()=>kListen(c);$('#kbk2').onclick=()=>kAfter(c);return}
    const {l,k}=L[i],ws=l.en.split(/\s+/);let bi=ws.findIndex(x=>mine.some(w=>usesWord(x,w.en)));
    if(bi<0)bi=ws.findIndex(x=>(c.words||[]).some(w=>norm(x).replace(/[^a-z']/g,'')===norm(w)));
    if(bi<0){let mx=0;ws.forEach((x,j)=>{const s=norm(x).replace(/[^a-z']/g,'');if(s.length>mx){mx=s.length;bi=j}})}
    const ans=norm(ws[bi]).replace(/[^a-z'-]/g,'');const shown=ws.map((x,j)=>j===bi?'<u style="border-bottom:3px solid var(--gold);text-decoration:none;padding:0 26px"></u>'+x.replace(/^[\w'-]+/,'').replace(/[\w'-]/g,''):esc(x)).join(' ');
    A.innerHTML=`<div class="stagebox lq"><div class="mut small">👂 LISTENING · ${i+1}/${L.length} — tinglang va tushib qolgan so'zni yozing</div><div style="font-size:21px;margin:10px 0;line-height:1.6">${shown}</div>
      <input class="ans" id="kin" placeholder="✍️ eshitgan so'zingiz..." autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost sm" id="kh">🔊 Yana eshitish</button><button class="btn ghost sm" id="khs">🐢 Sekin</button><button class="btn" id="kck">✔</button></div><div id="kres"></div></div>`;
    const I=$('#kin');c._seg(k,()=>I.focus());$('#kh').onclick=()=>c._seg(k,()=>I.focus());$('#khs').onclick=()=>{const v=$('#kv');v.playbackRate=.75;c._seg(k,()=>{v.playbackRate=1;I.focus()})};let done=false;
    const ck=()=>{if(done)return;const x=norm(I.value).replace(/[^a-z'-]/g,'');if(!x)return;done=true;tot++;const good=x===ans||sim(x,ans)>=.85;if(good){ok++;sfx.ok()}else sfx.bad();
      $('#kres').innerHTML=`<div class="fred" style="font-size:20px;color:${good?'#4ade80':'#fb7185'}">${good?'✅ To\'g\'ri!':'❌ '+esc(ans)}</div><div>${esc(l.en)}</div><div class="mut small">${esc(l.uz||'')}</div><button class="btn cy" id="kn2" style="margin-top:8px">Keyingi ➜</button>`;$('#kn2').onclick=()=>{i++;step()};$('#kn2').focus()};
    $('#kck').onclick=ck;I.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ck()}}};
  step()}
/* 🗣️ Speaking: lavha bo'yicha savol */
function kSpeak(c){const A=$('#kact');
  A.innerHTML=`<div class="stagebox kask"><div style="font-size:42px">🗣️</div><h3 style="margin:4px 0">${esc(c.ask)}</h3><div class="mut small">${esc(c.ask_uz||'')}</div>
    ${(c.phrases||[]).length?`<div class="mut small" style="margin-top:8px">💡 Ishlatib ko'ring: ${(c.phrases||[]).map(p=>`<b>${esc(p.en)}</b>`).join(' · ')}</div>`:''}
    <textarea id="kta" placeholder="Inglizcha javob yozing yoki 🎤 bilan ayting..."></textarea><div class="row" style="justify-content:center;margin-top:8px">${hasSR()?'<button class="btn ghost" id="ksm">🎤 Aytish</button>':''}<button class="btn cy" id="ksd">✔ Yuborish</button></div><div id="kres" style="margin-top:10px;text-align:left"></div></div>`;
  const M=$('#ksm');if(M)M.onclick=async()=>{M.classList.add('rec');try{const a=await listen();if(a[0])$('#kta').value=($('#kta').value+' '+a[0].t).trim()}catch(e){toast('⚠️ '+(MICERR[e]||e))}M.classList.remove('rec')};
  $('#ksd').onclick=async()=>{const v=$('#kta').value.trim();if(v.split(/\s+/).length<3)return toast("Kamida bitta to'liq gap ayting 🙂");const R=$('#kres');
    const used=(c.phrases||[]).filter(p=>usesWord(v,p.en));day().speak++;addXP(5+used.length*5);save();
    if(!navigator.onLine||typeof aiJSON!=='function'){R.innerHTML=`<div class="glass" style="padding:10px">✅ Zo'r! ${used.length?`Iboralar ishlatildi: ${used.map(p=>esc(p.en)).join(', ')} (+${used.length*5} XP)`:''}</div>`;return}
    R.innerHTML='<div class="mut">🤖 AI javobingizni o\'qimoqda... <span class="spin"></span></div>';
    const j=await aiJSON([{role:'system',content:`You are a warm English speaking coach for an Uzbek learner. The learner watched a short film clip and answered a question. Respond ONLY with JSON {"reply":"1-2 friendly English sentences reacting to their idea, maybe one follow-up question","fix":"corrected version of the learner's answer (same meaning) or empty if fine","fix_uz":"very short Uzbek (Latin) note on the main mistake, else empty","better":"a more natural, fluent version using 1-2 of the clip phrases if they fit","score":0-100}`},{role:'user',content:`Clip lines: ${c.lines.map(l=>l.en).join(' / ')}\nUseful phrases: ${(c.phrases||[]).map(p=>p.en).join('; ')}\nQuestion: ${c.ask}\nLearner: ${v}`}],{temp:.5,ms:40000,wait:90000});
    if(!R.isConnected)return;if(!j){R.innerHTML='<div class="mut">🤖 AI hozir band — javobingiz qabul qilindi ✅</div>';return}
    R.innerHTML=`<div class="glass" style="padding:12px"><div>🤖 ${esc(j.reply||'')}</div>${j.fix&&norm(j.fix)!==norm(v)?`<div class="fix" style="margin-top:6px">✏️ ${esc(j.fix)}${j.fix_uz?`<div class="mut small">${esc(j.fix_uz)}</div>`:''}</div>`:''}
      ${j.better?`<div style="margin-top:6px">🌟 <b>${esc(j.better)}</b> <button class="btn ghost sm" id="kbsay">🔊</button></div>`:''}${used.length?`<div class="mut small" style="margin-top:6px">⭐ Iboralar ishlatildi: ${used.map(p=>esc(p.en)).join(', ')}</div>`:''}
      <div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost sm" id="kbk2">🎯 Boshqa mashq</button></div></div>`;
    const B=$('#kbsay');if(B)B.onclick=()=>speak(j.better);$('#kbk2').onclick=()=>kAfter(c)}}
/* ➕ Iboralarni lug'atga */
function kAddPh(c){const A=$('#kact'),f=kFilm(c.film)||{};const P=(c.phrases||[]).filter(p=>!S.words.some(w=>norm(w.en)===norm(p.en)));
  if(!P.length){toast("Bu iboralar lug'atingizda allaqachon bor ✅");return}
  A.innerHTML=`<div class="stagebox lq"><h3>➕ Lug'atga qo'shish</h3>${P.map((p,i)=>`<label style="display:flex;gap:8px;align-items:center;text-align:left;margin:6px 0"><input type="checkbox" checked data-i="${i}"> <b>${esc(p.en)}</b> — ${esc(p.uz)}</label>`).join('')}<button class="btn gr" id="kadd">➕ Qo'shish va yodlash</button></div>`;
  $('#kadd').onclick=()=>{const sel=[...A.querySelectorAll('input:checked')].map(x=>P[+x.dataset.i]);const line=t=>(c.lines.find(l=>usesWord(l.en,t))||{}).en||'';
    const ws=sel.map(p=>mkWord({en:norm(p.en),uz:p.uz,ex:line(p.en),level:c.level||'B2',unit:'🎬 '+(f.title||'Kino')}));ws.forEach(w=>S.words.unshift(w));save();toast(`➕ ${ws.length} ta ibora qo'shildi`);
    if(ws.length&&typeof mGo==='function')setTimeout(()=>{G.close();mGo()},600)}}

/* ---------- 🗣️ AI suhbatga ulash ---------- */
if(typeof chatTargets==='function'){const _ct=chatTargets;window.chatTargets=chatTargets=function(lv){const T=_ct(lv);if(KC&&KC.films.length){const fav=KC.films.filter(f=>kFav().includes(f.id)).map(f=>f.title);
  T.sys=(T.sys||'')+`\nMOVIES: the app has a film library: ${KC.films.slice(0,40).map(f=>f.title).join(', ')}. ${fav.length?`The student likes: ${fav.join(', ')} — you may chat about them naturally.`:`In your first or second reply, naturally ask which films or TV series the student likes (only once).`}`}return T}}
if(typeof chatPost==='function'){const _cp=chatPost;window.chatPost=chatPost=function(r,text){try{_cp(r,text)}finally{kChatHook(text)}}}
else window.chatPost=chatPost=function(r,text){kChatHook(text)};
function kChatHook(text){const c=typeof chat!=='undefined'&&chat;if(!c||!KC)return;const F=kFind(text).filter(f=>!(c.kShown||(c.kShown=new Set())).has(f.id));if(!F.length)return;const L=$('#chatL');if(!L)return;
  const f=F[0];c.kShown.add(f.id);if(!kFav().includes(f.id)){kFav().push(f.id);save()}
  const clip=kBestClips(1,[f.id])[0];if(!clip)return;const d=document.createElement('div');d.className='kchat';
  d.innerHTML=`<video src="${esc(kUrl(clip.url))}" poster="${esc(kUrl(clip.thumb))}" controls playsinline preload="metadata"></video><div class="kc-b">🎬 <b>${esc(f.title)}</b> kutubxonada bor! Shu lavhadagi gaplarni eshiting:${clip.lines.map(l=>`<div style="margin-top:4px">“${esc(l.en)}” <span class="mut">${esc(l.uz||'')}</span></div>`).join('')}
    <div class="mut small" style="margin-top:6px">💡 Suhbatdan keyin «🎞️ Kino-lavhalar»da shadowing va listening qilasiz.</div></div>`;L.appendChild(d);d.scrollIntoView({behavior:'smooth',block:'end'})}
setTimeout(()=>kinoLoad(),3000);

(()=>{const old={...GAMES};Object.keys(GAMES).forEach(k=>delete GAMES[k]);
  Object.assign(GAMES,{kino:{e:'🎞️',n:'Kino-lavhalar',d:"Haqiqiy kino va seriallardan lavhalar: tomosha, shadowing, listening, speaking",c:'#be123c',run:()=>gKino(),hide:1}},old)})();
