
/* ============================================================
   VibePlayer — script.js
   Exact match to React app logic & visual behaviour
   ============================================================ */
'use strict';

/* ═══════════════════════ DATA ═══════════════════════ */

const SONGS = {
  s1:  { id:'s1',  title:'Midnight Drive',     artist:'Luna Eclipse',           album:'Neon Dreams',          dur:'3:42', sec:222, grad:'linear-gradient(135deg,#667eea 0%,#764ba2 100%)', fav:false },
  s2:  { id:'s2',  title:'Tokyo Nights',        artist:'Sakura Beat',            album:'Urban Zen',            dur:'4:15', sec:255, grad:'linear-gradient(135deg,#f093fb 0%,#f5576c 100%)', fav:false },
  s3:  { id:'s3',  title:'Velvet Clouds',       artist:'Dreamwave',              album:'Ethereal',             dur:'5:28', sec:328, grad:'linear-gradient(135deg,#4facfe 0%,#00f2fe 100%)', fav:false },
  s4:  { id:'s4',  title:'Cosmic Lounge',       artist:'Stellar Vibe',           album:'Interstellar Chill',   dur:'3:56', sec:236, grad:'linear-gradient(135deg,#43e97b 0%,#38f9d7 100%)', fav:false },
  s5:  { id:'s5',  title:'Serene Dawn',         artist:'Morning Mist',           album:'Awakening',            dur:'4:33', sec:273, grad:'linear-gradient(135deg,#fa709a 0%,#fee140 100%)', fav:false },
  s6:  { id:'s6',  title:'Digital Horizon',     artist:'Cyber Wave',             album:'Future Sound',         dur:'3:18', sec:198, grad:'linear-gradient(135deg,#30cfd0 0%,#330867 100%)', fav:false },
  s7:  { id:'s7',  title:'Thunder Pulse',       artist:'Voltage',                album:'High Energy',          dur:'2:47', sec:167, grad:'linear-gradient(135deg,#ff0844 0%,#ffb199 100%)', fav:false },
  s8:  { id:'s8',  title:'Apex Rush',           artist:'Kinetic Force',          album:'Maximum Drive',        dur:'3:21', sec:201, grad:'linear-gradient(135deg,#f857a6 0%,#ff5858 100%)', fav:false },
  s9:  { id:'s9',  title:'Velocity',            artist:'Bass Commander',         album:'Drop Zone',            dur:'3:05', sec:185, grad:'linear-gradient(135deg,#a8edea 0%,#fed6e3 100%)', fav:false },
  s10: { id:'s10', title:'Phoenix Rising',      artist:'Dynamo',                 album:'Rebirth',              dur:'4:12', sec:252, grad:'linear-gradient(135deg,#ff9a56 0%,#ff6a88 100%)', fav:false },
  s11: { id:'s11', title:'Iron Heartbeat',      artist:'Steel Rhythm',           album:'Unstoppable',          dur:'2:58', sec:178, grad:'linear-gradient(135deg,#ffecd2 0%,#fcb69f 100%)', fav:false },
  s12: { id:'s12', title:'Electric Storm',      artist:'Voltage',                album:'High Energy',          dur:'3:34', sec:214, grad:'linear-gradient(135deg,#a1c4fd 0%,#c2e9fb 100%)', fav:false },
  s13: { id:'s13', title:'Blue Velvet',         artist:'Smooth Jazz Collective', album:'After Hours',          dur:'5:47', sec:347, grad:'linear-gradient(135deg,#d299c2 0%,#fef9d7 100%)', fav:false },
  s14: { id:'s14', title:'Moonlit Serenade',    artist:'The Night Owls',         album:'Nocturnal',            dur:'4:21', sec:261, grad:'linear-gradient(135deg,#ebc0fd 0%,#d9ded8 100%)', fav:false },
  s15: { id:'s15', title:'Shadows & Soul',      artist:'Midnight Players',       album:'Dark Harmony',         dur:'6:03', sec:363, grad:'linear-gradient(135deg,#96fbc4 0%,#f9f586 100%)', fav:false },
  s16: { id:'s16', title:'Velvet Touch',        artist:'Smooth Operators',       album:'Silk',                 dur:'4:55', sec:295, grad:'linear-gradient(135deg,#fbc2eb 0%,#a6c1ee 100%)', fav:false },
  s17: { id:'s17', title:'Starlit Journey',     artist:'Cosmic Jazz Ensemble',   album:'Space & Time',         dur:'5:12', sec:312, grad:'linear-gradient(135deg,#fdcbf1 0%,#e6dee9 100%)', fav:false },
};

