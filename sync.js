/* So'z Galaktikasi — akkaunt va qurilmalar orasida sinxronlash (Supabase).
   Akkauntsiz ham hammasi avvalgidek ishlaydi (ma'lumot shu qurilmada saqlanadi).
   Akkaunt ochilsa: natijalar bulutga yoziladi va barcha qurilmalarda bir xil bo'ladi. */
const SB_URL = 'https://ehofonsmonydkgzjujuw.supabase.co';   // https://xxxx.supabase.co
const SB_KEY = 'sb_publishable_jp6VNVayi2DzBPHhogFxkQ_cCUt24Gx';   // anon / publishable kalit (ochiq kalit — saytda turishi xavfsiz, jadval RLS bilan himoyalangan)
const SB_LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';

let sb = null, sbUser = null, syncState = 'off', syncAt = 0, syncTimer = null, syncBusy = false, recoverMode = false;
const syncOn = () => !!(SB_URL && SB_KEY);

/* ---------- O'zgarishlarni belgilash: har bir so'zga "mt" (oxirgi o'zgarish vaqti), o'chirilganlarga "tomb" ---------- */
const wHash = w => { const { mt, ...r } = w; return hash(JSON.stringify(r)) };
let wPrev = null;
function stampChanges() {
  const now = Date.now(), cur = new Map();
  S.tomb = S.tomb || {};
  S.words.forEach(w => { const h = wHash(w); cur.set(w.id, h); if (!wPrev || wPrev.get(w.id) !== h || !w.mt) { if (wPrev || !w.mt) w.mt = now; if (S.tomb[w.id]) { delete S.tomb[w.id]; w.mt = now } } });
  if (wPrev) wPrev.forEach((h, id) => { if (!cur.has(id)) S.tomb[id] = now });
  wPrev = cur;
}
const _saveRaw = save;
save = function () {
  try { stampChanges() } catch (e) { console.warn(e) }
  S.mt = Date.now(); _saveRaw();
  if (sbUser) { clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow(), 3500); setSync('pending') }
};

/* ---------- Ikki nusxani birlashtirish (hech narsa yo'qolmaydi) ---------- */
function mergeState(L, R) {
  if (!R || !R.words) return L;
  const newer = (R.mt || 0) > (L.mt || 0) ? R : L, older = newer === L ? R : L;
  const out = { ...older, ...newer };
  // O'chirilganlar
  const tomb = { ...(L.tomb || {}) };
  Object.entries(R.tomb || {}).forEach(([id, t]) => { if (!tomb[id] || t > tomb[id]) tomb[id] = t });
  const cut = Date.now() - 90 * 864e5; Object.keys(tomb).forEach(id => { if (tomb[id] < cut) delete tomb[id] });
  // So'zlar: id bo'yicha; ikkalasida bo'lsa — keyinroq o'zgargani
  const m = new Map(), order = [];
  const put = w => { const o = m.get(w.id); if (!o) { m.set(w.id, w); order.push(w.id) } else if ((w.mt || 0) > (o.mt || 0) || ((w.mt || 0) === (o.mt || 0) && (w.st?.seen || 0) > (o.st?.seen || 0))) m.set(w.id, w) };
  L.words.forEach(put); R.words.forEach(put);
  out.words = order.map(id => m.get(id)).filter(w => !(tomb[w.id] && tomb[w.id] >= (w.mt || 0)));
  out.tomb = tomb;
  // Kunlik statistika: har kun, har ko'rsatkich bo'yicha kattasi
  out.days = { ...(older.days || {}) };
  Object.entries(newer.days || {}).forEach(([k, d]) => { const o = out.days[k]; if (!o) { out.days[k] = d; return } const r = { ...o }; Object.entries(d).forEach(([f, v]) => { r[f] = typeof v === 'number' ? Math.max(v, o[f] || 0) : v }); out.days[k] = r });
  // Rekordlar va yutuqlar
  out.best = { ...(older.best || {}) }; Object.entries(newer.best || {}).forEach(([k, v]) => { out.best[k] = typeof v === 'number' ? Math.max(v, out.best[k] || 0) : v });
  out.ach = { ...(older.ach || {}), ...(newer.ach || {}) };
  // Profil: yangisidan, lekin XP va eng uzun seriya kamaymaydi
  const pL = L.profile || {}, pR = R.profile || {};
  out.profile = { ...(older.profile || {}), ...(newer.profile || {}), xp: Math.max(pL.xp || 0, pR.xp || 0), best: Math.max(pL.best || 0, pR.best || 0) };
  if ((pL.lastActive || '') === (pR.lastActive || '')) out.profile.streak = Math.max(pL.streak || 0, pR.streak || 0);
  // Bildirishnomalar: birlashtirib, oxirgi 60 tasi
  const seen = new Set(); out.notifs = [...(newer.notifs || []), ...(older.notifs || [])].filter(n => { const k = (n.t || '') + '|' + (n.title || ''); if (seen.has(k)) return false; seen.add(k); return true }).slice(0, 60);
  out.mt = Math.max(L.mt || 0, R.mt || 0);
  return out;
}

