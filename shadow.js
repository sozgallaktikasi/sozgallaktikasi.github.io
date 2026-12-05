/* So'z Galaktikasi — 🎧 Soya mashqi (Shadowing) PRO
   Bosqichlar: 👂 Tinglash → 🧩 Bo'laklab takrorlash → 🎯 To'liq gap → ⚡ Tezlikda
   Har bir so'z bo'yicha baho, nutq tezligi, urg'u/qo'shib aytish belgilari, o'z ovozini namunaga solishtirish. */
(()=>{const st=document.createElement('style');st.textContent=`
.sh-intro{background:linear-gradient(135deg,rgba(217,70,239,.16),rgba(34,211,238,.1));border:1px solid rgba(217,70,239,.35);border-radius:16px;padding:12px 14px;font-size:14px;margin-bottom:12px}
.sh-how{margin-top:6px;font-weight:800;font-size:13px;color:#e9d5ff}
.sh-row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 12px}
.sh-tg{display:flex;gap:8px;align-items:center;font-size:14px;margin:6px 0;cursor:pointer}.sh-tg input{width:18px;height:18px;accent-color:#d946ef}
.sh-steps{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}
.sh-steps button{padding:6px 11px;border-radius:999px;background:var(--card2);border:1px solid var(--line);font-weight:700;font-size:13px;color:var(--mut)}
.sh-steps button.on{background:linear-gradient(135deg,#d946ef,#7c5cff);color:#fff;border-color:transparent}.sh-steps button.dn{border-color:#4ade80;color:#4ade80}.sh-steps button.on.dn{color:#fff}
.sh-sent{font-size:clamp(21px,4.8vw,31px);line-height:1.75;text-align:center;margin:12px 0 6px;word-break:break-word}
.sh-sent .ct{font-weight:800}.sh-sent .fn{font-weight:500;opacity:.6;font-size:.88em}
.sh-sent .ck{border-radius:10px;padding:2px 5px;transition:background .25s,box-shadow .25s}
.sh-sent .ck.on{background:rgba(139,92,246,.3);box-shadow:0 0 0 2px rgba(167,139,250,.55)}
.sh-sent .lk{color:#22d3ee;font-weight:400;opacity:.9}.sh-sent .sep{color:var(--mut);opacity:.45;margin:0 3px;font-weight:400}
.sh-sent .w-ok{color:#4ade80;opacity:1}.sh-sent .w-near{color:#fbbf24;opacity:1}.sh-sent .w-miss{color:#fb7185;opacity:1;text-decoration:underline wavy #fb718599;text-underline-offset:5px}
.sh-uz{text-align:center;color:var(--mut);font-size:14px;margin-bottom:6px}.sh-uz.hid{filter:blur(6px);cursor:pointer;user-select:none}
.sh-live{min-height:26px;text-align:center;color:#c4b5fd;font-style:italic;margin-top:6px}
.sh-meter{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.sh-meter div{background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:8px 4px;text-align:center}
.sh-meter b{font-family:Fredoka;font-size:26px;display:block;line-height:1.1}.sh-meter small{color:var(--mut);font-size:11px}
.sh-acts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}
.sh-weak{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:8px}
.sh-tipl{margin:0;padding-left:18px}.sh-tipl li{margin:3px 0}
`;document.head.appendChild(st)})();

