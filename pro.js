/* =========================================================
   So'z Galaktikasi — PRO qo'shimchalar
   To'plamlar (Unit) · Zaxira · Ro'yxat ulashish · AI suhbatdosh · Gap tuzish · Hikoya
   Gap yig'ish · Diktant · Boss jangi · Minimal juftlar · Do'st bellashuvi · Liga · Galaktika xaritasi
   Bepul xizmatlar: pollinations.ai (AI matn), LanguageTool (grammatika)
   ========================================================= */
(function(){const css=`
.chat{display:flex;flex-direction:column;gap:10px;width:100%;max-width:640px;margin:0 auto;padding-bottom:8px}
.msg{max-width:85%;padding:10px 14px;border-radius:18px;line-height:1.4;font-size:16px;animation:askPop .2s}
.msg.ai{align-self:flex-start;background:var(--card2);border:1px solid var(--line);border-bottom-left-radius:6px}
.msg.me{align-self:flex-end;background:linear-gradient(135deg,var(--pri),#9b6bff);border-bottom-right-radius:6px}
.msg .who{font-size:11px;opacity:.7;margin-bottom:2px}.msg .uz{font-size:13px;opacity:.75;margin-top:4px;font-style:italic}
.fixbox{align-self:flex-end;max-width:85%;font-size:13px;padding:8px 12px;border-radius:14px;background:rgba(251,191,36,.14);border:1px solid rgba(251,191,36,.4)}
.chat-in{position:sticky;bottom:0;display:flex;gap:8px;align-items:center;width:100%;max-width:640px;margin:10px auto 0;padding:8px;border-radius:20px;background:rgba(15,8,45,.92);border:1px solid var(--line)}
.chat-in input{flex:1;min-width:0}.chat-in .mic{width:52px;height:52px;font-size:22px;flex:none}
.hints{display:flex;gap:6px;flex-wrap:wrap;max-width:640px;margin:8px auto 0}.hints button{font-size:13px;padding:7px 11px;border-radius:999px;background:rgba(34,211,238,.14);border:1px solid rgba(34,211,238,.35);color:#fff}
.lvpick{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0 14px}.lvpick button{padding:10px;border-radius:14px;background:var(--card2);border:2px solid var(--line);color:#fff;display:flex;flex-direction:column;gap:2px;align-items:center}
.lvpick button.on{border-color:var(--pri2);background:linear-gradient(135deg,rgba(139,92,246,.35),rgba(236,72,153,.25))}.lvpick small{color:var(--mut);font-size:11px}
.scn button.hard{border-color:rgba(236,72,153,.45)}.fixbox.better{background:rgba(34,211,238,.12);border-color:rgba(34,211,238,.4)}
.evalbox{padding:14px;text-align:left;margin-top:12px}.ev-head{display:flex;gap:24px;margin-bottom:8px}.ev-head div{display:flex;flex-direction:column}.ev-big{font-family:Fredoka;font-size:30px}
.ev-row{display:grid;grid-template-columns:110px 1fr 44px;gap:8px;align-items:center;margin:6px 0;font-size:13px}.ev-bar{height:8px;border-radius:6px;background:var(--line);overflow:hidden}.ev-bar i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#8b5cf6)}
.ev-ph{margin-top:6px;padding:6px 10px;border-radius:10px;background:var(--card2);cursor:pointer}
.scn{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.scn button{padding:14px 10px;border-radius:18px;background:var(--card2);border:2px solid var(--line);color:#fff;text-align:center;display:flex;flex-direction:column;gap:4px;align-items:center;transition:.2s}
.scn button:hover{transform:translateY(-2px);border-color:var(--pri2)}.scn button b{font-size:15px}.scn button span{font-size:32px}.scn small{color:var(--mut);font-size:11px}
.typing{opacity:.7}.typing i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#fff;margin:0 2px;animation:tw 1s infinite}.typing i:nth-child(2){animation-delay:.2s}.typing i:nth-child(3){animation-delay:.4s}
@keyframes tw{50%{opacity:.2}}
.story{font-size:19px;line-height:1.75;padding:16px;border-radius:18px;background:rgba(0,0,0,.22)}
.story .kw{background:linear-gradient(135deg,#f472b655,#7c5cff55);padding:1px 6px;border-radius:8px;font-weight:800;cursor:pointer;color:#fff}
.story .sn{cursor:pointer;border-radius:6px;transition:.2s}.story .sn.hl{background:rgba(34,211,238,.25)}
.tokens{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:54px;padding:10px;border-radius:16px}
.tokens.ans{background:rgba(0,0,0,.25);border:2px dashed var(--line)}
.tok{padding:10px 14px;border-radius:12px;background:var(--card2);border:1px solid var(--line);font-weight:700;font-size:17px;color:#fff;animation:askPop .15s}
.boss{font-size:96px;text-align:center;transition:.2s;filter:drop-shadow(0 0 24px #f43f5e88)}.boss.hit{animation:shake .4s;filter:drop-shadow(0 0 30px #fbbf24) brightness(1.6)}
.hp{height:16px;border-radius:999px;background:rgba(0,0,0,.35);overflow:hidden;border:1px solid var(--line)}.hp i{display:block;height:100%;background:linear-gradient(90deg,#f43f5e,#fb923c);transition:width .4s}
.dmg{position:absolute;left:50%;top:30%;font:800 32px Fredoka,sans-serif;color:#fbbf24;animation:dmg 1s forwards;pointer-events:none}@keyframes dmg{to{transform:translate(-50%,-80px);opacity:0}}
.league-row{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:14px;margin-bottom:6px;background:rgba(0,0,0,.18)}
.league-row.me{background:linear-gradient(135deg,#7c5cff66,#22d3ee44);border:1px solid #a78bfa}.league-row .rk{width:26px;text-align:center;font-weight:800}
.league-row.up{box-shadow:inset 3px 0 0 #4ade80}.league-row.down{box-shadow:inset 3px 0 0 #fb7185}
#galaxy{width:100%;height:min(62vh,560px);border-radius:20px;background:radial-gradient(circle at 50% 50%,#2a1170,#0b0630 70%);display:block;touch-action:none}
.gx-tip{position:absolute;pointer-events:none;padding:8px 12px;border-radius:12px;background:rgba(15,8,45,.95);border:1px solid var(--line);font-size:13px;display:none;z-index:5;white-space:nowrap}
.unitbar{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin:10px 0}.unitbar button{flex:none}
.feature{display:flex;align-items:center;gap:14px;cursor:pointer}.feature .fi{font-size:40px;flex:none}
.duelbox{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;text-align:center}.duelbox .vs{font:800 26px Fredoka,sans-serif;color:var(--gold)}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)})();

/* ---------- Yordamchilar ---------- */

function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sshuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
async function packData(o){const js=JSON.stringify(o);const b64=u=>{let s='';u.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
  if(window.CompressionStream){try{const s=new Blob([js]).stream().pipeThrough(new CompressionStream('deflate-raw'));return 'z'+b64(new Uint8Array(await new Response(s).arrayBuffer()))}catch(e){}}
  return 'p'+b64(new TextEncoder().encode(js))}
async function unpackData(str){const k=str[0],bin=atob(str.slice(1).replace(/-/g,'+').replace(/_/g,'/'));const u=Uint8Array.from(bin,c=>c.charCodeAt(0));
  if(k==='z'){const s=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(s).text())}return JSON.parse(new TextDecoder().decode(u))}
async function shareLink(url,title,text){try{if(navigator.share){await navigator.share({title,text,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text+'\n'+url);toast('🔗 Havola nusxalandi — Telegram yoki boshqa joyga joylang')}catch(e){prompt('Havolani nusxalang:',url)}}
const SITE=location.origin+location.pathname.replace(/index\.html$/,'');

/* ---------- Bepul AI (pollinations.ai) ---------- */
/* Bepul AI: har bir IP uchun ~45 soniyada 1 javob. Navbatni kutamiz va qolgan vaqtni ko'rsatamiz (aiWaitCb) */
let AI_NEXT=+localStorage.getItem('sg_aiNext')||0,aiWaitCb=null,aiQ=Promise.resolve();
const aiGap=46000,aiSetNext=t=>{AI_NEXT=t;localStorage.setItem('sg_aiNext',String(t))};
async function aiWait(maxMs){while(Date.now()<AI_NEXT){const left=AI_NEXT-Date.now();if(left>maxMs)return false;aiWaitCb&&aiWaitCb(Math.ceil(left/1000));await sleep(Math.min(1000,left))}aiWaitCb&&aiWaitCb(0);return true}
function ai(messages,o={}){const run=aiQ.then(()=>ai1(messages,o));aiQ=run.catch(()=>{});return run}
async function ai1(messages,{json=false,ms=30000,temp=.8,wait=60000}={}){
  for(let k=0;k<2;k++){if(!await aiWait(wait))return null;const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
    try{const r=await fetch('https://text.pollinations.ai/openai',{method:'POST',headers:{'Content-Type':'application/json'},signal:c.signal,
        body:JSON.stringify({model:'openai',messages,temperature:temp,...(json?{response_format:{type:'json_object'}}:{})})});
      if(r.status===402||r.status===429){const tx=await r.text().catch(()=>'');const m=tx.match(/(\d+)\s*seconds/);aiSetNext(Date.now()+(m?+m[1]*1000+1500:aiGap));continue}
      if(!r.ok)return null;aiSetNext(Date.now()+aiGap);const d=await r.json();return d.choices?.[0]?.message?.content||null}catch(e){return null}finally{clearTimeout(t)}}return null}
async function aiJSON(messages,o={}){for(let k=0;k<2;k++){const t=await ai(messages,{...o,json:true});if(t){try{return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}catch(e){}}else return null;if(!navigator.onLine)break}return null}
const lvlNow=()=>{const L=S.words.filter(w=>stageOf(w)>=2).map(w=>LEVELS.indexOf(w.level)).filter(i=>i>=0);const i=L.length?Math.round(L.reduce((a,b)=>a+b,0)/L.length):1;return LEVELS[Math.max(1,Math.min(3,i))]};

/* ---------- Grammatika (LanguageTool, bepul) ---------- */
async function grammar(text){try{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'language=en-US&text='+encodeURIComponent(text)});
  if(!r.ok)return null;const d=await r.json();return d.matches.filter(m=>!/TYPOGRAPHY|CASING|PUNCTUATION/.test(m.rule?.category?.id||'')||m.rule?.id==='UPPERCASE_SENTENCE_START').map(m=>({msg:m.shortMessage||m.message,bad:text.substr(m.offset,m.length),fix:m.replacements?.[0]?.value||'',off:m.offset,len:m.length}))}catch(e){return null}}

/* =========================================================
   1) TO'PLAMLAR (UNIT) — fokus, ulashish
   ========================================================= */
const units=()=>[...new Set(S.words.map(w=>w.unit).filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
let wUnit='all';
function unitBar(){const U=units();if(!U.length)return'';const n=u=>S.words.filter(w=>w.unit===u).length;
  return `<div class="unitbar">${[['all',"📁 Barcha to'plamlar"],...U.map(u=>[u,`📁 ${u} (${n(u)})`])].map(([k,t])=>`<button class="chipbtn ${wUnit===k?'on':''}" onclick='wUnit=${JSON.stringify(k)};go("words")'>${esc(t)}</button>`).join('')}</div>
   ${wUnit!=='all'?`<div class="row" style="gap:6px;margin-bottom:10px"><button class="btn sm ${S.focusUnit===wUnit?'gr':'cy'}" onclick='setFocus(${JSON.stringify(wUnit)})'>${S.focusUnit===wUnit?'✅ Mashqlar shu to\'plamda':'🎯 Faqat shu to\'plamni mashq qilish'}</button><button class="btn ghost sm" onclick='shareUnit(${JSON.stringify(wUnit)})'>🔗 Sinfga ulashish</button><button class="btn ghost sm" onclick='renameUnit(${JSON.stringify(wUnit)})'>✏️ Nomi</button></div>`:''}`}
function setFocus(u){S.focusUnit=S.focusUnit===u?'':u;save();toast(S.focusUnit?`🎯 Endi barcha o'yin va takrorlashlar faqat «${esc(u)}» so'zlaridan`:"🌍 Endi barcha so'zlar aralash mashq qilinadi");go(cur)}
function renameUnit(u){const n=(prompt("To'plamning yangi nomi:",u)||'').trim();if(!n||n===u)return;S.words.forEach(w=>{if(w.unit===u)w.unit=n});if(S.focusUnit===u)S.focusUnit=n;wUnit=n;save();go('words')}
async function shareUnit(u){const ws=S.words.filter(w=>u==='all'||w.unit===u);const data={u:u==='all'?"So'zlar":u,w:ws.map(w=>[w.en,w.uz,w.ru||'',w.level,w.pos||''])};
  const url=SITE+'#list='+await packData(data);shareLink(url,"So'z Galaktikasi",`📚 «${data.u}» — ${ws.length} ta so'z. Bosing va o'z ilovangizga qo'shing:`)}
async function importList(d){const ws=d.w||[];const ok=await ask('📥',`«${esc(d.u)}» to'plami`,`Sizga <b>${ws.length} ta so'z</b> ulashildi:<br><span class="small">${ws.slice(0,8).map(x=>esc(x[0])).join(', ')}${ws.length>8?'…':''}</span><br>O'zingizga qo'shaymi?`,[["✅ Qo'shish",'gr'],["Yo'q",'ghost']]);
  if(ok!==0)return;let n=0;ws.forEach(([en,uz,ru,level,pos])=>{if(S.words.some(w=>w.en===en&&(w.uz||'')===(uz||'')))return;S.words.push(mkWord({en,uz,ru,level,pos,unit:d.u}));n++});
  S.focusUnit=d.u;save();toast(`📥 ${n} ta so'z qo'shildi va «${esc(d.u)}» mashq uchun tanlandi`);confetti(60);wUnit=d.u;go('words');
  S.words.filter(w=>w.unit===d.u&&w.audioUs===undefined).slice(0,40).forEach((w,i)=>setTimeout(()=>fetchHuman(w,4000),i*400))}

/* =========================================================
   2) ZAXIRA — yuklab olish / tiklash (qo'shib yoki almashtirib)
   ========================================================= */
function backupHTML(){const last=S.lastBackup?new Date(S.lastBackup).toLocaleDateString():"hali qilinmagan";
  return `<section class="glass sec"><h3>💾 Zaxira nusxa</h3><p class="mut small" style="margin-top:-6px">So'zlaringiz faqat shu telefon xotirasida turadi. Telefon almashtirsangiz yoki brauzer tozalansa, yo'qolmasligi uchun zaxira oling. Oxirgi zaxira: <b style="color:#fff">${last}</b></p>
   <div class="row"><button class="btn gr sm" onclick="exportData2()">⬇️ Zaxirani yuklab olish</button><button class="btn ghost sm" onclick="$('#jsonIn').click()">⬆️ Zaxiradan tiklash</button><button class="btn ghost sm" onclick="shareUnit('all')">🔗 Barcha so'zlarni havola qilish</button></div></section>`}
function exportData2(){S.lastBackup=Date.now();save();const b=new Blob([JSON.stringify(S)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='soz-galaktikasi-zaxira-'+dkey()+'.json';a.click();toast('💾 Zaxira yuklab olindi. Faylni Telegram "Saqlangan xabarlar"ga yuborib qo\'ying!')}
window.exportData=exportData2;
$('#jsonIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(!Array.isArray(d.words))throw 0}catch(x){return toast("❌ Fayl noto'g'ri")}
  const c=await ask('💾','Zaxirani tiklash',`Faylda <b>${d.words.length} ta so'z</b> bor. Qanday tiklaymiz?`,[["➕ Mavjudlariga qo'shish",'gr'],['♻️ Hammasini almashtirish','ghost'],['Bekor','ghost']]);
  if(c===0){let n=0;d.words.forEach(w=>{if(!S.words.some(x=>x.en===w.en&&(x.uz||'')===(w.uz||''))){S.words.push(w);n++}});save();toast(`✅ ${n} ta so'z qo'shildi`)}
  else if(c===1){S=d;load();save();toast('✅ Tiklandi')}go('home')};
function backupReminder(){if(S.words.length>=20&&(!S.lastBackup||Date.now()-S.lastBackup>7*DAY)&&(!S.lastBackupAsk||Date.now()-S.lastBackupAsk>3*DAY)){S.lastBackupAsk=Date.now();notify('💾','Zaxira nusxa oling',`${S.words.length} ta so'zingiz faqat shu qurilmada. Bildirishnomalar bo'limidan zaxira oling.`)}}

/* =========================================================
   3) AI SUHBATDOSH — rolli suhbat, xatolarni tuzatish
   ========================================================= */
const SCENES=[
 {id:'cafe',e:'☕',n:'Kafeda',d:'Qahva va ovqat buyurtma qilish',ch:'jake',role:"a friendly barista in a New York coffee shop. Take the customer's order, suggest drinks and snacks, tell the price",start:"Hi there! Welcome to Bean Street Coffee. What can I get for you today?",
  off:["What size would you like: small, medium or large?","Would you like anything to eat with that? Our muffins are fresh today.","Is that for here or to go?","That's six dollars fifty. Cash or card?","Here you go. Have a great day!"],hint:["Can I get a latte, please?","A medium one, please.","For here, please."]},
 {id:'air',e:'✈️',n:'Aeroportda',d:"Ro'yxatdan o'tish va savollar",ch:'lily',role:"a check-in agent at London Heathrow airport. Ask for passport, destination, luggage, seat preference",start:"Good morning! May I see your passport and ticket, please?",
  off:["Where are you flying to today?","Do you have any bags to check in?","Would you prefer a window or an aisle seat?","Your gate is B12. Boarding starts at half past ten.","Have a pleasant flight!"],hint:["Here you are.","I'm flying to Tashkent.","A window seat, please."]},
 {id:'meet',e:'🤝',n:'Tanishuv',d:"Yangi do'st bilan suhbat",ch:'emma',role:"a friendly student you just met at a language club. Chat about names, where you are from, hobbies, studies",start:"Hey! I'm Emma. I don't think we've met before. What's your name?",
  off:["Nice to meet you! Where are you from?","Oh, cool! What do you do for fun?","That sounds awesome. How long have you been learning English?","Your English is really good! What's your favourite movie?","It was great talking to you. See you next time!"],hint:["My name is ...","I'm from Uzbekistan.","I like playing football."]},
 {id:'shop',e:'🛍️',n:"Do'konda",d:'Kiyim sotib olish',ch:'oliver',role:"a shop assistant in a clothes shop in Manchester. Help find size, colour, try on, price, payment",start:"Hello! Are you looking for anything in particular today?",
  off:["What size are you?","We have it in blue, black and grey. Which colour do you like?","The fitting rooms are just over there. How does it fit?","It's twenty-five pounds. Would you like a bag?","Thank you, cheers! Have a lovely day."],hint:["I'm looking for a jacket.","Medium, please.","Can I try it on?"]},
 {id:'doc',e:'🩺',n:'Shifokorda',d:'Kasallikni tushuntirish',ch:'priya',role:"a kind doctor. Ask about symptoms, how long, give simple advice",start:"Hello, please take a seat. What seems to be the problem today?",
  off:["How long have you had these symptoms?","Do you have a fever or a headache?","Are you taking any medicine at the moment?","I think it's just a cold. Drink plenty of water and get some rest.","Take care and get well soon!"],hint:["I have a headache.","For two days.","I have a sore throat."]},
 {id:'job',e:'💼',n:'Ish suhbati',d:'Intervyu savollari',ch:'jack',role:"an HR manager doing a friendly job interview. Ask about experience, strengths, why this job",start:"G'day! Thanks for coming in. Could you tell me a little about yourself?",
  off:["What are your main strengths?","Why do you want to work with us?","Can you tell me about a challenge you solved?","Where do you see yourself in five years?","Great, thanks heaps. We'll be in touch soon!"],hint:["I'm a hard-working person.","I have two years of experience.","I want to grow professionally."]},
 {id:'free',e:'💬',n:'Erkin suhbat',d:'Istalgan mavzuda gaplashish',ch:'',role:"a friendly English conversation partner. Talk about anything the student wants, ask follow-up questions",start:"Hi! I'm happy to chat with you. What would you like to talk about today?",
  off:["That's interesting! Tell me more.","Why do you think so?","What do you usually do on weekends?","What's your dream for the future?","It was nice talking to you!"],hint:["Let's talk about sports.","I like music.","Tell me about London."]},
 {id:'mine',e:'📚',n:"Mening so'zlarim",d:"AI sizning so'zlaringizni ishlatadi",ch:'',role:"a friendly English tutor. In every reply, naturally use one or two of these vocabulary words and ask the student a question that makes them use the words too: {WORDS}",start:"Hi! Today let's practise your new words in a real conversation. Ready?",
  off:[],hint:["Yes, I'm ready!","Let's start.","Can you explain this word?"]},
 {id:'ielts',e:'🎓',n:'IELTS Speaking',d:'Haqiqiy imtihon: Part 1–2–3',ch:'lily',hard:1,role:"a professional IELTS Speaking examiner. Run a realistic IELTS Speaking test, ONE question at a time: Part 1 (4-5 questions about home, studies or work, hobbies, daily life), then Part 2 (give a cue card: 'Describe ...' with 3-4 bullet points 'You should say: ...' and tell the candidate to speak for 1-2 minutes), then Part 3 (4-5 deeper, abstract discussion questions linked to the Part 2 topic: causes, comparisons, the future, society). Sound exactly like a real examiner: polite, neutral, natural British English. Do not praise or correct during the test; if an answer is very short, ask 'Why?' or 'Can you give an example?'. Say which part you are moving to",start:"Good morning. My name is Lily and I'll be your examiner today. Can you tell me your full name, please?",
  off:["And where are you from?","Do you work or are you a student?","What do you enjoy most about your studies, and why?","How do you usually spend your free time at weekends?","Let's move on to Part 2. Describe a person who has had a strong influence on your life. You should say: who this person is, how you know them, what they have done, and explain why they have influenced you so much. You have one to two minutes.","Now Part 3. Why do you think young people often look up to celebrities rather than people they know personally?","Do you think role models are more important for children today than they were in the past?","How might technology change the way people learn from each other in the future?","Thank you. That is the end of the speaking test."],
  hint:["My full name is ...","I'm currently a student, and I'm majoring in ...","To be honest, I'd say that ..."]},
 {id:'debate',e:'⚖️',n:'Munozara',d:"Fikringizni himoya qiling",ch:'jake',hard:1,role:"a sharp but friendly debate partner. Give a debatable, school-appropriate motion, then ALWAYS take the opposite side of whatever the student argues, give one strong counterargument with a real-life example, and challenge the student to respond or give evidence. Use debate language (I see your point, but...; That's a fair argument, however...; What evidence do you have?). When one motion has been discussed for 4-5 turns, propose a new motion",start:"Let's have a friendly debate! Here's the motion: 'Social media does more harm than good for teenagers.' Do you agree or disagree — and what's your strongest argument?",
  off:["That's a fair point, but social media also helps teenagers learn new skills and find communities they'd never meet offline. How would you respond to that?","I see what you mean. Still, what evidence do you have that the harm outweighs the benefits?","Let's try another motion: 'Homework should be banned in schools.' Which side are you on, and why?","Interesting. But without homework, how would students practise what they learn in class?","New motion: 'Artificial intelligence will create more jobs than it destroys.' Convince me!","Great debate! You defended your ideas really well."],
  hint:["I strongly disagree, because ...","That's a fair point, but on the other hand ...","For example, research shows that ..."]},
 {id:'opinion',e:'🧠',n:'Fikr bildirish',d:'Jamiyat, texnologiya, kelajak',ch:'emma',hard:1,role:"a curious, intelligent conversation partner who discusses big ideas: technology and AI, education, environment, cities, money, health, culture, the future. Share your own short opinion first, then ask a thought-provoking open question that needs reasons and examples (why, how, to what extent, what would happen if). Build on the student's ideas and gently push them to go deeper",start:"I've been reading a lot about artificial intelligence lately. Do you think AI will make our lives better or worse over the next twenty years — and why?",
  off:["That's an interesting way to look at it. What do you think is the biggest risk, though?","How do you think schools should change to prepare students for that future?","Let's switch topics. Some people say big cities are becoming unlivable. Would you rather live in a big city or in the countryside, and why?","If you could change one thing about the education system in your country, what would it be?","To what extent do you think individuals, rather than governments, are responsible for protecting the environment?","I really enjoyed this conversation — you have some great ideas!"],
  hint:["I'd argue that, in the long run, ...","It depends on how we use it. For instance, ...","One major drawback is that ..."]},
 {id:'uni',e:'🏛️',n:'Universitet intervyusi',d:'Chet el universitetiga qabul',ch:'oliver',hard:1,role:"an admissions tutor at a top British university interviewing an international applicant. Ask challenging but fair questions about motivation for the course, academic interests, a book or idea that influenced them, problem-solving, teamwork and future plans. Ask follow-up questions that test depth of thinking",start:"Good afternoon, and thank you for applying. To start with, what made you choose this particular course, and why do you want to study it in the UK?",
  off:["Interesting. Can you tell me about a book, article or idea that has changed the way you think?","What do you think is the most important skill a university student needs, and how have you developed it?","Tell me about a time you faced a difficult problem. How did you approach it?","How do you see yourself contributing to our university community?","Where would you like to be ten years from now, and how will this degree help you get there?","Thank you, that was a very thoughtful interview. We'll be in touch."],
  hint:["I've always been fascinated by ...","One idea that really changed my perspective was ...","I believe that ... because ..."]}];
/* Suhbat darajasi: savollar va AI nutqi shu darajaga moslashadi */
const CHAT_LV={
 A2:{n:"Boshlang'ich",e:'🟢',d:'A2 · qisqa va oddiy',rule:"Use short, clear sentences (1-2 sentences, max 25 words) and common everyday words. Ask simple but open questions (what, where, why).",hint:"short, simple sentences (6-10 words)"},
 B1:{n:"O'rta",e:'🟡',d:'B1 · kundalik suhbat',rule:"Speak naturally in 2-3 sentences (max 40 words), everyday vocabulary plus some phrasal verbs. Ask open questions that need a reason or an example (why, how, what was it like). Avoid yes/no questions.",hint:"natural sentences of 10-16 words with a reason"},
 B2:{n:'Yuqori',e:'🟠',d:'B2 · tabiiy, chuqur savollar',rule:"Speak like a real native speaker in 2-3 natural sentences (max 55 words): contractions, phrasal verbs, common idioms and collocations, varied grammar (present perfect, conditionals, passive, modal verbs). First react specifically to what the student said, then ask ONE thought-provoking, open-ended follow-up question that requires opinions, reasons, comparisons or examples. Never ask yes/no questions or questions that can be answered in one word.",hint:"well-developed answers of 15-25 words with a reason or example, using B2 vocabulary and linking words"},
 C1:{n:"Ilg'or",e:'🔴',d:'C1 · murakkab, abstrakt',rule:"Speak like an articulate, educated native speaker in 2-4 sentences (max 70 words): sophisticated but natural vocabulary, idioms, nuanced opinions, complex grammar (mixed conditionals, inversion, cleft sentences). Ask challenging abstract or hypothetical questions (to what extent, what would happen if, how would you justify), politely challenge the student's opinion and push them to elaborate, speculate and evaluate. Never ask yes/no questions.",hint:"sophisticated answers of 20-30 words with C1 vocabulary, hedging and linking expressions"}};
const chatLv=()=>CHAT_LV[S.settings.chatLv]?S.settings.chatLv:'B2';
let chat=null;
function chatMenu(){G.open('🤖 AI suhbatdosh');
  $('#gBody').innerHTML=`<div class="stagebox"><p class="mut small" style="text-align:center">Vaziyatni tanlang. Personaj siz bilan inglizcha gaplashadi, siz gapirasiz yoki yozasiz, xatolaringiz o'zbekcha tushuntiriladi.</p>
   <div class="lvpick">${Object.entries(CHAT_LV).map(([k,v])=>`<button class="${chatLv()===k?'on':''}" onclick="S.settings.chatLv='${k}';save();chatMenu()"><b>${v.e} ${v.n}</b><small>${v.d}</small></button>`).join('')}</div>
   <div class="scn">${SCENES.map(s=>{const c=VCH(s.ch||undefined);return `<button onclick="chatStart('${s.id}')"${s.hard?' class="hard"':''}><span>${s.e}</span><b>${s.n}</b><small>${s.d}</small><small>${c.fl} ${c.n}</small></button>`}).join('')}</div>
   <p class="mut small" style="text-align:center;margin-top:12px">🤖 Bepul AI (pollinations.ai) · internet bo'lmasa tayyor ssenariy bilan ishlaydi</p></div>`}
function chatStart(id){const sc=SCENES.find(s=>s.id===id),ch=VCH(sc.ch||undefined);
  const words=shuffle(pool0().filter(w=>w.uz)).slice(0,8).map(w=>w.en);
  const lv=sc.id==='ielts'&&chatLv()<'B2'?'B2':chatLv(),L=CHAT_LV[lv];
  const sys=`You are ${ch.n}, ${sc.role.replace('{WORDS}',words.join(', '))}. You speak natural, fluent ${ch.acc==='uk'?'British':ch.acc==='au'?'Australian':ch.acc==='in'?'Indian':'American'} English with perfect grammar. The student is an Uzbek learner of English; talk to them at ${lv} (CEFR) level.
Rules: ${L.rule} Never repeat a question you have already asked; move the conversation forward with new angles and topics. Always end with exactly one question or task. Stay in role.
Feedback on the student's LAST message: "fix" = the corrected version if it has ANY grammar, word choice or spelling mistake (else ""); "better" = how a fluent native speaker at ${lv==='C1'?'C2':lv==='B2'?'C1':'B2'} level would say the same idea more naturally and richly (useful collocations, linking words, idioms) — give it even when there is no mistake, unless the message is already excellent (else "").
Respond ONLY with JSON: {"reply":"your reply","reply_uz":"Uzbek (Latin) translation of your reply","fix":"","fix_uz":"very short explanation of the mistake in Uzbek (Latin script), else empty","better":"","better_uz":"very short Uzbek (Latin) note on what makes it better, else empty","hints":["3 different model answers the STUDENT could say next: ${L.hint}"]}`;
  const T=typeof chatTargets==='function'?chatTargets(lv):{sys:'',ws:[]};
  chat={sc,ch,sys:sys+T.sys,lv,hist:[{role:'assistant',content:sc.start}],turn:0,fixes:[],better:[],said:0,off:false,busy:false,tw:T.ws,forgot:[],unsure:[],asked:new Set(),usedS:new Set(),pend:null};
  G.open(`${sc.e} ${sc.n}`);G.hud(`<span class="chip">${ch.fl} ${ch.n}</span><span class="chip">${L.e} ${lv}</span>`);
  $('#gBody').innerHTML=`<div class="chat" id="chatL"></div><div class="hints" id="chatH"></div>
   <div class="chat-in"><button class="ibtn" id="chatUz" title="Tarjimani ko'rsatish">🇺🇿</button><input id="chatT" placeholder="Inglizcha yozing yoki 🎤 bosing..." autocomplete="off"><button class="ibtn" id="chatS">➤</button><button class="mic" id="chatM">🎤</button></div>
   <div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost sm" onclick="chatEnd()">🏁 Suhbatni yakunlash</button></div>`;
  addMsg('ai',sc.start,'');showHints(sc.hint);
  $('#chatS').onclick=()=>chatSend($('#chatT').value);$('#chatT').onkeydown=e=>{if(e.key==='Enter')chatSend($('#chatT').value)};
  $('#chatUz').onclick=()=>{document.body.classList.toggle('show-uz');$$('.msg .uz').forEach(x=>x.style.display=x.style.display==='none'?'':'none')};
  const mic=$('#chatM');mic.onclick=async()=>{if(mic.classList.contains('rec')){stopListen();return}mic.classList.add('rec');let alts;try{alts=await listen()}catch(err){mic.classList.remove('rec');return toast('⚠️ '+(MICERR[err]||err))}
    mic.classList.remove('rec');if(alts.length)chatSend(alts[0].t);else toast(MICERR['no-speech'])}}
function addMsg(who,text,uz){const L=$('#chatL');if(!L)return;const d=document.createElement('div');d.className='msg '+who;
  d.innerHTML=`<div class="who">${who==='ai'?chat.ch.fl+' '+chat.ch.n:'Siz'}</div>${esc(text)}${uz?`<div class="uz" style="display:none">🇺🇿 ${esc(uz)}</div>`:''}`;
  if(who==='ai'){d.style.cursor='pointer';d.title='Qayta tinglash';d.onclick=()=>speak(text,{ch:chat.ch.id});speak(text,{ch:chat.ch.id})}
  L.appendChild(d);d.scrollIntoView({behavior:'smooth',block:'end'});return d}
function showHints(h){const H=$('#chatH');if(!H)return;H.innerHTML=(h||[]).filter(Boolean).slice(0,3).map(x=>`<button>💡 ${esc(x)}</button>`).join('');$$('#chatH button').forEach(b=>b.onclick=()=>{$('#chatT').value=b.textContent.replace(/^💡 /,'');$('#chatT').focus()})}
async function chatSend(text){text=String(text||'').trim();if(!text||!chat||chat.busy)return;if(typeof chatPre==='function'&&chatPre(text))return;chat.busy=true;$('#chatT').value='';addMsg('me',text);chat.said++;chat.hist.push({role:'user',content:text});showHints([]);
  const L=$('#chatL'),ty=document.createElement('div');ty.className='msg ai typing';ty.innerHTML='<i></i><i></i><i></i>';L.appendChild(ty);ty.scrollIntoView({block:'end'});
  aiWaitCb=sec=>{ty.innerHTML=sec?`<span class="small">⏳ AI o'ylamoqda... ${sec} s</span>`:'<i></i><i></i><i></i>'};
  let r=navigator.onLine?await aiJSON([{role:'system',content:chat.sys},...chat.hist.slice(-14)],{ms:45000,wait:60000}):null;aiWaitCb=null;ty.remove();if(!chat)return;chat.off=false;
  if(!r||!r.reply){chat.off=true;const g=await grammar(text);const off=chat.sc.off.length?chat.sc.off:SCENES[6].off;
    r={reply:off[Math.min(chat.turn,off.length-1)],reply_uz:'',fix:g&&g.length?applyFixes(text,g):'',fix_uz:g&&g.length?g.map(m=>m.msg).join('; '):'',hints:chat.sc.hint}}
  if(r.fix&&norm(r.fix)!==norm(text)){chat.fixes.push({from:text,to:r.fix,uz:r.fix_uz||''});const f=document.createElement('div');f.className='fixbox';
    f.innerHTML=`✏️ To'g'risi: <b>${esc(r.fix)}</b>${r.fix_uz?`<div class="mut">${esc(r.fix_uz)}</div>`:''}`;L.appendChild(f)}else addXP(3);
  if(r.better&&norm(r.better)!==norm(text)&&norm(r.better)!==norm(r.fix||'')){chat.better.push({from:text,to:r.better,uz:r.better_uz||''});const b=document.createElement('div');b.className='fixbox better';
    b.innerHTML=`💎 Yanada chiroyli: <b>${esc(r.better)}</b> <button class="ibtn sm" title="Tinglash">🔊</button>${r.better_uz?`<div class="mut">${esc(r.better_uz)}</div>`:''}`;b.querySelector('button').onclick=()=>speak(r.better,{ch:chat.ch.id});L.appendChild(b)}
  chat.hist.push({role:'assistant',content:r.reply});chat.turn++;addMsg('ai',r.reply,r.reply_uz);showHints(r.hints);day().speak++;save();chat.busy=false;if(typeof chatPost==='function')chatPost(r,text);
  if(chat.off&&chat.turn>=chat.sc.off.length&&chat.sc.off.length)setTimeout(chatEnd,2500)}
async function chatEval(c){const box=$('#chatEval');if(!box)return;const mine=c.hist.filter(m=>m.role==='user').map(m=>m.content);
  const j=await aiJSON([{role:'system',content:`You are an experienced IELTS speaking examiner and English teacher. Evaluate ONLY the student's English in this ${c.sc.n} conversation (target level ${c.lv}). Be honest and specific. Respond ONLY with JSON: {"cefr":"A1|A2|B1|B2|C1|C2","ielts":"estimated band like 5.5","grammar":0-10,"vocabulary":0-10,"fluency":0-10,"strengths_uz":"1-2 sentences in Uzbek (Latin)","improve_uz":"2-3 concrete tips in Uzbek (Latin)","phrases":["4 advanced natural English phrases the student should learn for this topic"]}`},{role:'user',content:mine.map((t,i)=>`${i+1}. ${t}`).join('\n')}],{temp:.3,ms:40000});
  const tgt=$('#chatEval');if(!j||!j.cefr){window._evalHTML='';tgt&&tgt.remove();return}const bar=(n,v)=>`<div class="ev-row"><span>${n}</span><div class="ev-bar"><i style="width:${Math.max(0,Math.min(10,+v||0))*10}%"></i></div><b>${+v||0}/10</b></div>`;
  window._evalHTML=`<div class="ev-head"><div><small class="mut">Darajangiz</small><b class="ev-big">${esc(j.cefr)}</b></div><div><small class="mut">IELTS taxminan</small><b class="ev-big">${esc(String(j.ielts||'–'))}</b></div></div>
   ${bar('Grammatika',j.grammar)}${bar("So'z boyligi",j.vocabulary)}${bar('Ravonlik',j.fluency)}
   ${j.strengths_uz?`<p class="small">👍 ${esc(j.strengths_uz)}</p>`:''}${j.improve_uz?`<p class="small">🎯 ${esc(j.improve_uz)}</p>`:''}
   ${(j.phrases||[]).length?`<div class="small"><b>📌 O'rganing:</b>${j.phrases.slice(0,5).map(p=>`<div class="ev-ph" onclick="speak(this.dataset.t,{ch:'${c.ch.id}'})" data-t="${esc(p)}">🔊 ${esc(p)}</div>`).join('')}</div>`:''}`;if(tgt)tgt.innerHTML=window._evalHTML}
function applyFixes(t,ms){let o=t;[...ms].sort((a,b)=>b.off-a.off).forEach(m=>{if(m.fix)o=o.slice(0,m.off)+m.fix+o.slice(m.off+m.len)});return o}
function chatEnd(){if(!chat)return G.close();const c=chat;chat=null;stopListen();window._evalHTML=c.said>=3&&navigator.onLine?null:'';setTimeout(()=>chatEval(c),50);const good=Math.max(0,c.said-c.fixes.length);
  if(c.said)S.profile.coins+=Math.min(10,c.said);addXP(c.said*2);save();if(c.said>=3){confetti(60);sfx.win()}
  $('#gBody').innerHTML=`<div class="endbox"><div class="trophy">${c.said>=5?'🏆':c.said>=2?'🥈':'💬'}</div><h2 class="fred">Suhbat yakunlandi!</h2>
   <div class="kpis"><div class="kpi"><b>${c.said}</b><span>Gapingiz</span></div><div class="kpi"><b>${good}</b><span>Xatosiz</span></div><div class="kpi"><b>+${c.said*2}</b><span>XP</span></div></div>${typeof chatEndExtra==='function'?chatEndExtra(c):''}
   ${c.fixes.length?`<div class="glass" style="padding:14px;text-align:left;margin-top:12px"><b>✏️ Xatolar ustida ishlash:</b>${c.fixes.map(f=>`<div style="margin-top:8px"><s class="mut">${esc(f.from)}</s><br>✅ <b>${esc(f.to)}</b>${f.uz?`<div class="mut small">${esc(f.uz)}</div>`:''}</div>`).join('')}</div>`:'<p>🌟 Birorta ham xato qilmadingiz!</p>'}
   ${c.said>=3&&navigator.onLine?`<div class="glass evalbox" id="chatEval"><b>📊 AI baholamoqda...</b></div>`:''}
   ${c.better.length?`<div class="glass" style="padding:14px;text-align:left;margin-top:12px"><b>💎 Shunday aytsangiz yanada chiroyli:</b>${c.better.map(f=>`<div style="margin-top:8px"><span class="mut">${esc(f.from)}</span><br>➡️ <b>${esc(f.to)}</b>${f.uz?`<div class="mut small">${esc(f.uz)}</div>`:''}</div>`).join('')}</div>`:''}
   <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" onclick="chatStart('${c.sc.id}')">🔁 Qayta</button><button class="btn ghost" onclick="chatMenu()">🎭 Boshqa vaziyat</button><button class="btn ghost" onclick="G.close()">🏠 Chiqish</button></div></div>`;if(typeof chatEndAfter==='function')chatEndAfter(c)}

/* =========================================================
   4) SO'Z BILAN GAP TUZISH — grammatika + AI baho
   ========================================================= */
function gSentence(){const ws=pick(5);if(!ws)return;let i=0,ok=0,score=0;G.open("✍️ So'z bilan gap tuz");
  const next=()=>{if(i>=ws.length)return G.finish('sentence',{score,ok,total:ws.length});const w=ws[i];G.hud(`<span class="chip">${i+1}/${ws.length}</span><span class="chip">⭐ ${score}</span>`);
    $('#gBody').innerHTML=`<div class="stagebox" style="text-align:center">${lvlTag(w.level)}<div class="bigword">${esc(w.en)}</div><div class="subword">🇺🇿 ${esc(w.uz)}</div>
     <p class="mut small">Shu so'zni ishlatib o'zingiz inglizcha gap tuzing (yozing yoki ayting)</p>
     <textarea id="snT" rows="3" placeholder="Masalan: ${esc(w.ex||'I have a good '+w.en+'.')}" style="font-size:17px"></textarea>
     <div class="row" style="justify-content:center;margin-top:10px"><button class="mic" id="snM" style="width:56px;height:56px;font-size:22px">🎤</button><button class="btn gr" id="snC">✅ Tekshirish</button><button class="btn ghost" id="snS">⏭</button></div><div id="snR" style="margin-top:12px"></div></div>`;
    sayW(w);$('#snS').onclick=()=>{answer(w,false);i++;next()};
    const mic=$('#snM');mic.onclick=async()=>{if(mic.classList.contains('rec')){stopListen();return}mic.classList.add('rec');try{const a=await listen();if(a.length)$('#snT').value=a[0].t}catch(e){toast(MICERR[e]||e)}mic.classList.remove('rec')};
    $('#snC').onclick=async()=>{const t=$('#snT').value.trim();if(t.split(/\s+/).length<3)return toast("Kamida 3 so'zli gap yozing");$('#snC').disabled=true;const R=$('#snR');R.innerHTML='<div class="typing">🔍 Tekshirilmoqda <i></i><i></i><i></i></div>';
      const stem=w.en.split(' ')[0].slice(0,Math.max(3,w.en.split(' ')[0].length-2)),used=norm(t).includes(stem);
      const [g,a]=await Promise.all([grammar(t),aiJSON([{role:'system',content:`You are an English teacher for Uzbek students. Evaluate the student's sentence that should use the word "${w.en}" (meaning: ${w.uz}). Reply ONLY JSON: {"correct":true/false,"uses_word_correctly":true/false,"better":"a corrected or more natural version","uz":"1-2 sentence feedback in Uzbek (Latin)","score":0-100}`},{role:'user',content:t}],{temp:.2})]);
      const errs=g||[];let sc=a&&typeof a.score==='number'?a.score:Math.max(0,100-errs.length*25-(used?0:40));if(!used)sc=Math.min(sc,40);const good=sc>=70&&used;
      R.innerHTML=`<div class="score" style="color:${good?'#4ade80':sc>=50?'#fbbf24':'#fb7185'}">${sc}%</div>
       ${!used?`<div class="tip">⚠️ Gapda <b>${esc(w.en)}</b> so'zi ishlatilmagan.</div>`:''}
       ${errs.map(m=>`<div class="tip">✏️ <s>${esc(m.bad)}</s> → <b>${esc(m.fix||'?')}</b> <span class="mut">${esc(m.msg)}</span></div>`).join('')}
       ${a?.uz?`<div class="tip">🧑‍🏫 ${esc(a.uz)}</div>`:''}${a?.better&&norm(a.better)!==norm(t)?`<div class="sp-ex" onclick="speak(this.dataset.t)" data-t="${esc(a.better)}">✨ ${esc(a.better)} ▶</div>`:''}
       <button class="btn" style="margin-top:10px" id="snN">Keyingisi →</button>`;
      if(good){ok++;score+=sc;sfx.ok();answer(w,true,{xp:15});if(!w.ex)w.ex=t}else{sfx.bad();answer(w,false)}save();$('#snN').onclick=()=>{i++;next()}}};next()}

/* =========================================================
   5) HIKOYA REJIMI — so'zlaringizdan AI hikoya, ovozli o'qish, savollar
   ========================================================= */
async function gStory(){const ws=pick(6);if(!ws)return;G.open('📖 Hikoya');
  $('#gBody').innerHTML=`<div class="stagebox" style="text-align:center"><div style="font-size:60px">📖✨</div><div class="typing fred">So'zlaringizdan hikoya yozilmoqda <i></i><i></i><i></i></div><p class="mut small">${ws.map(w=>esc(w.en)).join(' · ')}</p></div>`;
  let st=await aiJSON([{role:'system',content:`Write a short, fun, easy story (70-110 words, ${lvlNow()} level) for an Uzbek teenager learning English. You MUST use ALL these words exactly as given: ${ws.map(w=>w.en).join(', ')}. Reply ONLY JSON: {"title":"...","sentences":["sentence 1","sentence 2",...],"uz":["Uzbek (Latin) translation of each sentence"]}`}],{temp:.9,ms:40000});
  if(!st||!Array.isArray(st.sentences)||!st.sentences.length){const ex=ws.map(w=>w.ex&&w.ex.length<120?w.ex:`I learned a new word today: ${w.en}. It means "${w.uz}".`);st={title:"Mening so'zlarim",sentences:ex,uz:[],off:1}}
  const kw=new RegExp('\\b('+ws.map(w=>w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length).join('|')+')(s|es|ed|d|ing)?\\b','gi');
  const html=s=>esc(s).replace(kw,m=>`<span class="kw" data-w="${esc(m.toLowerCase())}">${m}</span>`);
  $('#gBody').innerHTML=`<div class="stagebox"><h2 class="fred" style="text-align:center">${esc(st.title||'Hikoya')}</h2>${st.off?'<p class="mut small" style="text-align:center">📴 Internet yo\'q — misol gaplardan tuzildi</p>':''}
   <div class="story" id="stB">${st.sentences.map((s,i)=>`<span class="sn" data-i="${i}">${html(s)}</span> `).join('')}</div>
   <div id="stUz" class="mut" style="display:none;margin-top:10px;font-size:15px;line-height:1.6">${(st.uz||[]).map(esc).join(' ')}</div>
   <div class="row" style="justify-content:center;margin-top:12px"><button class="btn cy" id="stP">▶ O'qib berish</button><button class="btn ghost" id="stU">🇺🇿 Tarjima</button><button class="btn pk" id="stQ">🎯 Savollarga o'tish</button></div>
   <p class="mut small" style="text-align:center">Rangli so'zni bosing — tarjimasi chiqadi. Gapni bosing — o'qib beradi.</p></div>`;
  const ch=VCH();let playing=false;
  $$('#stB .kw').forEach(k=>k.onclick=e=>{e.stopPropagation();const w=ws.find(x=>k.dataset.w.startsWith(x.en.toLowerCase()));if(w){toast(`<b>${esc(w.en)}</b> — ${esc(w.uz)}`);sayW(w)}});
  $$('#stB .sn').forEach(s=>s.onclick=()=>{playing=false;speak(st.sentences[+s.dataset.i],{ch:ch.id})});
  $('#stU').onclick=()=>{const u=$('#stUz');u.style.display=u.style.display==='none'?'':'none'};
  $('#stP').onclick=async()=>{if(playing){playing=false;stopAudio();speechSynthesis.cancel();$('#stP').textContent="▶ O'qib berish";return}playing=true;$('#stP').textContent='⏸ To\'xtatish';
    for(let i=0;i<st.sentences.length&&playing;i++){$$('#stB .sn').forEach(x=>x.classList.toggle('hl',+x.dataset.i===i));await speak(st.sentences[i],{ch:ch.id,rate:.92});await sleep(250)}
    $$('#stB .sn').forEach(x=>x.classList.remove('hl'));playing=false;const b=$('#stP');if(b)b.textContent="▶ O'qib berish"};
  $('#stQ').onclick=()=>{playing=false;stopAudio();speechSynthesis.cancel();storyQuiz(st,ws)}}
function storyQuiz(st,ws){const qs=[];st.sentences.forEach(s=>{const w=ws.find(w=>new RegExp('\\b'+w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(s));if(w&&!qs.some(q=>q.w===w))qs.push({s,w})});
  const Q=shuffle(qs).slice(0,5);if(!Q.length)return G.finish('story',{score:10,ok:1,total:1});let i=0,ok=0;
  const next=()=>{if(i>=Q.length)return G.finish('story',{score:ok*20,ok,total:Q.length});const {s,w}=Q[i];const blank=s.replace(new RegExp('\\b'+w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i'),'_____');
    const opts=shuffle([w.en,...shuffle(ws.filter(x=>x!==w)).slice(0,3).map(x=>x.en)]);G.hud(`<span class="chip">${i+1}/${Q.length}</span><span class="chip">✅ ${ok}</span>`);
    $('#gBody').innerHTML=`<div class="stagebox" style="text-align:center"><div class="subword">Hikoyadagi gapni to'ldiring</div><div class="story" style="font-size:20px">${esc(blank)}</div><div class="opts">${opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div></div>`;
    $$('#gBody .opt').forEach(b=>b.onclick=()=>{const g=b.textContent===w.en;$$('#gBody .opt').forEach(o=>{o.disabled=true;if(o.textContent===w.en)o.classList.add('ok')});if(g){ok++;sfx.ok();answer(w,true)}else{b.classList.add('no');sfx.bad();answer(w,false)}speak(s);i++;setTimeout(next,1800)})};next()}

/* =========================================================
   6) GAP YIG'ISH va DIKTANT — gaplar bazasi
   ========================================================= */
const BASE_SENT=["I usually wake up at seven o'clock.","My sister is reading a very interesting book.","We are going to the park after school.","Could you help me with my homework, please?","She has never been to London before.","It was raining when I left the house.",
 "They will visit their grandparents next weekend.","I don't like coffee, but I love tea.","How long have you been learning English?","The weather is getting colder every day.","He can speak three languages fluently.","What do you want to be in the future?",
 "If it rains tomorrow, we will stay at home.","My best friend lives next to the school.","I forgot my phone on the bus yesterday.","Learning new words every day is a good habit.","Please turn off the lights when you leave.","Our teacher gave us a difficult test today."];
function sentPool(maxW=13){const fromWords=pool0().filter(w=>w.ex).map(w=>({s:w.ex.trim(),w}));const sp=typeof spAll==='function'?spAll().map(x=>({s:x.ex})):[];
  const ok=x=>{const n=x.s.split(/\s+/).length;return n>=4&&n<=maxW&&/^[A-Za-z0-9 ,.'?!’-]+$/.test(x.s)};
  return [...shuffle(fromWords.filter(ok)),...shuffle([...BASE_SENT.map(s=>({s})),...sp].filter(ok))]}
function gOrder(){const P=sentPool(12).slice(0,8);let i=0,ok=0,score=0;G.open("🧱 Gap yig'ish");
  const next=()=>{if(i>=P.length)return G.finish('order',{score,ok,total:P.length});const {s,w}=P[i];const toks=s.replace(/[.?!]$/,'').split(/\s+/);const end=(s.match(/[.?!]$/)||['.'])[0];let mix=shuffle(toks);if(mix.join(' ')===toks.join(' ')&&toks.length>1)mix=[...mix.slice(1),mix[0]];
    let picked=[];G.hud(`<span class="chip">${i+1}/${P.length}</span><span class="chip">⭐ ${score}</span>`);let tries=0;
    const draw=()=>{$('#gBody').innerHTML=`<div class="stagebox" style="text-align:center"><div class="subword">So'zlarni to'g'ri tartibda bosib, gap tuzing</div>${w?`<div class="mut small">🔑 ${esc(w.en)} — ${esc(w.uz)}</div>`:''}
      <div class="tokens ans" id="oA">${picked.map((t,k)=>`<button class="tok" data-k="${k}">${esc(t.t)}</button>`).join('')}<span class="mut">${picked.length===toks.length?end:''}</span></div>
      <div class="tokens" id="oB">${mix.map((t,k)=>picked.some(p=>p.k===k)?'':`<button class="tok" data-k="${k}">${esc(t)}</button>`).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" id="oL">🔊 Eshitish</button><button class="btn ghost sm" id="oS">⏭ O'tkazish</button></div><div id="oR"></div></div>`;
      $$('#oB .tok').forEach(b=>b.onclick=()=>{picked.push({k:+b.dataset.k,t:mix[+b.dataset.k]});sfx.tap();draw();check()});
      $$('#oA .tok').forEach(b=>b.onclick=()=>{picked.splice(+b.dataset.k,1);draw()});$('#oL').onclick=()=>speak(s);$('#oS').onclick=()=>{i++;next()}};
    const check=()=>{if(picked.length<toks.length)return;const good=picked.map(p=>p.t).join(' ').toLowerCase()===toks.join(' ').toLowerCase();
      if(good){ok++;const pts=Math.max(5,20-tries*5);score+=pts;sfx.ok();speak(s);$('#oR').innerHTML=`<div class="fred" style="color:#4ade80;font-size:22px">✅ Zo'r! +${pts}</div>`;if(w)answer(w,true,{xp:8});else addXP(5);setTimeout(()=>{i++;next()},1800)}
      else{tries++;sfx.bad();$('#oA').classList.add('shake');$('#oR').innerHTML=`<div style="color:#fb7185">❌ Tartib noto'g'ri. ${tries>=2?`To'g'risi: <b>${esc(s)}</b>`:"So'zni bosib qaytaring va qayta urinib ko'ring."}</div>`;if(tries>=2){if(w)answer(w,false);setTimeout(()=>{i++;next()},3000)}}};draw()};next()}
function gDictation(){const P=sentPool(11).slice(0,6);let i=0,ok=0,score=0;G.open('📝 Diktant');
  const next=()=>{if(i>=P.length)return G.finish('dict',{score,ok,total:P.length});const {s,w}=P[i];G.hud(`<span class="chip">${i+1}/${P.length}</span><span class="chip">⭐ ${score}</span>`);
    $('#gBody').innerHTML=`<div class="stagebox" style="text-align:center"><div class="subword">Eshiting va yozing</div><div class="row" style="justify-content:center"><button class="mic" style="background:linear-gradient(135deg,#06b6d4,#7c5cff)" id="dP">🔊</button><button class="ibtn" style="width:56px;height:56px;font-size:24px" id="dS">🐢</button></div>
     <textarea id="dT" rows="3" style="margin-top:14px;font-size:18px" placeholder="Eshitgan gapingizni yozing..." autocapitalize="off" spellcheck="false"></textarea><div class="row" style="justify-content:center;margin-top:10px"><button class="btn gr" id="dC">✅ Tekshirish</button></div><div id="dR" style="margin-top:12px"></div></div>`;
    const play=sl=>speak(s,{rate:sl?.65:.95});$('#dP').onclick=()=>play();$('#dS').onclick=()=>play(1);setTimeout(play,300);$('#dT').focus();
    $('#dC').onclick=()=>{const tw=s.toLowerCase().replace(/[^a-z0-9' ]/g,'').split(/\s+/),uw=$('#dT').value.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]/g,'').split(/\s+/).filter(Boolean);
      const hit=tw.map(t=>uw.includes(t));const pct=Math.round(hit.filter(Boolean).length/tw.length*100);const good=pct>=85;score+=pct;if(good)ok++;
      $('#dR').innerHTML=`<div class="score" style="color:${good?'#4ade80':'#fbbf24'}">${pct}%</div><div class="story" style="font-size:18px">${s.split(/\s+/).map((t,k)=>`<span style="color:${hit[k]?'#4ade80':'#fb7185'};font-weight:700">${esc(t)}</span>`).join(' ')}</div><button class="btn" style="margin-top:10px" id="dN">Keyingisi →</button>`;
      good?sfx.ok():sfx.bad();if(w)answer(w,good);else if(good)addXP(6);$('#dC').disabled=true;$('#dN').onclick=()=>{i++;next()}}};next()}

/* =========================================================
   7) BOSS JANGI — eng qiyin so'zlaringiz bilan
   ========================================================= */
const BOSSES=[['👾','Unutuvchan Gorgon'],['🐉','Xato Ajdahosi'],['🤖','Grammatika Roboti'],['👹','Talaffuz Devi'],['🦑','Kosmik Kraken']];
function gBoss(){let pool=pool0().filter(w=>w.uz);if(pool.length<4)return toast("Kamida 4 ta so'z kerak");
  pool=[...pool].sort((a,b)=>((b.st.bad+1)/(b.st.ok+1)+b.srs.lapses)-((a.st.bad+1)/(a.st.ok+1)+a.srs.lapses)).slice(0,12);const [be,bn]=BOSSES[Math.floor(Date.now()/(7*DAY))%BOSSES.length];
  let hp=100,lives=3,combo=0,ok=0,n=0,q=shuffle(pool);G.open('⚔️ Boss jangi');
  const next=()=>{if(hp<=0)return win(true);if(lives<=0)return win(false);const w=q[n%q.length];n++;const type=Math.random()<.45?'type':'pick';
    G.hud(`<span class="chip">${'❤️'.repeat(lives)}${'🖤'.repeat(3-lives)}</span>${combo>1?`<span class="chip" style="background:#f97316">🔥 x${combo}</span>`:''}`);
    const opts=type==='pick'?shuffle([w.uz,...dist(w,'uz')]):[];
    $('#gBody').innerHTML=`<div class="stagebox" style="text-align:center;position:relative"><div class="boss" id="bB">${be}</div><div class="fred">${bn}</div><div class="hp" style="margin:8px auto 16px;max-width:420px"><i id="bH" style="width:${hp}%"></i></div>
     ${type==='pick'?`<div class="bigword">${esc(w.en)}</div><div class="opts">${opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div>`
     :`<div class="subword">Inglizchasini yozing — zarba bering!</div><div class="bigword" style="font-size:32px">${esc(w.uz)}</div><input id="bT" autocomplete="off" autocapitalize="off" spellcheck="false" style="font-size:20px;text-align:center;max-width:360px" placeholder="${esc(w.en[0])}${'_'.repeat(w.en.length-1)}"><div><button class="btn" style="margin-top:10px" id="bG">⚔️ Zarba</button></div>`}</div>`;
    const res=g=>{if(g){combo++;ok++;const dmg=Math.round(100/Math.min(q.length,8)*(type==='type'?1.4:1)*(1+Math.min(combo,4)*.15));hp=Math.max(0,hp-dmg);sfx.ok();answer(w,true,{xp:8});
        $('#bB').classList.add('hit');$('#bH').style.width=hp+'%';const d=document.createElement('div');d.className='dmg';d.textContent='-'+dmg;$('#gBody .stagebox').appendChild(d)}
      else{combo=0;lives--;sfx.bad();answer(w,false);document.body.animate([{background:'#7f1d1d'},{background:''}],{duration:400});toast(`💥 ${esc(w.en)} — ${esc(w.uz)}`)}setTimeout(next,g?900:1500)};
    if(type==='pick'){sayW(w);$$('#gBody .opt').forEach(b=>b.onclick=()=>{const g=b.textContent===w.uz;$$('#gBody .opt').forEach(o=>{o.disabled=true;if(o.textContent===w.uz)o.classList.add('ok')});if(!g)b.classList.add('no');res(g)})}
    else{const I=$('#bT');I.focus();const go2=()=>{I.disabled=true;res(norm(I.value)===w.en)};$('#bG').onclick=go2;I.onkeydown=e=>{if(e.key==='Enter')go2()}}};
  const win=v=>{const score=v?100+lives*30+ok*5:ok*5;if(v){S.profile.coins+=15;notify('⚔️',`${bn} yengildi!`,"Eng qiyin so'zlaringiz ustidan g'alaba +15 💎")}G.finish('boss',{score,ok:v?ok:0,total:Math.max(ok,1),extra:v?`<p class="fred" style="font-size:20px">${be} ${bn} mag'lub bo'ldi! +15 💎</p>`:`<p>${be} hozircha kuchli. So'zlarni takrorlab, qayta jang qiling!</p>`})};next()}

/* =========================================================
   8) MINIMAL JUFTLAR — o'zbeklarga qiyin tovushlar
   ========================================================= */
const MINPAIRS=[["ship","sheep","/ɪ/ qisqa — /iː/ cho'ziq"],["live","leave","/ɪ/ — /iː/"],["sit","seat","/ɪ/ — /iː/"],["fill","feel","/ɪ/ — /iː/"],["full","fool","/ʊ/ — /uː/"],["pull","pool","/ʊ/ — /uː/"],
 ["bad","bed","/æ/ og'iz keng ochiladi — /e/"],["man","men","/æ/ — /e/"],["cat","cut","/æ/ — /ʌ/"],["cap","cup","/æ/ — /ʌ/"],["hat","hut","/æ/ — /ʌ/"],["walk","work","/ɔː/ — /ɜː/"],["bird","bored","/ɜː/ — /ɔː/"],
 ["vest","west","/v/ tish-lab — /w/ lab dumaloq"],["vine","wine","/v/ — /w/"],["very","wary","/v/ — /w/"],["think","sink","/θ/ til tishlar orasida — /s/"],["thin","tin","/θ/ — /t/"],["three","tree","/θ/ — /t/"],
 ["they","day","/ð/ — /d/"],["then","den","/ð/ — /d/"],["fan","van","/f/ jarangsiz — /v/ jarangli"],["light","right","/l/ — /r/"],["glass","grass","/l/ — /r/"],["cold","gold","/k/ — /g/"],["coat","goat","/k/ — /g/"],
 ["pig","big","/p/ havo puflanadi — /b/"],["hurt","heart","/ɜː/ — /ɑː/"],["sing","sin","/ŋ/ burun — /n/"],["watch","wash","/tʃ/ — /ʃ/"]];
function gMinimal(){const P=shuffle(MINPAIRS).slice(0,10);let i=0,ok=0,score=0;G.open('👂 Minimal juftlar');
  const next=()=>{if(i>=P.length+3)return G.finish('minimal',{score,ok,total:P.length+3});const speakPhase=i>=P.length;const [a,b,tip]=speakPhase?P[i-P.length]:P[i];const t=Math.random()<.5?a:b;
    G.hud(`<span class="chip">${i+1}/${P.length+3}</span><span class="chip">${speakPhase?'🎤 Gapirish':'👂 Eshitish'}</span>`);
    if(!speakPhase){$('#gBody').innerHTML=`<div class="stagebox" style="text-align:center"><div class="subword">Qaysi so'z aytildi?</div><button class="mic" style="background:linear-gradient(135deg,#06b6d4,#7c5cff);margin:16px" id="mP">🔊</button>
       <div class="opts">${[a,b].map(x=>`<button class="opt" data-w="${x}">${x}</button>`).join('')}</div><div id="mR" class="small mut" style="margin-top:10px"></div></div>`;
      const play=()=>speak(t,{rate:.85});$('#mP').onclick=play;setTimeout(play,250);
      $$('#gBody .opt').forEach(bt=>bt.onclick=()=>{const g=bt.dataset.w===t;$$('#gBody .opt').forEach(o=>{o.disabled=true;if(o.dataset.w===t)o.classList.add('ok')});if(g){ok++;score+=10;sfx.ok()}else{bt.classList.add('no');sfx.bad()}
        $('#mR').innerHTML=`💡 ${tip}<div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost sm" onclick="speak('${a}',{rate:.8})">🔊 ${a}</button><button class="btn ghost sm" onclick="speak('${b}',{rate:.8})">🔊 ${b}</button><button class="btn sm" id="mN">Keyingisi →</button></div>`;$('#mN').onclick=()=>{i++;next()}})}
    else{$('#gBody').innerHTML=`<div class="stagebox" style="text-align:center"><div class="subword">Endi o'zingiz ayting. Telefon <b>${t}</b> deb eshitishi kerak (${t===a?b:a} emas!)</div><div class="bigword">${t}</div><div class="mut">${tip}</div>
       <div class="pron-act"><button class="ibtn" style="width:56px;height:56px;font-size:24px" id="sL">🔊</button><button class="mic" id="sM">🎤</button><button class="btn ghost" id="sS">⏭</button></div><div class="pres" id="sR"></div></div>`;
      $('#sL').onclick=()=>speak(t,{rate:.8});$('#sS').onclick=()=>{i++;next()};const mic=$('#sM');
      mic.onclick=async()=>{if(mic.classList.contains('rec')){stopListen();return}mic.classList.add('rec');let al;try{al=await listen()}catch(e){mic.classList.remove('rec');return toast(MICERR[e]||e)}mic.classList.remove('rec');
        const heard=al.map(x=>norm(x.t)),o=t===a?b:a,good=heard.slice(0,2).some(h=>h.split(' ').includes(t))&&!norm(al[0]?.t||'').split(' ').includes(o);
        $('#sR').innerHTML=`<div class="fred" style="font-size:22px;color:${good?'#4ade80':'#fb7185'}">${good?"✅ Aniq! Farqi eshitildi":`❌ “${esc(al[0]?.t||'—')}” deb eshitildi`}</div>`;if(good){ok++;score+=15;sfx.ok();setTimeout(()=>{i++;next()},1300)}else sfx.bad()}}};next()}

/* =========================================================
   9) DO'ST BILAN BELLASHUV — havola orqali, server kerak emas
   ========================================================= */
async function duelCreate(){const ws=pick(10);if(!ws)return;const seed=Math.floor(Math.random()*1e9);duelPlay({seed,w:ws.map(w=>[w.en,w.uz]),from:S.profile.name},null)}
function duelPlay(d,rival){const r=rng(d.seed),W=d.w.map(([en,uz])=>({en,uz}));const Q=W.map(w=>({w,opts:sshuffle([w.uz,...sshuffle(W.filter(x=>x!==w),r).slice(0,3).map(x=>x.uz)],r)}));
  let i=0,ok=0;const T0=Date.now();G.open("⚔️ Do'st bilan bellashuv");
  const next=()=>{if(i>=Q.length)return done();const {w,opts}=Q[i];G.hud(`<span class="chip">${i+1}/${Q.length}</span><span class="chip">✅ ${ok}</span>${rival?`<span class="chip">🆚 ${esc(rival.n)}: ${rival.s}/10</span>`:''}`);
    $('#gBody').innerHTML=`<div class="stagebox" style="text-align:center"><div class="subword">Tez va to'g'ri javob bering — vaqt hisoblanmoqda ⏱</div><div class="bigword">${esc(w.en)}</div><div class="opts">${opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div></div>`;
    speak(w.en);$$('#gBody .opt').forEach(b=>b.onclick=()=>{const g=b.textContent===w.uz;$$('#gBody .opt').forEach(o=>{o.disabled=true;if(o.textContent===w.uz)o.classList.add('ok')});if(g){ok++;sfx.ok()}else{b.classList.add('no');sfx.bad()}i++;setTimeout(next,600)})};
  const done=async()=>{const t=Math.round((Date.now()-T0)/1000);addXP(ok*3);save();const me={n:S.profile.name,s:ok,t};
    let verdict='';if(rival){const iWin=ok>rival.s||(ok===rival.s&&t<rival.t);verdict=iWin?'🏆 Siz yutdingiz!':ok===rival.s&&t===rival.t?'🤝 Durang!':`😅 ${esc(rival.n)} yutdi`;if(iWin){confetti();sfx.win()}}
    const url=SITE+'#duel='+await packData({...d,from:S.profile.name,r:me,prev:rival||null});
    $('#gBody').innerHTML=`<div class="endbox"><div class="trophy">⚔️</div><h2 class="fred">${rival?verdict:'Natijangiz tayyor!'}</h2>
     <div class="duelbox" style="margin:14px 0"><div class="glass" style="padding:12px"><b>${esc(me.n)}</b><div class="fred" style="font-size:30px">${ok}/10</div><small class="mut">${t} soniya</small></div><div class="vs">VS</div>
      <div class="glass" style="padding:12px"><b>${rival?esc(rival.n):"Do'stingiz"}</b><div class="fred" style="font-size:30px">${rival?rival.s+'/10':'?'}</div><small class="mut">${rival?rival.t+' soniya':'kutilmoqda'}</small></div></div>
     <p class="mut">${rival?"Natijani do'stingizga yuboring yoki qayta bellashing":"Havolani do'stingizga yuboring — u xuddi shu 10 ta savolga javob beradi va natijalar solishtiriladi."}</p>
     <div class="row" style="justify-content:center"><button class="btn pk" id="dS">📤 Do'stga yuborish</button><button class="btn ghost" onclick="G.close()">🏠 Chiqish</button></div></div>`;
    $('#dS').onclick=()=>shareLink(url,"So'z Galaktikasi — bellashuv",rival?`⚔️ Bellashuv natijasi: ${me.n} ${ok}/10 (${t}s) vs ${rival.n} ${rival.s}/10 (${rival.t}s). Qayta o'ynaymizmi?`:`⚔️ ${me.n} seni ingliz so'zlari bellashuviga chaqirdi! Natijam: ${ok}/10, ${t} soniya. Meni yeng-chi:`)};next()}
async function duelOpen(d){if(d.r&&d.prev&&d.prev.n===S.profile.name){const iWin=d.prev.s>d.r.s||(d.prev.s===d.r.s&&d.prev.t<d.r.t);
    await ask(iWin?'🏆':'⚔️','Bellashuv natijasi',`<b>${esc(d.r.n)}</b>: ${d.r.s}/10 (${d.r.t}s)<br><b>Siz</b>: ${d.prev.s}/10 (${d.prev.t}s)<br><br>${iWin?'🏆 Siz yutdingiz!':`${esc(d.r.n)} yutdi!`}`,[['OK','gr']]);return}
  const c=await ask('⚔️',"Sizni bellashuvga chaqirishdi!",`<b>${esc(d.r?.n||d.from)}</b> 10 ta ingliz so'zida ${d.r?`<b>${d.r.s}/10</b> natija ko'rsatdi (${d.r.t} soniya)`:'bellashmoqchi'}.<br>Uni yeng oladimi?`,[["⚔️ Bellashish",'gr'],['Keyinroq','ghost']]);
  if(c===0)duelPlay(d,d.r||null)}

/* =========================================================
   10) HAFTALIK LIGA — virtual raqiblar bilan
   ========================================================= */
const TIERS=[['🥉','Bronza','#cd7f32'],['🥈','Kumush','#c0c0c0'],['🥇','Oltin','#fbbf24'],['💎','Sapfir','#38bdf8'],['👑','Olmos','#a78bfa']];
const BOTN=['Aziza','Jasur','Malika','Sardor','Dilnoza','Bekzod','Madina','Otabek','Nilufar','Javohir','Shahzoda','Doston','Sevara','Akmal','Zarina','Sherzod','Kamola','Ulug\'bek','Feruza','Temur','Lola','Islom','Gulnoza','Bobur'];
const weekStart=(t=Date.now())=>{const d=new Date(t);d.setHours(0,0,0,0);const k=(d.getDay()+6)%7;return d.getTime()-k*DAY};
const weekXP=ws=>{let s=0;for(let k=0;k<7;k++){const d=S.days[dkey(new Date(ws+k*DAY))];if(d)s+=d.xp}return s};
function leagueTable(ws=weekStart(),tier=S.league?.tier||0,now=Date.now()){const r=rng(hash('L'+ws+tier)),names=sshuffle(BOTN,r).slice(0,14);const f=Math.min(1,Math.max(0,(now-ws)/(7*DAY)));
  const bots=names.map((n,k)=>{const tgt=Math.round((60+r()*260)*(1+tier*.45)*(k<2?1.5:1));const speed=.6+r()*.8;const p=Math.min(1,Math.pow(f,speed));return{n,xp:Math.round(tgt*p),bot:1,av:['🧑‍🚀','👩‍🎓','🧑‍💻','👨‍🎤','👩‍🔬','🦸','🧕','🧔'][k%8]}});
  const me={n:S.profile.name,xp:weekXP(ws),me:1,av:'🦊'};return [...bots,me].sort((a,b)=>b.xp-a.xp)}
function leagueTick(){const ws=weekStart();if(!S.league){S.league={week:ws,tier:0};save();return}if(S.league.week===ws)return;
  const prev=S.league.week,T=leagueTable(prev,S.league.tier,prev+7*DAY-1),rank=T.findIndex(x=>x.me)+1;let t=S.league.tier;
  if(rank<=5&&weekXP(prev)>0&&t<TIERS.length-1){t++;notify('⬆️',`${TIERS[t][0]} ${TIERS[t][1]} ligasiga ko'tarildingiz!`,`O'tgan hafta ${rank}-o'rin. Tabriklaymiz!`);S.profile.coins+=20}
  else if(rank>T.length-5&&t>0){t--;notify('⬇️',`${TIERS[t][1]} ligasiga tushdingiz`,`O'tgan hafta ${rank}-o'rin. Bu hafta qaytib chiqing!`)}
  else notify('🏁',`Hafta yakuni: ${rank}-o'rin`,`${TIERS[t][0]} ${TIERS[t][1]} ligasida qoldingiz.`);S.league={week:ws,tier:t};save()}
VIEWS.league=()=>{leagueTick();const t=S.league.tier,T=leagueTable(),me=T.findIndex(x=>x.me),left=Math.ceil((weekStart()+7*DAY-Date.now())/DAY);
  return `<section class="glass sec" style="text-align:center;background:linear-gradient(160deg,${TIERS[t][2]}44,transparent)"><div style="font-size:64px">${TIERS[t][0]}</div><h2 class="fred">${TIERS[t][1]} ligasi</h2>
   <div class="mut">Haftaning oxirigacha <b style="color:#fff">${left} kun</b> · Siz <b style="color:#fff">${me+1}-o'rindasiz</b> · ${T[me].xp} XP</div>
   <div class="row" style="justify-content:center;gap:4px;margin-top:10px">${TIERS.map((x,k)=>`<span style="font-size:26px;opacity:${k===t?1:.35}">${x[0]}</span>`).join('')}</div>
   <p class="mut small">🟢 Eng yaxshi 5 tasi keyingi ligaga ko'tariladi · 🔴 oxirgi 5 tasi tushadi. Raqiblar virtual o'quvchilar.</p></section>
  <section class="glass sec">${T.map((x,k)=>`<div class="league-row ${x.me?'me':''} ${k<5?'up':k>=T.length-5?'down':''}"><span class="rk">${k<3?['🥇','🥈','🥉'][k]:k+1}</span><span style="font-size:22px">${x.av}</span><b style="flex:1">${esc(x.n)}${x.me?' (siz)':''}</b><span class="fred">${x.xp} XP</span></div>`).join('')}</section>
  <section class="glass sec row" style="justify-content:center"><button class="btn" onclick="go('games')">🎮 XP yig'ish</button><button class="btn ghost" onclick="go('home')">🏠 Asosiy</button></section>`};

/* =========================================================
   11) GALAKTIKA XARITASI — har bir so'z yulduz
   ========================================================= */
let gxRAF=0;
VIEWS.galaxy=()=>{const W=S.words,c=[0,1,2,3,4].map(k=>W.filter(w=>stageOf(w)===k).length);
  return `<section class="glass sec"><h3>🌌 Mening galaktikam</h3><p class="mut small" style="margin-top:-6px">Har bir so'z — yulduz. Qancha yaxshi yodlasangiz, shuncha yorqin porlaydi. Markazdagi sayyoralar — darajalar (A1–C2). Yulduzni bosing.</p>
   <div style="position:relative"><canvas id="galaxy"></canvas><div class="gx-tip" id="gxT"></div></div>
   <div class="row small" style="justify-content:center;gap:12px;margin-top:10px">${STAGES.map((s,k)=>`<span><span style="color:${GXC[k]}">●</span> ${s}: <b>${c[k]}</b></span>`).join('')}</div></section>`};
const GXC=['#6b7280','#60a5fa','#a78bfa','#fbbf24','#fde68a'];
AFTER.galaxy=()=>{const cv=$('#galaxy');if(!cv)return;const ctx=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);let Wd,Hd;
  const rs=()=>{Wd=cv.clientWidth;Hd=cv.clientHeight;cv.width=Wd*dpr;cv.height=Hd*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};rs();
  const stars=S.words.map(w=>{const h=hash(w.id),arm=h%3,t=((h>>3)%1000)/1000,R=.12+t*.85,ang=arm*2.094+t*4.2+(((h>>13)%100)/100-.5)*.5;return{w,st:stageOf(w),R,ang,ph:(h%628)/100,sz:2+stageOf(w)*1.1}});
  const bg=Array.from({length:160},(_,k)=>({x:(hash('b'+k)%1000)/1000,y:(hash('c'+k)%1000)/1000,a:(hash('d'+k)%100)/100}));let rot=0,hover=null,drag=null;
  const pos=s=>{const cx=Wd/2,cy=Hd/2,M=Math.min(Wd,Hd)*.48,a=s.ang+rot;const fy=Hd>Wd?Math.min(1.25,Hd/Wd*.8):.62;return[cx+Math.cos(a)*s.R*M,cy+Math.sin(a)*s.R*M*fy]};
  const frame=tm=>{if(!document.body.contains(cv))return cancelAnimationFrame(gxRAF);ctx.clearRect(0,0,Wd,Hd);
    bg.forEach(b=>{ctx.fillStyle=`rgba(255,255,255,${.15+.25*Math.abs(Math.sin(tm/1500+b.a*9))})`;ctx.fillRect(b.x*Wd,b.y*Hd,1.2,1.2)});
    const g=ctx.createRadialGradient(Wd/2,Hd/2,0,Wd/2,Hd/2,Math.min(Wd,Hd)*.2);g.addColorStop(0,'rgba(251,191,36,.55)');g.addColorStop(.4,'rgba(236,72,153,.18)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,Wd,Hd);
    LEVELS.forEach((l,k)=>{const n=S.words.filter(w=>w.level===l).length,a=tm/(4000+k*1500)+k,r=Math.min(Wd,Hd)*(.05+k*.022);const x=Wd/2+Math.cos(a)*r,y=Hd/2+Math.sin(a)*r*.62,sz=3+Math.min(7,Math.sqrt(n));
      ctx.beginPath();ctx.arc(x,y,sz,0,7);ctx.fillStyle=LV[l].c;ctx.shadowColor=LV[l].c;ctx.shadowBlur=12;ctx.fill();ctx.shadowBlur=0;if(n){ctx.fillStyle='#fff';ctx.font='700 9px Nunito';ctx.fillText(l,x+sz+2,y+3)}});
    stars.forEach(s=>{const [x,y]=pos(s);s.x=x;s.y=y;const tw=.6+.4*Math.sin(tm/700+s.ph);ctx.beginPath();ctx.arc(x,y,s.sz*(s===hover?1.8:1),0,7);ctx.fillStyle=GXC[s.st];ctx.globalAlpha=s.st?tw:.5;
      if(s.st>=3){ctx.shadowColor=GXC[s.st];ctx.shadowBlur=10*tw}ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=1});
    if(!drag)rot+=.0006;gxRAF=requestAnimationFrame(frame)};cancelAnimationFrame(gxRAF);gxRAF=requestAnimationFrame(frame);
  const near=e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let best=null,bd=22*22;stars.forEach(s=>{const d=(s.x-x)**2+(s.y-y)**2;if(d<bd){bd=d;best=s}});return{best,x,y}};
  cv.onpointerdown=e=>{drag={x:e.clientX,r:rot,moved:false}};cv.onpointermove=e=>{if(drag){const dx=e.clientX-drag.x;if(Math.abs(dx)>4)drag.moved=true;rot=drag.r+dx/150;return}const {best,x,y}=near(e);hover=best;tip(best,x,y)};
  cv.onpointerup=e=>{const m=drag&&drag.moved;drag=null;if(m)return;const {best,x,y}=near(e);hover=best;tip(best,x,y);if(best)sayW(best.w)};
  const tip=(s,x,y)=>{const T=$('#gxT');if(!s){T.style.display='none';return}T.style.display='block';T.style.left=Math.min(x+12,Wd-160)+'px';T.style.top=(y+12)+'px';
    T.innerHTML=`<b>${esc(s.w.en)}</b> ${lvlTag(s.w.level)}<br>${esc(s.w.uz||'')}<br><span style="color:${GXC[s.st]}">● ${STAGES[s.st]}</span>`}};

/* =========================================================
   Ulash: o'yinlar ro'yxati, asosiy sahifa, so'zlar, sozlamalar, havolalar
   ========================================================= */
Object.assign(GAMES,{
 chat:{e:'🤖',n:'AI suhbatdosh',d:'Kafe, aeroport, tanishuv — jonli suhbat',c:'#8b5cf6',voice:1,run:()=>chatMenu()},
 sentence:{e:'✍️',n:"So'z bilan gap tuz",d:'AI va grammatika tekshiruvi bilan',c:'#10b981',run:()=>gSentence()},
 story:{e:'📖',n:'Hikoya',d:"So'zlaringizdan AI hikoya yozadi",c:'#f59e0b',run:()=>gStory()},
 order:{e:'🧱',n:"Gap yig'ish",d:"Aralash so'zlardan gap tuzing",c:'#06b6d4',run:()=>gOrder()},
 dict:{e:'📝',n:'Diktant',d:'Eshitgan gapingizni yozing',c:'#6366f1',run:()=>gDictation()},
 boss:{e:'⚔️',n:'Boss jangi',d:"Eng qiyin so'zlaringizni yenging",c:'#e11d48',run:()=>gBoss()},
 minimal:{e:'👂',n:'Minimal juftlar',d:'ship/sheep, think/sink farqi',c:'#0d9488',voice:1,run:()=>gMinimal()},
 duel:{e:'🤺',n:"Do'st bilan bellashuv",d:"Havola yuboring — kim tezroq?",c:'#db2777',run:()=>duelCreate()}});
/* dueWords va pick fokus to'plamga moslashadi (index.html da pool0 orqali) */
const _home=VIEWS.home;VIEWS.home=()=>{leagueTick();backupReminder();const t=S.league?.tier||0,T=leagueTable(),rk=T.findIndex(x=>x.me)+1;
  const fx=S.focusUnit?`<section class="glass sec row" style="justify-content:space-between;background:linear-gradient(135deg,rgba(74,222,128,.18),rgba(34,211,238,.15))"><div>🎯 Mashqlar faqat <b>«${esc(S.focusUnit)}»</b> to'plamidan</div><button class="btn ghost sm" onclick="setFocus(S.focusUnit)">🌍 Hammasi</button></section>`:'';
  const pro=`<section class="glass sec"><h3>🚀 Pro mashg'ulotlar</h3><div class="grid g3">${['chat','story','boss','sentence'].map(gCard).join('')}</div></section>
   <section class="grid" style="grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px"><div class="glass sec feature" style="margin:0" onclick="go('league')"><div class="fi">${TIERS[t][0]}</div><div><b>${TIERS[t][1]} ligasi</b><div class="mut small">${rk}-o'rin · ${T[rk-1].xp} XP</div></div></div>
    <div class="glass sec feature" style="margin:0" onclick="go('galaxy')"><div class="fi">🌌</div><div><b>Galaktika xaritasi</b><div class="mut small">${S.words.length} ta yulduz</div></div></div></section>`;
  const h=_home();const k=h.indexOf('<section class="glass sec"><h3>🎮 Tezkor');return k>0?fx+h.slice(0,k)+pro+h.slice(k):fx+h+pro};
const _words=VIEWS.words;VIEWS.words=()=>{const h=_words();return h.replace('<input id="wq"',unitBar()+'<input id="wq"')};
const _notif=VIEWS.notif;VIEWS.notif=()=>{const h=_notif();const k=h.indexOf('<section class="glass sec"><h3>📲');return k>0?h.slice(0,k)+backupHTML()+h.slice(k):h+backupHTML()};
const _speak=VIEWS.speak;VIEWS.speak=()=>`<section class="glass sec feature" onclick="chatMenu()" style="background:linear-gradient(135deg,rgba(139,92,246,.35),rgba(34,211,238,.2))"><div class="fi">🤖</div><div><b style="font-size:18px">AI suhbatdosh</b><div class="mut small">Kafe, aeroport, do'kon, ish suhbati… Personaj bilan jonli gaplashing — xatolaringiz o'zbekcha tushuntiriladi.</div></div></section>`+_speak();
async function handleHash(){const h=location.hash;if(!h||h.length<8)return;try{if(h.startsWith('#list=')){const d=await unpackData(h.slice(6));history.replaceState(null,'',location.pathname);importList(d)}
  else if(h.startsWith('#duel=')){const d=await unpackData(h.slice(6));history.replaceState(null,'',location.pathname);duelOpen(d)}}catch(e){toast("❌ Havola buzilgan yoki to'liq nusxalanmagan")}}
addEventListener('hashchange',handleHash);
setTimeout(()=>{leagueTick();if(typeof cur!=='undefined'&&(cur==='home'||!cur))go(cur||'home');handleHash()},50);

/* =========================================================
   12) AI TUZATISH — har qanday format, xira yoki qo'lda yozilgan rasm matnini tozalash
   Rasmning o'zi emas, faqat o'qilgan matn AI ga yuboriladi.
   ========================================================= */
const OCR_RULES=`You fix OCR output of a photo of an English vocabulary list (printed or HANDWRITTEN, possibly blurry). Translations are in Uzbek (Latin script: o', g', sh, ch, q, x) and sometimes Russian (Cyrillic).
Rules: fix OCR letter mistakes in English words and translations (e.g. 0->o, rn->m, l->i, broken apostrophes), remove stray symbols, numbering and junk. Fix every misspelled Uzbek word to correct Uzbek Latin spelling using the meaning of the English word (e.g. qobilivat->qobiliyat, ogbat->oqibat, boqsqiich->bosqich, gaishqibozbo'lmoq->ga ishqiboz bo'lmoq, o'z1->o'zi). Remove meaningless junk fragments (like 'eet', 'iy', 'wy ii'). If the English cell is junk but the translation is clear, write the English word that matches the translation. If a translation is missing or unreadable, write the correct Uzbek translation of the English word. Do not add extra meanings. Part of speech: noun, verb, adj, adv, phrase or empty. Put Russian translation in "ru", Uzbek in "uz".
VERIFY MEANING: for every row check that the Uzbek (and Russian) translation really is a correct meaning of the English word/phrase — OCR may shift translations between rows, and the source itself may contain a mistake. If a translation is wrong or belongs to another row, replace it with the correct one and put a very short Uzbek (Latin) explanation in "note" (e.g. "tarjima boshqa qatordan kelgan", "noto'g'ri tarjima edi: ..."). Keep a translation that is a correct meaning even if it is not the most common one; then "note" is "".`;
async function aiPolish(r,onStage){if(!navigator.onLine)return r;const C=r.cands||[];
  const needAll=r.mode==='lines'||C.length<3;
  onStage&&onStage("🤖 AI imlo va tarjimalarni tekshirmoqda...",.97);
  if(!needAll){const rows=C.map((c,i)=>`${i+1}. ${c.en} | ${c.pos||''} | ${c.uz||''} | ${c.ru||''}`).join('\n');
    const j=await aiJSON([{role:'system',content:OCR_RULES+`\nYou get ${C.length} numbered rows "en | pos | uz | ru". Return EXACTLY ${C.length} items in the same order as JSON {"items":[{"en":"","pos":"","uz":"","ru":"","note":""}]}.`},{role:'user',content:rows}],{temp:.1,ms:80000});
    const it=j&&Array.isArray(j.items)?j.items:null;if(!it||it.length!==C.length)return r;
    const out=C.map((c,i)=>{const x=it[i]||{};const en=norm(x.en||'');if(!en||en.split(' ').length>8)return c;
      const ch=en!==c.en||String(x.uz||'')!==c.uz;return{...c,en,pos:x.pos||c.pos,uz:String(x.uz||c.uz).toLowerCase().trim(),ru:String(x.ru||c.ru||'').toLowerCase().trim(),conf:ch&&c.conf<80?Math.max(c.conf,72):c.conf,ai:true,aiNote:String(x.note||'').trim().slice(0,90)}});
    return{...r,cands:out,ai:true}}
  const raw=String(r.raw||C.map(c=>c.en+' - '+c.uz).join('\n')).slice(0,6000);if(raw.replace(/\W/g,'').length<6)return r;
  const j=await aiJSON([{role:'system',content:OCR_RULES+`\nThe layout is unknown (table, list, "word - translation", two columns, arrows, etc). Extract every English word/phrase with its translation. Return JSON {"title":"unit or lesson title if present else empty","items":[{"en":"","pos":"","uz":"","ru":""}]}.`},{role:'user',content:raw}],{temp:.1,ms:45000});
  const it=j&&Array.isArray(j.items)?j.items:null;if(!it||!it.length)return r;const seen=new Set();
  const out=it.map(x=>({en:norm(x.en||''),pos:x.pos||'',uz:String(x.uz||'').toLowerCase().trim(),ru:String(x.ru||'').toLowerCase().trim(),conf:75,ai:true})).filter(c=>c.en&&c.en.split(' ').length<=8&&!seen.has(c.en)&&seen.add(c.en));
  return out.length>=C.length*.7?{...r,cands:out,ai:true,title:r.title||j.title||''}:r}
const _ocrFile=ocrFile;ocrFile=async(f,st)=>aiPolish(await _ocrFile(f,st),st);
