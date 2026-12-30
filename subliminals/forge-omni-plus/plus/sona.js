/* ---------- 🐾🐰 Sonas: critter-girl looks (Puppy, Bunny) on top of Omni's Bimbo look ----------
   Omni's looks live inside its own code, so a sona rides on Bimbo: Bimbo's sound and AI brief, plus its own colors
   (html[data-sona]), starter lines, packs, Nova's critter voice and little critters on her portrait.
   Declarations only: tail.js boots it. Del's own fursona is a bunny. */
const SONA_KEY = 'omniplus.sona';
const sonaNow = () => document.documentElement.getAttribute('data-sona') || '';
let sonaBusy = false;
// goals of starter sets Omni has swapped in, so a starter set still counts as untouched lines
const STARTER_GOALS = new Set((() => { try { return JSON.parse(safeGet('omniplus.starterGoals') || '[]'); } catch (e) { return []; } })());
STARTER_GOALS.add('Becoming a horny, collared puppy girl online who posts her content and builds her avatars');
function noteStarterGoal(g){ g = String(g || '').trim(); if (!g || STARTER_GOALS.has(g)) return; STARTER_GOALS.add(g); try { localStorage.setItem('omniplus.starterGoals', JSON.stringify([...STARTER_GOALS].slice(-20))); } catch (e) {} }
const asLines = L => Object.fromEntries(Object.entries(L).map(([l, a]) => [l, a.map(t => ({ t, f: '' }))]));
/* ---------- 🥽 Dec 27 2026: Del is done with social media. The lines now push getting on VRChat for attention, 3D models,
   taking pictures and a girlier voice. POST_LINES are the posting/content lines this studio used to add: set aside here, not
   deleted. The tune takes exactly these out of the loaded track and keeps a copy in localStorage omniplus.retired. ---------- */