const SH_LV={A2:["Boshlang'ich","Qisqa kundalik gaplar"],B1:["O'rta","Bog'langan, tabiiy gaplar"],B2:["Yuqori","Murakkab tuzilma va iboralar"],C1:["Ilg'or","Akademik, nozik nutq"]};
const SH_BANK={
A2:[["I usually get up at seven o'clock.","Odatda soat yettida turaman."],["Could you open the window, please?","Derazani ochib yubora olasizmi?"],
 ["We're going to the cinema tonight.","Bugun kechqurun kinoga boramiz."],["What do you want to eat for lunch?","Tushlikka nima yemoqchisan?"],
 ["My sister lives in a small town near the sea.","Opam dengiz yaqinidagi kichik shaharchada yashaydi."],["I don't know where my keys are.","Kalitlarim qayerdaligini bilmayman."],
 ["It's a bit cold outside today.","Bugun tashqari biroz sovuq."],["Can I have a glass of water, please?","Bir stakan suv bersangiz bo'ladimi?"],
 ["Let's meet in front of the school at five.","Soat beshda maktab oldida uchrashamiz."],["He's been learning English for a year.","U bir yildan beri ingliz tilini o'rganyapti."],
 ["Sorry, I didn't catch that. Could you say it again?","Kechirasiz, tushunmay qoldim. Yana bir bor aytasizmi?"],["How long does it take to get there?","U yerga borish qancha vaqt oladi?"],
 ["I'm really tired, so I'm going to bed early.","Juda charchadim, shuning uchun erta yotaman."],["What time does the next bus leave?","Keyingi avtobus soat nechada jo'naydi?"]],
B1:[["I was going to call you, but my phone ran out of battery.","Senga qo'ng'iroq qilmoqchi edim, lekin telefonimning quvvati tugab qoldi."],
 ["If it doesn't rain tomorrow, we'll have a picnic by the river.","Ertaga yomg'ir yog'masa, daryo bo'yida piknik qilamiz."],
 ["I've never been abroad, but I'd love to visit London one day.","Hech qachon chet elda bo'lmaganman, lekin bir kun Londonga borishni juda xohlardim."],
 ["Do you mind if I sit here for a moment?","Bir oz shu yerda o'tirsam maylimi?"],["She said she'd be here at six, but she still hasn't arrived.","U oltida kelaman degandi, lekin hali ham yetib kelmadi."],
 ["What I like most about my job is meeting new people.","Ishimda eng yoqadigani — yangi odamlar bilan tanishish."],["We should have left earlier to avoid the traffic.","Tirbandlikka tushmaslik uchun ertaroq chiqishimiz kerak edi."],
 ["It took me ages to find a place to park.","Mashina qo'yishga joy topgunimcha ancha vaqt ketdi."],["I'm not really into sports, but I enjoy watching football with my friends.","Sportga unchalik qiziqmayman, lekin do'stlarim bilan futbol ko'rishni yoqtiraman."],
 ["Could you tell me how to get to the nearest bank?","Eng yaqin bankka qanday borishni aytib bera olasizmi?"],["As soon as I got home, I made myself a cup of tea.","Uyga kelishim bilan o'zimga bir piyola choy damladim."],
 ["I'm looking forward to seeing you at the weekend.","Dam olish kunlari ko'rishishni intiqlik bilan kutyapman."],["If I were you, I'd talk to the teacher about it.","Sening o'rningda bo'lsam, bu haqda o'qituvchi bilan gaplashardim."],
 ["I've been meaning to ask you something for a while.","Ancha vaqtdan beri sendan bir narsa so'ramoqchi edim."]],
B2:[["To be honest, I'm not entirely convinced that it's the right decision.","Rostini aytsam, bu to'g'ri qaror ekaniga to'liq ishonchim yo'q."],
 ["Had I known about the meeting, I would have prepared a presentation.","Uchrashuv haqida bilganimda, taqdimot tayyorlagan bo'lardim."],
 ["The more you practise speaking, the more confident you'll become.","Qancha ko'p gapirishni mashq qilsangiz, shuncha o'zingizga ishonchingiz ortadi."],
 ["It's not that I don't want to help, it's just that I'm snowed under at the moment.","Yordam bergim kelmayotgani emas, shunchaki hozir ishim boshimdan oshib yotibdi."],
 ["Despite the heavy rain, thousands of fans turned up for the concert.","Kuchli yomg'irga qaramay, minglab muxlislar konsertga kelishdi."],
 ["I'd rather we discussed this face to face than over the phone.","Buni telefonda emas, yuzma-yuz muhokama qilganimiz ma'qul."],
 ["She's been working there for years, so she knows the place inside out.","U yerda yillardan beri ishlaydi, shuning uchun joyni besh qo'ldek biladi."],
 ["Whether we like it or not, technology is changing the way we learn.","Xohlaymizmi-yo'qmi, texnologiya o'rganish usulimizni o'zgartirmoqda."],
 ["I can't help thinking that we've overlooked something important.","Muhim bir narsani e'tibordan chetda qoldirdik, degan fikrdan qutula olmayapman."],
 ["By the time we arrived at the station, the train had already left.","Biz vokzalga yetib kelganimizda, poyezd allaqachon jo'nab ketgan edi."],
 ["If you ask me, public transport should be free for students.","Mendan so'rasangiz, talabalar uchun jamoat transporti bepul bo'lishi kerak."],
 ["It's worth bearing in mind that first impressions really do matter.","Birinchi taassurot haqiqatan ham muhim ekanini yodda tutish kerak."],
 ["I'm supposed to be studying for my exams, but I keep getting distracted.","Imtihonlarga tayyorlanishim kerak, lekin diqqatim tez-tez chalg'iyapti."],
 ["Looking back, I think moving to a new city was the best thing I've ever done.","Orqaga nazar tashlasam, yangi shaharga ko'chish hayotimdagi eng to'g'ri ish bo'lgan."]],
C1:[["Not only did the project run over budget, but it also failed to meet its main objectives.","Loyiha nafaqat byudjetdan oshib ketdi, balki asosiy maqsadlariga ham erisha olmadi."],
 ["It goes without saying that a good education opens doors that would otherwise remain closed.","Yaxshi ta'lim aks holda yopiq qoladigan eshiklarni ochishi o'z-o'zidan ravshan."],
 ["Little did they realise how much their decision would affect the local community.","Qarorlari mahalliy jamoaga qanchalik ta'sir qilishini ular xayollariga ham keltirmagan edi."],
 ["While there's a certain appeal to living in a big city, the cost of living can be prohibitive.","Katta shaharda yashashning o'z jozibasi bor, lekin turmush qimmatligi juda og'ir bo'lishi mumkin."],
 ["I'm inclined to agree, although I'd argue that the issue is far more nuanced than it seems.","Qo'shilishga moyilman, garchi masala ko'rinishidan ancha murakkabroq deb hisoblasam ham."],
 ["Were it not for her persistence, the charity would never have got off the ground.","Uning qat'iyati bo'lmaganida, xayriya tashkiloti hech qachon ish boshlamagan bo'lardi."],
 ["There's a growing body of evidence to suggest that sleep plays a crucial role in memory.","Uyqu xotirada hal qiluvchi rol o'ynashini ko'rsatuvchi dalillar tobora ko'paymoqda."],
 ["What struck me most was how quickly people adapted to the new circumstances.","Meni eng hayratga solgani — odamlarning yangi sharoitga qanchalik tez moslashgani bo'ldi."],
 ["Far from solving the problem, the new policy has only made matters worse.","Yangi siyosat muammoni hal qilish o'rniga, vaziyatni yanada yomonlashtirdi."],
 ["On the face of it, the plan seems flawless, but the devil is in the details.","Bir qarashda reja benuqson ko'rinadi, lekin gap mayda tafsilotlarda."],
 ["Having weighed up the pros and cons, I've decided to turn down the offer.","Yaxshi va yomon tomonlarini o'lchab ko'rib, taklifni rad etishga qaror qildim."],
 ["It remains to be seen whether these measures will have any lasting impact.","Bu choralar uzoq muddatli ta'sir ko'rsatadimi-yo'qmi, buni vaqt ko'rsatadi."],
 ["Granted, the results were impressive, but they came at a considerable cost to the environment.","To'g'ri, natijalar ta'sirli bo'ldi, ammo buning uchun tabiat katta bahosini to'ladi."],
 ["The extent to which social media shapes our opinions is often underestimated.","Ijtimoiy tarmoqlar fikrlarimizni qay darajada shakllantirishi ko'pincha yetarlicha baholanmaydi."]]};