const PLAYLISTS = [
  { id:'favorites',   name:'Favorites',    desc:'Your most loved tracks',                 ids:[],                                          cover:'linear-gradient(135deg,#f093fb 0%,#f5576c 100%)' },
  { id:'chill-vibes', name:'Chill Vibes',  desc:'Lo-fi beats and ambient soundscapes',    ids:['s1','s2','s3','s4','s5','s6'],             cover:'linear-gradient(135deg,#667eea 0%,#764ba2 100%)' },
  { id:'workout-mix', name:'Workout Mix',  desc:'High energy beats to fuel your workout', ids:['s7','s8','s9','s10','s11','s12'],          cover:'linear-gradient(135deg,#ff0844 0%,#ffb199 100%)' },
  { id:'late-night',  name:'Late Night',   desc:'Smooth jazz and soul for midnight',       ids:['s13','s14','s15','s16','s17'],             cover:'linear-gradient(135deg,#30cfd0 0%,#330867 100%)' },
];

/* ═══════════════════════ STATE ═══════════════════════ */

const S = {
  songId:      null,
  playing:     false,
  time:        0,
  volume:      75,
  muted:       false,
  shuffle:     false,
  repeat:      'off',   // 'off' | 'all' | 'one'
  playlistId:  'chill-vibes',
  queue:       [],
  _timer:      null,
};

/* ═══════════════════════ DOM ═══════════════════════ */

const el = id => document.getElementById(id);
const D = {
  artBox:       el('artBox'),
  artGlow:      el('artGlow'),
  songTitle:    el('songTitle'),
  songArtist:   el('songArtist'),
  songAlbum:    el('songAlbum'),
  timeCurrent:  el('timeCurrent'),
  timeTotal:    el('timeTotal'),
  seekWrap:     el('seekWrap'),
  seekFill:     el('seekFill'),
  seekHover:    el('seekHover'),
  seekThumb:    el('seekThumb'),
  btnPlay:      el('btnPlay'),
  btnPrev:      el('btnPrev'),
  btnNext:      el('btnNext'),
  btnShuffle:   el('btnShuffle'),
  btnRepeat:    el('btnRepeat'),
  btnMute:      el('btnMute'),
  volSlider:    el('volSlider'),
  volFill:      el('volFill'),
  volThumb:     el('volThumb'),
  volPct:       el('volPct'),
  playlistList: el('playlistList'),
  queueList:    el('queueList'),
};

/* ═══════════════════════ HELPERS ═══════════════════════ */

const song  = id  => SONGS[id] || null;
const fmt   = sec => { sec = Math.max(0,Math.floor(sec)); return `${Math.floor(sec/60)}:${(sec%60).toString().padStart(2,'0')}`; };
const favIds = () => Object.values(SONGS).filter(s=>s.fav).map(s=>s.id);
const pl     = id => {
  const p = PLAYLISTS.find(p=>p.id===id);
  if (!p) return null;
  return id==='favorites' ? {...p, ids:favIds()} : p;
};

/* ═══════════════════════ RENDER PLAYLISTS ═══════════════════════ */

function renderPlaylists() {
  D.playlistList.innerHTML = '';
  PLAYLISTS.forEach((p, i) => {
    const ids = p.id==='favorites' ? favIds() : p.ids;
    const btn = document.createElement('button');
    btn.className = `pl-card${S.playlistId===p.id?' active':''}`;
    btn.dataset.id = p.id;
    btn.style.animationDelay = `${i*40}ms`;
    btn.innerHTML = `
      <div class="pl-cover" style="background:${p.cover}"></div>
      <div class="pl-name">${p.name}</div>
      <div class="pl-desc">${p.desc}</div>`;
    btn.addEventListener('click', () => loadPlaylist(p.id));
    D.playlistList.appendChild(btn);
  });
}