/* ---------- Supabase ---------- */
async function sbInit() {
  if (!syncOn()) return null; if (sb) return sb;
  await loadScript(SB_LIB);
  sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'sozGalaktikasi_auth' } });
  sb.auth.onAuthStateChange((ev, ses) => {
    const was = sbUser; sbUser = ses?.user || null;
    if (ev === 'PASSWORD_RECOVERY') { recoverMode = true; go('account') }
    if (sbUser && (!was || was.id !== sbUser.id)) { setSync('pending'); setTimeout(() => syncNow(true), 300) }
    if (!sbUser) setSync('off');
    if (typeof cur !== 'undefined' && cur === 'account') go('account');
  });
  return sb;
}
function setSync(s) { syncState = s; const b = $('#accBtn'); if (!b) return; b.dataset.s = s; b.title = { off: 'Akkaunt', pending: 'Sinxronlanmoqda...', ok: 'Sinxronlangan ✓', err: "Sinxronlab bo'lmadi" }[s] || 'Akkaunt' }

async function syncNow(first) {
  if (!sbUser || syncBusy) return; if (!navigator.onLine) { setSync('err'); return }
  syncBusy = true; setSync('pending');
  try {
    const { data, error } = await sb.from('sg_data').select('data,updated_at').eq('user_id', sbUser.id).maybeSingle();
    if (error) throw error;
    let merged = S;
    if (data && data.data) {
      merged = mergeState(S, data.data);
      const before = JSON.stringify(S.words.length) + (S.mt || 0);
      S = merged; wPrev = null; stampChanges(); _saveRaw();
      if (first && typeof cur !== 'undefined') go(cur || 'home');
      else if (before !== JSON.stringify(S.words.length) + (S.mt || 0) && typeof cur !== 'undefined' && cur === 'home') go('home');
      hdr();
    }
    const { error: e2 } = await sb.from('sg_data').upsert({ user_id: sbUser.id, data: S, updated_at: new Date().toISOString() });
    if (e2) throw e2;
    syncAt = Date.now(); localStorage.setItem('sozGalaktikasi_syncAt', String(syncAt)); setSync('ok');
    if (first) toast(`☁️ Sinxronlandi: ${S.words.length} ta so'z`);
  } catch (e) { console.warn('sync', e); setSync('err') }
  finally { syncBusy = false; if (typeof cur !== 'undefined' && cur === 'account') { const el = $('#syncInfo'); if (el) el.innerHTML = syncInfoHTML() } }
}
// Boshqa qurilmada o'zgargan bo'lsa — ilovaga qaytganda va har 60 soniyada tekshiriladi
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && sbUser) syncNow() });
addEventListener('online', () => { if (sbUser) syncNow() });
setInterval(() => { if (sbUser && document.visibilityState === 'visible') syncNow() }, 60000);