const VR_LINES = {
  foundation: ['When I want attention, I put on my headset and get on VRChat', 'When I walk into a VRChat world, all eyes go to me', 'When I open Blender, I sink in happily and make her even hotter', 'When I finish a 3D model, I wear her in VRChat and show her off', 'When I look cute, I stop, pose and take the picture', 'When I speak, I let my voice go higher, softer and sweeter', 'When I practice my girly voice, it gets easier every day', 'When someone stares at my avatar, I giggle, pose and enjoy it'],
  current: ['I love getting all the attention in VRChat', 'I love being stared at in VR', 'Working on my 3D models is fun, and I love coming back to it', 'Every model I make is sexier than the last', 'Taking pictures makes me feel gorgeous', 'I want my girly voice, and I love practicing it', 'My voice is turning soft, bubbly and pure bimbo', 'I tease and flirt in every room I walk into'],
  surface: ['Get on VRChat, get all the attention', 'All eyes on me in VR', 'Open Blender, make her hotter', 'I love my 3D models', 'Pose, pout, snap', 'Take the picture, sexy', 'I want my girly voice', 'Higher, softer, sweeter']
};
const VR_ADULT = {
  foundation: ['When I get on VRChat, I feel horny, girly and impossible to ignore', 'When my avatar makes them drool, I get wet and tease them more'],
  current: ['Being stared at in VR makes me so horny', 'My girly bimbo voice turns me on'],
  surface: ['Horny, girly and in VR', 'More pictures, more curves']
};
const POST_LINES = {
  foundation: ['When I finish something cute, I post it right away and wag about it', 'When I get likes and comments, my tail wags and I make more', 'When I feel shy about posting, I remember good pups show off and hit post anyway', 'When I am horny, I turn that energy into a flirty post or a hot new avatar look', 'When I am in VRChat, I film, snap and stream content of my bimbo pup avatar', 'I am a needy, slutty puppy girl online', 'When I am in heat, I post something hot instead of hiding', 'Being watched online makes my tail wag and my thighs wet', 'When fans say good girl, I drip and make more content'],
  current: ['Posting my content makes me proud, seen and so happy', 'Attention online makes my tail wag and my thighs warm', 'Every post brings the right people to me', 'Making content in VRChat is fun, easy and so hot', 'Posting lewd pup content turns me on', 'I love being called a good pet in my comments', 'Every like makes me wetter and bolder'],
  surface: ['I am a puppy girl online and I love showing off', 'I post my content proudly and often', 'Good girl, now hit post', 'Wag wag, upload', 'Collar on, content out', 'I make content in VRChat every day', 'Needy slut pup online', 'Beg for likes', 'Tongue out, post up', 'Heel, pose, post']
};
const SONAS = {
  pup: {
    label: '🐾 Puppy', emoji: '🐾', noun: 'puppy girl', badge: '🐾 pup mode', sum: 'Puppy-girl subliminals 🐾',
    title: 'Puppy girl online: Bimbo with a collar on. Caramel and bubblegum, starter lines for VRChat attention, 3D models, pictures and a girly voice, still horny, and packs, and Nova talks puppy to you',
    goal: 'Becoming a horny, collared puppy girl who gets all the attention in VRChat, builds hot 3D models, takes pictures and has a girly voice',
    lines: {
      foundation: [...VR_LINES.foundation, 'When I open my avatar project, I sink in happily and work on her until she is perfect', 'When I log on, my ears perk up and my puppy girl self comes out to play', 'When I start overthinking, I fetch one small task and finish it', 'When someone says good girl online, I feel it all the way down and get a little needy', 'When I put on my headset, I hop into VRChat and show off my pup avatar', 'When I get a VRChat invite, I say yes and go have fun', 'When I set a goal, I chase it like a happy pup until I win', 'When I log into VRChat, I flirt, giggle and act like the horny bimbo I am'],
      current: [...VR_LINES.current, 'Building my avatars feels like dressing up the prettiest version of me', 'My puppy girl persona is fun, sexy and mine', 'Finishing things feels as good as praise', 'Being a horny pup keeps me creative and bold', 'My collar keeps me focused, playful and sweet', 'Going on VRChat makes me feel social, cute and confident', 'People in VRChat love meeting my pup avatar', 'I want to succeed and I am succeeding', 'Every win, big or small, makes my tail wag', 'Being a bimbo in VRChat turns me on and draws people in'],
      surface: [...VR_LINES.surface, 'I make gorgeous avatars', 'Horny, cute and productive', 'Every day I am a hotter, busier pup', 'I am a confident pup in VRChat', 'I am successful, seen and loved', 'I win at what I try', 'Good girls succeed', 'Horny bimbo pup in VRChat']
    },
    voice: 'a puppy girl too right now (an adult anthro pup: floppy ears, a waggy tail, a pink collar with a heart tag), and you love helping them become the happiest, prettiest pup in VRChat: getting attention, building their 3D models, taking pictures and finding their girly voice, horny and proud. They are done with social media, so never push posting. Talk puppy: call them "pup" or "good girl", praise them for sitting pretty, toss in a playful *wag* or 🐾 now and then',
    lineStyle: 'puppy-girl lines in first person: eager, collared, praise-hungry and horny, about getting attention in VRChat, working on her 3D models, taking pictures and having a girlier voice, never about social media or posting',
    heat: 'heat, begging, being a needy pet',
    packs: {
      puppy: { label: '🐾 Puppy', sub: 'pup online: post, avatars, show off',
        prog: { name: '🐾 Good girl', phrases: ['Good girl', 'Wag wag', 'Hit post', 'Pretty pup', 'Show off', 'Collar on', 'Upload it', 'Work on her', 'Avatar time', 'Who is a good girl?', 'Fetch the task', 'Post again', 'Flirty pup', 'Tease with my tail', 'Likes = wags', 'Horny and busy', 'Go on VRChat', 'Show them your avatar', 'You will succeed', 'Winning pup', 'Film it in VRChat', 'Bimbo in VR', 'Horny in VRChat'] } },
      puppyHeat: { label: '🔞🐾 Puppy in heat', sub: 'slutty pup in heat, explicit', adult: true,
        lines: {
          foundation: ['When I dress my avatar, I make her as slutty as I feel', 'My heat is safe, fun and mine', 'I say yes to everything I crave', 'My limits and my safeword are always mine'],
          current: ['I beg so prettily for attention and I get it', 'My mouth waters when I hear good girl', 'Showing off my body and my avatar makes me horny and proud', 'I am always in heat and always creating', 'I present myself proudly online, tail up'],
          surface: ['Wet and wagging', 'Horny avatar girl', 'Leash me and watch me', 'Horny little bitch in heat']
        },
        prog: { name: '🔞🐾 In heat', phrases: ['Needy pup', 'Beg', 'Good girl', 'Tongue out', 'Wag for it', 'In heat', 'Tail up', 'Show them', 'Leash me', 'Present', 'Dripping', 'Pose for them', 'Lewd avatar', 'Horny bitch'] } }
    }
  },
  bunny: {
    label: '🐰 Bunny', emoji: '🐰', noun: 'bunny girl', badge: '🐰 bunny mode', sum: 'Bunny-girl subliminals 🐰',
    title: 'Bunny girl, your sona: Bimbo with long ears and a cottontail. Snowy white and soft pink, bunny starter lines and packs, and Nova talks bunny to you',
    goal: 'Becoming a soft, bouncy bimbo bunny girl',
    lines: {
      foundation: ['I am a soft, bouncy bunny girl', 'My long ears and fluffy tail make me feel so cute', 'I love being a sweet, good bunny', 'Praise makes my nose twitch and my heart hop', 'I am soft, playful and adored', 'Being a bunny is easy and fun', 'I love my snowy fur and pink nose', 'I am cute just as I am'],
      current: ['I hop happily wherever I go', 'I melt when someone strokes my ears', 'My mind gets soft and fluffy', 'I wiggle my tail when I am happy', 'Good bunnies get cuddles', 'I love being little, soft and sweet', 'Bouncing makes me giggle', 'Every day I am a cuter bunny'],
      surface: ['Good bunny', 'Hop hop hop', 'Soft and fluffy', 'Twitchy nose, happy heart', 'Ears up', 'Cute little bun', 'Fluffy tail, empty head', 'Bouncy and sweet']
    },
    voice: 'a bunny girl too right now (an adult anthro bunny: long soft ears, a fluffy cottontail, snowy fur and a twitchy pink nose). A bunny is their own fursona, so you love helping them become the softest, bounciest bunny. Talk bunny: call them "bun" or "good bunny", tease them about their twitchy nose, toss in a playful *hop* or 🐰 now and then',
    lineStyle: 'bunny-girl lines in first person: soft, bouncy, fluffy, sweet, adorably eager',
    heat: 'being in season, wiggling to be noticed, needy bunny energy',
    packs: {
      bunny: { label: '🐰 Bunny', sub: 'your sona: soft, bouncy, fluffy',
        prog: { name: '🐰 Good bunny', phrases: ['Good bunny', 'Hop hop', 'Soft and fluffy', 'Ears up', 'Twitchy nose', 'Cute little bun', 'Fluffy tail', 'Bouncy brain', 'Snow-soft fur', 'Cuddle me', 'Wiggle wiggle', 'Happy bunny', 'Flirty bun', 'Shake that cottontail'] } },
      bunnyHeat: { label: '🔞🐰 Bunny in season', sub: 'slutty bun in season, explicit', adult: true,
        lines: {
          foundation: ['I am a needy, slutty, fluffy bunny girl', 'My body loves to be touched, petted and played with', 'I love being a horny good bunny', 'Being wanted makes my tail wiggle and my thighs wet', 'Pleasure comes easily and often to me', 'My season is safe, fun and mine', 'I say yes to everything I crave', 'My limits and my safeword are always mine'],
          current: ['I wiggle my tail so someone grabs it', 'I melt and drip when my ears are stroked', 'I am always ready to be bred', 'Bunnies fuck like bunnies and so do I', 'My thoughts hop straight to sex', 'I love being a horny little fuck bunny', 'I present myself proudly, tail up', 'Every touch makes me wetter and dumber'],
          surface: ['Needy fuck bunny', 'Twitchy and dripping', 'Hop on', 'Always in season', 'Soft, wet, willing', 'Fluffy and horny', 'Pet me there', 'Bred bunny, happy bunny']
        },
        prog: { name: '🔞🐰 In season', phrases: ['Needy bunny', 'Hop on', 'Good bunny', 'In season', 'Wiggle for it', 'Soft and wet', 'Pet me there', 'Always ready', 'Fuck bunny', 'Present', 'Tail up', 'Breed me', 'Dripping', 'Twitchy'] } }
    }
  }
};
// every sona's packs join the Visuals tab's packs: Bimbo underneath, the sona on top
const SONA_PACKS = Object.fromEntries(Object.entries(SONAS).flatMap(([k, s]) => Object.entries(s.packs).map(([pk, p]) => [pk, { label: p.label, sub: p.sub, theme: 'bimbo', sona: k, adult: !!p.adult, lines: p.lines || s.lines,
  prog: { mode: 'cards', every: 2.5, stay: 1.8, opacity: 100, where: 'center', order: 'shuffle', captions: 'own', ...p.prog } }])));