/* ═══════════════════════ RENDER QUEUE ═══════════════════════ */

function renderQueue() {
  D.queueList.innerHTML = '';
  if (S.queue.length === 0) {
    D.queueList.innerHTML = '<div class="q-empty">No songs in queue</div>';
    return;
  }
  S.queue.forEach((id, i) => {
    const s = song(id);
    if (!s) return;
    const active = id === S.songId;
    const row = document.createElement('div');
    row.className = `q-row${active?' active':''}`;
    row.dataset.id = id;
    row.style.animationDelay = `${i*22}ms`;

    const numHtml = active
      ? `<div class="bars"><div class="bar"></div><div class="bar"></div><div class="bar"></div></div>`
      : String(i+1);

    row.innerHTML = `
      <div class="q-num">${numHtml}</div>
      <div class="q-art" style="background:${s.grad}"></div>
      <div class="q-info">
        <div class="q-name">${s.title}</div>
        <div class="q-artist">${s.artist}</div>
      </div>
      <div class="q-dur">${s.dur}</div>
      <button class="fav-btn${s.fav?' on':''}" data-fav="${id}" title="${s.fav?'Remove from favorites':'Add to favorites'}">
        <svg class="ico-heart-out" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        <svg class="ico-heart-fill" viewBox="0 0 24 24" fill="#f43f5e" stroke="#f43f5e" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>`;

    row.addEventListener('click', e => {
      if (e.target.closest('.fav-btn')) return;
      selectSong(id);
    });
    row.querySelector('.fav-btn').addEventListener('click', e => {
      e.stopPropagation();
      toggleFav(id);
    });
    D.queueList.appendChild(row);
  });

  // Scroll active into view smoothly
  const activeRow = D.queueList.querySelector('.q-row.active');
  if (activeRow) activeRow.scrollIntoView({ block:'nearest', behavior:'smooth' });
}

/* ═══════════════════════ UI UPDATE FUNCTIONS ═══════════════════════ */

function updateArt() {
  const s = song(S.songId);
  const g = s ? s.grad : 'linear-gradient(135deg,#667eea,#764ba2)';
  D.artBox.style.background  = g;
  D.artGlow.style.background = g;
}

function updateMeta() {
  const s = song(S.songId);
  // Fade out → update → fade in  (same as React framer-motion transition)
  D.songTitle.style.transition  = 'opacity .15s';
  D.songArtist.style.transition = 'opacity .15s';
  D.songTitle.style.opacity  = '0';
  D.songArtist.style.opacity = '0';
  setTimeout(() => {
    D.songTitle.textContent  = s ? s.title  : 'Select a Song';
    D.songArtist.textContent = s ? s.artist : '—';
    D.songAlbum.textContent  = s ? s.album  : '—';
    D.timeTotal.textContent  = s ? fmt(s.sec) : '0:00';
    D.songTitle.style.opacity  = '1';
    D.songArtist.style.opacity = '1';
  }, 160);
}

function updateSeek() {
  const s   = song(S.songId);
  const dur = s ? s.sec : 0;
  const pct = dur > 0 ? (S.time / dur) * 100 : 0;
  D.seekFill.style.width      = `${pct}%`;
  D.seekThumb.style.left      = `${pct}%`;
  D.timeCurrent.textContent   = fmt(S.time);
}

function updatePlayUI() {
  const p = S.playing;
  D.btnPlay.querySelector('.ico-play').classList.toggle('d-none', p);
  D.btnPlay.querySelector('.ico-pause').classList.toggle('d-none', !p);
  D.artBox.classList.toggle('spin',   p);
  D.artGlow.classList.toggle('pulse', p);
}

