/* ---------- 📸 VRChat: Nova takes pictures in VRChat ----------
   Talks to Nova's VRChat link (vrchat-bridge/nova_vrchat.py on Del's PC, http://127.0.0.1:9070), which turns clicks into
   VRChat OSC: camera in photo mode, selfie (look-at-me), zoom, capture, timed capture, a photoshoot, and the chatbox.
   OFF by default and OFF means off: while the switch is off this page makes no calls at all, and turning it off tells the
   link to close VRChat's camera and quit. The link also quits by itself after 15 idle minutes (tab closed, PC asleep).
   localStorage omniplus.vrc = 'on' | anything else (off). New photos can go into a 📸 VRChat visual program. */
const VRC_KEY = 'omniplus.vrc', VRC_URL = 'http://127.0.0.1:9070';
let vrcOn = safeGet(VRC_KEY) === 'on', vrcUp = false, vrcInfo = null, vrcT = null, vrcShoot = null, vrcPhotos = [], vrcBusy = false, vrcSeen = 0;
const vrcThumbs = {};
async function vrc(path, body){
  if (!vrcOn) throw new Error('VRChat mode is off. Turn it on in the 📸 tab first.');
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), body && path === '/snap' ? 20000 : 4000);
  try {
    const r = await fetch(VRC_URL + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal } : { signal: ctl.signal });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
    return j;
  } catch (e) {
    if (e.name === 'AbortError' || e instanceof TypeError) { vrcUp = false; renderVrc(); throw new Error("Nova's VRChat link isn't running. Double-click “Start Nova VRChat.bat” (or press Turn on)."); }
    throw e;
  } finally { clearTimeout(t); }
}
// a heartbeat only while the switch is on and this page is visible; it keeps the link from timing out
async function vrcPing(){
  clearTimeout(vrcT); if (!vrcOn) return;
  try { vrcInfo = await vrc('/status'); const was = vrcUp; vrcUp = true; if (!was) { renderVrc(); vrcRefresh(); } } catch (e) { vrcUp = false; }
  renderVrc();
  if (vrcOn && !document.hidden) vrcT = setTimeout(vrcPing, vrcUp ? 60000 : 5000);
}
document.addEventListener('visibilitychange', () => { if (vrcOn && !document.hidden) vrcPing(); });
async function setVrc(on){
  vrcOn = !!on; try { localStorage.setItem(VRC_KEY, vrcOn ? 'on' : 'off'); } catch (e) {}
  if (vrcOn) { renderVrc(); vrcPing(); return true; }
  clearTimeout(vrcT); vrcStopShoot();
  // last call: close the camera and quit the link. After this, nothing of VRChat mode runs.
  try { await fetch(VRC_URL + '/off', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }); } catch (e) {}
  vrcUp = false; vrcInfo = null; renderVrc(); return false;
}
async function vrcRefresh(){
  if (!vrcUp) return;
  try {
    const { photos } = await vrc('/photos?n=12'); vrcPhotos = photos || [];
    await Promise.all(vrcPhotos.slice(0, 12).map(async p => { if (vrcThumbs[p.name]) return; try { const r = await fetch(VRC_URL + '/photo?name=' + encodeURIComponent(p.name)); if (r.ok) vrcThumbs[p.name] = URL.createObjectURL(await r.blob()); } catch (e) {} }));
  } catch (e) {}
  renderVrc();
}
async function vrcSnap(o = {}){
  if (vrcBusy) return { error: 'Already taking one.' };
  vrcBusy = true; renderVrc();
  try {
    const r = await vrc('/snap', { selfie: !!o.selfie, delay: !!o.delay, zoom: Number.isFinite(o.zoom) ? o.zoom : undefined });
    if (r.photo) { if (typeof setExpr === 'function') setExpr(['giggle', 'wink', 'excited', 'kiss'][Math.floor(Math.random() * 4)]); await vrcRefresh(); if (vrcAuto()) await vrcToVisuals([r.photo]); }
    return r;
  } finally { vrcBusy = false; renderVrc(); }
}
function vrcStopShoot(){ if (vrcShoot) { clearTimeout(vrcShoot.t); vrcShoot = null; renderVrc(); } }
function vrcStartShoot(n, every, selfie){
  vrcStopShoot();
  vrcShoot = { left: Math.max(1, Math.min(50, n | 0)), every: Math.max(3, Math.min(120, every)), selfie, t: null };
  const step = async () => {
    if (!vrcShoot || !vrcOn) return vrcStopShoot();
    try { await vrcSnap({ selfie: vrcShoot.selfie }); } catch (e) { ptoast(e.message); return vrcStopShoot(); }
    if (!vrcShoot) return; vrcShoot.left--; renderVrc();
    if (vrcShoot.left <= 0) { vrcStopShoot(); ptoast('📸 Photoshoot done!'); return; }
    vrcShoot.t = setTimeout(step, vrcShoot.every * 1000);
  };
  renderVrc(); step();
}
const vrcAuto = () => safeGet('omniplus.vrcAuto') === '1';
// put VRChat photos into a "📸 VRChat" visual program (copied into the studio's own image store; the files on disk are never touched)
async function vrcToVisuals(list){
  let p = V.programs.find(x => x.vrc);
  if (!p) { p = newProgram('📸 VRChat'); p.vrc = true; p.mode = 'cards'; p.every = 8; p.stay = 4; V.programs.push(p); }
  const arr = [];
  for (const ph of list) {
    if ((vFiles[p.id] || []).some(x => x.path === ph.name)) continue;
    try { const r = await fetch(VRC_URL + '/photo?name=' + encodeURIComponent(ph.name)); if (!r.ok) continue; const b = await r.blob(); arr.push({ file: new File([b], ph.name.split('/').pop(), { type: b.type || 'image/png' }), path: ph.name, folder: 'VRChat' }); } catch (e) {}
  }
  if (arr.length) {
    vFiles[p.id] = (vFiles[p.id] || []).concat(arr); imgStore.put(p.id, arr);
    const count = vFiles[p.id].filter(x => x.folder === 'VRChat').length, i = p.folders.findIndex(f => f.name === 'VRChat');
    if (i >= 0) p.folders[i] = { name: 'VRChat', count }; else p.folders.push({ name: 'VRChat', count });
    vsave(); renderVisual();
  }
  return { program: p.name, added: arr.length };
}
function renderVrc(){
  const box = $('#cw-vrchat'); if (!box) return;
  $('#vr-on').setAttribute('aria-checked', String(vrcOn));
  const st = !vrcOn ? 'Off. Nothing runs, no calls go out.' : vrcUp ? `Linked 💖 Photos: ${vrcInfo && vrcInfo.photos || 'your VRChat folder'}${vrcInfo && !vrcInfo.photosFound ? ' (not there yet; it appears after your first photo)' : ''}` : 'Waiting for Nova\'s VRChat link… start it on your PC.';
  $('#vr-status').textContent = st; $('#vr-status').dataset.up = vrcOn && vrcUp ? '1' : vrcOn ? '0' : '';
  $('#vr-start').hidden = !vrcOn || vrcUp;
  $('#vr-tools').hidden = !(vrcOn && vrcUp);
  ['#vr-snap', '#vr-selfie', '#vr-timer'].forEach(s => { const b = $(s); if (b) b.disabled = vrcBusy; });
  $('#vr-shoot').textContent = vrcShoot ? `■ Stop photoshoot (${vrcShoot.left} left)` : '🎞️ Photoshoot';
  $('#vr-auto').setAttribute('aria-checked', String(vrcAuto()));
  $('#vr-gal').innerHTML = vrcPhotos.length ? vrcPhotos.map(p => vrcThumbs[p.name] ? `<a href="${vrcThumbs[p.name]}" target="_blank" rel="noopener" title="${esc(p.name)}"><img src="${vrcThumbs[p.name]}" alt="VRChat photo ${esc(p.name)}"></a>` : '').join('') : '<span class="hint">Your newest VRChat photos show up here.</span>';
}
function wireVrc(){
  if (!$('#cw-vrchat')) return;
  $('#vr-on').addEventListener('click', async () => { const on = await setVrc(!vrcOn); ptoast(on ? '📸 VRChat mode on. Start Nova\'s VRChat link on your PC if it isn\'t running.' : '📸 VRChat mode off. The link closed the camera and quit.'); });
  const go = o => vrcSnap(o).then(r => ptoast(r.photo ? '📸 Got it!' : (r.hint || r.error || 'Sent.'))).catch(e => ptoast(e.message));
  $('#vr-snap').addEventListener('click', () => go({}));
  $('#vr-selfie').addEventListener('click', () => go({ selfie: true }));
  $('#vr-timer').addEventListener('click', () => go({ delay: true }));
  $('#vr-shoot').addEventListener('click', () => { if (vrcShoot) return vrcStopShoot(); vrcStartShoot(Number($('#vr-n').value) || 10, Number($('#vr-every').value) || 8, $('#vr-shoot-selfie').checked); });
  $('#vr-close').addEventListener('click', () => vrc('/camera', { mode: 'off' }).then(() => ptoast('Camera closed.')).catch(e => ptoast(e.message)));
  $('#vr-refresh').addEventListener('click', () => vrcRefresh());
  $('#vr-tovis').addEventListener('click', async () => { const r = await vrcToVisuals(vrcPhotos); ptoast(r.added ? `Added ${r.added} to the “${r.program}” visual program.` : 'Those are already in your visuals.'); });
  $('#vr-auto').addEventListener('click', () => { try { localStorage.setItem('omniplus.vrcAuto', vrcAuto() ? '0' : '1'); } catch (e) {} renderVrc(); });
  $('#vr-chatform').addEventListener('submit', e => { e.preventDefault(); const t = $('#vr-chat').value.trim(); if (!t) return; vrc('/chat', { text: t }).then(() => { $('#vr-chat').value = ''; ptoast('Sent to your VRChat chatbox.'); }).catch(er => ptoast(er.message)); });
}
const VTOOLS = [
  { name: 'vrchat_photo', description: "Take a picture in VRChat with the person's in-game camera (needs 📸 VRChat mode on and Nova's VRChat link running). selfie=true points the camera at them (look-at-me); delay=true is the timed shot; zoom is 20-150 (45 normal).",
    inputSchema: { type: 'object', properties: { selfie: { type: 'boolean' }, delay: { type: 'boolean' }, zoom: { type: 'number' } } },
    execute: async i => { const r = await vrcSnap({ selfie: !!i.selfie, delay: !!i.delay, zoom: Number.isFinite(i.zoom) ? i.zoom : undefined }); return r.photo ? { took: r.photo.name } : (r.hint || r.error || 'Sent.'); } },
  { name: 'vrchat_photoshoot', description: 'Run a VRChat photoshoot: count photos, one every N seconds (3-120). stop=true ends one that is running.',
    inputSchema: { type: 'object', properties: { count: { type: 'number' }, every: { type: 'number' }, selfie: { type: 'boolean' }, stop: { type: 'boolean' } } },
    execute: i => { if (i.stop) { vrcStopShoot(); return 'Stopped.'; } if (!vrcOn || !vrcUp) return 'VRChat mode is off or the link is not running.'; vrcStartShoot(i.count || 10, i.every || 8, !!i.selfie); return 'Photoshoot started.'; } },
  { name: 'vrchat_photos_to_visuals', description: 'Copy their newest VRChat photos into the “📸 VRChat” visual program so they flash in their subliminal visuals.',
    execute: async () => { await vrcRefresh(); return vrcToVisuals(vrcPhotos); } }
];
function openVrcTab(){ const b = document.querySelector('[data-cw="vrchat"]'); if (b) b.click(); }
function vrcBoot(){ wireVrc(); renderVrc(); if (vrcOn) vrcPing(); }
