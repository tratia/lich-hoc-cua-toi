/* ==========================================================================
   vocab.js — Module Học Từ Vựng (Lịch học của tôi)
   Hỗ trợ:
   - Không giới hạn số từ (tách riêng key localStorage 'lichhoc-vocab-v1')
   - Bộ từ (Decks) + tiến độ Tổng / Đã thuộc / Cần ôn hôm nay
   - Nhập từ nhiều nguồn: Dán nhanh `|` (kèm Prompt ChatGPT), CSV, XLSX, PDF
   - Thuật toán lặp lại ngắt quãng (SRS): Quên / Khó / Tốt / Dễ
   - 7 chế độ học: Flashcard SRS, Nối từ với nghĩa, Mưa từ vựng,
     Luyện gõ, Ong chính tả (Web Speech API), Đọc hiểu, Kiểm tra tổng hợp
   ========================================================================== */
'use strict';

(function () {
  const VKEY = 'lichhoc-vocab-v1';
  const POS_LIST = [
    'noun', 'verb', 'adjective', 'adverb', 'preposition', 'pronoun',
    'conjunction', 'determiner', 'interjection', 'phrasal verb', 'idiom',
    'phrase', 'collocation', 'modal verb'
  ];

  // State riêng cho từ vựng để không làm phình document schedule
  let V = loadVocab();
  let activeDeckId = V.decks[0]?.id || null;
  let vocabMode = 'list'; // list | import | flashcard | match | rain | typing | spelling | reading | quiz
  let rainTimer = null;

  function loadVocab() {
    try {
      const raw = localStorage.getItem(VKEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.decks)) return parsed;
      }
    } catch (e) {}
    return { updatedAt: Date.now(), decks: [] };
  }

  function saveVocab() {
    V.updatedAt = Date.now();
    try {
      localStorage.setItem(VKEY, JSON.stringify(V));
    } catch (e) {
      if (typeof toast === 'function') toast('⚠️ Bộ nhớ trình duyệt sắp đầy, hãy xuất JSON sao lưu!');
    }
    if (typeof window.onVocabSave === 'function') {
      try { window.onVocabSave(V); } catch (e) {}
    }
  }

  function getDeck(id) {
    return V.decks.find(d => d.id === (id || activeDeckId)) || null;
  }

  function ensureDeck() {
    let d = getDeck();
    if (!d) {
      d = {
        id: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        name: 'Bộ từ mặc định',
        desc: 'Từ vựng tiếng Anh cá nhân',
        cards: []
      };
      V.decks.push(d);
      activeDeckId = d.id;
      saveVocab();
    }
    return d;
  }

  function vToday() {
    return typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10);
  }

  function vAddDays(dateStr, n) {
    if (typeof addDays === 'function') return addDays(dateStr, n);
    const d = new Date(dateStr + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) {
      if (typeof toast === 'function') toast('Trình duyệt không hỗ trợ đọc tự động');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- SRS (SM-2 rút gọn: Quên / Khó / Tốt / Dễ) ---------- */
  function defaultSRS() {
    return { reps: 0, interval: 0, ease: 2.5, due: vToday(), level: 0, lapses: 0 };
  }

  function reviewCard(card, quality) {
    // quality: 'again' | 'hard' | 'good' | 'easy'
    const s = card.srs || defaultSRS();
    if (quality === 'again') {
      s.reps = 0;
      s.interval = 0;
      s.ease = Math.max(1.3, +(s.ease - 0.2).toFixed(2));
      s.lapses = (s.lapses || 0) + 1;
      s.level = 0;
      s.due = vToday();
    } else if (quality === 'hard') {
      s.interval = s.interval ? Math.max(1, Math.round(s.interval * 1.2)) : 1;
      s.ease = Math.max(1.3, +(s.ease - 0.15).toFixed(2));
      s.reps += 1;
      s.level = Math.min(5, Math.max(1, s.level));
      s.due = vAddDays(vToday(), s.interval);
    } else if (quality === 'good') {
      if (s.reps === 0) s.interval = 1;
      else if (s.reps === 1) s.interval = 6;
      else s.interval = Math.max(1, Math.round(s.interval * s.ease));
      s.reps += 1;
      s.level = Math.min(5, s.level + 1);
      s.due = vAddDays(vToday(), s.interval);
    } else if (quality === 'easy') {
      s.interval = Math.max(3, Math.round((s.interval || 1) * s.ease * 1.3) + 2);
      s.ease = +(s.ease + 0.15).toFixed(2);
      s.reps += 1;
      s.level = Math.min(5, s.level + 2);
      s.due = vAddDays(vToday(), s.interval);
    }
    card.srs = s;
    saveVocab();
  }

  function deckStats(deck) {
    const t = vToday();
    const total = deck.cards.length;
    let due = 0, mastered = 0, learning = 0;
    for (const c of deck.cards) {
      const s = c.srs || defaultSRS();
      if (s.due <= t) due++;
      if (s.level >= 4) mastered++;
      else if (s.reps > 0) learning++;
    }
    return { total, due, mastered, learning, pct: total ? Math.round((mastered / total) * 100) : 0 };
  }

  /* ---------- Parser nhập liệu ---------- */
  function normalizeCard(cols) {
    const clean = cols.map(x => String(x ?? '').trim());
    const word = clean[0] || '';
    if (!word) return null;
    return {
      id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      word,
      ipa: clean[1] || '',
      pos: clean[2] || '',
      meaning: clean[3] || '',
      example: clean[4] || '',
      exampleMeaning: clean[5] || '',
      note: clean[6] || '',
      srs: defaultSRS()
    };
  }

  function parsePipeText(text) {
    const lines = text.split(/\r?\n/);
    const cards = [];
    const errors = [];
    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      if (/^word\s*(\(english\))?\s*\|/i.test(trimmed)) return; // bỏ dòng header nếu có
      const cols = trimmed.split('|').map(x => x.trim());
      if (cols.length < 4 || !cols[0] || !cols[3]) {
        errors.push(`Dòng ${idx + 1}: thiếu cột bắt buộc (word | IPA | loại từ | nghĩa)`);
        return;
      }
      const c = normalizeCard(cols);
      if (c) cards.push(c);
    });
    return { cards, errors };
  }

  function parseCSV(text) {
    const sep = text.includes('|') && !text.includes(',') ? '|' : text.includes(';') && !text.includes(',') ? ';' : ',';
    const rows = [];
    let row = [], cell = '', inQ = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], next = text[i + 1];
      if (ch === '"' && inQ && next === '"') { cell += '"'; i++; }
      else if (ch === '"') inQ = !inQ;
      else if (ch === sep && !inQ) { row.push(cell); cell = ''; }
      else if ((ch === '\n' || ch === '\r') && !inQ) {
        if (ch === '\r' && next === '\n') i++;
        row.push(cell);
        if (row.some(c => c.trim() !== '')) rows.push(row);
        row = []; cell = '';
      } else cell += ch;
    }
    row.push(cell);
    if (row.some(c => c.trim() !== '')) rows.push(row);

    const cards = [];
    rows.forEach((r, idx) => {
      if (idx === 0 && /word|từ/i.test(r[0] || '')) return;
      const c = normalizeCard(r);
      if (c && c.meaning) cards.push(c);
    });
    return cards;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Không tải được thư viện: ' + src));
      document.head.appendChild(s);
    });
  }

  async function importFile(file, deck, onDone) {
    const name = (file.name || '').toLowerCase();
    try {
      let added = [];
      if (name.endsWith('.csv') || name.endsWith('.txt')) {
        const txt = await file.text();
        added = txt.includes('|') ? parsePipeText(txt).cards : parseCSV(txt);
      } else if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
        if (typeof toast === 'function') toast('Đang tải bộ đọc Excel...');
        await loadScript('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js');
        const buf = await file.arrayBuffer();
        const wb = window.XLSX.read(buf, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = window.XLSX.utils.sheet_to_json(ws, { header: 1 });
        rows.forEach((r, idx) => {
          if (idx === 0 && /word|từ/i.test(String(r[0] || ''))) return;
          const c = normalizeCard(r);
          if (c && c.meaning) added.push(c);
        });
      } else if (name.endsWith('.pdf')) {
        if (typeof toast === 'function') toast('Đang đọc văn bản từ PDF...');
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        let fullText = '';
        for (let p = 1; p <= pdf.numPages; p++) {
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          fullText += content.items.map(it => it.str).join(' ') + '\n';
        }
        const parsed = parsePipeText(fullText);
        added = parsed.cards;
        if (!added.length) {
          return toast('PDF không có dòng dạng word | IPA | loại từ | nghĩa (hoặc là PDF scan ảnh).');
        }
      } else {
        return toast('Chỉ hỗ trợ file .txt, .csv, .xlsx, .xls, .pdf');
      }

      if (!added.length) return toast('Không tìm thấy từ hợp lệ trong file.');
      deck.cards.push(...added);
      saveVocab();
      if (typeof toast === 'function') toast(`Đã thêm ${added.length} từ vào "${deck.name}"`);
      if (onDone) onDone();
    } catch (e) {
      if (typeof toast === 'function') toast('Lỗi nhập file: ' + e.message);
    }
  }

  /* ---------- UI Helpers ---------- */
  function stopRain() {
    if (rainTimer) { clearInterval(rainTimer); rainTimer = null; }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function injectVocabCSS() {
    if (document.getElementById('vocab-css')) return;
    const st = document.createElement('style');
    st.id = 'vocab-css';
    st.textContent = `
.vc-flash{background:var(--card);border:3px solid var(--line);border-radius:24px;padding:28px 20px;text-align:center;cursor:pointer;min-height:210px;display:flex;flex-direction:column;justify-content:center;gap:10px;box-shadow:0 5px 0 var(--line)}
.vc-word{font:800 32px var(--fd);letter-spacing:.5px}
.vc-ipa{color:var(--soft);font-weight:700;font-size:15px}
.vc-meaning{font:800 20px var(--fd);color:var(--ink)}
.vc-grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.vc-tile{padding:12px;border:2px solid var(--line);border-radius:14px;background:var(--card);font-weight:700;cursor:pointer;text-align:center}
.vc-tile.sel{background:var(--khac);transform:translateY(-2px)}
.vc-tile.ok{background:var(--anh);opacity:.65;pointer-events:none}
.vc-tile.bad{background:#ff9aa8}
.vc-rain{position:relative;height:300px;border:2px solid var(--line);border-radius:18px;background:var(--bg);overflow:hidden}
.vc-drop{position:absolute;padding:6px 12px;border:2px solid var(--line);border-radius:99px;background:var(--accent);font-weight:800;white-space:nowrap}
.vc-mark{background:var(--khac);padding:0 4px;border-radius:6px;border:1px solid var(--line);font-weight:800}
`;
    document.head.appendChild(st);
  }

  /* ---------- Views ---------- */
  function buildHeaderControls(deck) {
    const deckSel = sel(
      Object.fromEntries(V.decks.map(d => [d.id, `${d.name} (${d.cards.length})`])),
      deck.id,
      v => { stopRain(); activeDeckId = v; render(); }
    );
    deckSel.style.width = 'auto';

    return el('div', 'bar',
      deckSel,
      btn('+ Bộ từ mới', () => {
        form('Tạo bộ từ vựng mới', [
          ['name', 'Tên bộ từ', 'text', ''],
          ['desc', 'Mô tả ngắn', 'text', '']
        ], v => {
          if (!v.name) return 'Nhập tên bộ từ.';
          const nd = { id: 'd' + Date.now().toString(36), name: v.name, desc: v.desc, cards: [] };
          V.decks.push(nd);
          activeDeckId = nd.id;
          vocabMode = 'import';
          saveVocab();
          render();
        });
      }, 'primary'),
      deck.cards.length > 0 || V.decks.length > 1
        ? confirmBtn('Xóa bộ này', () => {
            stopRain();
            V.decks = V.decks.filter(x => x.id !== deck.id);
            activeDeckId = V.decks[0]?.id || null;
            saveVocab();
            render();
          })
        : null
    );
  }

  function buildModeBar() {
    const modes = {
      list: '📋 Danh sách',
      import: '➕ Nhập từ',
      flashcard: '🃏 Flashcard SRS',
      match: '🔗 Nối từ',
      rain: '🌧️ Mưa từ vựng',
      typing: '⌨️ Luyện gõ',
      spelling: '🐝 Ong chính tả',
      reading: '📖 Đọc hiểu',
      quiz: '📝 Kiểm tra'
    };
    return el('div', 'bar',
      Object.entries(modes).map(([k, label]) =>
        btn(label, () => { stopRain(); vocabMode = k; render(); }, vocabMode === k ? 'primary' : '')
      )
    );
  }

  function viewStats(deck) {
    const st = deckStats(deck);
    const fill = el('i');
    fill.style.width = st.pct + '%';
    return box(
      `📊 Tiến độ: ${deck.name}`,
      el('div', null, `Tổng: ${st.total} từ · Cần ôn hôm nay: ${st.due} · Đang học: ${st.learning} · Đã thuộc (Lvl 4–5): ${st.mastered} (${st.pct}%)`),
      el('div', 'meter', fill)
    );
  }

  function viewList(deck) {
    const q = el('input', { type: 'search', placeholder: 'Tìm từ hoặc nghĩa...' });
    const listWrap = el('div', 'stack');
    const draw = () => {
      const kw = q.value.trim().toLowerCase();
      const filtered = deck.cards.filter(c =>
        !kw || c.word.toLowerCase().includes(kw) || c.meaning.toLowerCase().includes(kw)
      );
      listWrap.replaceChildren(
        ...(filtered.length ? filtered.map(c => {
          const s = c.srs || defaultSRS();
          return el('div', 'item',
            el('div', 'main',
              el('b', null, c.word),
              c.ipa ? el('span', 'sub', ' ' + c.ipa) : null,
              c.pos ? el('span', 'tag', c.pos) : null,
              el('span', 'tag ' + (s.level >= 4 ? 'green' : s.level >= 1 ? 'yellow' : ''), 'Lvl ' + s.level),
              el('div', null, c.meaning),
              c.example ? el('div', 'sub', 'VD: ' + c.example + (c.exampleMeaning ? ' — ' + c.exampleMeaning : '')) : null,
              c.note ? el('div', 'sub', '📝 ' + c.note) : null
            ),
            el('div', 'acts',
              btn('🔊', () => speak(c.word), 'mini'),
              btn('Xóa', () => {
                deck.cards = deck.cards.filter(x => x.id !== c.id);
                saveVocab();
                draw();
              }, 'mini')
            )
          );
        }) : [empty('Chưa có từ nào. Bấm "➕ Nhập từ" để thêm nhanh nhé!')])
      );
    };
    q.oninput = draw;
    draw();
    return box('Danh sách từ', q, listWrap);
  }

  function viewImport(deck) {
    const topicInput = el('input', { type: 'text', placeholder: 'VD: Environment, Education, IELTS...' });
    const countInput = el('input', { type: 'number', value: 20, min: 1, max: 200 });
    const promptBox = el('textarea', { rows: 6, readOnly: true });
    const pasteArea = el('textarea', {
      rows: 7,
      placeholder: 'Mỗi từ một dòng · ngăn cách bằng | : word | IPA | loại từ | nghĩa | ví dụ | nghĩa ví dụ | ghi chú'
    });
    const previewMsg = el('div', 'sub');

    const updatePrompt = () => {
      const tp = topicInput.value.trim() || '[TOPIC]';
      const cnt = Math.max(1, +countInput.value || 20);
      promptBox.value =
`Tạo một danh sách từ vựng tiếng Anh về chủ đề ${tp}. Mỗi từ một dòng, các cột ngăn cách bằng |, theo đúng thứ tự sau:
word (English) | IPA | loại từ | nghĩa (Tiếng Việt) | ví dụ (English) | nghĩa ví dụ (Tiếng Việt) | ghi chú
- loại từ, một trong: ${POS_LIST.join(', ')}
Ví dụ:
hello | /həˈloʊ/ | interjection | lời chào thân thiện | Hello, nice to meet you. | Xin chào, rất vui được gặp bạn. | common greeting
Hãy tạo ${cnt} từ về ${tp}.`;
    };
    topicInput.oninput = updatePrompt;
    countInput.oninput = updatePrompt;
    updatePrompt();

    const fileInput = el('input', { type: 'file', accept: '.txt,.csv,.xlsx,.xls,.pdf', hidden: true });
    fileInput.onchange = e => {
      const f = e.target.files?.[0];
      e.target.value = '';
      if (f) importFile(f, deck, () => { vocabMode = 'list'; render(); });
    };

    return el('div', 'stack',
      box('💡 Dùng ChatGPT / AI tạo từ vựng nhanh',
        el('div', 'cols',
          el('label', null, 'Chủ đề', topicInput),
          el('label', null, 'Số lượng từ', countInput)
        ),
        promptBox,
        btn('📋 Sao chép câu lệnh', () => {
          navigator.clipboard?.writeText(promptBox.value).then(
            () => toast('Đã sao chép câu lệnh!'),
            () => toast('Hãy bôi đen và Ctrl+C để sao chép.')
          );
        }, 'primary')
      ),
      box('📥 Dán nhanh (định dạng |) hoặc tải file',
        pasteArea,
        previewMsg,
        el('div', 'bar',
          btn('Kiểm tra & Thêm vào bộ từ', () => {
            const { cards, errors } = parsePipeText(pasteArea.value);
            if (errors.length) {
              previewMsg.textContent = `⚠️ ${errors.slice(0, 3).join(' · ')}`;
            } else {
              previewMsg.textContent = '';
            }
            if (!cards.length) return toast('Chưa có dòng từ vựng hợp lệ.');
            deck.cards.push(...cards);
            saveVocab();
            pasteArea.value = '';
            toast(`Đã thêm ${cards.length} từ!` + (errors.length ? ` (Bỏ qua ${errors.length} dòng lỗi)` : ''));
            vocabMode = 'list';
            render();
          }, 'primary'),
          btn('📂 Tải file (.csv / .xlsx / .pdf / .txt)', () => fileInput.click()),
          fileInput
        )
      )
    );
  }

  function viewFlashcard(deck) {
    if (!deck.cards.length) return empty('Chưa có từ để học.');
    const t = vToday();
    let queue = deck.cards.filter(c => (c.srs?.due || t) <= t);
    if (!queue.length) queue = deck.cards.slice();
    let idx = 0, flipped = false;
    const wrap = el('div', 'stack');

    const draw = () => {
      if (idx >= queue.length) {
        wrap.replaceChildren(box('🎉 Xong phiên ôn!', el('p', null, 'Bạn đã hoàn thành toàn bộ thẻ cần ôn hôm nay.'), btn('Ôn lại từ đầu', () => { idx = 0; flipped = false; draw(); }, 'primary')));
        return;
      }
      const c = queue[idx];
      const cardEl = el('div', {
        className: 'vc-flash',
        onclick: () => { flipped = !flipped; draw(); }
      },
        el('div', 'sub', `${idx + 1}/${queue.length} · Bấm vào thẻ để lật`),
        el('div', 'vc-word', c.word),
        c.ipa ? el('div', 'vc-ipa', c.ipa + (c.pos ? ` (${c.pos})` : '')) : null,
        flipped ? el('div', 'stack',
          el('div', 'vc-meaning', c.meaning),
          c.example ? el('div', null, '“' + c.example + '”') : null,
          c.exampleMeaning ? el('div', 'sub', c.exampleMeaning) : null,
          c.note ? el('div', 'sub', '📝 ' + c.note) : null
        ) : el('div', 'sub', '(Chạm để xem nghĩa)')
      );

      wrap.replaceChildren(
        cardEl,
        el('div', 'bar', btn('🔊 Nghe phát âm', () => speak(c.word))),
        flipped ? el('div', 'bar',
          btn('😵 Quên', () => { reviewCard(c, 'again'); queue.push(c); idx++; flipped = false; draw(); }, 'red'),
          btn('😬 Khó', () => { reviewCard(c, 'hard'); idx++; flipped = false; draw(); }, 'orange'),
          btn('🙂 Tốt', () => { reviewCard(c, 'good'); idx++; flipped = false; draw(); }, 'yellow'),
          btn('😄 Dễ', () => { reviewCard(c, 'easy'); idx++; flipped = false; draw(); }, 'green')
        ) : null
      );
    };
    draw();
    return wrap;
  }

  function viewMatch(deck) {
    if (deck.cards.length < 4) return empty('Cần ít nhất 4 từ trong bộ để chơi nối từ.');
    const pool = shuffle(deck.cards).slice(0, 6);
    const left = shuffle(pool);
    const right = shuffle(pool);
    let selL = null, selR = null, matched = new Set(), wrongs = 0;
    const status = el('div', 'sub', 'Chọn 1 từ bên trái và 1 nghĩa bên phải.');
    const grid = el('div', 'vc-grid2');

    const draw = () => {
      const colL = el('div', 'stack', left.map(c => {
        const cls = 'vc-tile' + (matched.has(c.id) ? ' ok' : selL === c.id ? ' sel' : '');
        return el('button', { type: 'button', className: cls, onclick: () => { selL = c.id; check(); } }, c.word);
      }));
      const colR = el('div', 'stack', right.map(c => {
        const cls = 'vc-tile' + (matched.has(c.id) ? ' ok' : selR === c.id ? ' sel' : '');
        return el('button', { type: 'button', className: cls, onclick: () => { selR = c.id; check(); } }, c.meaning);
      }));
      grid.replaceChildren(colL, colR);
    };

    const check = () => {
      if (selL && selR) {
        if (selL === selR) {
          matched.add(selL);
          selL = null; selR = null;
          if (matched.size === pool.length) status.textContent = `🎉 Hoàn thành! Số lần chọn sai: ${wrongs}`;
          else status.textContent = `✅ Đúng rồi! (${matched.size}/${pool.length})`;
        } else {
          wrongs++;
          status.textContent = '❌ Chưa khớp, thử lại nhé!';
          selL = null; selR = null;
        }
      }
      draw();
    };
    draw();
    return box('🔗 Nối từ với nghĩa', status, grid, btn('Ván mới', () => render(), 'primary'));
  }

  function viewRain(deck) {
    if (deck.cards.length < 2) return empty('Cần ít nhất 2 từ trong bộ để chơi Mưa từ vựng.');
    const stage = el('div', 'vc-rain');
    const input = el('input', { type: 'text', placeholder: 'Gõ từ tiếng Anh đang rơi rồi nhấn Enter...' });
    const scoreEl = el('div', 'sub', 'Điểm: 0 · Mạng: 3');
    let score = 0, lives = 3, active = null, y = 0;

    const spawn = () => {
      if (lives <= 0) {
        stopRain();
        stage.replaceChildren(el('div', { style: 'padding:20px;text-align:center' }, `Hết lượt! Điểm của bạn: ${score}`));
        return;
      }
      active = deck.cards[Math.floor(Math.random() * deck.cards.length)];
      y = 0;
      const drop = el('div', 'vc-drop', active.meaning);
      drop.style.left = (10 + Math.random() * 55) + '%';
      drop.style.top = '0px';
      stage.replaceChildren(drop);
      stopRain();
      rainTimer = setInterval(() => {
        y += 2.2;
        drop.style.top = y + 'px';
        if (y > 250) {
          lives--;
          scoreEl.textContent = `Điểm: ${score} · Mạng: ${lives} (Đáp án: ${active.word})`;
          spawn();
        }
      }, 60);
    };

    input.onkeydown = e => {
      if (e.key === 'Enter' && active) {
        if (input.value.trim().toLowerCase() === active.word.toLowerCase()) {
          score += 10;
          scoreEl.textContent = `Điểm: ${score} · Mạng: ${lives} · ✅ +10`;
          input.value = '';
          spawn();
        } else {
          scoreEl.textContent = `Điểm: ${score} · Mạng: ${lives} · ❌ Thử lại`;
        }
      }
    };

    spawn();
    return box('🌧️ Mưa từ vựng', scoreEl, stage, input, btn('Dừng / Chơi lại', () => { stopRain(); render(); }));
  }

  function viewTyping(deck, isSpelling) {
    if (!deck.cards.length) return empty('Chưa có từ để luyện.');
    const queue = shuffle(deck.cards);
    let idx = 0, correct = 0;
    const wrap = el('div', 'stack');

    const draw = () => {
      if (idx >= queue.length) {
        wrap.replaceChildren(box('🎉 Hoàn thành!', el('p', null, `Đúng ${correct}/${queue.length} từ.`), btn('Chơi lại', () => render(), 'primary')));
        return;
      }
      const c = queue[idx];
      const inp = el('input', { type: 'text', placeholder: 'Gõ từ tiếng Anh tại đây...' });
      const msg = el('div', 'sub');
      if (isSpelling) setTimeout(() => speak(c.word), 200);

      const check = () => {
        const val = inp.value.trim().toLowerCase();
        if (!val) return;
        if (val === c.word.toLowerCase()) {
          correct++;
          msg.textContent = '✅ Chính xác!';
          reviewCard(c, 'good');
          setTimeout(() => { idx++; draw(); }, 600);
        } else {
          msg.textContent = `❌ Chưa đúng. Đáp án: ${c.word}`;
          reviewCard(c, 'again');
          setTimeout(() => { idx++; draw(); }, 1300);
        }
      };
      inp.onkeydown = e => { if (e.key === 'Enter') check(); };

      wrap.replaceChildren(
        box(isSpelling ? `🐝 Ong chính tả (${idx + 1}/${queue.length})` : `⌨️ Luyện gõ (${idx + 1}/${queue.length})`,
          isSpelling
            ? el('div', 'bar', btn('🔊 Nghe từ', () => speak(c.word), 'primary'), el('span', 'sub', 'Nghĩa gợi ý: ' + c.meaning))
            : el('div', null, el('b', null, c.meaning), c.pos ? el('span', 'tag', c.pos) : null, el('div', 'sub', 'Gợi ý: ' + c.word[0] + '… (' + c.word.length + ' ký tự)')),
          inp, msg,
          el('div', 'bar', btn('Kiểm tra', check, 'primary'), btn('Bỏ qua', () => { idx++; draw(); }))
        )
      );
      inp.focus();
    };
    draw();
    return wrap;
  }

  function viewReading(deck) {
    const withEx = deck.cards.filter(c => c.example);
    if (!withEx.length) return empty('Chưa có câu ví dụ nào trong bộ từ này.');
    const passage = el('div', 'box');
    const items = shuffle(withEx).slice(0, 8);
    items.forEach(c => {
      const p = el('p', null);
      const re = new RegExp(`\\b(${c.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'i');
      const parts = c.example.split(re);
      parts.forEach(part => {
        if (part.toLowerCase() === c.word.toLowerCase()) {
          p.append(el('span', { className: 'vc-mark', title: c.meaning, onclick: () => speak(c.word) }, part));
        } else p.append(part);
      });
      if (c.exampleMeaning) p.append(el('div', 'sub', '→ ' + c.exampleMeaning));
      passage.append(p);
    });
    return el('div', 'stack',
      box('📖 Đọc hiểu trong ngữ cảnh', el('p', 'sub', 'Chạm vào từ được tô màu để nghe phát âm.'), passage),
      btn('Đổi đoạn khác', () => render(), 'primary')
    );
  }

  function viewQuiz(deck) {
    if (deck.cards.length < 4) return empty('Cần ít nhất 4 từ trong bộ để làm bài kiểm tra.');
    const questions = shuffle(deck.cards).slice(0, Math.min(10, deck.cards.length));
    let idx = 0, score = 0;
    const wrong = [];
    const wrap = el('div', 'stack');

    const draw = () => {
      if (idx >= questions.length) {
        wrap.replaceChildren(
          box(`📝 Kết quả: ${score}/${questions.length}`,
            wrong.length ? el('div', 'stack', el('b', null, 'Các từ cần ôn lại:'), ...wrong.map(c => el('div', null, `• ${c.word} — ${c.meaning}`))) : el('p', null, 'Xuất sắc! Không sai từ nào.'),
            btn('Làm bài mới', () => render(), 'primary')
          )
        );
        return;
      }
      const q = questions[idx];
      const distractors = shuffle(deck.cards.filter(x => x.id !== q.id)).slice(0, 3);
      const opts = shuffle([q, ...distractors]);
      wrap.replaceChildren(
        box(`Câu ${idx + 1}/${questions.length}`,
          el('div', 'vc-word', q.word),
          q.ipa ? el('div', 'vc-ipa', q.ipa) : null,
          el('div', 'vc-grid2', opts.map(o =>
            btn(o.meaning, () => {
              if (o.id === q.id) { score++; reviewCard(q, 'good'); }
              else { wrong.push(q); reviewCard(q, 'again'); }
              idx++;
              draw();
            })
          ))
        )
      );
    };
    draw();
    return wrap;
  }

  function vocabPage() {
    injectVocabCSS();
    const deck = ensureDeck();
    let bodyNode = null;
    if (vocabMode === 'list') bodyNode = viewList(deck);
    else if (vocabMode === 'import') bodyNode = viewImport(deck);
    else if (vocabMode === 'flashcard') bodyNode = viewFlashcard(deck);
    else if (vocabMode === 'match') bodyNode = viewMatch(deck);
    else if (vocabMode === 'rain') bodyNode = viewRain(deck);
    else if (vocabMode === 'typing') bodyNode = viewTyping(deck, false);
    else if (vocabMode === 'spelling') bodyNode = viewTyping(deck, true);
    else if (vocabMode === 'reading') bodyNode = viewReading(deck);
    else if (vocabMode === 'quiz') bodyNode = viewQuiz(deck);

    return [
      el('h2', null, '📚 Học từ vựng & Trò chơi'),
      buildHeaderControls(deck),
      viewStats(deck),
      buildModeBar(),
      bodyNode
    ];
  }

  // Đăng ký vào PAGES của index.html
  if (typeof PAGES === 'object' && PAGES) {
    PAGES.vocab = ['📚 Từ vựng', vocabPage];
    if (typeof render === 'function') render();
  }
})();
