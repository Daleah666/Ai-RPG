/* ---------- 🐾🐰 Sonas: critter-girl looks (Puppy, Bunny) on top of Omni's Bimbo look ----------
   Omni's looks live inside its own code, so a sona rides on Bimbo: Bimbo's sound and AI brief, plus its own colors
   (html[data-sona]), starter lines, packs, Nova's critter voice and little critters on her portrait.
   Declarations only: tail.js boots it. Del's own fursona is a bunny. */
const SONA_KEY = 'omniplus.sona';
const sonaNow = () => document.documentElement.getAttribute('data-sona') || '';
let sonaBusy = false;
// goals of starter sets Omni has swapped in, so a starter set still counts as untouched lines
const STARTER_GOALS = new Set((() => { try { return JSON.parse(safeGet('omniplus.starterGoals') || '[]'); } catch (e) { return []; } })());
function noteStarterGoal(g){ g = String(g || '').trim(); if (!g || STARTER_GOALS.has(g)) return; STARTER_GOALS.add(g); try { localStorage.setItem('omniplus.starterGoals', JSON.stringify([...STARTER_GOALS].slice(-20))); } catch (e) {} }
const asLines = L => Object.fromEntries(Object.entries(L).map(([l, a]) => [l, a.map(t => ({ t, f: '' }))]));
const SONAS = {
  pup: {
    label: '🐾 Puppy', emoji: '🐾', noun: 'puppy girl', badge: '🐾 pup mode', sum: 'Puppy-girl subliminals 🐾',
    title: 'Puppy girl: Bimbo with a collar on. Caramel and bubblegum, puppy starter lines and packs, and Nova talks puppy to you',
    goal: 'Becoming a bubbly, collared bimbo puppy girl',
    lines: {
      foundation: ['I am a happy, pretty puppy girl', 'My collar makes me feel safe and cute', 'I love being a good girl', 'Praise makes my tail wag', 'I am playful, loyal and sweet', 'Being a pup is easy and fun', 'I love my floppy ears and wiggly tail', 'I am adored just as I am'],
      current: ['I sit pretty and smile', 'I wag when I am praised', 'I love to fetch and please', 'Good girls get belly rubs', 'My mind goes soft and bouncy', 'I follow commands happily', 'I love wearing my pink collar', 'Every day I am a better pup'],
      surface: ['Good girl', 'Wag wag wag', 'Sit, stay, smile', 'Pretty pup', 'Paws up', 'Collar on, mind soft', 'Who is a good girl? Me', 'Bouncy and happy']
    },
    voice: 'a puppy girl too right now (an adult anthro pup: floppy ears, a waggy tail, a pink collar with a heart tag), and you love helping them become the happiest, prettiest pup. Talk puppy: call them "pup" or "good girl", praise them for sitting pretty, toss in a playful *wag* or 🐾 now and then',
    lineStyle: 'puppy-girl lines in first person: eager, collared, praise-hungry, playful, happy to obey',
    heat: 'heat, begging, being a needy pet',
    packs: {
      puppy: { label: '🐾 Puppy', sub: 'bouncy, collared, praise-hungry',
        prog: { name: '🐾 Good girl', phrases: ['Good girl', 'Wag wag', 'Sit pretty', 'Pretty pup', 'Paws up', 'Collar on', 'Fetch and please', 'Belly rubs', 'Bouncy brain', 'Who is a good girl?', 'Heel', 'Happy pup', 'Flirty pup', 'Tease with my tail'] } },
      puppyHeat: { label: '🔞🐾 Puppy in heat', sub: 'slutty pup in heat, explicit', adult: true,
        lines: {
          foundation: ['I am a needy, slutty puppy girl', 'My body loves being touched, petted and played with', 'I love being a horny good girl', 'Being wanted makes my tail wag and my thighs wet', 'Pleasure comes easily and often to me', 'My heat is safe, fun and mine', 'I say yes to everything I crave', 'My limits and my safeword are always mine'],
          current: ['I beg so prettily for it', 'I crawl over, wiggling, to be used', 'My mouth waters when I hear good girl', 'Kneeling with my tongue out feels natural', 'I am always in heat and always dripping', 'I love being bred and called a good pet', 'I present myself proudly, tail up', 'Every touch makes me wetter and dumber'],
          surface: ['Needy slut pup', 'Beg for it', 'Tongue out, mind empty', 'Wet and wagging', 'Panting and dripping', 'Leash me and use me', 'Heel, beg, spread', 'Horny little bitch in heat']
        },
        prog: { name: '🔞🐾 In heat', phrases: ['Needy pup', 'Beg', 'Good girl', 'Tongue out', 'Wag for it', 'In heat', 'Tail up', 'Panting', 'Leash me', 'Present', 'Dripping', 'Use your pet', 'Breed me', 'Horny bitch'] } }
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