const SH_FN=new Set("a an the to of and or but for at in on from by with as is am are was were be been being have has had do does did can could will would shall should must may might i you he she it we they me him her us them my your his its our their this that than so if there just some any i'm it's we're you're they're he's she's i've i'd i'll you'll we'll".split(' '));
const SH_MOB=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
const SH_CS=[[/\bgoing to\b/i,'going to','gonna'],[/\bwant to\b/i,'want to','wanna'],[/\bgot to\b/i,'got to','gotta'],[/\bhave to\b/i,'have to','hafta'],
 [/\bdon'?t know\b/i,"don't know",'dunno'],[/\blet me\b/i,'let me','lemme'],[/\bgive me\b/i,'give me','gimme'],[/\bkind of\b/i,'kind of','kinda'],
 [/\ba lot of\b/i,'a lot of','a lotta'],[/\bout of\b/i,'out of','outta'],[/\bdid you\b/i,'did you','didja'],[/\bwould you\b/i,'would you','wouldja'],
 [/\bcould you\b/i,'could you','couldja'],[/\bwhat do you\b/i,'what do you','whaddaya'],[/\bdon'?t you\b/i,"don't you","don'cha"],
 [/\bshould have\b/i,'should have',"should've (shoulda)"],[/\bwould have\b/i,'would have',"would've (woulda)"],[/\bcould have\b/i,'could have',"could've (coulda)"],
 [/\bmust have\b/i,'must have',"must've"],[/\bmeet you\b/i,'meet you','meechu'],[/\bget you\b/i,'get you','gechu'],[/\bhave you\b/i,'have you','havya'],[/\bi am going\b/i,'I am going',"I'm gonna"]];
const shO=()=>{const d={lv:typeof chatLv==='function'?chatLv():'B1',src:'lv',n:8,spd:1,auto:true,rec:!SH_MOB,uz:true};S.settings.sh=Object.assign(d,S.settings.sh||{});return S.settings.sh};

/* ---- matn tahlili ---- */
const SH_NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
function shToks(s){s=String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/\b(\d+)\b/g,(m,d)=>SH_NUM[+d]||m).replace(/o'clock/g,'oclock');
  s=s.replace(/\bcan't\b/g,'can not').replace(/\bcannot\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not')
   .replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/'d\b/g,' would').replace(/\bi'm\b/g,'i am').replace(/\blet's\b/g,'let us')
   .replace(/\b(it|that|what|there|he|she|where|who|here|how|everything|nothing)'s\b/g,'$1 is')
   .replace(/\bgonna\b/g,'going to').replace(/\bwanna\b/g,'want to').replace(/\bgotta\b/g,'got to').replace(/\bdunno\b/g,"do not know").replace(/\bok\b/g,'okay');
  return s.replace(/[^a-z' ]/g,' ').split(/\s+/).map(w=>w.replace(/^'+|'+$/g,'').replace(/'s$/,'s')).filter(Boolean)}
function shSyl(w){w=String(w).toLowerCase().replace(/[^a-z]/g,'');if(!w)return 0;if(w.length<=3)return 1;w=w.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/,'').replace(/^y/,'');const m=w.match(/[aeiouy]{1,2}/g);return Math.max(1,m?m.length:1)}
const shSylS=s=>s.split(/\s+/).reduce((a,w)=>a+shSyl(w),0);
function shChunks(ws){let out=[],a=0;for(let i=0;i<ws.length;i++)if(/[,;:.!?—–]$/.test(ws[i])||i===ws.length-1){out.push([a,i+1]);a=i+1}
  const BR=/^(and|but|or|because|so|that|which|who|when|while|if|although|though|than|whether|to|in|on|at|with|for|about|from|before|after|until|since|as|where|despite|by|how|what)$/i;
  const NOB=new Set(['the','a','an','as','so','how','what','would','will','can','could','should','must','may','might','of','to','very','more','most','do','did','does','is','are','was','were','be','have','has','had','not','my','your','their','our','his','her','its','this','that','in','on','at','for','with','by','and','about','front','me']),cl=w=>w.toLowerCase().replace(/[^a-z']/g,'');
  const split=([a,b])=>{if(b-a<=6)return[[a,b]];const mid=(a+b)/2;let best=-1,bd=1e9;
    for(let i=a+3;i<=b-3;i++){if(!BR.test(cl(ws[i]))||NOB.has(cl(ws[i-1])))continue;const d=Math.abs(i-mid);if(d<bd){bd=d;best=i}}
    if(best<0){if(b-a<=8)return[[a,b]];for(let i=a+3;i<=b-3;i++){if(NOB.has(cl(ws[i-1])))continue;const d=Math.abs(i-mid);if(d<bd){bd=d;best=i}}}
    if(best<0)return[[a,b]];return[...split([a,best]),...split([best,b])]};
  out=out.flatMap(split);for(let i=0;i<out.length;i++)if(out[i][1]-out[i][0]<2&&out.length>1){if(i+1<out.length){out[i+1][0]=out[i][0]}else out[i-1][1]=out[i][1];out.splice(i,1);i--}return out}
function shTips(s,acc){const t=[];SH_CS.forEach(([re,a,b])=>{if(re.test(s)&&t.length<3)t.push(`<b>${esc(a)}</b> → tez nutqda <b style="color:#22d3ee">${esc(b)}</b> kabi qo'shilib aytiladi`)});
  if((acc==='us'||acc==='all'||!acc)&&VCH().acc!=='uk'){const m=s.match(/\b\w*[aeiou]tt?(?:er|y|le|ed|ing|o|a)\b/i);if(m&&!/^(it|at)$/i.test(m[0]))t.push(`Amerika aksentida unlilar orasidagi <b>t</b> yumshoq “d” kabi: <b>${esc(m[0])}</b>`)}
  const q=s.trim().endsWith('?');t.push(q?(/^(what|where|when|why|who|how|which|whose)\b/i.test(s.trim())?"Wh- savol: ohang oxirida <b>pasayadi ↘</b>":"Ha/yo'q savoli: ohang oxirida <b>ko'tariladi ↗</b>"):"Darak gap: ohang oxirida <b>pasayadi ↘</b>, oxirgi muhim so'zga urg'u bering");
  return t}
/* So'zma-so'z solishtirish (DP): to'g'ri / yaqin / tushib qolgan */
function shAlign(T,H){const n=T.length,m=H.length,M=(a,b)=>{if(a===b)return 1;const s=sim(a,b);if(s>=.84)return 1;if(s>=.6||(a.length>=4&&sndx(a)===sndx(b)))return .6;return 0};
  const D=Array.from({length:n+1},()=>new Float64Array(m+1));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--){const v=M(T[i],H[j]);D[i][j]=Math.max(D[i+1][j],D[i][j+1],v?D[i+1][j+1]+v:0)}
  const st=new Array(n).fill(0);let i=0,j=0;while(i<n&&j<m){const v=M(T[i],H[j]);if(v&&D[i][j]===D[i+1][j+1]+v){st[i]=v;i++;j++}else if(D[i+1][j]>=D[i][j+1])i++;else j++}
  return{acc:n?st.reduce((a,b)=>a+b,0)/n:0,st}}
function shHTML(ws,chunks,on,stat){return chunks.map(([a,b],ci)=>{let s='';for(let i=a;i<b;i++){const w=ws[i],c=w.toLowerCase().replace(/[^a-z']/g,'');
    s+=`<span class="${SH_FN.has(c)?'fn':'ct'}${stat&&stat[i]?' w-'+stat[i]:''}">${esc(w)}</span>`;
    if(i<b-1){const nx=ws[i+1];s+=(/[bcdfgklmnprstvxz]$/i.test(w)&&/^[aeio]/i.test(nx)&&!/^one/i.test(nx))?'<span class="lk">‿</span>':' '}}
  return `<span class="ck ${ci===on?'on':''}">${s}</span>`}).join('<span class="sep">/</span>')}

/* ---- mikrofon: uzun gaplar uchun (oraliq natija, jimlikda to'xtaydi), vaqtni o'lchaydi ---- */
function shListen(onI){return new Promise((res,rej)=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return rej('unsupported');
  try{speechSynthesis.cancel()}catch(e){}stopAudio();const r=new SR();curRec=r;const a=VCH().acc;r.lang=a==='uk'?'en-GB':a==='au'?'en-AU':a==='in'?'en-IN':'en-US';
  r.maxAlternatives=5;r.interimResults=true;r.continuous=!SH_MOB;let fin=[],intr='',t0=0,tL=0,last='',done=false,sil=0;
  const kick=ms=>{clearTimeout(sil);sil=setTimeout(()=>{try{r.stop()}catch(e){}},ms)};if(r.continuous)kick(7000);
  const hard=setTimeout(()=>{try{r.stop()}catch(e){}},30000);
  r.onspeechstart=()=>{t0=t0||Date.now()};
  r.onresult=e=>{const now=Date.now();intr='';for(let i=e.resultIndex;i<e.results.length;i++){const R=e.results[i];if(R.isFinal)fin[i]=[...R].map(x=>({t:x.transcript.trim(),c:x.confidence}));else intr+=R[0].transcript}
    const all=[...fin.filter(Boolean).map(f=>f[0].t),intr.trim()].join(' ').trim();if(all&&all!==last){last=all;if(!t0)t0=now-700;tL=now}onI&&onI(all);if(r.continuous)kick(1500)};
  r.onerror=e=>{if(done||e.error==='no-speech'||e.error==='aborted')return;done=true;clearTimeout(sil);clearTimeout(hard);rej(e.error)};
  r.onend=()=>{if(curRec===r)curRec=null;clearTimeout(sil);clearTimeout(hard);if(done)return;done=true;const F=fin.filter(Boolean);let alts;
    if(F.length===1)alts=F[0];else if(F.length)alts=[{t:F.map(f=>f[0].t).join(' '),c:F.reduce((s,f)=>s+(f[0].c||.8),0)/F.length}];else alts=intr.trim()?[{t:intr.trim(),c:.6}]:[];
    res({alts,dur:t0&&tL?Math.max(.4,(tL-t0)/1000):0})};
  try{r.start()}catch(e){done=true;rej('busy')}})}
const shStopMic=()=>{try{curRec&&curRec.stop()}catch(e){}};
/* o'z ovozini yozib olish (kompyuterda) */
let shStream=null,shMR=null,shURL='';
async function shRecStart(){if(SH_MOB||!shO().rec||!window.MediaRecorder||!navigator.mediaDevices)return;try{shStream=shStream||await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
  const ch=[],mr=new MediaRecorder(shStream);shMR=mr;mr.ondataavailable=e=>e.data&&e.data.size&&ch.push(e.data);
  mr.onstop=()=>{if(!ch.length)return;if(shURL)URL.revokeObjectURL(shURL);shURL=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}));$$('.sh-mine').forEach(b=>b.disabled=false)};mr.start()}catch(e){shMR=null}}
const shRecStop=()=>{try{shMR&&shMR.state!=='inactive'&&shMR.stop()}catch(e){}shMR=null};
function shPlayMine(){if(!shURL)return Promise.resolve();stopAudio();try{speechSynthesis.cancel()}catch(e){}const a=new Audio(shURL);curAudio=a;return new Promise(r=>{a.onended=a.onerror=()=>r();a.play().catch(()=>r())})}
function shFree(){shRecStop();try{shStream&&shStream.getTracks().forEach(t=>t.stop())}catch(e){}shStream=null;if(shURL)URL.revokeObjectURL(shURL);shURL=''}

/* ---- sozlash oynasi ---- */
function shSetup(){const o=shO();G.open('🎧 Soya mashqi');G.hud('');
  const chips=(k,list)=>list.map(([v,t])=>`<button class="chipbtn ${String(o[k])===String(v)?'on':''}" data-k="${k}" data-v="${v}">${t}</button>`).join('');
  const mineN=S.words.filter(w=>w.ex&&w.ex.split(' ').length>=3).length;
  $('#gBody').innerHTML=`<div class="stagebox">
   <div class="sh-intro"><b>Shadowing</b> — ona tilida gapiruvchini eshitib, uning <b>tezligi, urg'usi va ohangini</b> soyadek aynan takrorlash. Ravon va tabiiy gapirishning eng samarali usuli.
    <div class="sh-how">👂 Tinglang → 🧩 Bo'laklab takrorlang → 🎯 To'liq ayting → ⚡ Tezlikda ayting</div></div>
   <div class="mut small">Daraja</div><div class="lvpick">${Object.entries(SH_LV).map(([k,v])=>`<button data-lv="${k}" class="${o.lv===k?'on':''}"><b>${k}</b> · ${v[0]}<br><small>${v[1]}</small></button>`).join('')}</div>
   <div class="mut small">Gaplar</div><div class="sh-row">${chips('src',[['lv','📚 Darajaga mos'],['street',"🗣 Ko'cha tili"],['mine',`⭐ Mening so'zlarim (${mineN})`]])}</div>
   <div class="mut small">Nechta gap</div><div class="sh-row">${chips('n',[[5,'5'],[8,'8'],[12,'12']])}</div>
   <div class="mut small">Namuna tezligi</div><div class="sh-row">${chips('spd',[[.85,'🐢 Sekinroq'],[1,'▶ Tabiiy'],[1.15,'🐇 Tezroq']])}</div>
   <label class="sh-tg"><input type="checkbox" id="shAuto" ${o.auto?'checked':''}> 🎙 Namunadan keyin mikrofon o'zi yoqilsin</label>
   ${SH_MOB?'':`<label class="sh-tg"><input type="checkbox" id="shRecC" ${o.rec?'checked':''}> 🎧 Ovozimni yozib, namuna bilan solishtirish</label>`}
   <div class="tip">💡 <b>Qalin</b> so'zlarga urg'u bering, kulrang so'zlarni (a, the, to, of…) tez va yumshoq ayting. <span style="color:#22d3ee">‿</span> — so'zlarni qo'shib ayting. Quloqchin bilan yanada yaxshi.</div>
   <button class="btn pk" id="shGo" style="width:100%;margin-top:12px">▶ Boshlash</button></div>`;
  $$('#gBody [data-lv]').forEach(b=>b.onclick=()=>{o.lv=b.dataset.lv;save();$$('#gBody [data-lv]').forEach(x=>x.classList.toggle('on',x===b))});
  $$('#gBody [data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;o[k]=k==='src'?b.dataset.v:+b.dataset.v;save();$$(`#gBody [data-k="${k}"]`).forEach(x=>x.classList.toggle('on',x===b))});
  $('#shAuto').onchange=e=>{o.auto=e.target.checked;save()};const rc=$('#shRecC');if(rc)rc.onchange=e=>{o.rec=e.target.checked;save()};
  $('#shGo').onclick=()=>shRun()}

function shPool(){const o=shO();let P=[];if(window.shCustom&&shCustom.length){P=shCustom;window.shCustom=null;return P}
  if(o.src==='street')P=shuffle(spAll().filter(x=>x.ex&&x.ex.split(' ').length>=2&&(spAcc==='all'||x.acc==='all'||x.acc===spAcc))).slice(0,o.n).map(x=>({en:x.ex,uz:`💬 ${x.st} = ${x.fo} · ${x.uz}`,acc:x.acc}));
  if(o.src==='mine'){P=shuffle(S.words.filter(w=>w.ex&&w.ex.split(' ').length>=3)).slice(0,o.n).map(w=>({en:w.ex.trim(),uz:`⭐ ${w.en} — ${w.uz}`,acc:spAcc}));
    if(P.length<3){toast("Misol gapli so'zlaringiz kam — darajaga mos gaplar olindi");P=[]}}
  if(!P.length)P=shuffle(SH_BANK[o.lv]||SH_BANK.B1).slice(0,o.n).map(([en,uz])=>({en,uz:'🇺🇿 '+uz,acc:spAcc}));return P}

/* ---- asosiy mashq ---- */
function shRun(){const o=shO(),P=shPool();let qi=0,total=0,tok=0;const res=[],weak={},accs=[],tempos=[];
  G.cleanup=()=>{tok++;shStopMic();shFree()};
  const STEPS=["👂 Tinglash","🧩 Bo'laklab","🎯 To'liq","⚡ Tezlikda"];
  let it;
  const newItem=()=>{const x=P[qi],ws=x.en.split(/\s+/).filter(Boolean);const ch=shChunks(ws);it={x,ws,ch,step:0,ci:0,tries:0,best:0,dn:[0,0,0,0],stat:null,chr:spChar(x.acc)};draw()};
  const hud=()=>G.hud(`<span class="chip">${qi+1}/${P.length}</span><span class="chip">⭐ ${total}</span><span class="chip">${o.src==='lv'?o.lv:o.src==='street'?'🗣':'⭐'}</span>`);
  const target=()=>it.step===1?it.ws.slice(...it.ch[it.ci]).join(' '):it.x.en;
  const rateOf=()=>it.step===3?Math.min(1.35,o.spd+.15):o.spd;
  const play=async(slow)=>{const my=tok;await speak(target(),{ch:it.chr.id,rate:slow?.7:rateOf()});
    if(!slow&&my===tok&&o.auto&&it.step>=1&&$('#shM')&&!$('#shM').classList.contains('rec'))setTimeout(()=>{if(my===tok)mic()},280)};
  const HINT=["Avval 2–3 marta tinglang: urg'u, pauza va ohangga e'tibor bering","Har bir bo'lakni eshiting va darhol xuddi shunday takrorlang","Endi butun gapni bir nafasda, namunadek ohang bilan ayting","Ona tilida gapiruvchidek tez va ravon ayting!"];
  function draw(){tok++;hud();const x=it.x,on=it.step===1?it.ci:-1;
    $('#gBody').innerHTML=`<div class="stagebox">
     <div class="sh-steps">${STEPS.map((s,i)=>`<button data-s="${i}" class="${i===it.step?'on':''} ${it.dn[i]?'dn':''}">${s}</button>`).join('')}</div>
     <div class="mut small" style="text-align:center">${it.chr.fl} ${it.chr.n} · ${it.step===1?`<b>Bo'lak ${it.ci+1}/${it.ch.length}</b> — `:''}${HINT[it.step]}</div>
     <div class="sh-sent" id="shSent">${shHTML(it.ws,it.ch,on,it.stat)}</div>
     <div class="sh-uz ${o.uz?'':'hid'}" id="shUz" title="Tarjimani ko'rsatish/yashirish">${esc(x.uz)}</div>
     <div class="pron-act"><button class="ibtn" style="width:56px;height:56px;font-size:24px" id="shL" title="Tinglash">🔊</button>
      ${it.step?`<button class="mic" id="shM">🎤</button>`:''}<button class="ibtn" style="width:56px;height:56px;font-size:22px" id="shSl" title="Sekin">🐢</button></div>
     <div class="sh-live" id="shLive"></div><div class="pres" id="shR"></div>
     <div class="sh-acts" id="shA">${it.step===0?`<button class="btn pk" id="shNx">Tayyorman — takrorlayman ➜</button>`:`<button class="btn ghost sm" id="shNx">⏭ ${it.step===3?'Keyingi gap':"O'tkazib yuborish"}</button>`}</div>
     ${it.step===0?`<div class="tip"><b>🎯 Talaffuz sirlari:</b><ul class="sh-tipl">${shTips(x.en,x.acc).map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}</div>`;
    $$('#gBody [data-s]').forEach(b=>b.onclick=()=>{stopListen();goStep(+b.dataset.s)});
    $('#shUz').onclick=()=>{o.uz=!o.uz;save();$('#shUz').classList.toggle('hid',!o.uz)};
    $('#shL').onclick=()=>play();$('#shSl').onclick=()=>play(true);if($('#shM'))$('#shM').onclick=mic;
    $('#shNx').onclick=()=>{stopListen();if(it.step===0)goStep(it.ch.length>1?1:2);else if(it.step===1){it.ci++;it.tries=0;if(it.ci>=it.ch.length)goStep(2);else draw()}else if(it.step===2)goStep(3);else nextSentence()};
    setTimeout(()=>play(),350)}
  function goStep(s){if(s===1&&it.ch.length<2)s=2;it.step=s;it.tries=0;if(s===1)it.ci=0;if(s>=2)it.stat=null;draw()}
  async function mic(){const m=$('#shM');if(!m)return;if(m.classList.contains('rec')){shStopMic();return}const my=tok;
    m.classList.add('rec');$('#shR').innerHTML='';$('#shLive').textContent='🎙️ Gapiring...';await shRecStart();let out;
    try{out=await shListen(t=>{const L=$('#shLive');if(L&&my===tok)L.textContent='“'+t+'”'})}catch(err){shRecStop();if(my!==tok)return;m.classList.remove('rec');$('#shLive').innerHTML=`<span style="color:#fb7185">⚠️ ${MICERR[err]||err}</span>`;return}
    shRecStop();if(my!==tok)return;m.classList.remove('rec');
    if(!out.alts.length){$('#shLive').innerHTML=`<span style="color:#fb7185">${MICERR['no-speech']}</span>`;return}grade(out)}
  function grade(out){const step=it.step,[a,b]=step===1?it.ch[it.ci]:[0,it.ws.length],T=shToks(target());
    let best=null;out.alts.forEach((al,i)=>{const r=shAlign(T,shToks(al.t));r.sc=r.acc*(i===0?1:.97);r.heard=al.t;if(!best||r.sc>best.sc)best=r});
    // har bir ko'rinadigan so'zga holat
    const stat=it.stat&&step===1?it.stat:new Array(it.ws.length).fill(null);let k=0;const missW=[];
    for(let i=a;i<b;i++){const n=shToks(it.ws[i]).length;if(!n){stat[i]='ok';continue}let s=0;for(let j=0;j<n;j++)s+=best.st[k+j]||0;k+=n;s/=n;stat[i]=s>=.9?'ok':s>=.5?'near':'miss';
      const c=it.ws[i].toLowerCase().replace(/[^a-z']/g,'');if(stat[i]!=='ok'&&c.length>2&&!SH_FN.has(c))missW.push(c)}
    it.stat=stat;$('#shSent').innerHTML=shHTML(it.ws,it.ch,step===1?it.ci:-1,stat);
    const acc=Math.round(best.acc*100);let tempo=null,tTxt='—',spsU=0;const spsT=4.2*(step===3?1.1:1);
    if(step>=2&&out.dur>0){spsU=shSylS(it.x.en)/out.dur;const r=spsU/spsT;tempo=r>=.88?100:r<=.35?0:Math.round((r-.35)/.53*100);tTxt=Math.round(Math.min(1.6,r)*100)+'%'}
    const score=step===1?acc:Math.round(tempo===null?acc:acc*.8+tempo*.2*(acc/100));
    const col=score>=85?'#4ade80':score>=70?'#a3e635':score>=50?'#fbbf24':'#fb7185';
    const d=day();d.speak++;d.pronSum+=score;d.pronN++;if(score>=70)d.speakGood++;
    let msg,acts='';
    if(step===1){if(acc>=70){sfx.ok();msg=acc>=90?"🌟 Zo'r!":'👍 Yaxshi!';it.tries=0}else{sfx.bad();it.tries++;msg=it.tries>=2?"Mayli, keyingisiga o'tamiz — oxirida yana urinasiz":"💪 Yana bir marta tinglab, takrorlang"}}
    else{missW.forEach(w=>weak[w]=(weak[w]||0)+1);if(score>it.best)it.best=score;accs.push(acc);if(tempo!==null)tempos.push(tempo);
      if(score>=70){sfx.ok();it.dn[step]=1;addXP(step===3?4:3);if(score>=88)confetti(30)}else sfx.bad();
      msg=score>=90?"🌟 Ajoyib — xuddi ona tilidagidek!":score>=75?"👏 Juda yaxshi!":score>=60?"🙂 Yaxshi, yana bir bor — tezroq va ravonroq":"💪 Bo'laklab tinglab, qayta urinib ko'ring";
      if(tempo!==null&&tempo<60&&acc>=70)msg+=" · Tezlikni oshiring: pauzasiz, so'zlarni qo'shib ayting";}
    $('#shLive').innerHTML=`<span class="small mut">Eshitildi:</span> “<b style="color:#fff">${esc(best.heard)}</b>”`;
    $('#shR').innerHTML=`${step===1?`<div class="score" style="color:${col}">${acc}%</div>`:`<div class="sh-meter"><div><b style="color:${col}">${acc}%</b><small>Aniqlik</small></div><div><b>${tTxt}</b><small>Tezlik (ona tili=100%)</small></div><div><b style="color:${col}">${score}</b><small>Umumiy ball</small></div></div>`}
      <div class="fred">${msg}</div>${missW.length?`<div class="sh-weak">${[...new Set(missW)].slice(0,6).map(w=>`<button class="chipbtn" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div>`:''}
      ${shURL&&step>=2?`<div class="sh-acts"><button class="btn ghost sm sh-mine" id="shMy">▶ Mening ovozim</button><button class="btn ghost sm sh-mine" id="shCmp">🔁 Namuna + men</button></div>`:''}`;
    $$('#shR [data-say]').forEach(b=>b.onclick=()=>speak(b.dataset.say,{ch:it.chr.id,rate:.8}));
    if($('#shMy')){$('#shMy').onclick=()=>shPlayMine();$('#shCmp').onclick=async()=>{await speak(it.x.en,{ch:it.chr.id,rate:rateOf()});await sleep(300);shPlayMine()}}
    const A=$('#shA');
    if(step===1){if(acc>=70||it.tries>=2){const my=tok;setTimeout(()=>{if(my!==tok)return;it.ci++;it.tries=0;if(it.ci>=it.ch.length)goStep(2);else{const keep=it.stat;draw();it.stat=keep}},acc>=70?1000:1600)}}
    else if(step===2)A.innerHTML=score>=70?`<button class="btn pk" id="shNx2">⚡ Tezlik bosqichi ➜</button><button class="btn ghost sm" id="shRt">🔁 Yana</button>`:`<button class="btn ghost sm" id="shBk">🧩 Bo'laklab mashq</button><button class="btn ghost sm" id="shNx2">⏭ O'tkazish</button>`;
    else A.innerHTML=`<button class="btn ${score>=70?'pk':'ghost sm'}" id="shNx2">${qi+1>=P.length?'🏁 Yakunlash':'Keyingi gap ➜'}</button>${score<70?'<button class="btn ghost sm" id="shRt">🔁 Yana</button>':''}`;
    if($('#shNx2'))$('#shNx2').onclick=()=>step===2?goStep(3):nextSentence();
    if($('#shRt'))$('#shRt').onclick=()=>{$('#shR').innerHTML='';play()};
    if($('#shBk'))$('#shBk').onclick=()=>goStep(1)}
  function nextSentence(){res.push(it.best);total+=it.best;qi++;if(qi>=P.length)return end();newItem()}
  function end(){const ok=res.filter(s=>s>=70).length,avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
    const W=Object.entries(weak).sort((a,b)=>b[1]-a[1]).slice(0,10).map(x=>x[0]);
    const extra=`<div class="sh-meter" style="max-width:420px;margin:10px auto"><div><b>${avg(accs)}%</b><small>O'rtacha aniqlik</small></div><div><b>${tempos.length?avg(tempos)+'%':'—'}</b><small>Ravonlik/tezlik</small></div><div><b>${ok}/${res.length}</b><small>O'zlashtirilgan gap</small></div></div>
      ${W.length?`<p class="mut small">🔁 Ko'proq mashq qiling (bosib tinglang):</p><div class="sh-weak">${W.map(w=>`<button class="chipbtn" onclick="speak('${w.replace(/'/g,"\\'")}',{rate:.8})">🔊 ${esc(w)}</button>`).join('')}</div>`:''}`;
    shFree();G.finish('shadow',{score:total,ok,total:res.length,extra})}
  if(!P.length)return toast("Gaplar topilmadi");newItem()}

if(typeof GAMES!=='undefined'&&GAMES.shadow)Object.assign(GAMES.shadow,{d:"Shadowing: eshiting, bo'laklab takrorlang, ona tilidagidek ravon gapiring",run:()=>shSetup()});
