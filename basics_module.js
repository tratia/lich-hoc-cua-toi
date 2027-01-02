(() => {
  'use strict';

  const VOCAB_KEY = 'lichhoc-vocab-v1';
  const CUSTOM_POOL_KEY = 'lichhoc-custom-visual-v1';
  const AUDIO_BASE = 'audio/ipa/';

  const IPA_44 = [
    ['i_long','iː','mono','sea','/siː/','biển','sheep vs ship'],['i_short','ɪ','mono','ship','/ʃɪp/','tàu','bit vs beat'],
    ['u_short','ʊ','mono','book','/bʊk/','sách','pull vs pool'],['u_long','uː','mono','moon','/muːn/','trăng','fool vs full'],
    ['e_short','e','mono','bed','/bed/','giường','pen vs pan'],['schwa','ə','mono','banana','/bəˈnɑː.nə/','chuối','ago vs go'],
    ['er_long','ɜː','mono','bird','/bɜːd/','chim','burn vs bun'],['o_long','ɔː','mono','ball','/bɔːl/','bóng','law vs low'],
    ['ae','æ','mono','cat','/kæt/','mèo','man vs men'],['wedge','ʌ','mono','cup','/kʌp/','cốc','cut vs cat'],
    ['a_long','ɑː','mono','car','/kɑːr/','xe','far vs fur'],['o_short','ɒ','mono','hot','/hɒt/','nóng','cot vs caught'],
    ['ie','ɪə','dip','near','/nɪər/','gần','beer vs bear'],['ei','eɪ','dip','face','/feɪs/','mặt','late vs let'],
    ['ue','ʊə','dip','tour','/tʊər/','chuyến đi','tour vs tore'],['oi','ɔɪ','dip','boy','/bɔɪ/','bé trai','coin vs cone'],
    ['ou','əʊ','dip','goat','/ɡəʊt/','dê','go vs got'],['ea','eə','dip','hair','/heər/','tóc','pair vs pier'],
    ['ai','aɪ','dip','time','/taɪm/','thời gian','light vs late'],['au','aʊ','dip','house','/haʊs/','nhà','loud vs load'],
    ['p','p','cons','pen','/pen/','bút','pat vs bat'],['b','b','cons','book','/bʊk/','sách','bat vs pat'],
    ['t','t','cons','tea','/tiː/','trà','tie vs die'],['d','d','cons','day','/deɪ/','ngày','die vs tie'],
    ['ch','tʃ','cons','church','/tʃɜːtʃ/','nhà thờ','cheap vs jeep'],['jh','dʒ','cons','job','/dʒɒb/','công việc','jeep vs cheap'],
    ['k','k','cons','key','/kiː/','chìa khóa','coat vs goat'],['g','ɡ','cons','go','/ɡəʊ/','đi','goat vs coat'],
    ['f','f','cons','fish','/fɪʃ/','cá','fan vs van'],['v','v','cons','view','/vjuː/','tầm nhìn','van vs fan'],
    ['th_vl','θ','cons','think','/θɪŋk/','nghĩ','sink vs think'],['th_vd','ð','cons','this','/ðɪs/','này','they vs day'],
    ['s','s','cons','sun','/sʌn/','mặt trời','sip vs zip'],['z','z','cons','zoo','/zuː/','sở thú','zip vs sip'],
    ['sh','ʃ','cons','ship','/ʃɪp/','tàu','she vs see'],['zh','ʒ','cons','vision','/ˈvɪʒ.ən/','tầm nhìn','measure'],
    ['m','m','cons','moon','/muːn/','trăng','sum vs sun'],['n','n','cons','nice','/naɪs/','đẹp','sun vs sung'],
    ['ng','ŋ','cons','ring','/rɪŋ/','nhẫn','sing vs sin'],['h','h','cons','hot','/hɒt/','nóng','hat vs at'],
    ['l','l','cons','light','/laɪt/','ánh sáng','light vs right'],['r','r','cons','right','/raɪt/','đúng','right vs light'],
    ['w','w','cons','water','/ˈwɔː.tər/','nước','west vs vest'],['j','j','cons','yes','/jes/','vâng','yet vs jet']
  ].map(([key,sym,group,example,ipa,meaning,pair]) => ({ key,sym,group,example,ipa,meaning,pair }));

  const TOPIC_SEEDS = {
    'Greetings (Chào hỏi)': [['hello','/həˈləʊ/','xin chào'],['good morning','/ɡʊd ˈmɔː.nɪŋ/','chào buổi sáng'],['thank you','/ˈθæŋk juː/','cảm ơn'],['goodbye','/ˌɡʊdˈbaɪ/','tạm biệt']],
    'Shapes (Hình khối)': [['square','/skweər/','hình vuông'],['rectangle','/ˈrek.tæŋ.ɡəl/','hình chữ nhật'],['triangle','/ˈtraɪ.æŋ.ɡəl/','hình tam giác'],['circle','/ˈsɜː.kəl/','hình tròn'],['oval','/ˈəʊ.vəl/','hình bầu dục'],['spiral','/ˈspaɪə.rəl/','xoắn ốc'],['cube','/kjuːb/','hình lập phương'],['sphere','/sfɪər/','hình cầu'],['cylinder','/ˈsɪl.ɪn.dər/','hình trụ'],['cone','/kəʊn/','hình nón']],
    'Fruits (Trái cây)': [['apple','/ˈæp.əl/','quả táo'],['banana','/bəˈnɑː.nə/','quả chuối'],['orange','/ˈɒr.ɪndʒ/','quả cam'],['strawberry','/ˈstrɔː.bər.i/','dâu tây'],['watermelon','/ˈwɔː.təˌmel.ən/','dưa hấu'],['pineapple','/ˈpaɪnˌæp.əl/','quả dứa']],
    'Vegetables (Các loại rau)': [['lettuce','/ˈlet.ɪs/','xà lách'],['cabbage','/ˈkæb.ɪdʒ/','bắp cải'],['corn','/kɔːn/','ngô'],['tomato','/təˈmɑː.təʊ/','cà chua'],['potato','/pəˈteɪ.təʊ/','khoai tây'],['carrot','/ˈkær.ət/','cà rốt'],['broccoli','/ˈbrɒk.əl.i/','bông cải xanh']],
    'Sleepwear (Đồ ngủ)': [['pajamas','/pəˈdʒɑː.məz/','đồ pijama'],['nightgown','/ˈnaɪt.ɡaʊn/','váy ngủ'],['bathrobe','/ˈbɑːθ.rəʊb/','áo choàng tắm'],['slippers','/ˈslɪp.əz/','dép đi trong nhà'],['eye mask','/aɪ mæsk/','bịt mắt ngủ']],
    'Continents (Lục địa)': [['Asia','/ˈeɪ.ʒə/','Châu Á'],['Europe','/ˈjʊə.rəp/','Châu Âu'],['Africa','/ˈæf.rɪ.kə/','Châu Phi'],['North America','/nɔːθ əˈmer.ɪ.kə/','Bắc Mỹ'],['South America','/saʊθ əˈmer.ɪ.kə/','Nam Mỹ'],['Australia','/ɒˈstreɪ.li.ə/','Châu Đại Dương'],['Antarctica','/ænˈtɑːk.tɪ.kə/','Châu Nam Cực']],
    'Car (Ôtô/ Xe hơi)': [['train','/treɪn/','tàu hỏa'],['locomotive','/ˌləʊ.kəˈməʊ.tɪv/','đầu máy'],['railway','/ˈreɪl.weɪ/','đường ray'],['bus','/bʌs/','xe buýt'],['bicycle','/ˈbaɪ.sɪ.kəl/','xe đạp']]
  };

  const GROUPS = [
    ['Greetings (Chào hỏi)', ['Greetings (Chào hỏi)']],
    ['Writing (Viết)', ['Alphabet (Bảng chữ cái)', 'Punctuation (Dấu chấm câu)']],
    ['Numbers (Số đếm)', ['Numbers (Số đếm)', 'Ordinal Numbers (Số thứ tự)', 'Big Numbers (Số lớn)']],
    ['Time (Thời gian)', ['Telling Time (Cách nói giờ)']],
    ['Colors & Shapes (Màu sắc và hình dạng)', ['Colors (Màu sắc)', 'Shapes (Hình khối)']],
    ['Body (Cơ thể)', ['Body (Cơ thể)', 'Face (Khuôn mặt)', 'The Five Senses (Năm giác quan)']],
    ['Clothing (Thân thể II)', ['Clothes (Quần áo)', 'Sleepwear (Đồ ngủ)', 'Jewelry (Đồ trang sức)']],
    ['Food (Thức ăn)', ['Fruits (Trái cây)', 'Vegetables (Các loại rau)', 'Drinks (Đồ uống)']],
    ['Animals (Động vật)', ['Farm Animals (Gia súc)', 'Pets (Thú Cưng)', 'Sea Animals (Động vật biển)']],
    ['Nature (Thiên Nhiên)', ['Weather (Thời tiết)', 'Landscape (Cảnh quan)']],
    ['House (Nhà cửa)', ['Kitchen (Nhà bếp)', 'Bedroom (Phòng ngủ)', 'Bathroom (Phòng tắm)']],
    ['Transportation (Vận chuyển)', ['Car (Ôtô/ Xe hơi)', 'Air Travel (Du lịch hàng không)', 'Sea Travel (Du lịch đường biển)']],
    ['Geography (Địa lý)', ['Continents (Lục địa)', 'Europe (Châu Âu)', 'Asia (Châu Á)']]
  ];

  const imgCache = new Map();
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

  async function fetchCommonsImage(word) {
    const key = String(word || '').toLowerCase().trim();
    if (!key) return '';
    if (imgCache.has(key)) return imgCache.get(key);
    try {
      const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=220&gsrsearch=${encodeURIComponent(key + ' png')}`;
      const res = await fetch(url);
      if (!res.ok) return '';
      const data = await res.json();
      const pages = Object.values(data?.query?.pages || {});
      const thumb = pages[0]?.imageinfo?.[0]?.thumburl || pages[0]?.imageinfo?.[0]?.url || '';
      imgCache.set(key, thumb);
      return thumb;
    } catch {
      return '';
    }
  }

  async function fetchWordFromWeb(rawWord) {
    const word = String(rawWord || '').trim();
    if (!word) return null;
    let ipa = '';
    let defEn = '';
    try {
      const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`);
      if (r.ok) {
        const j = await r.json();
        const entry = Array.isArray(j) ? j[0] : null;
        ipa = entry?.phonetic || (entry?.phonetics || []).find((p) => p.text)?.text || '';
        defEn = entry?.meanings?.[0]?.definitions?.[0]?.definition || '';
      }
    } catch {}
    const img = await fetchCommonsImage(word);
    return [word, ipa || '/en/', defEn ? defEn.slice(0, 48) : 'từ mới từ web', img];
  }

  function loadCustomPool() {
    try { return JSON.parse(localStorage.getItem(CUSTOM_POOL_KEY) || '{}'); } catch { return {}; }
  }
  function saveCustomPool(pool) {
    try { localStorage.setItem(CUSTOM_POOL_KEY, JSON.stringify(pool)); } catch {}
  }

  function importToDeck(title, entries) {
    let store = { updatedAt: 0, decks: [] };
    try { const raw = JSON.parse(localStorage.getItem(VOCAB_KEY) || 'null'); if (raw && Array.isArray(raw.decks)) store = { updatedAt: raw.updatedAt || 0, decks: raw.decks }; } catch {}
    const id = 'basics-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    let deck = store.decks.find((d) => d.id === id);
    if (!deck) { deck = { id, name: 'Căn bản · ' + title, cards: [] }; store.decks.unshift(deck); }
    const seen = new Set((deck.cards || []).map((c) => String(c.word || '').toLowerCase()));
    let added = 0;
    for (const [word, ipa, meaning] of entries) {
      const k = String(word).toLowerCase();
      if (seen.has(k)) continue;
      deck.cards.push({ id:'b_'+Date.now()+'_'+Math.random().toString(36).slice(2,6), word, ipa:ipa||'', meaning, srs:{reps:0,interval:0,ease:2.5,due:0} });
      seen.add(k); added += 1;
    }
    store.updatedAt = Date.now();
    try { localStorage.setItem(VOCAB_KEY, JSON.stringify(store)); } catch {}
    if (typeof window.onVocabSave === 'function') window.onVocabSave(store);
    return added;
  }

  function ensureStyle() {
    if (document.getElementById('bhWebCss')) return;
    const st = document.createElement('style');
    st.id = 'bhWebCss';
    st.textContent = `
      .bhw-wrap{display:flex;flex-direction:column;gap:12px}
      .bhw-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:10px 14px}
      .bhw-layout{display:grid;grid-template-columns:230px minmax(0,1fr);gap:14px;align-items:start}
      @media (max-width:860px){.bhw-layout{grid-template-columns:1fr}}
      .bhw-nav{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:8px;max-height:70vh;overflow:auto}
      .bhw-grp{font-weight:900;font-size:12px;color:#374151;padding:6px 6px 2px}
      .bhw-btn{display:block;width:100%;text-align:left;border:none;background:none;padding:5px 8px;border-radius:8px;cursor:pointer;font-size:12.5px}
      .bhw-btn.active{background:#eff6ff;color:#1d4ed8;font-weight:700}
      .bhw-stage{display:flex;flex-wrap:wrap;gap:16px 22px;align-items:flex-end;padding:14px 6px}
      .bhw-item{display:inline-flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;cursor:pointer;max-width:155px}
      .bhw-img{width:108px;height:86px;object-fit:contain;border-radius:10px;background:#f8fafc}
      .bhw-word{font-size:13px;font-weight:800;color:#111827}
      .bhw-meta{font-size:11.5px;color:#4b5563;text-align:center}
      .bhw-ipa-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px}
      .bhw-ipa{border:1.5px solid #e5e7eb;border-radius:12px;padding:8px 4px;text-align:center;background:#fff;cursor:pointer}
      .bhw-ipa.active{border-color:#2563eb;background:#eff6ff}
      .bhw-msg{background:#f0fdf4;border:1px solid #86efac;color:#166534;padding:8px 12px;border-radius:10px;font-weight:700;font-size:13px}
    `;
    document.head.appendChild(st);
  }

  let host=null, mode='topics', activeTopic=GROUPS[0][1][0], curIpa=IPA_44[0], useMp3=false, hideText=false, msg='';

  function hydrateTopicImages(topic, words) {
    words.forEach(async (row) => {
      if (row[3]) return;
      const url = await fetchCommonsImage(row[0]);
      if (!url || !host || activeTopic !== topic) return;
      const img = host.querySelector(`img[data-w="${CSS.escape(row[0])}"]`);
      if (img) img.src = url;
    });
  }

  function render() {
    if (!host) return;
    ensureStyle();
    const shell = document.createElement('div'); shell.className='bhw-wrap';
    const top = document.createElement('div'); top.className='bhw-bar';
    top.innerHTML = `
      <div class="mg-pills">
        <button type="button" class="mini ${mode==='topics'?'active':''}" id="mTop">📚 Chủ đề</button>
        <button type="button" class="mini ${mode==='ipa'?'active':''}" id="mIpa">🎙️ IPA (44)</button>
      </div>
      <div class="mg-pills">
        <button type="button" class="mini" id="mHide">${hideText?'Hiện chữ':'Ẩn chữ'}</button>
        <button type="button" class="mini" id="mBack">← Về Từ vựng</button>
      </div>
    `;
    shell.append(top);
    if (msg) { const m=document.createElement('div'); m.className='bhw-msg'; m.textContent=msg; shell.append(m); }

    if (mode === 'ipa') {
      const bar = document.createElement('div'); bar.className='bhw-bar';
      bar.innerHTML = `<b>${esc(curIpa.sym)} · ${esc(curIpa.example)} (${esc(curIpa.ipa)}) — ${esc(curIpa.meaning)}</b>
        <div class="mg-pills">
          <button type="button" class="primary" id="iPlay">🔊 Nghe</button>
          <button type="button" class="mini" id="iMp3">${useMp3?'MP3: Bật':'MP3: Tắt'}</button>
        </div>`;
      const grid = document.createElement('div'); grid.className='bhw-ipa-grid';
      grid.innerHTML = IPA_44.map(it=>`<button type="button" class="bhw-ipa ${it.key===curIpa.key?'active':''}" data-k="${esc(it.key)}"><div style="font-size:18px;font-weight:900">${esc(it.sym)}</div><div class="bhw-meta">${esc(it.example)}</div></button>`).join('');
      shell.append(bar, grid);
      bar.querySelector('#iPlay').onclick = () => {
        if (!useMp3) { speakEn(`${curIpa.example}. ${curIpa.pair}`, 0.85); return; }
        const a = new Audio(`${AUDIO_BASE}${curIpa.key}.mp3`);
        a.onerror = () => speakEn(`${curIpa.example}. ${curIpa.pair}`, 0.85);
        a.play().catch(() => speakEn(`${curIpa.example}. ${curIpa.pair}`, 0.85));
      };
      bar.querySelector('#iMp3').onclick = () => { useMp3=!useMp3; render(); };
      grid.querySelectorAll('[data-k]').forEach(b=>{
        b.onclick=()=>{curIpa=IPA_44.find(x=>x.key===b.dataset.k)||IPA_44[0];speakEn(`${curIpa.example}. ${curIpa.pair}`,0.85);render();};
      });
    } else {
      const pool = loadCustomPool();
      const baseWords = TOPIC_SEEDS[activeTopic] || [];
      const customWords = Array.isArray(pool[activeTopic]) ? pool[activeTopic] : [];
      const words = [...baseWords, ...customWords];

      const layout = document.createElement('div'); layout.className='bhw-layout';
      const nav = document.createElement('div'); nav.className='bhw-nav';
      GROUPS.forEach(([gName, list])=>{
        const gt=document.createElement('div'); gt.className='bhw-grp'; gt.textContent=gName; nav.append(gt);
        list.forEach(t=>{
          const b=document.createElement('button'); b.type='button'; b.className='bhw-btn'+(t===activeTopic?' active':''); b.textContent=t;
          b.onclick=()=>{activeTopic=t;msg='';render();}; nav.append(b);
        });
      });

      const pane = document.createElement('div');
      pane.innerHTML = `
        <div class="bhw-bar">
          <b>${esc(activeTopic)} (${words.length} từ)</b>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <input id="bhwAddInput" placeholder="Thêm từ từ mạng (vd: rocket, lion)..." style="padding:5px 9px;border:1px solid #d1d5db;border-radius:8px;min-width:210px">
            <button type="button" class="mini primary" id="bhwFetchBtn">🌐 Tự thêm từ mạng</button>
            <button type="button" class="mini" id="bhwImpBtn">＋ Nạp vào bộ từ</button>
          </div>
        </div>
        <div class="bhw-stage">
          ${words.map(([w,ipa,m,imgUrl],idx)=>`
            <button type="button" class="bhw-item" data-i="${idx}">
              <img class="bhw-img" data-w="${esc(w)}" src="${esc(imgUrl || imgCache.get(w.toLowerCase()) || '')}" alt="${esc(w)}" onerror="this.style.display='none'">
              <span class="bhw-word" style="${hideText?'display:none':''}">${esc(w)}</span>
              <span class="bhw-meta" style="${hideText?'display:none':''}">${esc(ipa)} · ${esc(m)}</span>
            </button>`).join('')}
        </div>
      `;
      layout.append(nav, pane); shell.append(layout);

      pane.querySelector('#bhwFetchBtn').onclick = async () => {
        const raw = pane.querySelector('#bhwAddInput').value || '';
        const list = raw.split(',').map((s) => s.trim()).filter(Boolean);
        if (!list.length) return;
        msg = 'Đang tra từ & ảnh từ mạng...'; render();
        const nextPool = loadCustomPool();
        nextPool[activeTopic] = Array.isArray(nextPool[activeTopic]) ? nextPool[activeTopic] : [];
        let added = 0;
        for (const w of list) {
          const item = await fetchWordFromWeb(w);
          if (item) { nextPool[activeTopic].push(item); added += 1; }
        }
        saveCustomPool(nextPool);
        msg = `Đã thêm ${added} từ từ mạng vào "${activeTopic}".`;
        render();
      };

      pane.querySelector('#bhwImpBtn').onclick = () => {
        const n = importToDeck(activeTopic, words.map(([w,ipa,m])=>[w,ipa,m]));
        msg = n ? `Đã nạp ${n} từ vào bộ từ.` : 'Các từ này đã có trong bộ từ.';
        render();
      };

      pane.querySelectorAll('[data-i]').forEach((el) => {
        el.onclick = () => {
          const [w,ipa,m] = words[Number(el.dataset.i)];
          speakEn(w);
          el.querySelectorAll('.bhw-word,.bhw-meta').forEach((x) => { x.style.display = ''; });
          msg = `🔊 ${w} ${ipa} — ${m}`;
          const box = shell.querySelector('.bhw-msg');
          if (box) box.textContent = msg;
        };
      });

      hydrateTopicImages(activeTopic, words);
    }

    host.replaceChildren(shell);
    top.querySelector('#mTop').onclick = () => { mode='topics'; msg=''; render(); };
    top.querySelector('#mIpa').onclick = () => { mode='ipa'; msg=''; render(); };
    top.querySelector('#mHide').onclick = () => { hideText=!hideText; render(); };
    top.querySelector('#mBack').onclick = () => {
      if (typeof window.setVocabSubTab === 'function') window.setVocabSubTab('hub');
      else if (typeof goTo === 'function') goTo('vocab');
    };
  }

  window.BasicsHub = {
    mount(el) { host = el; msg = ''; render(); },
    unmount() { host = null; }
  };
})();