function updateVolumeUI() {
  const v = S.muted ? 0 : S.volume;
  D.volFill.style.width      = `${v}%`;
  D.volThumb.style.left      = `${v}%`;
  D.volSlider.value           = v;
  D.volPct.textContent        = v;
  D.btnMute.querySelector('.ico-vol').classList.toggle('d-none', S.muted);
  D.btnMute.querySelector('.ico-muted').classList.toggle('d-none', !S.muted);
  D.volFill.style.opacity     = S.muted ? '0.3' : '1';
}

function updateShuffleUI() {
  D.btnShuffle.classList.toggle('on', S.shuffle);
}

function updateRepeatUI() {
  const one = S.repeat === 'one';
  const off = S.repeat === 'off';
  D.btnRepeat.classList.toggle('on', !off);
  D.btnRepeat.querySelector('.ico-repeat-all').classList.toggle('d-none', one);
  D.btnRepeat.querySelector('.ico-repeat-one').classList.toggle('d-none', !one);
}

/* ═══════════════════════ PLAYBACK ENGINE ═══════════════════════ */

function startTimer() {
  stopTimer();
  if (!S.playing || !S.songId) return;
  S._timer = setInterval(() => {
    const s = song(S.songId);
    if (!s) return;
    S.time++;
    updateSeek();
    if (S.time >= s.sec) onEnd();
  }, 1000);
}

function stopTimer() {
  if (S._timer) { clearInterval(S._timer); S._timer = null; }
}

function onEnd() {
  stopTimer();
  if (S.repeat === 'one') { S.time = 0; startTimer(); return; }
  const idx = S.queue.indexOf(S.songId);
  const hasNext = idx < S.queue.length - 1;
  if (hasNext) {
    doLoad(S.queue[idx + 1]); doPlay();
  } else if (S.repeat === 'all') {
    doLoad(S.queue[0]); doPlay();
  } else {
    S.playing = false; S.time = 0;
    updatePlayUI(); updateSeek();
  }
}

function doLoad(id) {
  S.songId = id; S.time = 0;
  updateArt(); updateMeta(); updateSeek();
  renderQueue();
}

function doPlay() {
  if (!S.songId) return;
  S.playing = true;
  updatePlayUI(); startTimer();
}

function doPause() {
  S.playing = false;
  updatePlayUI(); stopTimer();
}

/* ═══════════════════════ ACTIONS ═══════════════════════ */

function togglePlay() {
  if (!S.songId) {
    const p = pl(S.playlistId);
    if (p && p.ids.length) { doLoad(p.ids[0]); doPlay(); }
    return;
  }
  S.playing ? doPause() : doPlay();
}

function playNext() {
  const idx  = S.queue.indexOf(S.songId);
  const next = S.shuffle
    ? Math.floor(Math.random() * S.queue.length)
    : (idx + 1) % S.queue.length;
  doLoad(S.queue[next]); doPlay();
}

function playPrev() {
  if (S.time > 3) { S.time = 0; updateSeek(); return; }
  const idx  = S.queue.indexOf(S.songId);
  const prev = idx <= 0 ? S.queue.length - 1 : idx - 1;
  doLoad(S.queue[prev]); doPlay();
}

function selectSong(id) { doLoad(id); doPlay(); }

function loadPlaylist(id) {
  S.playlistId = id;
  const p = pl(id);
  S.queue = p ? [...p.ids] : [];

  if (S.queue.length === 0) {
    S.songId = null; S.time = 0; S.playing = false;
    stopTimer();
    updateArt(); updateMeta(); updateSeek(); updatePlayUI();
  } else {
    doLoad(S.queue[0]);
  }
  renderPlaylists();
  renderQueue();
}

function toggleFav(id) {
  SONGS[id].fav = !SONGS[id].fav;

  // Animate heart in queue
  const btn = D.queueList.querySelector(`.fav-btn[data-fav="${id}"]`);
  if (btn) {
    btn.classList.toggle('on', SONGS[id].fav);
    btn.classList.add('heart-pop');
    setTimeout(() => btn.classList.remove('heart-pop'), 400);
  }

  // Refresh sidebar count
  renderPlaylists();

  // If viewing favorites, reload queue
  if (S.playlistId === 'favorites') {
    const newIds = favIds();
    S.queue = [...newIds];
    if (!newIds.includes(S.songId)) {
      if (newIds.length) doLoad(newIds[0]);
      else { S.songId = null; doPause(); updateArt(); updateMeta(); updateSeek(); }
    }
    renderQueue();
  }
}