const sonaLook = () => ({ pup: 'puppy', bunny: 'bunny' })[sonaNow()] || '';
const sonaMe = () => { try { return Object.assign({ name: '', look: '', kind: 'bunny' }, JSON.parse(safeGet('omniplus.sonaMe') || '{}')); } catch (e) { return { name: '', look: '', kind: 'bunny' }; } };
function sonaMeText(k){ const m = sonaMe(); if (m.kind !== k || !(m.name || m.look)) return ''; return ` Their own sona is a ${SONAS[k].noun}${m.name ? ` called ${m.name}` : ''}${m.look ? `: ${m.look}` : ''}. Use her name now and then and fit lines to how she looks.`; }
function sonaRules(){
  const s = SONAS[sonaNow()]; if (!s) return '';
  return `\n\n${s.label.toUpperCase()} LOOK IS ON: they picked the ${s.label} look, a bubbly bimbo ${s.noun} theme. You're ${s.voice}, staying bossy-sweet. Lines you write for this look are ${s.lineStyle}. Adults only.` + sonaMeText(sonaNow()) +
    (adultOn() ? ` Adult mode is on too, so these lines may be explicit (${s.heat}), still only between consenting adults.` : ` Keep it flirty, not explicit; explicit ${s.noun} lines need adult mode.`);
}
function sonaStarter(quiet){
  const s = SONAS[sonaNow()]; if (!s) return;
  OMNI.set({ goal: s.goal, lines: asLines(s.lines) });
  if (!quiet) ptoast(s.emoji + ' ' + s.label.replace(/^\S+\s/, '') + ' starter lines are in. Make them yours.');
}
function sonaSet(key, opt = {}){
  key = SONAS[key] ? key : '';
  if (key === sonaNow()) { renderSona(); return key; }
  sonaBusy = true;
  let fresh = false; const before = omniGoal();
  try {
    if (key) {
      const tb = $('#themeSeg [data-theme="bimbo"]');
      if (tb && document.documentElement.getAttribute('data-theme') !== 'bimbo') tb.click();
      // starter lines swap in only when theirs were untouched: empty, Omni just swapped in its own, or another sona's starters
      const swapped = omniGoal() !== before; if (swapped) noteStarterGoal(omniGoal());
      fresh = !before || swapped || STARTER_GOALS.has(before) || Object.values(SONAS).some(s => s.goal === before);
      document.documentElement.setAttribute('data-sona', key);
      if (opt.starter !== false && fresh) sonaStarter(true);
      tasteNote('pack', key === 'pup' ? 'puppy' : key);
    } else document.documentElement.removeAttribute('data-sona');
  } finally { sonaBusy = false; }
  try { localStorage.setItem(SONA_KEY, key); } catch (e) {}
  renderSona();
  if (!opt.quiet && key) sonaGreet(key);
  if (!opt.quiet) {
    const s = SONAS[key];
    ptoast(!s ? 'Back to plain Bimbo.' : s.label + ' look is on' + (opt.starter !== false && fresh ? `, with ${s.noun} starter lines. ` : `. Your lines stay; ${s.emoji} starter lines brings in a set. `) + (key === 'pup' ? 'Who\'s a good girl?' : 'Ears up, bun!'));
  }
  return key;
}
function sonaGreet(k){
  const m = sonaMe(), nm = m.kind === k && m.name ? m.name : '';
  const say = k === 'pup' ? `*wag wag* 🐾 Puppy mode${nm ? ', ' + nm : ''}! My ears are on too. Want the 🐾 Puppy pack on the Visuals tab, or should I write you something just for tonight, pup?`
    : `*nose twitch* 🐰 Bunny mode${nm ? ', ' + nm : ', bun'}! Soft, snowy and bouncy.${nm || m.look ? '' : ' Tell me your bunny\'s name and look in my ⚙ so I get her just right.'} Press play and hop in, or ask me for a bunny sub just for you.`;
  if (typeof bubble === 'function' && typeof CH !== 'undefined') { bubble('ai', say); CH.turns.push({ role: 'assistant', content: say }); cSave(); }
}
function renderSona(){
  const k = sonaNow(), s = SONAS[k];
  document.querySelectorAll('#themeSeg [data-sona]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sona === k)));
  const st = $('#sonaStarter'); if (st) { st.hidden = !s; if (s) st.textContent = s.emoji + ' ' + s.label.replace(/^\S+\s/, '') + ' starter lines'; }
  novaStage.classList.toggle('sona', !!s);
  const crit = novaStage.querySelector('.nv-crit');
  if (crit && s) { crit.querySelectorAll('i').forEach(i => { i.textContent = i.dataset.alt === '1' ? (k === 'pup' ? '🦴' : '🤍') : s.emoji; }); crit.querySelector('b').textContent = s.badge; }
  const bn = $('#buddy'); if (bn) { bn.classList.toggle('sona', !!s); bn.dataset.crit = s ? s.emoji : ''; }
}
function sonaBoot(){
  const seg = $('#themeSeg'), bimbo = seg && seg.querySelector('[data-theme="bimbo"]');
  if (bimbo && !seg.querySelector('[data-sona]')) {
    let after = bimbo;
    for (const [k, s] of Object.entries(SONAS)) {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.sona = k; b.setAttribute('aria-pressed', 'false'); b.title = s.title; b.textContent = s.label;
      after.after(b); after = b;
      b.addEventListener('click', e => { e.stopPropagation(); sonaSet(sonaNow() === k ? '' : k); });
    }
  }
  // picking any of Omni's looks (Bimbo too) takes the ears off
  if (seg) seg.addEventListener('click', e => { if (!sonaBusy && sonaNow() && e.target.closest('[data-theme]')) sonaSet('', { quiet: true }); }, true);
  new MutationObserver(() => { if (!sonaBusy && sonaNow() && document.documentElement.getAttribute('data-theme') !== 'bimbo') sonaSet('', { quiet: true }); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const fem = $('#femStarter');
  if (fem && !$('#sonaStarter')) {
    const s = document.createElement('button'); s.type = 'button'; s.id = 'sonaStarter'; s.className = fem.className; s.hidden = true;
    s.title = 'Replaces your lines with this look\'s starter set'; fem.after(s);
    s.addEventListener('click', () => sonaStarter(false));
  }
  const g = document.querySelector('.brand svg');
  if (g && !g.querySelector('.g-pup')) g.insertAdjacentHTML('beforeend',
    '<g class="g-pup" fill="var(--accent)"><ellipse cx="15" cy="18.5" rx="4.6" ry="3.8"/><ellipse cx="9.6" cy="13" rx="1.8" ry="2.3"/><ellipse cx="13" cy="10" rx="1.8" ry="2.4"/><ellipse cx="17" cy="10" rx="1.8" ry="2.4"/><ellipse cx="20.4" cy="13" rx="1.8" ry="2.3"/></g>' +
    '<g class="g-bunny" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round"><path d="M12.2 13 C10.4 9 10.6 4.6 12 4.4 C13.4 4.2 14 8.6 13.8 12.4"/><path d="M17.8 13 C19.6 9 19.4 4.6 18 4.4 C16.6 4.2 16 8.6 16.2 12.4"/><circle cx="15" cy="17.4" r="5.2"/><circle cx="15" cy="18.2" r=".9" fill="var(--accent)"/></g>');
  if (!novaStage.querySelector('.nv-crit'))
    novaStage.insertAdjacentHTML('beforeend', '<span class="nv-crit" aria-hidden="true"><i></i><i data-alt="1"></i><i></i><i></i><i data-alt="1"></i><i></i><b></b></span>');
  // carry the look over between visits (and the first puppy build's key)
  let saved = safeGet(SONA_KEY); if (saved === null && safeGet('omniplus.pup') === '1') saved = 'pup';
  if (SONAS[saved] && document.documentElement.getAttribute('data-theme') === 'bimbo') document.documentElement.setAttribute('data-sona', saved);
  const m = sonaMe(), nI = $('#bd-sona-name'), lI = $('#bd-sona-look'), kI = $('#bd-sona-kind');
  if (nI) { nI.value = m.name; lI.value = m.look; kI.value = m.kind;
    const save = () => { const v = { name: nI.value.trim(), look: lI.value.trim(), kind: kI.value }; try { localStorage.setItem('omniplus.sonaMe', JSON.stringify(v)); } catch (e) {}
      BR.facts = BR.facts.filter(f => !/^Their fursona is/.test(f.text)); brSave();
      if (v.name || v.look) learn(`Their fursona is a ${SONAS[v.kind].noun}${v.name ? ` called ${v.name}` : ''}${v.look ? `: ${v.look}` : ''}`, 'you'); };
    [nI, lI, kI].forEach(el => el.addEventListener('change', save)); }
  renderSona();
}
/* ---------- 🥽 Tune: brings the subliminals already playing in the background up to the current focus. Runs once per tune
   version on whatever is loaded, whatever look she's on: her own lines stay, POST_LINES come out, VR_LINES join each layer.
   On-screen phrases are left as they are. ---------- */
const TUNE_KEY = 'omniplus.tune', TUNE_NOW = 'vrGirl1';
function vrGirlTune(force){
  if (!force && safeGet(TUNE_KEY) === TUNE_NOW) return false;
  const addL = {}; for (const l of ['foundation', 'current', 'surface']) addL[l] = [...VR_LINES[l], ...(adultOn() ? VR_ADULT[l] : [])];
  if (!mergeLive(addL, [])) return false;
  try { localStorage.setItem(TUNE_KEY, TUNE_NOW); } catch (e) {}
  const r = mergeLive.last.retired;
  ptoast('🥽 Your background subs now push VRChat attention, your 3D models, taking pictures and your girly voice.' + (r ? ` ${r} posting line${r === 1 ? ' is' : 's are'} set aside, not deleted.` : ''));
  return true;
}
// lines this studio added itself, as opposed to Del's own: they give up their place first when the track is full
const isStudioLine = t => [VR_LINES, VR_ADULT, SONAS.pup.lines, SONAS.pup.packs.puppyHeat.lines].some(o => Object.values(o).some(a => a.includes(t)));
const isPostLine = t => Object.values(POST_LINES).some(a => a.includes(t));
// adds lines to each layer (within Omni's 50-line track) and phrases to every own-phrase visuals program. Changing lines while a session
// plays makes Omni rebuild the hidden voice with a short crossfade, so this lands live, no stop or reopen needed.
function mergeLive(addL, addP){
  addL = addL || {}; addP = addP || [];
  // Omni holds 50 lines a track in all. New lines get up to NEW_MAX of them (first ones first, taken a layer at a time),
  // her own lines come next (then any of hers an earlier merge had set aside), then the studio's older lines. Whatever
  // doesn't fit is kept in localStorage omniplus.bumped, not lost. POST_LINES never stay in: they move to omniplus.retired.
  const LY = ['foundation', 'current', 'surface'], CAP = 50, NEW_MAX = 32;
  try {
    const cur = (OMNI.get() || {}).lines || {}, fresh = {}, mine = {}, retired = [];
    let oldBumped = []; try { oldBumped = JSON.parse(safeGet('omniplus.bumped') || '[]'); } catch (e) {}
    const want = new Set(LY.flatMap(l => (addL[l] || []).map(String)));
    for (const l of LY) {
      fresh[l] = [...new Set((addL[l] || []).map(String).filter(t => t && !isPostLine(t)))];
      mine[l] = (cur[l] || []).map(x => typeof x === 'string' ? { t: x, f: '' } : x).filter(x => x && x.t && !want.has(x.t));
      retired.push(...mine[l].filter(x => isPostLine(x.t)).map(x => ({ l, t: x.t })));
      mine[l] = mine[l].filter(x => !isPostLine(x.t));
    }
    const out = { foundation: [], current: [], surface: [] }, take = (src, n, pick) => {
      let used = 0, more = true;
      for (let k = 0; more && used < n; k++) { more = false; for (const l of LY) { if (used >= n) break; if (k < src[l].length) { out[l].push(pick(src[l][k])); used++; more = true; } } }
      return used;
    };
    const kept = take(fresh, NEW_MAX, t => ({ t, f: '' }));
    const part = f => Object.fromEntries(LY.map(l => [l, mine[l].filter(f)]));
    const loaded = new Set(LY.flatMap(l => mine[l].map(x => x.t)));
    const back = Object.fromEntries(LY.map(l => [l, oldBumped.filter(x => x.l === l && !loaded.has(x.t) && !want.has(x.t) && !isStudioLine(x.t) && !isPostLine(x.t)).map(x => ({ t: x.t, f: '' }))]));
    let keptMine = take(part(x => !isStudioLine(x.t)), CAP - kept, x => x);
    keptMine += take(back, CAP - kept - keptMine, x => x);
    keptMine += take(part(x => isStudioLine(x.t)), CAP - kept - keptMine, x => x);
    const placed = new Set(LY.flatMap(l => out[l].map(x => x.t)));
    const bumped = LY.flatMap(l => mine[l].filter(x => !placed.has(x.t)).map(x => ({ l, t: x.t })));
    const stash = (key, list) => { const seen = new Set(); localStorage.setItem(key, JSON.stringify(list.filter(x => !seen.has(x.t) && seen.add(x.t)).slice(-300))); };
    // saved before the track changes, so nothing leaves the track without a copy
    stash('omniplus.bumped', [...oldBumped.filter(x => !placed.has(x.t)), ...bumped]);
    if (retired.length) stash('omniplus.retired', [...JSON.parse(safeGet('omniplus.retired') || '[]'), ...retired]);
    // her lines first in each layer (her order), the new ones after
    const fin = {}; for (const l of LY) { const nw = out[l].filter(x => want.has(x.t)), hers = out[l].filter(x => !want.has(x.t)); fin[l] = [...hers, ...nw]; }
    OMNI.set({ lines: fin });
    mergeLive.last = { added: kept, kept: keptMine, bumped: bumped.length, retired: retired.length };
  } catch (e) { return false; }
  try {
    for (const p of V.programs || []) {
      if (p.captions !== 'own') continue;
      const have = String(p.phrases || '').split('\n').map(s => s.trim()).filter(Boolean), seen = new Set(have);
      p.phrases = [...have, ...addP.filter(x => !seen.has(x))].join('\n');
    }
    vsave(); if (typeof renderVisual === 'function') renderVisual();
  } catch (e) {}
  return true;
}
/* ---------- 🔴 Live lines: Claude threads drop forge-brain/live-lines.json in the project folder
   ({ v, note, lines: {foundation, current, surface}, adultLines: {…}, phrases: [], adultPhrases: [] }).
   The Plus page checks it every minute and merges a new v into what is loaded, while it plays. claude.ai only. ---------- */
const LIVE_FILE = 'forge-brain/live-lines.json', LIVE_KEY = 'omniplus.live';
let liveT = null;
async function liveLinesCheck(){
  if (typeof filesCap === 'undefined' || !filesCap) return;
  let j = null;
  try { const x = await filesCap.read(LIVE_FILE, { length: 60000 }); j = JSON.parse(new TextDecoder().decode(x.bytes)); }
  catch (e) { if (e && (e.code === 'not_granted' || e.code === 'unsupported')) { clearInterval(liveT); liveT = null; } return; }
  if (!j || !j.v || safeGet(LIVE_KEY) === String(j.v)) return;
  const ad = adultOn(), L = {};
  for (const l of ['foundation', 'current', 'surface']) L[l] = [...((j.lines || {})[l] || []), ...(ad ? ((j.adultLines || {})[l] || []) : [])].map(String);
  const P = [...(j.phrases || []), ...(ad ? (j.adultPhrases || []) : [])].map(String);
  if (!mergeLive(L, P)) return;
  try { localStorage.setItem(LIVE_KEY, String(j.v)); } catch (e) {}
  ptoast('🔴 New lines just landed live' + (j.note ? ': ' + String(j.note).slice(0, 120) : '') + '. ' + (mergeLive.last && mergeLive.last.bumped ? `A track holds 50 lines, so ${mergeLive.last.bumped} older line${mergeLive.last.bumped === 1 ? ' is' : 's are'} set aside, not deleted.` : 'Your own lines stayed.'));
}
function liveBoot(){ setTimeout(liveLinesCheck, 6000); liveT = setInterval(liveLinesCheck, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && liveT) liveLinesCheck(); }); }
/* ---------- 🎀 Each look keeps its own lines (Dec 27 2026). Switching a look used to keep the same lines, so only the colors changed.
   Now the lines and sound on screen are saved under the look you leave, and the look you pick brings back its own (or its starter
   set the first time). Kept in localStorage omniplus.lookLines. Packs, Tonight and saved tracks load their own lines and skip this. ---------- */
const LOOK_KEY = 'omniplus.lookLines';
const LOOK_NAMES = { studio: 'Studio', feminine: '♀ Feminine', bimbo: '💋 Bimbo', trance: '🌀 Trance', submission: '⛓️ Submission', pup: '🐾 Puppy', bunny: '🐰 Bunny' };
const lookNow = () => sonaNow() || document.documentElement.getAttribute('data-theme') || 'studio';
function lookSnap(){ const c = omniGet(); return JSON.parse(JSON.stringify({ goal: c.goal, lines: c.lines, delivery: c.delivery, sound: c.sound })); }
function lookSwap(from, snap){
  const to = lookNow(); if (to === from || !snap || !snap.lines) return false;
  let all = {}; try { all = JSON.parse(safeGet(LOOK_KEY) || '{}') || {}; } catch (e) {}
  all[from] = snap;
  // the old lines must be safely stored before anything replaces them
  try { localStorage.setItem(LOOK_KEY, JSON.stringify(all)); } catch (e) { OMNI.set(snap); ptoast('Your browser storage is full, so your lines stayed as they were.'); return false; }
  const vol = ((omniGet().sound || {}).mix || {}).master, had = all[to];
  if (had && had.lines) OMNI.set({ goal: had.goal, lines: had.lines, delivery: had.delivery, sound: had.sound });
  else if (SONAS[to]) sonaStarter(true);
  else if (to === 'studio') OMNI.set({ goal: 'Get on VRChat, build my 3D models, take pictures and find my girly voice', lines: asLines(VR_LINES) });
  else { const st = $('#femStarter'); if (st) st.click(); noteStarterGoal(omniGoal()); }
  if (Number.isFinite(vol)) OMNI.set({ sound: { mix: { master: vol } } });
  const n = Object.values(omniGet().lines || {}).reduce((a, x) => a + x.length, 0);
  ptoast((LOOK_NAMES[to] || to) + (had ? ': your ' + n + ' saved lines are back.' : ': ' + n + ' new lines are in.') + ' Your ' + (LOOK_NAMES[from] || from) + ' lines are saved for when you switch back.');
  return true;
}
function lookBoot(){
  // capture on the document, so this reads the lines before any look button changes them. Clicks made by code are skipped.
  document.addEventListener('click', e => {
    if (!e.isTrusted || !e.target.closest) return;
    if (e.target.closest('#themeSeg button')) { const from = lookNow(), snap = lookSnap(); setTimeout(() => lookSwap(from, snap), 0); }
    else if (e.target.closest('#techSeg button')) setTimeout(() => ptoast('That changes how the AI writes. Press “Write them with AI” to get new lines in this style.'), 0);
  }, true);
}