/* ---------- Xatolarni o'zbekchaga ---------- */
function sbErr(e) {
  const m = String(e?.message || e || '');
  if (/invalid login/i.test(m)) return "Email yoki parol noto'g'ri";
  if (/already registered|already exists/i.test(m)) return "Bu email bilan akkaunt allaqachon bor — «Kirish»ni tanlang";
  if (/email not confirmed/i.test(m)) return "Emailingiz hali tasdiqlanmagan. Pochtangizdagi xatdagi havolani bosing";
  if (/password.*(6|short|least)/i.test(m)) return "Parol kamida 6 ta belgidan iborat bo'lsin";
  if (/valid email|invalid.*email|email.*invalid/i.test(m)) return "Email manzili noto'g'ri yozilgan";
  if (/rate limit|too many|seconds/i.test(m)) return "Juda ko'p urinish. Bir oz kutib, qayta urinib ko'ring";
  if (/fetch|network/i.test(m)) return "Internet aloqasi yo'q";
  return m || 'Xatolik';
}

/* ---------- Akkaunt sahifasi ---------- */
let accTab = 'in';
/* Parol maydoni + 👁 ko'rsatish/yashirish tugmasi */
const pwBox = (id, ph, ac, kd) => `<div class="pw-wrap"><input id="${id}" type="password" placeholder="${ph}" autocomplete="${ac}" autocapitalize="off" spellcheck="false" onkeydown="${kd}"><button type="button" class="pw-eye" aria-label="Parolni ko'rsatish" title="Parolni ko'rsatish" onclick="pwToggle('${id}',this)">👁</button></div>`;
function pwToggle(id, b) { const i = $('#' + id), show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.textContent = show ? '🙈' : '👁'; b.title = b.ariaLabel = show ? 'Parolni yashirish' : "Parolni ko'rsatish"; i.focus() }
function syncInfoHTML() {
  const t = syncAt || +localStorage.getItem('sozGalaktikasi_syncAt') || 0;
  const st = { ok: '✅ Sinxronlangan', pending: '⏳ Sinxronlanmoqda...', err: "⚠️ Sinxronlab bo'lmadi (internetni tekshiring)", off: '' }[syncState] || '';
  return `${st}${t ? ` · oxirgi: ${new Date(t).toLocaleString('uz-UZ', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}` : ''}`;
}
VIEWS.account = () => {
  if (!syncOn()) return `<section class="glass sec"><h3>👤 Akkaunt</h3><p class="mut">Akkaunt tizimi tez orada ishga tushadi. Hozircha natijalaringiz shu qurilmada saqlanmoqda.</p></section>`;
  if (recoverMode && sbUser) return `<section class="glass sec acc"><h3>🔑 Yangi parol</h3><p class="mut small">Yangi parolni kiriting (kamida 6 ta belgi).</p>
    ${pwBox('aP1','Yangi parol','new-password','')}<button class="btn pk" style="width:100%;margin-top:12px" onclick="accNewPass()">Saqlash</button><div id="aMsg" class="small" style="margin-top:10px"></div></section>`;
  if (sbUser) return `<section class="glass sec acc"><h3>👤 Akkauntim</h3>
    <div class="acc-me"><div class="acc-av">${esc((sbUser.email || '?')[0].toUpperCase())}</div><div><b>${esc(S.profile.name || 'Kosmonavt')}</b><div class="mut small">${esc(sbUser.email || '')}</div></div></div>
    <p class="mut small" style="margin:14px 0 6px">So'zlaringiz, XP, seriya va sozlamalar shu akkauntga bog'langan. Boshqa telefon yoki kompyuterda shu email bilan kiring — hammasi bir xil bo'ladi.</p>
    <div id="syncInfo" class="small" style="margin:8px 0 14px">${syncInfoHTML()}</div>
    <div class="row"><button class="btn cy" onclick="syncNow(true)">🔄 Hozir sinxronlash</button><button class="btn ghost" onclick="accOut()">🚪 Chiqish</button></div></section>
    <section class="glass sec"><h3>🗑 Bulutdagi nusxa</h3><p class="mut small">Bulutdagi ma'lumotlarni o'chirish (bu qurilmadagi so'zlar qoladi).</p><button class="btn ghost sm" style="color:#fb7185" onclick="accWipe()">Bulutdan o'chirish</button></section>`;
  const up = accTab === 'up';
  return `<section class="glass sec acc"><h3>☁️ Akkaunt</h3>
    <p class="mut small">Akkaunt shart emas — ilova usiz ham to'liq ishlaydi. Lekin akkaunt ochsangiz, natijalaringiz <b>telefon va kompyuterda bir xil</b> bo'ladi va hech qachon yo'qolmaydi.</p>
    <div class="acc-tabs"><button class="${up ? '' : 'on'}" onclick="accTab='in';go('account')">Kirish</button><button class="${up ? 'on' : ''}" onclick="accTab='up';go('account')">Ro'yxatdan o'tish</button></div>
    <input id="aE" type="email" placeholder="Email" autocomplete="email" autocapitalize="off">
    ${pwBox('aP', 'Parol' + (up ? ' (kamida 6 ta belgi)' : ''), up ? 'new-password' : 'current-password', "if(event.key==='Enter')accGo()")}
    <button class="btn pk" id="aBtn" style="width:100%;margin-top:12px" onclick="accGo()">${up ? '🚀 Akkaunt ochish' : '🔓 Kirish'}</button>
    ${up ? '' : `<button class="btn ghost sm" style="margin-top:10px" onclick="accForgot()">Parolni unutdingizmi?</button>`}
    <div id="aMsg" class="small" style="margin-top:10px"></div>
    <p class="mut small" style="margin-top:12px">${up ? "Hozir shu qurilmadagi so'zlar va natijalar yangi akkauntga o'tkaziladi." : "Kirganingizda shu qurilmadagi va akkauntdagi natijalar birlashtiriladi — hech narsa yo'qolmaydi."}</p></section>`;
};
const accMsg = (t, ok) => { const m = $('#aMsg'); if (m) { m.style.color = ok ? 'var(--ok,#34d399)' : '#fb7185'; m.textContent = t } };
async function accGo() {
  const email = ($('#aE').value || '').trim(), pass = $('#aP').value || '';
  if (!/^\S+@\S+\.\S+$/.test(email)) return accMsg("Email manzilini to'g'ri kiriting");
  if (pass.length < 6) return accMsg("Parol kamida 6 ta belgidan iborat bo'lsin");
  const b = $('#aBtn'); b.disabled = true; accMsg('⏳ ...', true);
  try {
    await sbInit();
    if (accTab === 'up') {
      const { data, error } = await sb.auth.signUp({ email, password: pass, options: { emailRedirectTo: location.origin + location.pathname } });
      if (error) throw error;
      if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) throw new Error('already registered');
      if (!data.session) { accMsg(`📧 ${email} manziliga tasdiqlash xati yuborildi. Xatdagi havolani bosing, so'ng shu yerda «Kirish»ni tanlang.`, true); accTab = 'in'; b.disabled = false; return }
      toast('🎉 Akkaunt ochildi!');
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password: pass });
      if (error) throw error; toast('👋 Xush kelibsiz!');
    }
  } catch (e) { accMsg(sbErr(e)); b.disabled = false }
}
async function accForgot() {
  const email = ($('#aE').value || '').trim(); if (!/^\S+@\S+\.\S+$/.test(email)) return accMsg('Avval emailingizni yozing');
  try { await sbInit(); const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }); if (error) throw error; accMsg("📧 Parolni tiklash havolasi emailingizga yuborildi", true) } catch (e) { accMsg(sbErr(e)) }
}
async function accNewPass() {
  const p = $('#aP1').value || ''; if (p.length < 6) return accMsg("Parol kamida 6 ta belgidan iborat bo'lsin");
  const { error } = await sb.auth.updateUser({ password: p }); if (error) return accMsg(sbErr(error));
  recoverMode = false; toast('✅ Parol yangilandi'); go('account');
}
async function accOut() {
  const i = await ask('🚪', 'Akkauntdan chiqish', "So'zlaringiz shu qurilmada qoladi. Keyin yana kirsangiz, hammasi sinxronlanadi.", [['Chiqish', 'pk'], ['Bekor', 'ghost']]);
  if (i !== 0) return; await sb.auth.signOut(); sbUser = null; setSync('off'); go('account');
}
async function accWipe() {
  const i = await ask('🗑', "Bulutdan o'chirilsinmi?", "Bulutdagi nusxa o'chiriladi. Bu qurilmadagi so'zlar qoladi. Keyingi sinxronlashda shu qurilmadagi ma'lumot yana yuklanadi.", [["O'chirish", 'pk'], ['Bekor', 'ghost']]);
  if (i !== 0) return; const { error } = await sb.from('sg_data').delete().eq('user_id', sbUser.id); toast(error ? '❌ ' + sbErr(error) : "🗑 Bulutdagi nusxa o'chirildi");
}

