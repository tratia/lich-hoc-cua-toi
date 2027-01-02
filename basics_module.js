(() => {
  'use strict';

  const VOCAB_KEY = 'lichhoc-vocab-v1';
  const BASIC_KEY = 'lichhoc-basics-v1';
  const LEXICON_URL = 'visual_lexicon.json';
  const AUDIO_BASE = 'audio/ipa/';
  const PAGE_SIZE = 50;

  // Kho mẫu gọn (mở rộng tự động khi có visual_lexicon.json)
  const SEED_VISUAL = [
    ['apple','/ˈæp.əl/','quả táo','Fruits','🍎'],['banana','/bəˈnɑː.nə/','quả chuối','Fruits','🍌'],
    ['orange','/ˈɒr.ɪndʒ/','quả cam','Fruits','🍊'],['grape','/ɡreɪp/','quả nho','Fruits','🍇'],
    ['watermelon','/ˈwɔː.təˌmel.ən/','dưa hấu','Fruits','🍉'],['strawberry','/ˈstrɔː.bər.i/','dâu tây','Fruits','🍓'],
    ['carrot','/ˈkær.ət/','cà rốt','Vegetables','🥕'],['tomato','/təˈmɑː.təʊ/','cà chua','Vegetables','🍅'],
    ['potato','/pəˈteɪ.təʊ/','khoai tây','Vegetables','🥔'],['broccoli','/ˈbrɒk.əl.i/','bông cải xanh','Vegetables','🥦'],
    ['onion','/ˈʌn.jən/','hành tây','Vegetables','🧅'],['garlic','/ˈɡɑː.lɪk/','củ tỏi','Vegetables','🧄'],
    ['cat','/kæt/','con mèo','Animals','🐱'],['dog','/dɒɡ/','con chó','Animals','🐶'],
    ['bird','/bɜːd/','con chim','Animals','🐦'],['fish','/fɪʃ/','con cá','Animals','🐟'],
    ['horse','/hɔːs/','con ngựa','Animals','🐴'],['elephant','/ˈel.ɪ.fənt/','con voi','Animals','🐘'],
    ['house','/haʊs/','ngôi nhà','Home','🏠'],['chair','/tʃeər/','cái ghế','Home','🪑'],
    ['table','/ˈteɪ.bəl/','cái bàn','Home','🛋️'],['clock','/klɒk/','đồng hồ','Home','🕰️'],
    ['bus','/bʌs/','xe buýt','Transport','🚌'],['train','/treɪn/','tàu hỏa','Transport','🚆'],
    ['doctor','/ˈdɒk.tər/','bác sĩ','Jobs','🩺'],['teacher','/ˈtiː.tʃər/','giáo viên','Jobs','👩‍🏫']
  ];

  const IPA_ITEMS = [
    { key:'i_long', sym:'iː', group:'mono', title:'Âm i dài', kind:'Nguyên âm đơn', example:'sea', ipa:'/siː/', meaning:'biển', pair:'ship vs sheep', mouth:'Môi bè nhẹ.', tongue:'Lưỡi nâng cao, ra trước.', breath:'Ngân dài.', theory:'Thường gặp ở ee, ea, ie (see, leaf, piece).', confuse:'/ɪ/', tip:'Cười nhẹ ở sheep.' },
    { key:'i_short', sym:'ɪ', group:'mono', title:'Âm i ngắn', kind:'Nguyên âm đơn', example:'ship', ipa:'/ʃɪp/', meaning:'tàu', pair:'bit vs beat', mouth:'Thả lỏng, mở hẹp.', tongue:'Hạ nhẹ hơn /iː/.', breath:'Ngắn, gọn.', theory:'Thường ở i trong âm tiết đóng (sit, milk).', confuse:'/iː/', tip:'Lướt nhanh.' },
    { key:'u_short', sym:'ʊ', group:'mono', title:'Âm u ngắn', kind:'Nguyên âm đơn', example:'book', ipa:'/bʊk/', meaning:'sách', pair:'pull vs pool', mouth:'Tròn nhẹ.', tongue:'Kéo nhẹ về sau.', breath:'Ngắn.', theory:'Gặp ở oo (book, cook), u (put).', confuse:'/uː/', tip:'Không chu mạnh.' },
    { key:'u_long', sym:'uː', group:'mono', title:'Âm u dài', kind:'Nguyên âm đơn', example:'moon', ipa:'/muːn/', meaning:'trăng', pair:'fool vs full', mouth:'Chu môi nhẹ.', tongue:'Nâng cao phía sau.', breath:'Kéo dài.', theory:'Gặp ở oo, ue, ew (moon, blue, new).', confuse:'/ʊ/', tip:'Giữ tròn môi.' },
    { key:'e_short', sym:'e', group:'mono', title:'Âm e ngắn', kind:'Nguyên âm đơn', example:'bed', ipa:'/bed/', meaning:'giường', pair:'pen vs pan', mouth:'Mở vừa.', tongue:'Giữa-trước.', breath:'Ngắn.', theory:'Gặp ở e, ea (pen, head).', confuse:'/æ/', tip:'Miệng hẹp hơn /æ/.' },
    { key:'schwa', sym:'ə', group:'mono', title:'Schwa', kind:'Nguyên âm đơn', example:'banana', ipa:'/bəˈnɑː.nə/', meaning:'chuối', pair:'ago vs go', mouth:'Thả lỏng.', tongue:'Trung tâm.', breath:'Rất nhẹ.', theory:'Âm không trọng âm phổ biến nhất.', confuse:'/ɜː/', tip:'Đọc lướt cực nhanh.' },
    { key:'er_long', sym:'ɜː', group:'mono', title:'Âm ơ dài', kind:'Nguyên âm đơn', example:'bird', ipa:'/bɜːd/', meaning:'chim', pair:'burn vs bun', mouth:'Mở vừa.', tongue:'Cuộn nhẹ.', breath:'Dài.', theory:'Gặp ở ir, ur, er, or có trọng âm.', confuse:'/ə/', tip:'Nhấn rõ.' },
    { key:'o_long', sym:'ɔː', group:'mono', title:'Âm o dài', kind:'Nguyên âm đơn', example:'ball', ipa:'/bɔːl/', meaning:'bóng', pair:'law vs low', mouth:'Tròn rõ.', tongue:'Hạ thấp, lùi sau.', breath:'Dài.', theory:'Gặp ở aw, au, al, oor.', confuse:'/ɒ/', tip:'Tròn sâu.' },
    { key:'ae', sym:'æ', group:'mono', title:'Âm a bẹt', kind:'Nguyên âm đơn', example:'cat', ipa:'/kæt/', meaning:'mèo', pair:'man vs men', mouth:'Mở rộng, bè nhẹ.', tongue:'Hạ trước.', breath:'Vang.', theory:'Chữ a có trọng âm (cat, map).', confuse:'/e/', tip:'Lai a và e.' },
    { key:'wedge', sym:'ʌ', group:'mono', title:'Âm á ngắn', kind:'Nguyên âm đơn', example:'cup', ipa:'/kʌp/', meaning:'cốc', pair:'cut vs cat', mouth:'Thả lỏng.', tongue:'Hạ thấp.', breath:'Ngắn.', theory:'Gặp ở u (sun), o (come).', confuse:'/æ/', tip:'Không chu môi.' },
    { key:'a_long', sym:'ɑː', group:'mono', title:'Âm a dài', kind:'Nguyên âm đơn', example:'car', ipa:'/kɑːr/', meaning:'xe', pair:'far vs fur', mouth:'Mở dọc rộng.', tongue:'Hạ sâu.', breath:'Dài.', theory:'Anh-Anh: ar, bath, park.', confuse:'/ʌ/', tip:'Mở sâu.' },
    { key:'o_short', sym:'ɒ', group:'mono', title:'Âm o ngắn', kind:'Nguyên âm đơn', example:'hot', ipa:'/hɒt/', meaning:'nóng', pair:'cot vs caught', mouth:'Tròn nhẹ.', tongue:'Thấp, sau.', breath:'Ngắn.', theory:'O đóng (dog, box, clock).', confuse:'/ɔː/', tip:'Ngắt gọn.' },
    { key:'m', sym:'m', group:'cons', title:'Phụ âm /m/', kind:'Hữu thanh', example:'moon', ipa:'/muːn/', meaning:'trăng', pair:'sum vs sun', mouth:'Khép môi.', tongue:'Thư giãn.', breath:'Qua mũi.', theory:'Âm mũi môi.', confuse:'/n/', tip:'Khép kín môi.' },
    { key:'n', sym:'n', group:'cons', title:'Phụ âm /n/', kind:'Hữu thanh', example:'nice', ipa:'/naɪs/', meaning:'đẹp', pair:'sun vs sung', mouth:'Mở nhẹ.', tongue:'Chạm nướu.', breath:'Qua mũi.', theory:'Âm mũi đầu lưỡi.', confuse:'/ŋ/', tip:'Chạm nướu trên.' },
    { key:'th_voiceless', sym:'θ', group:'cons', title:'Phụ âm /θ/', kind:'Vô thanh', example:'think', ipa:'/θɪŋk/', meaning:'nghĩ', pair:'sink vs think', mouth:'Kẹp nhẹ lưỡi.', tongue:'Thò ~2mm.', breath:'Thổi nhẹ.', theory:'Không rung cổ.', confuse:'/s/, /t/', tip:'Lưỡi chạm nhẹ răng.' },
    { key:'th_voiced', sym:'ð', group:'cons', title:'Phụ âm /ð/', kind:'Hữu thanh', example:'this', ipa:'/ðɪs/', meaning:'này', pair:'they vs day', mouth:'Kẹp nhẹ lưỡi.', tongue:'Thò ~2mm.', breath:'Rung cổ.', theory:'Đại từ/mạo từ (this, the).', confuse:'/z/, /d/', tip:'Rung nhẹ.' }
  ];

  const esc = (v) => String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

  function speakEn(text, rate = 0.92) {
    if (!text || !('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = speechSynthesis.getVoices?.() || [];
      const en = voices.find((v) => /en-US|en-GB/i.test(v.lang));
      if (en) u.voice = en;
      u.lang = en?.lang || 'en-US';
      u.rate = rate;
      speechSynthesis.speak(u);
    } catch {}
  }

  function playIpa(item, useLocalMp3, onMsg) {
    const fallback = () => {
      speakEn(`${item.example}. ${item.pair}`, 0.85);
      onMsg?.(`Đang đọc mẫu /${item.sym}/ qua trình duyệt ("${item.example}").`);
    };
    if (!useLocalMp3) return fallback();
    const audio = new Audio(`${AUDIO_BASE}${item.key}.mp3`);
    audio.onerror = fallback;
    audio.play().then(() => onMsg?.(`Đang phát file ${AUDIO_BASE}${item.key}.mp3`)).catch(fallback);
  }

  function svgFallback(ico, word) {
    return `<div style="width:100%;height:76px;border-radius:12px;background:#fff7ed;border:1px solid #fed7aa;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px"><span style="font-size:30px;line-height:1">${esc(ico||'🖼️')}</span><span style="font-size:10px;font-weight:700;color:#9a3412">${esc(word)}</span></div>`;
  }

  function imgThumb(word, ico, imgUrl) {
    const src = imgUrl || `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(word.toLowerCase())}.png?width=180`;
    const fb = encodeURIComponent(svgFallback(ico, word));
    return `<img src="${esc(src)}" alt="${esc(word)}" loading="lazy" style="width:100%;height:76px;object-fit:contain;border-radius:12px;background:#fcfaf4" onerror="this.outerHTML=decodeURIComponent('${fb}')">`;
  }

  function importToVocabDeck(deckTitle, entries) {
    let store = { updatedAt: 0, decks: [] };
    try { const raw = JSON.parse(localStorage.getItem(VOCAB_KEY) || 'null'); if (raw && Array.isArray(raw.decks)) store = { updatedAt: raw.updatedAt || 0, decks: raw.decks }; } catch {}
    const id = 'basics-' + deckTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    let deck = store.decks.find((d) => d.id === id);
    if (!deck) { deck = { id, name: 'Căn bản · ' + deckTitle, cards: [] }; store.decks.unshift(deck); }
    const existing = new Set((deck.cards || []).map((c) => String(c.word || '').toLowerCase()));
    let added = 0;
    for (const [word, ipa, meaning] of entries) {
      const k = String(word).toLowerCase();
      if (existing.has(k)) continue;
      deck.cards.push({ id:'b_'+Date.now()+'_'+Math.random().toString(36).slice(2,6), word, ipa:ipa||'', meaning, srs:{reps:0,interval:0,ease:2.5,due:0} });
      existing.add(k); added += 1;
    }
    store.updatedAt = Date.now();
    try { localStorage.setItem(VOCAB_KEY, JSON.stringify(store)); } catch {}
    if (typeof window.onVocabSave === 'function') window.onVocabSave(store);
    return added;
  }

  function ensureStyle() {
    if (document.getElementById('basicsHubCssV2')) return;
    const st = document.createElement('style');
    st.id = 'basicsHubCssV2';
    st.textContent = `
      .bh2-wrap{display:flex;flex-direction:column;gap:14px}
      .bh2-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:#fff;border:1.5px solid #e7decb;border-radius:18px;padding:12px 14px}
      .bh2-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px}
      .bh2-card{background:#fff;border:1.5px solid #e7decb;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;cursor:pointer;text-align:left}
      .bh2-card:hover{border-color:#2563eb;transform:translateY(-1px)}
      .bh2-ipa-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
      .bh2-tile{border:1.5px solid #e5e7eb;border-radius:14px;padding:10px 6px;text-align:center;background:#fff;cursor:pointer}
      .bh2-tile.active{border-color:#ea580c;background:#fff7ed}
      .bh2-box{background:#fff;border:1.5px solid #e7decb;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px}
      .bh2-toast{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;padding:8px 12px;border-radius:12px;font-weight:700;font-size:13px}
    `;
    document.head.appendChild(st);
  }

  let host=null, tab='visual', lexicon=SEED_VISUAL.slice(), loadedExternal=false;
  let query='', cat='All', page=0, hideText=false, useLocalMp3=false, curIpa=IPA_ITEMS[0], msg='';

  async function loadExternalLexicon() {
    if (loadedExternal) return;
    loadedExternal = true;
    try {
      const res = await fetch(LEXICON_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        lexicon = data;
        render();
      }
    } catch {}
  }

  function renderVisualTab(shell) {
    const cats = ['All', ...Array.from(new Set(lexicon.map((x) => x[3] || 'General')))];
    const filtered = lexicon.filter((x) => {
      const okCat = cat === 'All' || (x[3] || 'General') === cat;
      const q = query.trim().toLowerCase();
      const okQ = !q || String(x[0]).toLowerCase().includes(q) || String(x[2]).toLowerCase().includes(q);
      return okCat && okQ;
    });
    const maxPage = Math.max(0, Math.ceil(filtered.length / PAGE_SIZE) - 1);
    page = Math.min(page, maxPage);
    const slice = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

    const bar = document.createElement('div'); bar.className = 'bh2-bar';
    bar.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <b>🖼️ Từ vựng hình ảnh (${filtered.length} từ)</b>
        <input id="bhQ" value="${esc(query)}" placeholder="Tìm từ / nghĩa..." style="padding:6px 10px;border:1px solid #d1d5db;border-radius:10px">
        <select id="bhCat" style="padding:6px 10px;border:1px solid #d1d5db;border-radius:10px">
          ${cats.map((c) => `<option value="${esc(c)}" ${c===cat?'selected':''}>${esc(c)}</option>`).join('')}
        </select>
      </div>
      <div class="mg-pills">
        <button type="button" class="mini" id="bhHide">${hideText?'Hiện chữ':'Ẩn chữ'}</button>
        <button type="button" class="mini" id="bhImpPage">＋ Nạp trang này</button>
      </div>
    `;

    const grid = document.createElement('div'); grid.className = 'bh2-grid';
    grid.innerHTML = slice.map(([word, ipa, meaning, , ico, imgUrl], idx) => `
      <button type="button" class="bh2-card" data-idx="${idx}">
        ${imgThumb(word, ico, imgUrl)}
        <span class="bh2-lbl" style="${hideText?'display:none':''}">
          <b>${esc(word)}</b><br><span class="sub">${esc(ipa)} · ${esc(meaning)}</span>
        </span>
      </button>
    `).join('');

    const pager = document.createElement('div'); pager.className = 'bh2-bar';
    pager.innerHTML = `
      <span class="sub">Trang ${page + 1} / ${maxPage + 1}</span>
      <div class="mg-pills">
        <button type="button" class="mini" id="bhPrev" ${page<=0?'disabled':''}>← Trước</button>
        <button type="button" class="mini" id="bhNext" ${page>=maxPage?'disabled':''}>Sau →</button>
      </div>
    `;

    shell.append(bar, grid, pager);
    bar.querySelector('#bhQ').oninput = (e) => { query = e.target.value; page = 0; render(); };
    bar.querySelector('#bhCat').onchange = (e) => { cat = e.target.value; page = 0; render(); };
    bar.querySelector('#bhHide').onclick = () => { hideText = !hideText; render(); };
    bar.querySelector('#bhImpPage').onclick = () => {
      const n = importToVocabDeck('Hình ảnh ' + cat, slice.map(([w, ipa, m]) => [w, ipa, m]));
      msg = n ? `Đã nạp ${n} từ vào bộ từ.` : 'Các từ này đã có trong bộ từ.'; render();
    };
    pager.querySelector('#bhPrev').onclick = () => { page = Math.max(0, page - 1); render(); };
    pager.querySelector('#bhNext').onclick = () => { page = Math.min(maxPage, page + 1); render(); };

    grid.querySelectorAll('[data-idx]').forEach((card) => {
      card.onclick = () => {
        const [word, ipa, meaning] = slice[Number(card.dataset.idx)];
        speakEn(word);
        const lbl = card.querySelector('.bh2-lbl');
        if (lbl) lbl.style.display = '';
        msg = `🔊 ${word} ${ipa} — ${meaning}`;
        const old = shell.querySelector('.bh2-toast');
        const toast = document.createElement('div'); toast.className = 'bh2-toast'; toast.textContent = msg;
        if (old) old.replaceWith(toast); else shell.insertBefore(toast, bar.nextSibling);
      };
    });
  }

  function renderIpaTab(shell) {
    const bar = document.createElement('div'); bar.className = 'bh2-bar';
    bar.innerHTML = `
      <b>🎙️ Bảng IPA (${IPA_ITEMS.length} âm)</b>
      <button type="button" class="mini" id="bhMp3Mode">${useLocalMp3?'Nguồn: MP3 (audio/ipa/)':'Nguồn: Trình duyệt (không báo lỗi)'}</button>
    `;
    const grid = document.createElement('div'); grid.className = 'bh2-ipa-grid';
    grid.innerHTML = IPA_ITEMS.map((it) => `
      <button type="button" class="bh2-tile ${it.key===curIpa.key?'active':''}" data-k="${esc(it.key)}">
        <div style="font-size:18px;font-weight:900">${esc(it.sym)}</div>
        <div class="sub">${esc(it.example)}</div>
      </button>
    `).join('');

    const box = document.createElement('div'); box.className = 'bh2-box';
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center">
        <div><h3 style="margin:0">${esc(curIpa.title)} (${esc(curIpa.sym)})</h3><div class="sub">${esc(curIpa.kind)} · Cặp đối chiếu: <b>${esc(curIpa.pair)}</b></div></div>
        <div class="mg-pills">
          <button type="button" class="primary" id="bhPlayIpa">🔊 Nghe mẫu</button>
          <button type="button" class="mini" id="bhPlayWord">🗣️ Đọc "${esc(curIpa.example)}"</button>
        </div>
      </div>
      <div><b>Lý thuyết:</b> ${esc(curIpa.theory)}</div>
      <div class="sub"><b>Khẩu hình:</b> Môi: ${esc(curIpa.mouth)} · Lưỡi: ${esc(curIpa.tongue)} · Hơi: ${esc(curIpa.breath)}</div>
      <div class="sub"><b>Dễ nhầm:</b> ${esc(curIpa.confuse)} · <b>Mẹo:</b> ${esc(curIpa.tip)}</div>
    `;
    shell.append(bar, grid, box);
    bar.querySelector('#bhMp3Mode').onclick = () => { useLocalMp3 = !useLocalMp3; msg = ''; render(); };
    grid.querySelectorAll('[data-k]').forEach((b) => {
      b.onclick = () => {
        curIpa = IPA_ITEMS.find((x) => x.key === b.dataset.k) || IPA_ITEMS[0];
        playIpa(curIpa, useLocalMp3, (m) => { msg = m; });
        render();
      };
    });
    box.querySelector('#bhPlayIpa').onclick = () => playIpa(curIpa, useLocalMp3, (m) => { msg = m; render(); });
    box.querySelector('#bhPlayWord').onclick = () => speakEn(curIpa.example, 0.9);
  }

  function render() {
    if (!host) return;
    ensureStyle();
    const shell = document.createElement('div'); shell.className = 'bh2-wrap';
    const top = document.createElement('div'); top.className = 'bh2-bar';
    top.innerHTML = `
      <div class="mg-pills">
        <button type="button" class="mini ${tab==='visual'?'active':''}" id="tVis">🖼️ Hình ảnh</button>
        <button type="button" class="mini ${tab==='ipa'?'active':''}" id="tIpa">🎙️ IPA</button>
      </div>
      <button type="button" class="mini" id="tBack">← Về Từ vựng</button>
    `;
    shell.append(top);
    if (msg) { const t = document.createElement('div'); t.className = 'bh2-toast'; t.textContent = msg; shell.append(t); }
    if (tab === 'ipa') renderIpaTab(shell); else renderVisualTab(shell);
    host.replaceChildren(shell);

    top.querySelector('#tVis').onclick = () => { tab = 'visual'; msg = ''; render(); };
    top.querySelector('#tIpa').onclick = () => { tab = 'ipa'; msg = ''; render(); };
    top.querySelector('#tBack').onclick = () => {
      if (typeof window.setVocabSubTab === 'function') window.setVocabSubTab('hub');
      else if (typeof goTo === 'function') goTo('vocab');
    };
  }

  window.BasicsHub = {
    mount(el) { host = el; msg = ''; render(); loadExternalLexicon(); },
    unmount() { host = null; }
  };
})();