function setVolume(v) {
  S.volume = Math.max(0, Math.min(100, v));
  if (S.volume > 0 && S.muted) S.muted = false;
  updateVolumeUI();
}

/* ═══════════════════════ SEEK BAR ═══════════════════════ */

let _drag = false;

function seekAt(clientX) {
  const rect = D.seekWrap.getBoundingClientRect();
  const pct  = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  const s    = song(S.songId);
  if (!s) return;
  S.time = Math.floor(pct * s.sec);
  updateSeek();
}

D.seekWrap.addEventListener('mousedown', e => { _drag=true; seekAt(e.clientX); });
D.seekWrap.addEventListener('touchstart', e => { _drag=true; seekAt(e.touches[0].clientX); }, {passive:true});
document.addEventListener('mousemove', e => {
  if (!_drag) return;
  seekAt(e.clientX);
  const rect = D.seekWrap.getBoundingClientRect();
  D.seekHover.style.width = `${Math.max(0,Math.min(100,((e.clientX-rect.left)/rect.width)*100))}%`;
});
document.addEventListener('touchmove', e => {
  if (!_drag) return;
  seekAt(e.touches[0].clientX);
}, {passive:true});
document.addEventListener('mouseup',  () => { _drag=false; D.seekHover.style.width='0'; });
document.addEventListener('touchend', () => { _drag=false; D.seekHover.style.width='0'; });

D.seekWrap.addEventListener('mousemove', e => {
  if (_drag) return;
  const rect = D.seekWrap.getBoundingClientRect();
  D.seekHover.style.width = `${Math.max(0,Math.min(100,((e.clientX-rect.left)/rect.width)*100))}%`;
});
D.seekWrap.addEventListener('mouseleave', () => { if (!_drag) D.seekHover.style.width='0'; });

/* ═══════════════════════ BUTTON LISTENERS ═══════════════════════ */

D.btnPlay.addEventListener('click', togglePlay);
D.btnPrev.addEventListener('click', playPrev);
D.btnNext.addEventListener('click', playNext);

D.btnShuffle.addEventListener('click', () => { S.shuffle = !S.shuffle; updateShuffleUI(); });

D.btnRepeat.addEventListener('click', () => {
  const m = ['off','all','one'];
  S.repeat = m[(m.indexOf(S.repeat)+1) % m.length];
  updateRepeatUI();
});

D.btnMute.addEventListener('click', () => { S.muted = !S.muted; updateVolumeUI(); });

D.volSlider.addEventListener('input', e => setVolume(+e.target.value));

/* ═══════════════════════ KEYBOARD ═══════════════════════ */

document.addEventListener('keydown', e => {
  if (['INPUT','TEXTAREA'].includes(e.target.tagName)) return;
  const s = song(S.songId);
  switch (e.code) {
    case 'Space':       e.preventDefault(); togglePlay(); break;
    case 'ArrowRight':  e.preventDefault(); S.time = Math.min(S.time+10, s?.sec??0); updateSeek(); break;
    case 'ArrowLeft':   e.preventDefault(); S.time = Math.max(S.time-10, 0);         updateSeek(); break;
    case 'ArrowUp':     e.preventDefault(); setVolume(S.volume+5);  break;
    case 'ArrowDown':   e.preventDefault(); setVolume(S.volume-5);  break;
    case 'KeyN':        playNext();    break;
    case 'KeyP':        playPrev();    break;
    case 'KeyM':        S.muted=!S.muted; updateVolumeUI(); break;
    case 'KeyS':        S.shuffle=!S.shuffle; updateShuffleUI(); break;
  }
});

/* ═══════════════════════ INIT ═══════════════════════ */

(function init() {
  loadPlaylist('chill-vibes');   // loads queue, renders sidebar + queue
  updateVolumeUI();
  updateShuffleUI();
  updateRepeatUI();
})();