/* ---------- Sarlavhadagi tugma va bosh sahifadagi taklif ---------- */
(function () {
  const st = document.createElement('style');
  st.textContent = `#accBtn{position:relative}#accBtn::after{content:'';position:absolute;right:2px;bottom:2px;width:10px;height:10px;border-radius:50%;border:2px solid var(--bg,#0b0820);display:none}
  #accBtn[data-s=ok]::after{display:block;background:#34d399}#accBtn[data-s=pending]::after{display:block;background:#fbbf24}#accBtn[data-s=err]::after{display:block;background:#fb7185}
  .acc input{width:100%}.pw-wrap{position:relative;margin-top:10px}.pw-wrap input{padding-right:52px}.pw-eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:10px;background:none;border:0;font-size:20px;cursor:pointer;color:inherit}.acc-tabs{display:flex;gap:6px;margin:14px 0;background:var(--card);padding:4px;border-radius:14px}.acc-tabs button{flex:1;padding:10px;border-radius:10px;background:none;color:inherit;font-weight:700}
  .acc-tabs button.on{background:linear-gradient(135deg,#7c5cff,#ec4899);color:#fff}.acc-me{display:flex;gap:12px;align-items:center}.acc-av{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:24px;font-weight:800;background:linear-gradient(135deg,#22d3ee,#7c5cff);color:#fff}
  .acc-cta{display:flex;align-items:center;gap:12px}.acc-cta p{margin:2px 0 0}`;
  document.head.appendChild(st);
  const bell = document.getElementById('bellBtn');
  if (bell) { const b = document.createElement('button'); b.className = 'bell'; b.id = 'accBtn'; b.title = 'Akkaunt'; b.textContent = '👤'; b.onclick = () => go('account'); bell.parentNode.insertBefore(b, bell) }
  const _h = VIEWS.home;
  VIEWS.home = () => { const h = _h(); if (!syncOn() || sbUser || S.accHide) return h; const card = `<section class="glass sec acc-cta"><div style="font-size:34px">☁️</div><div style="flex:1"><b>Natijalaringizni saqlab qo'ying</b><p class="mut small">Akkaunt oching — telefon va kompyuterda bir xil natija.</p></div><button class="btn cy sm" onclick="go('account')">Ochish</button><button class="ibtn" title="Yopish" onclick="S.accHide=1;save();go('home')">✕</button></section>`; const k = h.indexOf('</section>'); return k > 0 ? h.slice(0, k + 10) + card + h.slice(k + 10) : card + h };
  try { stampChanges() } catch (e) { }
  if (syncOn() && (localStorage.getItem('sozGalaktikasi_auth') || /access_token|type=recovery|code=/.test(location.hash + location.search))) sbInit();
})();
