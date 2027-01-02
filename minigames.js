(() => {
  'use strict';

  const VOCAB_KEY = 'lichhoc-vocab-v1';
  const BG_KEY = 'lichhoc-mg-bg-v1';
  const $ = (id) => document.getElementById(id);

  const THEMES = [
    ['paper',  'Giấy',      'Nền trơn như mọi trang', '#fcfaf5', '#f3ede0', 'none'],
    ['cat',    'Góc mèo',   'Mèo ngồi canh bạn học',   '#fae8d8', '#f3d4be', 'cat'],
    ['clouds', 'Mây trôi',   'Mây trắng trôi chậm',     '#dce8f5', '#f4f7fb', 'clouds'],
    ['sunset', 'Hoàng hôn', 'Tím hồng, mây lửng lơ',   '#d9c6e8', '#f8d8c8', 'clouds'],
    ['dawn',   'Bình minh', 'Đào hồng, nắng sớm',      '#fde3d4', '#fff5eb', 'clouds'],
    ['starry', 'Đêm sao',   'Sao lấp lánh nhẹ',        '#4f5578', '#8d8ab0', 'stars'],
    ['rain',   'Mưa rơi',   'Mưa xiên rơi nhẹ',        '#cfd8e0', '#eef2f5', 'rain'],
    ['snow',   'Tuyết rơi', 'Bông tuyết rơi chậm',     '#d8e2ec', '#f5f8fb', 'snow'],
    ['aurora', 'Cực quang', 'Dải sáng xanh tím lượn',  '#c7ece3', '#dcd0f5', 'aurora']
  ];

  const KEY_SOUNDS = [
    ['water',  'Giọt nước',  520,  'sine'],
    ['click',  'Phím click', 1200, 'square'],
    ['thock',  'Phím trầm',  180,  'triangle'],
    ['soft',   'Phím êm',    320,  'sine'],
    ['type',   'Máy chữ',    740,  'triangle'],
    ['bubble', 'Bong bóng',  440,  'sine'],
    ['wood',   'Gõ gỗ',      260,  'triangle'],
    ['music',  'Hộp nhạc',   880,  'sine']
  ];

  const bgCfg = Object.assign(
    {
      night: false,
      bg: 'cat',
      size: 'md',
      motion: true,
      sfx: true,
      keySoundOn: true,
      keySound: 'type'
    },
    (() => {
      try {
        return JSON.parse(localStorage.getItem(BG_KEY) || 'null') || {};
      } catch {
        return {};
      }
    })()
  );

  function saveBgCfg() {
    try {
      localStorage.setItem(BG_KEY, JSON.stringify(bgCfg));
    } catch {}
  }

  let audioCtx = null;
  function getAudioCtx() {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!audioCtx) audioCtx = new C();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playKeySound() {
    if (!bgCfg.keySoundOn) return;
    const found = KEY_SOUNDS.find((x) => x[0] === bgCfg.keySound) || KEY_SOUNDS[4];
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = found[3];
      o.frequency.setValueAtTime(found[2] * (0.95 + Math.random() * 0.1), ctx.currentTime);
      g.gain.setValueAtTime(0.045, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.07);
    } catch {}
  }

  function beep(type, enabled) {
    if (!enabled || !bgCfg.sfx) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type === 'hit' ? 'triangle' : 'sawtooth';
      o.frequency.value = type === 'hit' ? 660 : 210;
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.2);
    } catch {}
  }

  const CSS = `
    .mg-shell{display:flex;flex-direction:column;gap:14px}
    .mg-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:var(--card);border:1.5px solid var(--line);border-radius:20px;padding:12px 16px;box-shadow:var(--shadow-soft)}
    .mg-lobby{display:grid;grid-template-columns:minmax(260px,1.05fr) minmax(300px,1.25fr);gap:16px;background:var(--card);border:1.5px solid var(--line);border-radius:24px;padding:18px;box-shadow:var(--shadow-soft)}
    @media (max-width:860px){.mg-lobby{grid-template-columns:1fr}}
    .mg-preview{position:relative;border-radius:20px;border:1.5px solid var(--line);overflow:hidden;min-height:360px;background:linear-gradient(180deg,#dce8f5 0%,#f7efe8 62%,#f4d6d6 100%);display:flex;flex-direction:column;justify-content:space-between;padding:18px}
    .mg-preview h2{font-size:28px;margin:0}
    .mg-preview p{margin:6px 0 0;color:var(--soft);font-weight:700}
    .mg-mock-card{align-self:center;background:#fff;border:2px solid var(--line);border-radius:18px;padding:12px 16px;text-align:center;box-shadow:0 8px 0 rgba(74,53,96,.12);max-width:260px}
    .mg-slots{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:8px}
    .mg-slot{width:24px;height:28px;border-radius:6px;border:1.5px solid var(--line);display:grid;place-items:center;font:800 13px var(--fd);background:#fff}
    .mg-slot.hint{background:#ffd166}
    .mg-cfg{display:flex;flex-direction:column;gap:14px}
    .mg-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
    @media (max-width:560px){.mg-modes{grid-template-columns:1fr}}
    .mg-mode-btn{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;border-radius:16px;background:var(--card);border:1.5px solid var(--line);text-align:center}
    .mg-mode-btn.active{background:var(--li);box-shadow:0 0 0 2px var(--line)}
    .mg-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
    .mg-row-label{font-weight:800;min-width:110px}
    .mg-pills{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
    .mg-pill{min-height:36px;padding:6px 12px;border-radius:999px;font-size:13px}
    .mg-pill.active{background:var(--accent)}
    .mg-play-btn{width:100%;min-height:48px;font-size:16px;background:var(--accent)}
    .mg-stage{position:relative;border:1.5px solid var(--line);border-radius:24px;overflow:hidden;background:var(--card);box-shadow:var(--shadow-soft)}
    .mg-hud{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1.5px solid var(--line);background:color-mix(in srgb,var(--card) 90%,var(--bg))}
    .mg-hud-stats{display:flex;flex-wrap:wrap;gap:10px;font-weight:800;font-size:13px}
    .mg-canvas{display:block;width:100%;height:440px;touch-action:none}
    @media (max-width:640px){.mg-canvas{height:350px}}
    .mg-input-bar{display:flex;gap:10px;align-items:center;padding:12px 14px;border-top:1.5px solid var(--line);background:var(--card)}
    .mg-input-bar input{flex:1;font-size:16px;padding:10px 14px}
    .mg-overlay{position:absolute;inset:54px 0 64px;display:grid;place-items:center;background:rgba(36,28,49,.45);backdrop-filter:blur(2px)}
    .mg-modal{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:20px;max-width:360px;width:calc(100% - 28px);text-align:center;display:flex;flex-direction:column;gap:10px}
    .mg-bg-backdrop{position:fixed;inset:0;z-index:10000;background:rgba(36,28,49,.45);display:grid;place-items:center;padding:14px}
    .mg-bg-sheet{width:min(520px,100%);max-height:88vh;overflow:auto;background:#fcfaf5;color:#3c2e47;border:2px solid #e6ddd0;border-radius:24px;padding:18px;display:flex;flex-direction:column;gap:14px;box-shadow:0 18px 44px rgba(0,0,0,.22)}
    .mg-bg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
    .mg-bg-card{background:#fff;border:1.5px solid #e6ddd0;border-radius:14px;padding:7px;text-align:left;display:flex;flex-direction:column;gap:4px;box-shadow:none}
    .mg-bg-card.active{border-color:#e08a3c;box-shadow:0 0 0 2px rgba(224,138,60,.25)}
    .mg-bg-card b{font-size:13px}.mg-bg-card small{font-size:11px;color:#7a6c85;line-height:1.2}
    .mg-switch{width:46px;height:26px;border-radius:999px;border:none;background:#cbd5e1;position:relative;padding:0;box-shadow:none}
    .mg-switch.on{background:#386641}
    .mg-switch::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .18s}
    .mg-switch.on::after{transform:translateX(20px)}
    .mg-ks-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
    @media (max-width:520px){.mg-bg-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.mg-ks-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    .mg-size-sm #mgInput{font-size:14px}.mg-size-lg #mgInput{font-size:20px;padding:12px 16px}
  `;

  function injectStyle() {
    if (document.getElementById('mg-cat-css')) return;
    const s = document.createElement('style');
    s.id = 'mg-cat-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(VOCAB_KEY) || 'null');
      return { updatedAt: raw?.updatedAt || 0, decks: Array.isArray(raw?.decks) ? raw.decks : [] };
    } catch {
      return { updatedAt: 0, decks: [] };
    }
  }

  function saveStore(store) {
    store.updatedAt = Date.now();
    try { localStorage.setItem(VOCAB_KEY, JSON.stringify(store)); } catch {}
    if (typeof window.onVocabSave === 'function') window.onVocabSave(store);
  }

  function flattenPool(includeMastered) {
    const store = loadStore();
    const now = Date.now();
    const list = [];
    for (const d of store.decks) {
      for (const c of (d.cards || [])) {
        const word = String(c.word || c.term || c.front || '').trim();
        const meaning = String(c.meaning || c.def || c.back || '').trim();
        if (!word || !meaning) continue;
        const reps = Number(c.srs?.reps ?? c.reps ?? 0);
        const interval = Number(c.srs?.interval ?? c.interval ?? 0);
        const due = Number(c.srs?.due ?? c.due ?? 0);
        const mastered = reps >= 4 && interval >= 14;
        if (!includeMastered && mastered) continue;
        list.push({
          deckId: d.id,
          deckName: d.name || '',
          card: c,
          word,
          ipa: String(c.ipa || c.phonetic || '').trim(),
          meaning,
          isDue: !due || due <= now
        });
      }
    }
    if (list.length) return list;
    return [
      { word: 'cloud', ipa: '/klaʊd/', meaning: 'đám mây' },
      { word: 'album', ipa: '/ˈæl.bəm/', meaning: 'album nhạc' },
      { word: 'go ahead', ipa: '/ɡəʊ əˈhed/', meaning: 'tiếp diễn / bắt đầu' },
      { word: 'focus', ipa: '/ˈfəʊ.kəs/', meaning: 'tập trung' },
      { word: 'habit', ipa: '/ˈhæb.ɪt/', meaning: 'thói quen' },
      { word: 'streak', ipa: '/striːk/', meaning: 'chuỗi liên tiếp' }
    ];
  }

  function norm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function speak(text, enabled) {
    if (!enabled || !text || !('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      speechSynthesis.speak(u);
    } catch {}
  }

  const cfg = {
    mode: 'word_to_meaning',
    hint: 'medium',
    speed: 3,
    lives: 3,
    count: 20,
    includeMastered: false,
    music: true,
    sound: true
  };

  let state = null;
  let rafId = 0;
  let lastTs = 0;
  let hostEl = null;
  let activeBgObs = null;

  const escCat = (v) => String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    lastTs = 0;
  }

  function pickWord(pool, used) {
    const fresh = pool.filter((x) => !used.has(x.word));
    const src = fresh.length ? fresh : pool;
    const item = src[Math.floor(Math.random() * src.length)];
    used.add(item.word);
    return item;
  }

  function makeBubble(pool, used, canvasW, idx) {
    const item = pickWord(pool, used);
    const answer = cfg.mode === 'word_to_meaning' ? item.meaning : item.word;
    const chars = [...answer];
    const revealed = new Set();
    if (cfg.hint === 'easy') {
      revealed.add(0);
      if (chars.length > 3) revealed.add(chars.length - 1);
    } else if (cfg.hint === 'medium') {
      revealed.add(0);
    }
    const lanes = [0.22, 0.52, 0.8];
    const laneX = lanes[idx % lanes.length] * canvasW;
    return {
      item,
      answer,
      chars,
      revealed,
      x: Math.max(120, Math.min(canvasW - 120, laneX + (Math.random() * 36 - 18))),
      y: -44 - idx * 80,
      speed: (14 + cfg.speed * 6.5) * (0.86 + Math.random() * 0.28)
    };
  }

  function markCardSrs(item, ok) {
    if (!item?.card) return;
    const store = loadStore();
    const deck = store.decks.find((d) => d.id === item.deckId);
    const card = deck?.cards?.find((c) => c === item.card || (c.word && c.word === item.word));
    if (!card) return;
    const srs = Object.assign({ reps: 0, interval: 0, ease: 2.5, due: 0 }, card.srs || {});
    if (ok) {
      srs.reps += 1;
      srs.interval = srs.reps === 1 ? 1 : Math.min(30, Math.round((srs.interval || 1) * 1.8));
      srs.due = Date.now() + srs.interval * 864e5;
    } else {
      srs.reps = 0;
      srs.interval = 0;
      srs.due = Date.now() + 10 * 60 * 1000;
    }
    card.srs = srs;
    saveStore(store);
  }

  function startGame() {
    const pool = flattenPool(cfg.includeMastered);
    const limit = cfg.count >= 999 ? pool.length : Math.min(cfg.count, Math.max(pool.length, 6));
    const canvas = $('mgCanvas');
    const w = canvas ? canvas.clientWidth || 760 : 760;
    const used = new Set();
    state = {
      running: true,
      paused: false,
      gameOver: false,
      score: 0,
      level: 1,
      streak: 0,
      caught: 0,
      totalTarget: limit,
      lives: cfg.lives,
      pool,
      used,
      bubbles: [makeBubble(pool, used, w, 0), makeBubble(pool, used, w, 1)],
      flash: 0,
      catMood: 'normal',
      catTimer: 0,
      missedItem: null,
      missedTimer: 0
    };
    if (cfg.mode === 'audio_to_word') speak(state.bubbles[0].item.word, cfg.sound);
    render();
    startLoop();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCatHero(ctx, catX, catY, mood) {
    ctx.save();
    ctx.fillStyle = '#e5a93c';
    roundRect(ctx, catX + 34, catY - 46, 16, 46, 8);
    ctx.fill();
    ctx.fillStyle = '#2a9d8f';
    ctx.fillRect(catX + 36, catY - 30, 12, 6);
    ctx.fillRect(catX + 36, catY - 18, 12, 6);

    ctx.fillStyle = '#7e848d';
    ctx.beginPath();
    ctx.ellipse(catX, catY, 46, 36, 0, 0, Math.PI * 2);
    ctx.fill();

    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(catX + dir * 24, catY - 22);
      ctx.lineTo(catX + dir * 35, catY - 46);
      ctx.lineTo(catX + dir * 6, catY - 32);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#e63946';
    roundRect(ctx, catX - 40, catY - 20, 80, 11, 5);
    ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.font = '800 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', catX, catY - 10);

    ctx.fillStyle = '#fff';
    ctx.font = '800 15px sans-serif';
    ctx.fillText(mood === 'sad' ? '╥ ╥' : mood === 'happy' ? '^ ◡ ^' : '• ◡ •', catX, catY + 8);
    ctx.restore();
  }

  function drawScene(canvas) {
    if (!canvas || !state) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 760;
    const h = canvas.clientHeight || 460;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);

    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
    sky.addColorStop(0, bgCfg.night ? '#262b44' : '#cfe2f3');
    sky.addColorStop(1, bgCfg.night ? '#3d456b' : '#edf4fa');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255, 243, 196, 0.85)';
    ctx.beginPath();
    ctx.arc(w - 92, 74, 34, 0, Math.PI * 2);
    ctx.fill();

    const tick = bgCfg.motion ? performance.now() * 0.015 : 0;
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 250 + tick) % (w + 140)) - 70;
      const cy = 62 + i * 54;
      roundRect(ctx, cx, cy, 86, 20, 10);
      ctx.fill();
    }

    const baseY = h - 78;
    const houseW = 104;
    const palette = [
      ['#f3d5c8', '#e29578'],
      ['#f7ede2', '#8ecae6'],
      ['#e9d8a6', '#d4a373'],
      ['#fde2e4', '#f28482']
    ];
    for (let x = -12; x < w + houseW; x += houseW) {
      const p = palette[Math.abs(Math.floor(x / houseW)) % palette.length];
      ctx.fillStyle = p[0];
      ctx.fillRect(x, baseY - 46, houseW - 10, 48);
      ctx.fillStyle = p[1];
      ctx.beginPath();
      ctx.moveTo(x - 6, baseY - 46);
      ctx.lineTo(x + (houseW - 10) / 2, baseY - 78);
      ctx.lineTo(x + houseW - 4, baseY - 46);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#f2b8c6';
    ctx.fillRect(0, baseY, w, 78);
    ctx.fillStyle = '#e5989b';
    ctx.fillRect(0, baseY, w, 6);

    for (const b of state.bubbles) {
      const label = cfg.mode === 'audio_to_word'
        ? '🔊 Nghe từ'
        : cfg.mode === 'word_to_meaning'
          ? b.item.word
          : b.item.meaning;
      const boxW = Math.min(230, Math.max(122, label.length * 10 + 36));
      const boxH = 44;
      const bx = b.x - boxW / 2;
      const by = b.y;

      ctx.fillStyle = '#d8ece8';
      ctx.strokeStyle = '#3d7a74';
      ctx.lineWidth = 2;
      roundRect(ctx, bx, by, boxW, boxH, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1f2937';
      ctx.font = '800 16px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label.slice(0, 26), b.x, by + 28);

      if (b.item.ipa && cfg.mode !== 'audio_to_word') {
        ctx.fillStyle = '#64748b';
        ctx.font = '700 12px Nunito, sans-serif';
        ctx.fillText(b.item.ipa, b.x, by + boxH + 16);
      }

      const total = b.chars.length;
      const slotW = 18;
      const gap = 4;
      const totalW = total * slotW + (total - 1) * gap;
      const sx = b.x - totalW / 2;
      for (let i = 0; i < total; i++) {
        if (b.chars[i] === ' ') continue;
        const open = b.revealed.has(i);
        const rx = sx + i * (slotW + gap);
        const ry = by + boxH + (b.item.ipa ? 24 : 10);
        ctx.fillStyle = open ? '#f59e0b' : '#ffffff';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        roundRect(ctx, rx, ry, slotW, 20, 4);
        ctx.fill();
        ctx.stroke();
        if (open) {
          ctx.fillStyle = '#fff';
          ctx.font = '800 11px Nunito, sans-serif';
          ctx.fillText(b.chars[i].toUpperCase(), rx + slotW / 2, ry + 14);
        }
      }
    }

    const catX = w / 2;
    const catY = baseY - 12;
    drawCatHero(ctx, catX, catY, state.catMood);

    if (state.missedItem && state.missedTimer > 0) {
      const m = state.missedItem;
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.missedTimer / 0.6);
      ctx.fillStyle = '#fff9db';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.8;
      roundRect(ctx, catX - 135, catY - 110, 270, 44, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#292524';
      ctx.font = '800 13px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${m.word} — ${m.meaning}`.slice(0, 42), catX, catY - 83);
      ctx.restore();
    }

    if (state.flash > 0) {
      ctx.fillStyle = `rgba(134, 239, 172, ${state.flash * 0.25})`;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  function step(ts) {
    if (!state || !state.running) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.06, (ts - lastTs) / 1000);
    lastTs = ts;

    const canvas = $('mgCanvas');
    const w = canvas ? canvas.clientWidth || 760 : 760;
    const h = canvas ? canvas.clientHeight || 460 : 460;

    if (!state.paused && !state.gameOver) {
      if (state.flash > 0) state.flash = Math.max(0, state.flash - dt * 2.4);
      if (state.catTimer > 0 && (state.catTimer -= dt) <= 0) state.catMood = 'normal';
      if (state.missedTimer > 0 && (state.missedTimer -= dt) <= 0) state.missedItem = null;

      for (let i = 0; i < state.bubbles.length; i++) {
        const b = state.bubbles[i];
        b.y += b.speed * (1 + (state.level - 1) * 0.08) * dt;
        if (b.y > h - 145) {
          markCardSrs(b.item, false);
          beep('miss', cfg.sound);
          state.streak = 0;
          state.catMood = 'sad';
          state.catTimer = 1.2;
          state.missedItem = b.item;
          state.missedTimer = 2.8;
          if (cfg.lives < 999) state.lives -= 1;
          if (state.lives <= 0) {
            state.gameOver = true;
            state.running = false;
            render();
            return;
          }
          state.bubbles[i] = makeBubble(state.pool, state.used, w, i);
          syncHud();
        }
      }
    }

    drawScene(canvas);
    rafId = requestAnimationFrame(step);
  }

  function startLoop() {
    stopLoop();
    rafId = requestAnimationFrame(step);
  }

  function syncHud() {
    const hud = $('mgHudStats');
    if (!hud || !state) return;
    const hearts = cfg.lives >= 999 ? '∞' : '❤️'.repeat(Math.max(0, state.lives));
    hud.textContent = `⭐ ${state.score} · 🔥 x${state.streak} · ✓ ${state.caught}/${state.totalTarget} · ${hearts}`;
  }

  function checkAnswer(val) {
    if (!state || !state.running || state.paused) return;
    const q = norm(val);
    if (!q) return;

    const idx = state.bubbles.findIndex((b) => norm(b.answer) === q);
    if (idx === -1) return;

    const hit = state.bubbles[idx];
    markCardSrs(hit.item, true);
    beep('hit', cfg.sound);

    state.caught += 1;
    state.streak += 1;
    state.score += 10 + Math.min(20, state.streak * 2);
    state.level = 1 + Math.floor(state.caught / 5);
    state.flash = 1;
    state.catMood = 'happy';
    state.catTimer = 1;

    const inp = $('mgInput');
    if (inp) inp.value = '';

    if (state.caught >= state.totalTarget) {
      state.gameOver = true;
      state.running = false;
      stopLoop();
      render();
      return;
    }

    const canvas = $('mgCanvas');
    const w = canvas ? canvas.clientWidth || 760 : 760;
    state.bubbles[idx] = makeBubble(state.pool, state.used, w, idx);
    if (cfg.mode === 'audio_to_word') speak(state.bubbles[idx].item.word, cfg.sound);
    syncHud();
  }

  function svgPreview(id, night) {
    const t = THEMES.find((x) => x[0] === id) || THEMES[0];
    const c1 = night ? '#242138' : t[3];
    const c2 = night ? '#3c345c' : t[4];
    return `<svg viewBox="0 0 130 62" width="100%" height="62" style="display:block;border-radius:10px"><defs><linearGradient id="g_${id}_${night ? 1 : 0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="130" height="62" fill="url(#g_${id}_${night ? 1 : 0})"/></svg>`;
  }

  function applyThemeNow() {
    const shell = document.querySelector('.mg-shell');
    if (shell) {
      shell.classList.remove('mg-size-sm', 'mg-size-md', 'mg-size-lg');
      shell.classList.add('mg-size-' + bgCfg.size);
    }
  }

  function openBgSheet() {
    document.querySelector('.mg-bg-backdrop')?.remove();
    const back = document.createElement('div');
    back.className = 'mg-bg-backdrop';
    const sheet = document.createElement('div');
    sheet.className = 'mg-bg-sheet';
    sheet.innerHTML = `
      <div class="bar"><h2 class="grow">Nền màn luyện</h2><button type="button" class="mini" id="mgBgClose">✕</button></div>
      <div class="sub">Áp cho mọi màn luyện, đổi lúc nào cũng được.</div>
      <div class="mg-pills">
        <button type="button" class="mg-pill ${!bgCfg.night ? 'active' : ''}" id="mgDay">☀️ Ban ngày</button>
        <button type="button" class="mg-pill ${bgCfg.night ? 'active' : ''}" id="mgNight">🌙 Ban đêm</button>
      </div>
      <div class="mg-bg-grid" id="mgBgGrid"></div>
      <div class="mg-row"><div><b>Tiếng gõ phím</b></div><button type="button" class="mg-switch ${bgCfg.keySoundOn ? 'on' : ''}" data-sw="keySoundOn"></button></div>
      <div class="mg-ks-grid" id="mgKsGrid"></div>
    `;
    back.appendChild(sheet);
    document.body.appendChild(back);
    const grid = sheet.querySelector('#mgBgGrid');
    grid.innerHTML = THEMES.map(([id, name, desc]) => `<button type="button" class="mg-bg-card ${bgCfg.bg === id ? 'active' : ''}" data-bg="${id}">${svgPreview(id, bgCfg.night)}<b>${name}</b><small>${desc}</small></button>`).join('');
    grid.querySelectorAll('[data-bg]').forEach((el) => { el.onclick = () => { bgCfg.bg = el.dataset.bg; saveBgCfg(); openBgSheet(); }; });
    const ks = sheet.querySelector('#mgKsGrid');
    ks.innerHTML = KEY_SOUNDS.map(([id, name]) => `<button type="button" class="mg-pill ${bgCfg.keySound === id ? 'active' : ''}" data-ks="${id}">${name}</button>`).join('');
    ks.querySelectorAll('[data-ks]').forEach((el) => { el.onclick = () => { bgCfg.keySound = el.dataset.ks; bgCfg.keySoundOn = true; saveBgCfg(); playKeySound(); openBgSheet(); }; });
    sheet.querySelector('#mgBgClose').onclick = () => back.remove();
    back.onclick = (e) => { if (e.target === back) back.remove(); };
    sheet.querySelector('#mgDay').onclick = () => { bgCfg.night = false; saveBgCfg(); openBgSheet(); };
    sheet.querySelector('#mgNight').onclick = () => { bgCfg.night = true; saveBgCfg(); openBgSheet(); };
    sheet.querySelector('[data-sw]').onclick = (e) => { bgCfg.keySoundOn = !bgCfg.keySoundOn; saveBgCfg(); e.currentTarget.classList.toggle('on', bgCfg.keySoundOn); };
  }

  function attachBgButton(root) {
    if (!root || root.querySelector('#mgBgOpen')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'mgBgOpen';
    b.className = 'mini';
    b.textContent = '🎨 Nền luyện';
    b.onclick = openBgSheet;
    const hudPills = root.querySelector('.mg-hud .mg-pills');
    const topBar = root.querySelector('.mg-top');
    if (hudPills) hudPills.prepend(b);
    else if (topBar) topBar.append(b);
  }

  function bindKeySoundOnce() {
    const inp = $('mgInput');
    if (!inp || inp.dataset.ksBound) return;
    inp.dataset.ksBound = '1';
    inp.addEventListener('keydown', (e) => {
      if (e.key.length === 1 || e.key === 'Backspace') playKeySound();
    });
  }

  function ensureCatLobbyStyle() {
    if (document.getElementById('ccLobbyStyle')) return;
    const s = document.createElement('style');
    s.id = 'ccLobbyStyle';
    s.textContent = `
      .cc-lobby{display:grid;grid-template-columns:minmax(310px,0.96fr) minmax(380px,1.24fr);border-radius:26px;overflow:hidden;border:1.5px solid #e7decb;background:#fffdf9;box-shadow:0 16px 36px rgba(45,34,56,.1)}
      @media (max-width:860px){.cc-lobby{grid-template-columns:1fr}}
      .cc-left{position:relative;padding:26px 20px 18px;background:linear-gradient(180deg,#d8e6f3 0%,#eef4f9 68%,#f6d4dc 68%,#f4c2ce 100%);display:flex;flex-direction:column;justify-content:space-between;min-height:470px}
      .cc-left h2{margin:0;text-align:center;font-size:32px;color:#1f2937}
      .cc-left p{margin:6px 0 0;text-align:center;color:#4b5563;font-weight:700;font-size:14px}
      .cc-bubble-demo{align-self:flex-start;margin:18px 0 0 18px;background:#d8ece8;border:2px solid #3d7a74;border-radius:20px;padding:8px 20px;font-weight:900;font-size:20px;color:#1f2937;position:relative}
      .cc-bubble-demo::after{content:"";position:absolute;right:-11px;top:11px;border:8px solid transparent;border-left-color:#3d7a74}
      .cc-slots{display:flex;gap:5px;margin:8px 0 0 18px;align-items:center}
      .cc-slot{width:24px;height:28px;border-radius:6px;background:#fff;border:1.5px solid #cbd5e1;display:grid;place-items:center;font-weight:900;font-size:13px}
      .cc-slot.on{background:#f59e0b;border-color:#d97706;color:#fff}
      .cc-keys{display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:800;color:#475569;z-index:2}
      .cc-key{background:#fff;border:1.5px solid #cbd5e1;border-radius:7px;padding:4px 9px;box-shadow:0 2px 0 #cbd5e1;color:#1f2937}
      .cc-right{padding:24px 26px;display:flex;flex-direction:column;gap:16px;background:#fff}
      .cc-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
      .cc-mode{position:relative;border:1.5px solid #e5e7eb;background:#fafafa;border-radius:18px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;font-weight:800;color:#374151}
      .cc-mode.active{border-color:#f59e0b;background:#fef6e7}
      .cc-mode.active::after{content:"✓";position:absolute;top:8px;right:8px;width:20px;height:20px;border-radius:999px;background:#d97706;color:#fff;font-size:12px;display:grid;place-items:center}
      .cc-row{display:grid;grid-template-columns:130px 1fr;gap:12px;align-items:center}
      @media (max-width:600px){.cc-row{grid-template-columns:1fr}}
      .cc-lbl b{display:block;font-size:15px;color:#1f2937}.cc-lbl small{color:#6b7280;font-weight:700}
      .cc-seg{display:inline-flex;background:#f3f4f6;padding:4px;border-radius:14px;gap:4px}
      .cc-pill{border:none;background:transparent;border-radius:10px;padding:8px 16px;font-weight:800;color:#4b5563;cursor:pointer}
      .cc-pill.active{background:#fef3c7;color:#92400e;box-shadow:0 1px 3px rgba(0,0,0,.08)}
      .cc-track{display:flex;align-items:center;gap:6px;max-width:360px}
      .cc-node{width:34px;height:34px;border-radius:999px;border:2px solid #d97706;background:#fff;color:#92400e;font-weight:900;cursor:pointer;flex:0 0 auto}
      .cc-node.active{width:42px;height:42px;background:#f59e0b;color:#fff}
      .cc-line{flex:1;height:3px;background:#e5a93c}
      .cc-stepper{display:inline-flex;align-items:center;gap:10px;background:#f9fafb;border:1.5px solid #e5e7eb;border-radius:12px;padding:4px 10px}
      .cc-stepper button{border:none;background:transparent;font-size:18px;font-weight:900;color:#6b7280;cursor:pointer;padding:0 6px}
      .cc-toggles{display:flex;justify-content:space-around;flex-wrap:wrap;gap:14px;padding-top:6px}
      .cc-tog{display:flex;flex-direction:column;align-items:center;gap:6px;font-weight:800;font-size:13px;color:#374151}
      .cc-paw{width:54px;height:28px;border-radius:999px;border:none;background:#e5e7eb;position:relative;cursor:pointer;transition:.2s}
      .cc-paw.on{background:#f59e0b}
      .cc-paw::after{content:"🐾";position:absolute;top:2px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:12px;transition:.2s}
      .cc-paw.on::after{transform:translateX(24px)}
      .cc-start{width:100%;height:56px;border:none;border-radius:16px;background:linear-gradient(180deg,#f6b84e,#ea9a26);color:#1f2937;font-size:19px;font-weight:900;cursor:pointer;box-shadow:0 5px 0 #c67c14;display:flex;align-items:center;justify-content:center;gap:12px}
      .cc-kbd{background:rgba(255,255,255,.55);padding:4px 10px;border-radius:8px;font-size:13px}
    `;
    document.head.appendChild(s);
  }

  function renderLobby(container) {
    stopLoop();
    ensureCatLobbyStyle();
    const pool = flattenPool(cfg.includeMastered);
    const sample = pool[0] || { word: 'cloud', ipa: '/klaʊd/', meaning: 'đám mây' };
    const hintChars = [...(cfg.mode === 'word_to_meaning' ? sample.meaning : sample.word)].slice(0, 6);

    const top = document.createElement('div');
    top.className = 'mg-top';
    top.innerHTML = `<b>🐱 Mèo bắt chữ · Bộ từ: ${pool.length} từ</b>`;
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'mini';
    back.textContent = '← Về Từ vựng';
    back.onclick = () => {
      if (typeof window.setVocabSubTab === 'function') window.setVocabSubTab('hub');
      else if (typeof goTo === 'function') goTo('vocab');
    };
    top.appendChild(back);

    const lobby = document.createElement('div');
    lobby.className = 'cc-lobby';
    lobby.innerHTML = `
      <div class="cc-left">
        <div>
          <h2>Mèo bắt chữ</h2>
          <p>${cfg.mode === 'word_to_meaning' ? 'Gõ nghĩa tiếng Việt. Bạn có thể gõ không dấu.' : 'Gõ từ tiếng Anh trước khi bong bóng rơi tới mèo.'}</p>
          <div class="cc-bubble-demo">${escCat(cfg.mode === 'word_to_meaning' ? sample.word : sample.meaning)}</div>
          <div class="sub" style="margin:6px 0 0 22px">${escCat(sample.ipa || '')}</div>
          <div class="cc-slots">
            ${hintChars.map((ch, i) => `<span class="cc-slot ${i === 0 ? 'on' : ''}">${i === 0 ? escCat(ch.toUpperCase()) : ''}</span>`).join('')}
          </div>
        </div>
        <div style="display:flex;justify-content:center;font-size:66px;line-height:1;filter:drop-shadow(0 6px 0 rgba(0,0,0,.08))">🐱</div>
        <div class="cc-keys">
          <span>Gõ</span>
          ${[...'đám mây'].filter((c) => c !== ' ').map((c) => `<span class="cc-key">${escCat(c)}</span>`).join('')}
        </div>
      </div>

      <div class="cc-right">
        <div style="font-weight:900;font-size:16px;color:#1f2937">Kiểu chơi</div>
        <div class="cc-modes">
          ${[
            ['meaning_to_word', '📖', 'Nghĩa → Từ'],
            ['audio_to_word', '🎧', 'Nghe → Từ'],
            ['word_to_meaning', '🔤', 'Từ → Nghĩa']
          ].map(([id, ico, lbl]) => `
            <button type="button" class="cc-mode ${cfg.mode === id ? 'active' : ''}" data-mode="${id}">
              <span style="font-size:28px">${ico}</span><span>${lbl}</span>
            </button>
          `).join('')}
        </div>

        <div class="cc-row">
          <div class="cc-lbl"><b>💡 Gợi ý</b><small>Hé 1 chữ</small></div>
          <div class="cc-seg">
            ${[['easy', 'Dễ'], ['medium', 'Vừa'], ['hard', 'Khó']].map(([v, l]) => `
              <button type="button" class="cc-pill ${cfg.hint === v ? 'active' : ''}" data-hint="${v}">${l}</button>
            `).join('')}
          </div>
        </div>

        <div class="cc-row">
          <div class="cc-lbl"><b>⚡ Tốc độ rơi</b><small>${(8.5 - cfg.speed * 0.6).toFixed(1).replace('.', ',')} giây/từ</small></div>
          <div class="cc-track">
            ${[1, 2, 3, 4, 5].map((n, i) => `
              <button type="button" class="cc-node ${cfg.speed === n ? 'active' : ''}" data-spd="${n}">${n}</button>
              ${i < 4 ? '<span class="cc-line"></span>' : ''}
            `).join('')}
          </div>
        </div>

        <div class="cc-row">
          <div class="cc-lbl"><b>❤️ Số mạng</b></div>
          <div class="cc-seg">
            <button type="button" class="cc-pill ${cfg.lives === 3 ? 'active' : ''}" data-lives="3">3 mạng</button>
            <button type="button" class="cc-pill ${cfg.lives >= 999 ? 'active' : ''}" data-lives="999">Vô hạn</button>
          </div>
        </div>

        <div class="cc-row">
          <div class="cc-lbl"><b>📚 Số từ</b><small>Bài có ${pool.length} từ</small></div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <div class="cc-stepper">
              <button type="button" id="ccMinus">−</button>
              <b id="ccCountVal">${cfg.count >= 999 ? pool.length : cfg.count}</b>
              <button type="button" id="ccPlus">+</button>
            </div>
            ${[10, 20, 30].map((n) => `<button type="button" class="cc-pill ${cfg.count === n ? 'active' : ''}" data-cnt="${n}">${n}</button>`).join('')}
            <button type="button" class="cc-pill ${cfg.count >= 999 ? 'active' : ''}" data-cnt="999">Cả bài</button>
          </div>
        </div>

        <div class="cc-toggles">
          <div class="cc-tog"><span>☑ Gồm từ đã thuộc</span><button type="button" class="cc-paw ${cfg.includeMastered ? 'on' : ''}" id="ccMaster"></button></div>
          <div class="cc-tog"><span>🎵 Nhạc nền</span><button type="button" class="cc-paw ${cfg.music ? 'on' : ''}" id="ccMusic"></button></div>
          <div class="cc-tog"><span>🔊 Âm thanh</span><button type="button" class="cc-paw ${cfg.sound ? 'on' : ''}" id="ccSound"></button></div>
        </div>

        <button type="button" class="cc-start" id="ccPlay">▶ Chơi <span class="cc-kbd">Enter</span></button>
      </div>
    `;

    lobby.querySelectorAll('[data-mode]').forEach((b) => { b.onclick = () => { cfg.mode = b.dataset.mode; render(); }; });
    lobby.querySelectorAll('[data-hint]').forEach((b) => { b.onclick = () => { cfg.hint = b.dataset.hint; render(); }; });
    lobby.querySelectorAll('[data-spd]').forEach((b) => { b.onclick = () => { cfg.speed = Number(b.dataset.spd); render(); }; });
    lobby.querySelectorAll('[data-lives]').forEach((b) => { b.onclick = () => { cfg.lives = Number(b.dataset.lives); render(); }; });
    lobby.querySelectorAll('[data-cnt]').forEach((b) => { b.onclick = () => { cfg.count = Number(b.dataset.cnt); render(); }; });
    lobby.querySelector('#ccMinus').onclick = () => { cfg.count = Math.max(5, (cfg.count >= 999 ? pool.length : cfg.count) - 5); render(); };
    lobby.querySelector('#ccPlus').onclick = () => { cfg.count = Math.min(pool.length || 50, (cfg.count >= 999 ? pool.length : cfg.count) + 5); render(); };
    lobby.querySelector('#ccMaster').onclick = () => { cfg.includeMastered = !cfg.includeMastered; render(); };
    lobby.querySelector('#ccMusic').onclick = () => { cfg.music = !cfg.music; render(); };
    lobby.querySelector('#ccSound').onclick = () => { cfg.sound = !cfg.sound; render(); };
    lobby.querySelector('#ccPlay').onclick = startGame;

    container.replaceChildren(top, lobby);
  }

  function renderStage(container) {
    const stage = document.createElement('div');
    stage.className = 'mg-stage';

    const hud = document.createElement('div');
    hud.className = 'mg-hud';
    const stats = document.createElement('div');
    stats.id = 'mgHudStats';
    stats.className = 'mg-hud-stats';
    hud.appendChild(stats);

    const actions = document.createElement('div');
    actions.className = 'mg-pills';

    const pauseBtn = document.createElement('button');
    pauseBtn.type = 'button';
    pauseBtn.className = 'mini';
    pauseBtn.textContent = state.paused ? '▶ Tiếp tục' : '❚❚ Tạm dừng';
    pauseBtn.onclick = () => { state.paused = !state.paused; render(); };

    const quitBtn = document.createElement('button');
    quitBtn.type = 'button';
    quitBtn.className = 'mini';
    quitBtn.textContent = 'Cài đặt';
    quitBtn.onclick = () => { state = null; render(); };

    actions.append(pauseBtn, quitBtn);
    hud.appendChild(actions);
    stage.appendChild(hud);

    const canvas = document.createElement('canvas');
    canvas.id = 'mgCanvas';
    canvas.className = 'mg-canvas';
    canvas.style.height = '460px';
    stage.appendChild(canvas);

    if (state.gameOver) {
      const ov = document.createElement('div');
      ov.className = 'mg-overlay';
      const won = state.caught >= state.totalTarget;
      ov.innerHTML = `
        <div class="mg-modal">
          <h2>${won ? '🎉 Hoàn thành ván!' : '😿 Hết mạng rồi!'}</h2>
          <div>Điểm: <b>${state.score}</b> · Bắt được: <b>${state.caught}/${state.totalTarget}</b></div>
          <div class="mg-pills" style="justify-content:center;margin-top:6px">
            <button type="button" class="primary" id="mgRetry">Chơi lại</button>
            <button type="button" id="mgLobby">Đổi cài đặt</button>
          </div>
        </div>`;
      stage.appendChild(ov);
      ov.querySelector('#mgRetry').onclick = startGame;
      ov.querySelector('#mgLobby').onclick = () => { state = null; render(); };
    }

    const bar = document.createElement('div');
    bar.className = 'mg-input-bar';
    const inp = document.createElement('input');
    inp.id = 'mgInput';
    inp.type = 'text';
    inp.autocomplete = 'off';
    inp.placeholder = cfg.mode === 'word_to_meaning' ? 'Gõ nghĩa tiếng Việt…' : 'Gõ từ tiếng Anh…';

    let clearErrTimer = 0;
    inp.oninput = () => {
      clearTimeout(clearErrTimer);
      const val = inp.value;
      const q = norm(val);
      if (!q) { inp.style.borderColor = ''; return; }
      checkAnswer(val);
      if (!inp.value) { inp.style.borderColor = ''; return; }
      const hasPrefix = state?.bubbles?.some((b) => norm(b.answer).startsWith(q));
      if (!hasPrefix) {
        inp.style.borderColor = 'var(--warn)';
        clearErrTimer = setTimeout(() => {
          if (inp.value === val) { inp.value = ''; inp.style.borderColor = ''; }
        }, 280);
      } else {
        inp.style.borderColor = '';
      }
    };

    inp.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (inp.value) { inp.value = ''; inp.style.borderColor = ''; }
        else { state.paused = !state.paused; render(); }
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        checkAnswer(inp.value);
        inp.value = '';
        inp.style.borderColor = '';
      }
      if (e.key === 'Tab' && state?.bubbles?.[0]) {
        e.preventDefault();
        const b = state.bubbles[0];
        const nextIdx = b.chars.findIndex((_, i) => !b.revealed.has(i) && b.chars[i] !== ' ');
        if (nextIdx >= 0) b.revealed.add(nextIdx);
      }
    };

    bar.appendChild(inp);
    stage.appendChild(bar);

    container.replaceChildren(stage);
    syncHud();
    drawScene(canvas);
    setTimeout(() => inp.focus(), 20);
  }

  function render() {
    if (!hostEl) return;
    injectStyle();
    const shell = document.createElement('div');
    shell.className = 'mg-shell';
    if (state && (state.running || state.gameOver)) renderStage(shell);
    else renderLobby(shell);
    hostEl.replaceChildren(shell);
    attachBgButton(hostEl);
    applyThemeNow();
    bindKeySoundOnce();
  }

  window.CatCatcherGame = {
    mount(el) {
      hostEl = el;
      render();
      if (activeBgObs) activeBgObs.disconnect();
      activeBgObs = new MutationObserver(() => {
        attachBgButton(el);
        applyThemeNow();
        bindKeySoundOnce();
      });
      activeBgObs.observe(el, { childList: true, subtree: true });
      el._mgBgObs = activeBgObs;
    },
    unmount() {
      if (activeBgObs) {
        activeBgObs.disconnect();
        activeBgObs = null;
      }
      if (hostEl?._mgBgObs) {
        hostEl._mgBgObs.disconnect();
        hostEl._mgBgObs = null;
      }
      stopLoop();
      state = null;
      hostEl = null;
    }
  };

  function createSimpleStage(el, titleText, onBackToLobby) {
    injectStyle();
    const shell = document.createElement('div');
    shell.className = 'mg-shell';

    const top = document.createElement('div');
    top.className = 'mg-top';
    top.innerHTML = `<b>${titleText}</b>`;
    const actions = document.createElement('div');
    actions.className = 'mg-pills';
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'mini';
    back.textContent = '↻ Ván mới';
    back.onclick = onBackToLobby;
    actions.appendChild(back);
    top.appendChild(actions);

    const stage = document.createElement('div');
    stage.className = 'mg-stage';

    const hud = document.createElement('div');
    hud.className = 'mg-hud';
    const stats = document.createElement('div');
    stats.id = 'mgHudStats';
    stats.className = 'mg-hud-stats';
    hud.appendChild(stats);
    stage.appendChild(hud);

    const body = document.createElement('div');
    body.style.cssText = 'padding:18px;display:flex;flex-direction:column;gap:14px;min-height:360px;justify-content:center';
    stage.appendChild(body);

    shell.append(top, stage);
    el.replaceChildren(shell);
    attachBgButton(shell);
    applyThemeNow();
    return { shell, stats, body };
  }

  // === THỦ THÀNH BÃI BIỂN (ẢNH NHÂN VẬT + PILL LỌT NHỎ DƯỚI + TỔNG KẾT TỪ BỊ LỌT) ===
  window.BeachDefenseGame = (() => {
    const bdCfg = {
      mode: 'meaning_to_word',
      tower: 'otter',
      hint: 'medium',
      count: 20,
      includeMastered: false,
      lives: 3,
      speed: 3,
      sound: true
    };
    const escapeHtml = (v) => String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    const TOWERS = [
      { id: 'cat',   name: 'Mèo thuyền trưởng', skill: 'Bong bóng nước', src: '2image.webp', fallback: '🐱' },
      { id: 'otter', name: 'Rái cá kỹ sư',      skill: 'Tia sao',        src: '3image.webp', fallback: '🦦' },
      { id: 'frog',  name: 'Ếch pháp sư',       skill: 'Cầu nước',       src: '1image.webp', fallback: '🐸' }
    ];

    const towerImgs = {};
    for (const t of TOWERS) {
      const im = new Image();
      im.src = t.src;
      im.onload = () => { towerImgs[t.id] = im; };
    }

    let host = null;
    let state = null;
    let rafId = 0;
    let lastTs = 0;
    let hintCharges = 2;
    let errTimer = 0;
    let missPillTimer = 0;

    function stopLoop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      lastTs = 0;
    }

    function getPool() {
      const store = loadStore();
      const now = Date.now();
      const list = [];
      for (const d of store.decks) {
        for (const c of (d.cards || [])) {
          const word = String(c.word || c.term || c.front || '').trim();
          const meaning = String(c.meaning || c.def || c.back || '').trim();
          if (!word || !meaning) continue;
          const reps = Number(c.srs?.reps ?? c.reps ?? 0);
          const interval = Number(c.srs?.interval ?? c.interval ?? 0);
          const due = Number(c.srs?.due ?? c.due ?? 0);
          const mastered = reps >= 4 && interval >= 14;
          if (!bdCfg.includeMastered && mastered) continue;
          list.push({
            deckId: d.id,
            card: c,
            word,
            ipa: String(c.ipa || c.phonetic || '').trim(),
            meaning,
            isDue: !due || due <= now
          });
        }
      }
      return list.length ? list : flattenPool(true);
    }

    function makeEnemy(pool, used, lane, idx) {
      const item = pickWord(pool, used);
      const answer = bdCfg.mode === 'word_to_meaning' ? item.meaning : item.word;
      const chars = [...answer];
      const revealed = new Set();
      if (bdCfg.hint === 'easy') {
        revealed.add(0);
        if (chars.length > 3) revealed.add(chars.length - 1);
      } else if (bdCfg.hint === 'medium') {
        revealed.add(0);
      }
      return {
        item,
        answer,
        chars,
        revealed,
        lane,
        progress: -0.06 - idx * 0.16,
        speed: (0.028 + bdCfg.speed * 0.01) * (0.88 + Math.random() * 0.24),
        phase: Math.random() * Math.PI * 2
      };
    }

    function startGame() {
      stopLoop();
      clearTimeout(missPillTimer);
      const pool = getPool();
      const targetCount = bdCfg.count >= 999 ? pool.length : Math.min(bdCfg.count, Math.max(pool.length, 6));
      const used = new Set();
      hintCharges = 2;
      state = {
        running: true,
        paused: false,
        gameOver: false,
        score: 0,
        combo: 0,
        bestCombo: 0,
        killed: 0,
        targetCount,
        lives: bdCfg.lives,
        pool,
        used,
        enemies: [makeEnemy(pool, used, 0, 0), makeEnemy(pool, used, 1, 1)],
        beams: [],
        pops: [],
        missedList: [],
        lastMiss: null,
        edgeFlash: 0
      };
      if (bdCfg.mode === 'audio_to_word') speak(state.enemies[0].item.word, bdCfg.sound);
      render();
      rafId = requestAnimationFrame(loop);
    }

    function revealHint() {
      if (!state || !state.running || state.paused || hintCharges <= 0) return;
      const target = state.enemies[0];
      if (!target) return;
      const idx = target.chars.findIndex((ch, i) => ch !== ' ' && !target.revealed.has(i));
      if (idx === -1) return;
      target.revealed.add(idx);
      hintCharges -= 1;
      syncHud();
    }

    function showMissPill(item) {
      state.lastMiss = item;
      const pill = host?.querySelector('#bdMissPill');
      if (!pill) return;
      pill.innerHTML = `<span class="bd-miss-tag">Lọt</span><b>${escapeHtml(item.word)}</b><span>${escapeHtml(item.meaning)}</span>`;
      pill.style.display = 'inline-flex';
      clearTimeout(missPillTimer);
      missPillTimer = setTimeout(() => {
        if (pill) pill.style.display = 'none';
      }, 3600);
    }

    function shootMatch(val) {
      if (!state || !state.running || state.paused) return false;
      const q = norm(val);
      if (!q) return false;
      const idx = state.enemies.findIndex((e) => norm(e.answer) === q);
      if (idx === -1) return false;

      const hit = state.enemies[idx];
      markCardSrs(hit.item, true);
      beep('hit', bdCfg.sound);

      state.beams.push({ lane: hit.lane, toX: Math.max(0.22, 1 - hit.progress), ttl: 0.24 });
      state.pops.push({ lane: hit.lane, p: hit.progress, text: hit.item.word, ttl: 0.75 });
      state.killed += 1;
      state.combo += 1;
      state.bestCombo = Math.max(state.bestCombo, state.combo);
      state.score += 15 + Math.min(25, state.combo * 3);

      if (state.killed >= state.targetCount) {
        state.gameOver = true;
        state.running = false;
        stopLoop();
        render();
        return true;
      }

      const nextLane = (hit.lane + 1 + Math.floor(Math.random() * 2)) % 3;
      const nextEnemy = makeEnemy(state.pool, state.used, nextLane, 0);
      nextEnemy.progress = -0.05;
      state.enemies[idx] = nextEnemy;
      if (bdCfg.mode === 'audio_to_word') speak(nextEnemy.item.word, bdCfg.sound);
      syncHud();
      return true;
    }

    function syncHud() {
      const el = host?.querySelector('#bdHud');
      if (!el || !state) return;
      const hearts = bdCfg.lives >= 999 ? '∞' : '❤️'.repeat(Math.max(0, state.lives));
      el.textContent = `${hearts} · 🔥 x${state.combo} · ⭐ ${state.score} · 💀 ${state.killed}/${state.targetCount}`;
      const hintBtn = host?.querySelector('#bdHintBtn');
      if (hintBtn) {
        hintBtn.innerHTML = `💡 Gợi ý <span class="mg-slot hint" style="width:20px;height:20px;display:inline-grid;margin:0 2px">${hintCharges}</span> <kbd style="font-size:11px">Tab</kbd>`;
        hintBtn.disabled = hintCharges <= 0;
      }
    }

    function drawTowerCharacter(ctx, x, y, type) {
      const img = towerImgs[type];
      if (img) {
        ctx.save();
        ctx.drawImage(img, x - 34, y - 42, 68, 76);
        ctx.restore();
        return;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.font = '40px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(TOWERS.find((t) => t.id === type)?.fallback || '🦦', 0, 12);
      ctx.restore();
    }

    function drawCrab(ctx, x, y, t) {
      const walk = Math.sin(t * 7) * 3;
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-16, 2); ctx.lineTo(-28, -8 + walk);
      ctx.moveTo(16, 2); ctx.lineTo(28, -8 - walk);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(-30, -9 + walk, 6, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 2.5;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 10, 10); ctx.lineTo(s * 18, 20 + walk * s);
        ctx.moveTo(s * 4, 12); ctx.lineTo(s * 8, 22 - walk * s);
        ctx.stroke();
      }
      const grad = ctx.createRadialGradient(-4, -6, 4, 0, 2, 24);
      grad.addColorStop(0, '#c25934');
      grad.addColorStop(1, '#6b2d1a');
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#3b1d14';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 2, 22, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-7, -4, 3.5, 0, Math.PI * 2); ctx.arc(7, -4, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(-7, -4, 1.6, 0, Math.PI * 2); ctx.arc(7, -4, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawBeach(canvas) {
      if (!canvas || !state) return;
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || 860;
      const h = canvas.clientHeight || 430;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      const nowSec = bgCfg.motion ? performance.now() / 1000 : 0;
      const night = bgCfg.night;
      const seaH = Math.round(h * 0.25);

      const sky = ctx.createLinearGradient(0, 0, 0, seaH * 0.65);
      sky.addColorStop(0, night ? '#1b2642' : '#5bb8e6');
      sky.addColorStop(1, night ? '#31456e' : '#bfe8fa');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, seaH);

      const sea = ctx.createLinearGradient(0, seaH * 0.55, 0, seaH);
      sea.addColorStop(0, night ? '#1d4e6b' : '#1fa2c4');
      sea.addColorStop(1, night ? '#2a6f8a' : '#6fd3e3');
      ctx.fillStyle = sea;
      ctx.fillRect(0, seaH * 0.55, w, seaH * 0.45);

      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 6; i++) {
        const wx = ((i * 170 + nowSec * 28) % (w + 120)) - 60;
        ctx.beginPath();
        ctx.moveTo(wx, seaH - 4);
        ctx.quadraticCurveTo(wx + 24, seaH - 12, wx + 48, seaH - 4);
        ctx.stroke();
      }

      const sand = ctx.createLinearGradient(0, seaH, 0, h);
      sand.addColorStop(0, night ? '#5f5547' : '#f4dfb4');
      sand.addColorStop(0.55, night ? '#52493d' : '#ebd09b');
      sand.addColorStop(1, night ? '#453d33' : '#dec085');
      ctx.fillStyle = sand;
      ctx.fillRect(0, seaH, w, h - seaH);

      const laneTop = seaH + 34;
      const laneH = (h - seaH - 54) / 3;
      for (let l = 0; l < 3; l++) {
        const y = laneTop + l * laneH + laneH * 0.55;
        ctx.fillStyle = 'rgba(115, 76, 43, 0.22)';
        ctx.fillRect(102, y - 5, w - 124, 10);
        for (let x = 108; x < w - 34; x += 58) {
          ctx.fillStyle = '#b6895b';
          ctx.strokeStyle = '#6d4c2f';
          ctx.lineWidth = 1.2;
          roundRect(ctx, x, y - 6, 48, 12, 4);
          ctx.fill();
          ctx.stroke();
        }
      }

      const wallW = 98;
      ctx.fillStyle = '#b8a38c';
      ctx.strokeStyle = '#5c4738';
      ctx.lineWidth = 2.5;
      ctx.fillRect(0, seaH - 28, wallW, h - seaH + 28);
      ctx.strokeRect(0, seaH - 28, wallW, h - seaH + 28);
      for (let x = 4; x < wallW - 6; x += 24) {
        ctx.fillStyle = '#cbb79f';
        ctx.fillRect(x, seaH - 42, 16, 16);
        ctx.strokeRect(x, seaH - 42, 16, 16);
      }
      const wave = Math.sin(nowSec * 6) * 4;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(wallW - 14, seaH - 64);
      ctx.quadraticCurveTo(wallW + 14, seaH - 68 + wave, wallW + 28, seaH - 56 + wave);
      ctx.lineTo(wallW - 14, seaH - 44);
      ctx.closePath();
      ctx.fill();

      drawTowerCharacter(ctx, wallW / 2, seaH + 4, bdCfg.tower);

      for (const bm of state.beams) {
        const y = laneTop + bm.lane * laneH + laneH * 0.55;
        ctx.strokeStyle = bdCfg.tower === 'frog' ? '#0ea5e9' : bdCfg.tower === 'cat' ? '#06b6d4' : '#f59e0b';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(wallW, y);
        ctx.lineTo(Math.max(130, w * bm.toX), y);
        ctx.stroke();
      }

      for (const p of state.pops) {
        const y = laneTop + p.lane * laneH + laneH * 0.35 - (1 - p.ttl / 0.75) * 24;
        const x = (w - 72) - (w - 190) * Math.max(0, Math.min(1, p.p));
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.ttl * 1.4));
        ctx.font = '800 14px Baloo 2, sans-serif';
        ctx.fillStyle = '#15803d';
        ctx.textAlign = 'center';
        ctx.fillText(`✓ ${p.text}`, x, y);
        ctx.restore();
      }

      for (const e of state.enemies) {
        const y = laneTop + e.lane * laneH + laneH * 0.55;
        const startX = w - 72;
        const endX = wallW + 22;
        const x = startX - (startX - endX) * Math.max(0, Math.min(1, e.progress));

        drawCrab(ctx, x, y + 6, nowSec + e.phase);

        const label = bdCfg.mode === 'audio_to_word'
          ? '🔊 Nghe từ tiếng Anh'
          : bdCfg.mode === 'word_to_meaning'
            ? e.item.word
            : e.item.meaning;
        const showIpa = Boolean(e.item.ipa && bdCfg.mode !== 'audio_to_word');
        const boxW = Math.min(260, Math.max(132, label.length * 8.2 + 28));
        const boxH = showIpa ? 40 : 28;
        const bx = x - boxW / 2;
        const by = y - 68;

        ctx.fillStyle = '#fffdf7';
        ctx.strokeStyle = '#5c4738';
        ctx.lineWidth = 1.8;
        roundRect(ctx, bx, by, boxW, boxH, 11);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2d2238';
        ctx.font = '800 13px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label.slice(0, 32), x, by + 18);
        if (showIpa) {
          ctx.fillStyle = '#7a6c85';
          ctx.font = '700 10px Nunito, sans-serif';
          ctx.fillText(e.item.ipa, x, by + 32);
        }

        const total = e.chars.length;
        const slotW = Math.max(8, Math.min(15, Math.floor(boxW / Math.max(1, total)) - 2));
        const gap = 2;
        const totalW = total * slotW + (total - 1) * gap;
        const sx = x - totalW / 2;
        for (let i = 0; i < total; i++) {
          if (e.chars[i] === ' ') continue;
          const open = e.revealed.has(i);
          const rx = sx + i * (slotW + gap);
          const ry = by + boxH + 4;
          ctx.fillStyle = open ? '#ffd166' : 'rgba(255,255,255,0.88)';
          ctx.strokeStyle = '#5c4738';
          ctx.lineWidth = 1.1;
          roundRect(ctx, rx, ry, slotW, 15, 3);
          ctx.fill();
          ctx.stroke();
          if (open) {
            ctx.fillStyle = '#2d2238';
            ctx.font = '800 10px Baloo 2, sans-serif';
            ctx.fillText(e.chars[i].toUpperCase(), rx + slotW / 2, ry + 11);
          }
        }
      }

      if (state.edgeFlash > 0) {
        ctx.save();
        ctx.strokeStyle = `rgba(220, 38, 38, ${Math.min(1, state.edgeFlash * 0.75)})`;
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.restore();
      }

      ctx.restore();
    }

    function loop(ts) {
      if (!state || !state.running) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.06, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!state.paused && !state.gameOver) {
        state.beams = state.beams.filter((b) => (b.ttl -= dt) > 0);
        state.pops = state.pops.filter((p) => (p.ttl -= dt) > 0);
        if (state.edgeFlash > 0) state.edgeFlash = Math.max(0, state.edgeFlash - dt * 2.5);

        for (let i = 0; i < state.enemies.length; i++) {
          const e = state.enemies[i];
          e.progress += e.speed * dt;
          if (e.progress >= 1) {
            markCardSrs(e.item, false);
            beep('miss', bdCfg.sound);
            state.combo = 0;
            state.missedList.push(e.item);
            state.edgeFlash = 1;
            showMissPill(e.item);
            if (bdCfg.lives < 999) state.lives -= 1;
            if (state.lives <= 0) {
              state.gameOver = true;
              state.running = false;
              stopLoop();
              render();
              return;
            }
            const nextLane = (e.lane + 1) % 3;
            state.enemies[i] = makeEnemy(state.pool, state.used, nextLane, 0);
            syncHud();
          }
        }
      }

      drawBeach(host?.querySelector('#bdCanvas'));
      rafId = requestAnimationFrame(loop);
    }

    function renderLobby(shell) {
      const pool = getPool();
      const curTower = TOWERS.find((t) => t.id === bdCfg.tower) || TOWERS[1];
      const top = document.createElement('div');
      top.className = 'mg-top';
      top.innerHTML = `<b>🏰 Thủ thành bãi biển · Bộ từ: ${pool.length} từ</b>`;
      const bgBtnWrap = document.createElement('div');
      bgBtnWrap.className = 'mg-pills';
      top.appendChild(bgBtnWrap);

      const card = document.createElement('div');
      card.className = 'mg-lobby';
      card.style.gridTemplateColumns = '1fr';
      card.innerHTML = `
        <div style="display:flex;gap:14px;align-items:center">
          <img src="${curTower.src}" alt="${escapeHtml(curTower.name)}" style="width:68px;height:68px;object-fit:contain;border-radius:14px;background:#fff8eb;padding:4px" onerror="this.outerHTML='<div style=font-size:42px>${curTower.fallback}</div>'">
          <div>
            <h2 style="margin:0">Thủ thành bãi biển</h2>
            <div class="sub">Gõ đúng để bắn hạ quái trước khi chúng chạm tường thành.</div>
          </div>
        </div>
        <div class="mg-modes" id="bdModes"></div>
        <div class="mg-row"><span class="mg-row-label">Thủ thành</span><div class="mg-pills" id="bdTowers"></div></div>
        <div class="mg-row"><span class="mg-row-label">Gợi ý</span><div class="mg-pills" id="bdHints"></div></div>
        <div class="mg-row"><span class="mg-row-label">Số từ</span><div class="mg-pills" id="bdCounts"></div></div>
        <div class="mg-row"><span class="mg-row-label">Đã thuộc</span><div class="mg-pills" id="bdMaster"></div></div>
        <div class="mg-row"><span class="mg-row-label">Mạng</span><div class="mg-pills" id="bdLives"></div></div>
        <div class="mg-row"><span class="mg-row-label">Tốc độ</span><div class="mg-pills" id="bdSpeeds"></div></div>
        <button type="button" class="mg-play-btn" id="bdPlay">▶ Chơi</button>
      `;

      const modes = [
        ['meaning_to_word', '📖 Nghĩa → Từ'],
        ['audio_to_word', '🎧 Nghe → Từ'],
        ['word_to_meaning', '🔤 Từ → Nghĩa']
      ];
      card.querySelector('#bdModes').innerHTML = modes.map(([id, lbl]) =>
        `<button type="button" class="mg-mode-btn ${bdCfg.mode === id ? 'active' : ''}" data-m="${id}">${lbl}</button>`
      ).join('');
      card.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { bdCfg.mode = b.dataset.m; render(); }; });

      card.querySelector('#bdTowers').innerHTML = TOWERS.map((t) =>
        `<button type="button" class="mg-pill ${bdCfg.tower === t.id ? 'active' : ''}" data-t="${t.id}">${t.fallback} ${t.name} (${t.skill})</button>`
      ).join('');
      card.querySelectorAll('[data-t]').forEach((b) => { b.onclick = () => { bdCfg.tower = b.dataset.t; render(); }; });

      const fillPills = (sel, items, cur, onPick) => {
        const box = card.querySelector(sel);
        box.innerHTML = items.map(([v, l]) =>
          `<button type="button" class="mg-pill ${cur === v ? 'active' : ''}" data-v="${v}">${l}</button>`
        ).join('');
        box.querySelectorAll('[data-v]').forEach((b) => {
          b.onclick = () => {
            const raw = b.dataset.v;
            onPick(/^-?\d+$/.test(raw) ? Number(raw) : raw);
            render();
          };
        });
      };

      fillPills('#bdHints', [['easy', 'Dễ'], ['medium', 'Vừa'], ['hard', 'Khó']], bdCfg.hint, (v) => { bdCfg.hint = v; });
      fillPills('#bdCounts', [[10, '10'], [20, '20'], [30, '30'], [999, 'Cả bài']], bdCfg.count, (v) => { bdCfg.count = v; });
      fillPills('#bdMaster', [[0, 'Bỏ qua'], [1, 'Gồm cả']], bdCfg.includeMastered ? 1 : 0, (v) => { bdCfg.includeMastered = Boolean(v); });
      fillPills('#bdLives', [[3, '3 mạng'], [999, 'Vô hạn']], bdCfg.lives, (v) => { bdCfg.lives = v; });
      fillPills('#bdSpeeds', [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], bdCfg.speed, (v) => { bdCfg.speed = v; });

      card.querySelector('#bdPlay').onclick = startGame;
      shell.replaceChildren(top, card);
    }

    function renderSummaryModal(stage) {
      const won = state.killed >= state.targetCount;
      const stars = won ? 3 : state.killed >= Math.ceil(state.targetCount * 0.5) ? 2 : state.killed > 0 ? 1 : 0;
      const starHtml = [1, 2, 3].map((i) => `<span style="color:${i <= stars ? '#f59e0b' : '#cbd5e1'}">★</span>`).join('');
      const missed = state.missedList || [];

      const ov = document.createElement('div');
      ov.className = 'mg-overlay';
      ov.innerHTML = `
        <div class="mg-modal" style="max-width:520px;width:94%;text-align:left">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <h2 style="margin:0">${won ? 'Giữ vững thành' : 'Thành đã vỡ'}</h2>
            <div style="font-size:24px;letter-spacing:2px">${starHtml}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin:8px 0 12px;gap:12px">
            <div><span style="font-size:34px;font-weight:900;line-height:1">${state.killed}</span><span class="sub"> / ${state.targetCount} quái bị hạ</span></div>
            <div style="text-align:right;font-size:13px" class="sub">
              <div>Chuỗi dài nhất <b>${state.bestCombo}</b></div>
              <div>Điểm <b>${state.score}</b></div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800;margin-bottom:6px">
            <span>Từ bị lọt</span>
            <span class="sub">${missed.length} từ · ôn lại nhé</span>
          </div>
          <div style="max-height:230px;overflow:auto;display:flex;flex-direction:column;gap:8px;padding-right:2px">
            ${missed.length ? missed.map((m, idx) => `
              <div style="display:flex;gap:10px;align-items:center;background:#fbf4e4;border-radius:12px;padding:10px 12px">
                <button type="button" class="mini bd-speak" data-idx="${idx}" style="border-radius:999px;width:34px;height:34px;padding:0;flex:0 0 auto">🔊</button>
                <div style="min-width:0">
                  <div><b>${escapeHtml(m.word)}</b> ${m.ipa ? `<span class="sub">${escapeHtml(m.ipa)}</span>` : ''}</div>
                  <div class="sub">${escapeHtml(m.meaning)}</div>
                </div>
              </div>
            `).join('') : '<div class="sub" style="padding:10px 0">Không có từ nào bị lọt.</div>'}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:10px;margin-top:14px">
            <button type="button" id="bdBackLobby">Đổi cài đặt</button>
            <button type="button" class="primary" id="bdRetry">↻ Chơi lại <b>Enter</b></button>
          </div>
        </div>`;

      stage.appendChild(ov);
      ov.querySelectorAll('.bd-speak').forEach((btn) => {
        btn.onclick = () => {
          const item = missed[Number(btn.dataset.idx)];
          if (item) speak(item.word, true);
        };
      });
      ov.querySelector('#bdRetry').onclick = startGame;
      ov.querySelector('#bdBackLobby').onclick = () => { stopLoop(); state = null; render(); };
    }

    function renderStage(shell) {
      const stage = document.createElement('div');
      stage.className = 'mg-stage';
      stage.style.position = 'relative';
      stage.innerHTML = `
        <div class="mg-hud">
          <div id="bdHud" class="mg-hud-stats"></div>
          <div class="mg-pills">
            <button type="button" class="mini" id="bdPause">${state.paused ? '▶ Tiếp tục' : '❚❚'}</button>
            <button type="button" class="mini" id="bdLobby">Cài đặt</button>
          </div>
        </div>
        <canvas id="bdCanvas" class="mg-canvas" style="height:430px"></canvas>
        <div id="bdMissPill" style="display:none;position:absolute;left:50%;bottom:66px;transform:translateX(-50%);background:#fff;border:1.5px solid #e2d8c5;border-radius:999px;box-shadow:0 8px 20px rgba(0,0,0,.14);overflow:hidden;align-items:center;gap:10px;padding-right:14px;font-size:13px;z-index:5;max-width:92%;white-space:nowrap"></div>
        <div class="mg-input-bar">
          <input id="mgInput" type="text" autocomplete="off" placeholder="${bdCfg.mode === 'word_to_meaning' ? 'Gõ nghĩa tiếng Việt…' : 'Gõ đáp án…'}">
          <button type="button" class="mini" id="bdHintBtn"></button>
        </div>
      `;

      if (state.gameOver) renderSummaryModal(stage);
      shell.replaceChildren(stage);

      const styleEl = stage.querySelector('#bdMissPill');
      if (styleEl && !document.getElementById('bdMissPillStyle')) {
        const st = document.createElement('style');
        st.id = 'bdMissPillStyle';
        st.textContent = `.bd-miss-tag{background:#e11d48;color:#fff;font-weight:800;padding:6px 12px;border-radius:999px;margin-right:2px}`;
        document.head.appendChild(st);
      }

      stage.querySelector('#bdPause').onclick = () => { state.paused = !state.paused; render(); };
      stage.querySelector('#bdLobby').onclick = () => { stopLoop(); state = null; render(); };
      stage.querySelector('#bdHintBtn').onclick = () => { revealHint(); stage.querySelector('#mgInput')?.focus(); };

      const inp = stage.querySelector('#mgInput');
      inp.focus();

      const scheduleClearWrong = () => {
        clearTimeout(errTimer);
        inp.style.borderColor = '#dc2626';
        errTimer = setTimeout(() => {
          inp.value = '';
          inp.style.borderColor = '';
        }, 260);
      };

      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          revealHint();
          return;
        }
        if (e.key === 'Enter' && state.gameOver) {
          e.preventDefault();
          startGame();
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!shootMatch(inp.value)) scheduleClearWrong();
          else { inp.value = ''; inp.style.borderColor = ''; }
          return;
        }
        if (e.key.length === 1 || e.key === 'Backspace') playKeySound();
      });

      inp.addEventListener('input', () => {
        const val = inp.value;
        const q = norm(val);
        if (!q) { inp.style.borderColor = ''; return; }
        if (shootMatch(val)) {
          inp.value = '';
          inp.style.borderColor = '';
          return;
        }
        const hasPrefix = state?.enemies?.some((e) => norm(e.answer).startsWith(q));
        if (!hasPrefix) scheduleClearWrong();
        else inp.style.borderColor = '';
      });

      syncHud();
      drawBeach(stage.querySelector('#bdCanvas'));
    }

    function render() {
      if (!host) return;
      injectStyle();
      const shell = document.createElement('div');
      shell.className = 'mg-shell';
      if (state && (state.running || state.gameOver)) renderStage(shell);
      else renderLobby(shell);
      host.replaceChildren(shell);
      attachBgButton(shell);
      applyThemeNow();
    }

    return {
      mount(el) {
        host = el;
        state = null;
        render();
      },
      unmount() {
        stopLoop();
        clearTimeout(errTimer);
        clearTimeout(missPillTimer);
        state = null;
        host = null;
      }
    };
  })();

  // === 2. ĐUA BÓNG MA (SẢNH 8 ĐƯỜNG ĐUA + BÓNG MA + GÕ TRỰC TIẾP + KỶ LỤC) ===
  window.GhostRacingGame = (() => {
    const esc = (v) => String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    const TRACKS = [
      { id: 'city',     name: 'Đường Đua Thành Phố',   src: 'city_circuit.webp',          sky: '#6ec4eb' },
      { id: 'coastal',  name: 'Hoàng Hôn Ven Biển',     src: 'coastal_sunset.webp',        sky: '#f4a261' },
      { id: 'hoian',    name: 'Phố Cổ Hội An',         src: 'hoi_an_lantern_night.webp',  sky: '#1e293b' },
      { id: 'danang',   name: 'Cầu Rồng Đà Nẵng',      src: 'da_nang_dragon_bridge.webp', sky: '#0f172a' },
      { id: 'saigon',   name: 'Đại Lộ Sài Gòn',        src: 'saigon_skyline.webp',        sky: '#f6bd60' },
      { id: 'halong',   name: 'Vịnh Hạ Long',          src: 'ha_long_bay.webp',           sky: '#4ea8de' },
      { id: 'mapileng', name: 'Đèo Mã Pí Lèng',        src: 'ma_pi_leng_pass.webp',       sky: '#52796f' },
      { id: 'bana',     name: 'Cầu Vàng Bà Nà',        src: 'ba_na_golden_bridge.webp',   sky: '#72efdd' }
    ];

    const CARS = [
      { id: 'violet', label: 'Tím',     color: '#7c3aed', glow: '#c4b5fd', reqWpm: 0 },
      { id: 'silver', label: '20 WPM',  color: '#94a3b8', glow: '#e2e8f0', reqWpm: 20 },
      { id: 'slate',  label: '30 WPM',  color: '#475569', glow: '#94a3b8', reqWpm: 30 },
      { id: 'white',  label: '35 WPM',  color: '#cbd5e1', glow: '#f8fafc', reqWpm: 35 },
      { id: 'alloy',  label: '45 WPM',  color: '#64748b', glow: '#cbd5e1', reqWpm: 45 },
      { id: 'carbon', label: '60 WPM',  color: '#334155', glow: '#64748b', reqWpm: 60 },
      { id: 'obsid',  label: '70 WPM',  color: '#1e293b', glow: '#475569', reqWpm: 70 },
      { id: 'apex',   label: '80 WPM',  color: '#0f172a', glow: '#38bdf8', reqWpm: 80 },
      { id: 'turbo',  label: '90 WPM',  color: '#111827', glow: '#a855f7', reqWpm: 90 },
      { id: 'nitro',  label: '100 WPM', color: '#090d16', glow: '#f59e0b', reqWpm: 100 }
    ];

    const RIVALS = [
      { id: 'me',    label: 'Kỷ lục của bạn', wpm: 0 },
      { id: 'bot20', label: 'Bóng ma 20',     wpm: 20 },
      { id: 'bot35', label: 'Bóng ma 35',     wpm: 35 },
      { id: 'bot50', label: 'Bóng ma 50',     wpm: 50 }
    ];

    const cfg = {
      track: 'saigon',
      car: 'violet',
      count: 10,
      rival: 'bot20',
      showMeaning: true,
      sound: true,
      keySound: true,
      autoSpeak: true
    };

    const trackImgs = {};
    for (const t of TRACKS) {
      const im = new Image();
      im.src = t.src;
      im.onload = () => {
        trackImgs[t.id] = im;
        if (host && (!state || (!state.running && !state.finished))) {
          drawTrack(host.querySelector('#grCanvas'));
        }
      };
    }

    const REC_KEY = 'mg_ghost_records_v1';
    function loadRecords() {
      try { return JSON.parse(localStorage.getItem(REC_KEY) || '{}'); }
      catch { return {}; }
    }
    function saveRecord(count, wpm, acc) {
      const recs = loadRecords();
      const prev = recs[count];
      if (!prev || wpm > prev.wpm) {
        recs[count] = { wpm, acc, at: Date.now() };
        try { localStorage.setItem(REC_KEY, JSON.stringify(recs)); } catch {}
        return true;
      }
      return false;
    }

    let host = null;
    let state = null;
    let rafId = 0;
    let lastTs = 0;
    let keyHandler = null;

    function stopLoop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      lastTs = 0;
    }

    function detachKeys() {
      if (keyHandler) {
        window.removeEventListener('keydown', keyHandler);
        keyHandler = null;
      }
    }

    function getDeckLabel(pool) {
      const first = pool[0];
      return first?.deckName ? `Lấy từ bộ "${first.deckName}"` : 'Lấy từ bộ từ vựng đang học';
    }

    function buildWords(count) {
      const raw = flattenPool(true);
      const source = raw.length ? raw : [
        { word: 'keep on doing something', ipa: '/kiːp ɒn ˈduː.ɪŋ ˈsʌm.θɪŋ/', meaning: 'cứ tiếp tục làm gì', deckName: 'Mặc định' },
        { word: 'back out', ipa: '/bæk aʊt/', meaning: 'rút lui, nuốt lời', deckName: 'Mặc định' },
        { word: 'kick off', ipa: '/kɪk ɒf/', meaning: 'khởi động, bắt đầu', deckName: 'Mặc định' }
      ];
      const out = [];
      const used = new Set();
      for (let i = 0; i < count; i++) {
        const item = pickWord(source, used);
        out.push({
          ...item,
          word: String(item.word || '').trim(),
          meaning: String(item.meaning || '').trim(),
          ipa: String(item.ipa || '').trim()
        });
      }
      return { words: out, label: getDeckLabel(source) };
    }

    function startRace() {
      stopLoop();
      detachKeys();
      const recs = loadRecords();
      const { words } = buildWords(cfg.count);
      const bestRec = recs[cfg.count];
      const rivalObj = RIVALS.find((r) => r.id === cfg.rival) || RIVALS[1];
      const ghostWpm = cfg.rival === 'me' ? (bestRec?.wpm || 20) : rivalObj.wpm;

      state = {
        running: true,
        finished: false,
        words,
        wordIdx: 0,
        charIdx: 0,
        typedChars: 0,
        correctChars: 0,
        wrongChars: 0,
        errorText: '',
        startTime: performance.now(),
        endTime: 0,
        playerProg: 0,
        ghostProg: 0,
        ghostWpm,
        ghostLabel: cfg.rival === 'me' ? 'Bóng ma của bạn' : rivalObj.label,
        isNewBest: false,
        won: false
      };

      if (cfg.autoSpeak) speak(words[0].word, cfg.sound);
      render();

      keyHandler = (e) => {
        if (!state || !state.running || state.finished) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          stopLoop();
          detachKeys();
          state = null;
          render();
          return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key.length !== 1) return;

        const cur = state.words[state.wordIdx];
        if (!cur) return;
        const expected = cur.word[state.charIdx] || '';
        const ch = e.key;

        if (cfg.keySound) playKeySound();

        const match = expected === ' '
          ? ch === ' '
          : ch.toLowerCase() === expected.toLowerCase();

        state.typedChars += 1;
        if (match) {
          state.correctChars += 1;
          state.charIdx += 1;
          state.errorText = '';
          beep('hit', cfg.sound);

          if (state.charIdx >= cur.word.length) {
            markCardSrs(cur, true);
            state.wordIdx += 1;
            state.charIdx = 0;
            if (state.wordIdx >= state.words.length) {
              finishRace(true);
              return;
            }
            if (cfg.autoSpeak) speak(state.words[state.wordIdx].word, cfg.sound);
          }
          syncWordsPanel();
        } else {
          state.wrongChars += 1;
          state.errorText = `× Sai chữ cái · cần "${expected === ' ' ? 'Space' : expected}"`;
          beep('miss', cfg.sound);
          syncWordsPanel();
        }
      };

      window.addEventListener('keydown', keyHandler);
      rafId = requestAnimationFrame(loop);
    }

    function finishRace(playerFinished) {
      if (!state || state.finished) return;
      state.finished = true;
      state.running = false;
      state.endTime = performance.now();
      stopLoop();
      detachKeys();

      const elapsedMin = Math.max(0.05, (state.endTime - state.startTime) / 60000);
      const wpm = Math.round((state.correctChars / 5) / elapsedMin);
      const acc = state.typedChars ? Math.round((state.correctChars / state.typedChars) * 100) : 100;
      const won = playerFinished ? (state.playerProg >= state.ghostProg) : false;
      const isNewBest = playerFinished ? saveRecord(cfg.count, wpm, acc) : false;

      state.finalWpm = wpm;
      state.finalAcc = acc;
      state.won = won;
      state.isNewBest = isNewBest;
      render();
    }

    function loop(ts) {
      if (!state || !state.running) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.06, (ts - lastTs) / 1000);
      lastTs = ts;

      const totalChars = Math.max(1, state.words.reduce((s, w) => s + w.word.length + 1, 0));
      const doneChars = state.words.slice(0, state.wordIdx).reduce((s, w) => s + w.word.length + 1, 0) + state.charIdx;
      const targetProg = Math.min(1, doneChars / totalChars);
      state.playerProg += (targetProg - state.playerProg) * Math.min(1, dt * 10);

      const ghostCps = (state.ghostWpm * 5) / 60;
      state.ghostProg = Math.min(1, state.ghostProg + (ghostCps * dt) / totalChars);

      drawTrack(host?.querySelector('#grCanvas'));
      syncSpeedBadges();

      if (state.ghostProg >= 1 && state.wordIdx < state.words.length) {
        finishRace(false);
        return;
      }
      rafId = requestAnimationFrame(loop);
    }

    function syncSpeedBadges() {
      if (!state || !host) return;
      const elapsedMin = Math.max(0.05, (performance.now() - state.startTime) / 60000);
      const curWpm = Math.round((state.correctChars / 5) / elapsedMin);
      const pEl = host.querySelector('#grPlayerWpm');
      const gEl = host.querySelector('#grGhostWpm');
      if (pEl) pEl.textContent = `${curWpm} WPM`;
      if (gEl) gEl.textContent = `${state.ghostWpm} WPM`;
    }

    function drawCar(ctx, x, y, carObj, isGhost, label) {
      ctx.save();
      ctx.translate(x, y);
      if (isGhost) {
        ctx.globalAlpha = 0.62;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 14;
      }

      ctx.fillStyle = isGhost ? '#38bdf8' : carObj.color;
      ctx.beginPath();
      ctx.moveTo(-36, 8);
      ctx.lineTo(-28, -6);
      ctx.lineTo(-8, -14);
      ctx.lineTo(18, -14);
      ctx.lineTo(34, -3);
      ctx.lineTo(40, 6);
      ctx.lineTo(40, 13);
      ctx.lineTo(-36, 13);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = isGhost ? '#e0f2fe' : '#1e293b';
      ctx.beginPath();
      ctx.moveTo(-6, -11);
      ctx.lineTo(15, -11);
      ctx.lineTo(24, -3);
      ctx.lineTo(-12, -3);
      ctx.closePath();
      ctx.fill();

      for (const wx of [-21, 23]) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(wx, 13, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath(); ctx.arc(wx, 13, 3.5, 0, Math.PI * 2); ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(15,23,42,0.85)';
      roundRect(ctx, -26, -34, 52, 17, 5);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '700 10px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, -22);

      ctx.restore();
    }

    function drawTrack(canvas) {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || 900;
      const h = canvas.clientHeight || 225;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      const tr = TRACKS.find((t) => t.id === cfg.track) || TRACKS[4];
      const img = trackImgs[tr.id];
      if (img && img.complete && img.naturalWidth) {
        ctx.drawImage(img, 0, 0, w, h);
      } else {
        ctx.fillStyle = tr.sky;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, h * 0.52, w, h * 0.48);
      }

      const pProg = state ? state.playerProg : 0;
      const gProg = state ? state.ghostProg : 0;
      const startX = 95;
      const endX = w - 115;
      const carObj = CARS.find((c) => c.id === cfg.car) || CARS[0];

      drawCar(ctx, startX + (endX - startX) * pProg, h * 0.68, carObj, false, 'Bạn');
      drawCar(ctx, startX + (endX - startX) * gProg, h * 0.84, carObj, true, state?.ghostLabel || 'Bóng ma');

      ctx.restore();
    }

    function syncWordsPanel() {
      if (!state || !host) return;
      const box = host.querySelector('#grWordsBox');
      const cur = state.words[state.wordIdx];
      if (!box || !cur) return;

      const htmlWords = state.words.map((w, idx) => {
        const isCur = idx === state.wordIdx;
        const isDone = idx < state.wordIdx;
        const ipaPart = w.ipa ? `<span class="gr-ipa">${esc(w.ipa)}</span>` : '';
        if (!isCur) {
          return `<span class="gr-w ${isDone ? 'done' : ''}">${ipaPart}<span>${esc(w.word)}</span></span>`;
        }
        const typed = esc(w.word.slice(0, state.charIdx));
        const rem = esc(w.word.slice(state.charIdx));
        return `<span class="gr-w active">${ipaPart}<span><u class="gr-ok">${typed}</u><span class="gr-rem">${rem}</span></span></span>`;
      }).join(' ');

      const acc = state.typedChars ? Math.round((state.correctChars / state.typedChars) * 100) : 100;

      box.innerHTML = `
        <div class="gr-words">${htmlWords}</div>
        ${cfg.showMeaning ? `
          <div class="gr-meaning-bar">
            <button type="button" class="mini" id="grSpeakCur" style="border-radius:999px;width:30px;height:30px;padding:0">🔊</button>
            <b>${esc(cur.word)}</b>
            <span class="sub">${esc(cur.meaning)}</span>
          </div>
        ` : ''}
        <div class="gr-foot">
          ${state.errorText ? `<div class="gr-err">${esc(state.errorText)}</div>` : '<div></div>'}
          <div class="gr-acc">◎ Chính xác ${acc}%</div>
        </div>
      `;

      box.querySelector('#grSpeakCur')?.addEventListener('click', () => speak(cur.word, true));
    }

    function ensureStyle() {
      if (document.getElementById('grStyle')) return;
      const st = document.createElement('style');
      st.id = 'grStyle';
      st.textContent = `
        .gr-lobby{background:#fffdf7;border:1.5px solid #e7decb;border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:16px}
        .gr-tracks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
        .gr-track-card{border:2px solid transparent;border-radius:14px;overflow:hidden;background:#f7f1e3;cursor:pointer;text-align:left;padding:0}
        .gr-track-card.active{border-color:#f59e0b;box-shadow:0 0 0 2px rgba(245,158,11,.25)}
        .gr-track-card img{width:100%;height:64px;object-fit:cover;display:block}
        .gr-track-card span{display:block;padding:6px 10px;font-weight:800;font-size:13px;color:#2d2238}
        .gr-cars{display:flex;flex-wrap:wrap;gap:8px}
        .gr-car-btn{border:1.5px solid #e2d8c5;background:#fff;border-radius:12px;padding:6px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;min-width:66px;font-size:11px;font-weight:800}
        .gr-car-btn.active{border-color:#f59e0b;background:#fff8eb}
        .gr-car-swatch{width:40px;height:16px;border-radius:999px;margin-bottom:3px}
        .gr-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
        .gr-lbl{width:88px;font-weight:800;color:#5c4d66;font-size:14px}
        .gr-toggle{display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:13px;cursor:pointer}
        .gr-toggle input{accent-color:#4d7c0f;width:18px;height:18px}
        .gr-stage{display:flex;flex-direction:column;gap:12px}
        .gr-top{display:flex;justify-content:space-between;align-items:center;font-weight:800}
        .gr-canvas-wrap{position:relative;border-radius:18px;overflow:hidden;border:1.5px solid #e2d8c5}
        .gr-canvas{width:100%;height:225px;display:block}
        .gr-speeds{position:absolute;right:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px}
        .gr-speeds span{background:rgba(15,23,42,.82);color:#fff;font-weight:800;font-size:12px;padding:4px 10px;border-radius:8px}
        .gr-panel{background:#fffdf7;border:1.5px solid #e7decb;border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:16px}
        .gr-words{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:flex-end;line-height:1.35}
        .gr-w{display:inline-flex;flex-direction:column;font-size:24px;font-weight:800;color:#64748b}
        .gr-w.done{color:#94a3b8}
        .gr-w.active{color:#0f172a;border-bottom:3px solid #f59e0b;padding-bottom:2px}
        .gr-ipa{font-size:11px;font-weight:700;color:#94a3b8;line-height:1.1}
        .gr-ok{text-decoration:none;color:#16a34a}
        .gr-meaning-bar{display:inline-flex;align-items:center;gap:10px;background:#fbf4e4;border-radius:999px;padding:6px 16px;align-self:center;font-size:14px}
        .gr-foot{display:flex;justify-content:space-between;align-items:center;gap:10px}
        .gr-err{background:#ffe4e6;color:#be123c;font-weight:800;font-size:13px;padding:7px 14px;border-radius:999px}
        .gr-acc{background:#f1f5f9;color:#334155;font-weight:800;font-size:13px;padding:7px 14px;border-radius:999px;margin-left:auto}
        @media (max-width:720px){.gr-tracks{grid-template-columns:1fr 1fr}.gr-w{font-size:19px}}
      `;
      document.head.appendChild(st);
    }

    function renderLobby(shell) {
      const sample = buildWords(cfg.count);
      const recs = loadRecords();
      const curCar = CARS.find((c) => c.id === cfg.car) || CARS[0];
      const hasMyRec = Boolean(recs[cfg.count]);

      const card = document.createElement('div');
      card.className = 'gr-lobby';
      card.innerHTML = `
        <div style="display:flex;gap:14px;align-items:center">
          <div style="width:54px;height:36px;border-radius:10px;background:${curCar.color};box-shadow:0 0 0 3px ${curCar.glow}44"></div>
          <div>
            <h2 style="margin:0">Đua bóng ma</h2>
            <div class="sub">Gõ từ đang học để xe chạy. Thắng bóng ma kỷ lục của chính bạn.</div>
          </div>
        </div>

        <div class="gr-row" style="align-items:flex-start">
          <span class="gr-lbl">Đường đua</span>
          <div class="gr-tracks" style="flex:1">
            ${TRACKS.map((t) => `
              <button type="button" class="gr-track-card ${cfg.track === t.id ? 'active' : ''}" data-track="${t.id}">
                <img src="${t.src}" alt="${esc(t.name)}" onerror="this.style.background='${t.sky}'">
                <span>${esc(t.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="gr-row">
          <span class="gr-lbl">Xe</span>
          <div class="gr-cars">
            ${CARS.map((c) => `
              <button type="button" class="gr-car-btn ${cfg.car === c.id ? 'active' : ''}" data-car="${c.id}">
                <span class="gr-car-swatch" style="background:${c.color}"></span>
                <span>${esc(c.label)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="gr-row">
          <span class="gr-lbl">Số từ</span>
          <div class="mg-pills">
            ${[10, 20, 30].map((n) => `<button type="button" class="mg-pill ${cfg.count === n ? 'active' : ''}" data-cnt="${n}">${n}</button>`).join('')}
            <span class="sub">${esc(sample.label)}</span>
          </div>
        </div>

        <div class="gr-row">
          <span class="gr-lbl">Đối thủ</span>
          <div class="mg-pills">
            ${RIVALS.map((r) => {
              const disabled = r.id === 'me' && !hasMyRec;
              return `<button type="button" class="mg-pill ${cfg.rival === r.id ? 'active' : ''}" data-riv="${r.id}" ${disabled ? 'disabled style="opacity:.45"' : ''}>${esc(r.label)}</button>`;
            }).join('')}
          </div>
        </div>
        ${!hasMyRec ? `<div class="sub" style="margin-left:100px;color:#b45309;font-weight:700">Chưa có kỷ lục ${cfg.count} từ: đua với bóng ma trước</div>` : ''}

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-top:4px">
          <div class="mg-pills">
            <label class="gr-toggle"><input type="checkbox" id="grMeaning" ${cfg.showMeaning ? 'checked' : ''}> Hiện nghĩa</label>
            <label class="gr-toggle"><input type="checkbox" id="grSound" ${cfg.sound ? 'checked' : ''}> Âm thanh</label>
            <label class="gr-toggle"><input type="checkbox" id="grKey" ${cfg.keySound ? 'checked' : ''}> Tiếng máy</label>
            <label class="gr-toggle"><input type="checkbox" id="grSpeak" ${cfg.autoSpeak ? 'checked' : ''}> Đọc từ</label>
          </div>
          <button type="button" class="mg-play-btn" id="grPlay" style="width:auto;padding:12px 32px">▶ Chơi</button>
        </div>
      `;

      card.querySelectorAll('[data-track]').forEach((b) => { b.onclick = () => { cfg.track = b.dataset.track; render(); }; });
      card.querySelectorAll('[data-car]').forEach((b) => { b.onclick = () => { cfg.car = b.dataset.car; render(); }; });
      card.querySelectorAll('[data-cnt]').forEach((b) => { b.onclick = () => { cfg.count = Number(b.dataset.cnt); render(); }; });
      card.querySelectorAll('[data-riv]').forEach((b) => { b.onclick = () => { cfg.rival = b.dataset.riv; render(); }; });

      card.querySelector('#grMeaning').onchange = (e) => { cfg.showMeaning = e.target.checked; };
      card.querySelector('#grSound').onchange = (e) => { cfg.sound = e.target.checked; };
      card.querySelector('#grKey').onchange = (e) => { cfg.keySound = e.target.checked; };
      card.querySelector('#grSpeak').onchange = (e) => { cfg.autoSpeak = e.target.checked; };
      card.querySelector('#grPlay').onclick = startRace;

      shell.replaceChildren(card);
    }

    function renderRace(shell) {
      const tr = TRACKS.find((t) => t.id === cfg.track) || TRACKS[4];
      const stage = document.createElement('div');
      stage.className = 'gr-stage';
      stage.innerHTML = `
        <div class="gr-top">
          <span>${esc(tr.name)}</span>
          <div class="mg-pills">
            <button type="button" class="mini" id="grMute">${cfg.sound ? '🔊' : '🔇'}</button>
            <button type="button" class="mini" id="grQuit">Esc để dừng</button>
          </div>
        </div>
        <div class="gr-canvas-wrap">
          <canvas id="grCanvas" class="gr-canvas"></canvas>
          <div class="gr-speeds">
            <span id="grPlayerWpm">0 WPM</span>
            <span id="grGhostWpm">${state.ghostWpm} WPM</span>
          </div>
        </div>
        <div class="gr-panel" id="grWordsBox"></div>
      `;

      if (state.finished) {
        const modal = document.createElement('div');
        modal.className = 'mg-overlay';
        modal.innerHTML = `
          <div class="mg-modal">
            <h2>${state.won ? '🏆 Về đích thắng bóng ma!' : '👻 Bóng ma về trước!'}</h2>
            <div>Tốc độ: <b>${state.finalWpm} WPM</b> · Chính xác: <b>${state.finalAcc}%</b></div>
            ${state.isNewBest ? '<div style="color:#15803d;font-weight:800">★ Kỷ lục mới đã được lưu!</div>' : ''}
            <div class="mg-pills" style="justify-content:center;margin-top:8px">
              <button type="button" class="primary" id="grRetry">Đua lại</button>
              <button type="button" id="grLobby">Đổi đường đua</button>
            </div>
          </div>
        `;
        stage.appendChild(modal);
        modal.querySelector('#grRetry').onclick = startRace;
        modal.querySelector('#grLobby').onclick = () => { state = null; render(); };
      }

      shell.replaceChildren(stage);
      stage.querySelector('#grMute').onclick = () => { cfg.sound = !cfg.sound; render(); };
      stage.querySelector('#grQuit').onclick = () => { stopLoop(); detachKeys(); state = null; render(); };

      syncWordsPanel();
      syncSpeedBadges();
      drawTrack(stage.querySelector('#grCanvas'));
    }

    function render() {
      if (!host) return;
      injectStyle();
      ensureStyle();
      const shell = document.createElement('div');
      shell.className = 'mg-shell';
      if (state && (state.running || state.finished)) renderRace(shell);
      else renderLobby(shell);
      host.replaceChildren(shell);
      attachBgButton(shell);
      applyThemeNow();
    }

    return {
      mount(el) {
        host = el;
        state = null;
        render();
      },
      unmount() {
        stopLoop();
        detachKeys();
        state = null;
        host = null;
      }
    };
  })();

  // === 3. NỐI CHỮ (MÁY LUÔN NỐI LẠI + KHO TỪ DỰ PHÒNG) ===
  window.WordLinkGame = (() => {
    const FALLBACK_WORDS = [
      'apple','elephant','tiger','rabbit','table','eagle','earth','house','energy','yellow',
      'window','orange','egg','goat','tree','ear','river','rain','night','train',
      'network','knowledge','garden','notebook','key','year','rose','end','door','road',
      'dream','moon','nest','time','engine','umbrella','actor','idea','animal','lemon',
      'nurse','east','top','pen','name','eraser','sun','nut','tea','arm'
    ];
    let host = null, s = null;

    const cleanWord = (w) => norm(w).replace(/[^a-z-]/g, '');

    function findNextBotWord(pool, lastChar, used) {
      const fromDeck = pool.find((x) => {
        const w = cleanWord(x.word);
        return w.length >= 2 && !used.has(w) && w.startsWith(lastChar);
      });
      if (fromDeck) return { word: cleanWord(fromDeck.word), fromDeck: true };

      const fromBot = FALLBACK_WORDS.find((w) => !used.has(w) && w.startsWith(lastChar));
      if (fromBot) return { word: fromBot, fromDeck: false };

      return null;
    }

    function render() {
      if (!host || !s) return;
      const { stats, body } = createSimpleStage(host, '🔗 Nối chữ', start);
      stats.textContent = `🔗 Chuỗi: ${s.chain} · ⭐ Điểm: ${s.score}`;

      const lastChar = cleanWord(s.currentWord).slice(-1) || 'a';
      body.innerHTML = `
        <div style="text-align:center">
          <div class="sub">Từ hiện tại — nối chữ cái cuối <b>"${lastChar.toUpperCase()}"</b></div>
          <div style="font-size:32px;font-weight:800;margin:6px 0">${s.currentWord}</div>
          <div class="sub">${s.msg || 'Gõ từ tiếng Anh bắt đầu bằng chữ cái trên rồi bấm Enter.'}</div>
        </div>
        <div class="mg-input-bar" style="border:none;padding:0;gap:8px">
          <input id="mgInput" type="text" autocomplete="off" placeholder="Nhập từ bắt đầu bằng ${lastChar.toUpperCase()}…">
          <button type="button" class="mini" id="wlBotTurn">🤖 Máy đi trước</button>
        </div>
        <div class="sub" style="text-align:center">Đã dùng: ${[...s.used].slice(-8).join(' → ')}</div>
      `;

      const inp = body.querySelector('#mgInput');
      inp.focus();

      const botReply = (fromChar, playerWord) => {
        const bot = findNextBotWord(s.pool, fromChar, s.used);
        if (bot) {
          s.used.add(bot.word);
          s.currentWord = bot.word;
          s.msg = playerWord
            ? `Bạn nối "${playerWord}" → Máy nối "${bot.word}"${bot.fromDeck ? ' (từ bộ từ)' : ''}.`
            : `Máy mở lượt với "${bot.word}".`;
        } else {
          s.msg = `Hết từ bắt đầu bằng "${fromChar.toUpperCase()}" — bạn thắng ván này!`;
          s.score += 20;
        }
      };

      body.querySelector('#wlBotTurn').onclick = () => {
        botReply(lastChar, '');
        render();
      };

      inp.addEventListener('keydown', (e) => {
        if (e.key.length === 1 || e.key === 'Backspace') playKeySound();
        if (e.key !== 'Enter') return;
        const ans = cleanWord(inp.value);
        if (!ans) return;
        if (!ans.startsWith(lastChar)) {
          s.msg = `Cần bắt đầu bằng "${lastChar.toUpperCase()}"!`;
          beep('miss', true);
          render();
          return;
        }
        if (s.used.has(ans)) {
          s.msg = 'Từ này đã dùng rồi!';
          beep('miss', true);
          render();
          return;
        }

        s.used.add(ans);
        s.chain += 1;
        s.score += 10;
        beep('hit', true);

        botReply(ans.slice(-1), ans);
        render();
      });
    }

    function start() {
      const pool = flattenPool(true);
      const candidates = pool.map((x) => cleanWord(x.word)).filter((w) => w.length >= 2);
      const startWord = candidates.length
        ? candidates[Math.floor(Math.random() * candidates.length)]
        : FALLBACK_WORDS[Math.floor(Math.random() * FALLBACK_WORDS.length)];
      s = {
        pool,
        used: new Set([startWord]),
        currentWord: startWord,
        chain: 0,
        score: 0,
        msg: 'Máy đã sẵn sàng nối lại — gõ từ của bạn nhé!'
      };
      render();
    }

    return { mount(el) { host = el; start(); }, unmount() { s = null; host = null; } };
  })();

})();
