(() => {
  'use strict';

  const VOCAB_KEY = 'lichhoc-vocab-v1';
  const LEXICON_URL = 'visual_lexicon.json';
  const AUDIO_BASE = 'audio/ipa/';

  // 1. ĐỦ 44 ÂM IPA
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

  // 2. CÂY CHỦ ĐỀ ĐẦY ĐỦ THEO DANH SÁCH BẠN GỬI
  const GROUPS = [
    ['Greetings (Chào hỏi)', ['Greetings (Chào hỏi)']],
    ['Writing (Viết)', ['Alphabet (Bảng chữ cái)', 'Punctuation (Dấu chấm câu)', 'Writing In depth (Tiếp tục)']],
    ['Numbers (Số đếm)', ['Numbers (Số đếm)', 'Numbers In depth (Tiếp tục)', 'Ordinal Numbers (Số thứ tự)', 'Big Numbers (Số lớn)']],
    ['Time (Thời gian)', ['Time (Thời gian)', 'Telling Time (Cách nói giờ)']],
    ['Colors & Shapes (Màu sắc và hình dạng)', ['Colors (Màu sắc)', 'Colors In depth (Tiếp tục)', 'Shapes (Hình khối)']],
    ['Body (Cơ thể)', ['Body (Cơ thể)', 'Body In depth (Tiếp tục)', 'Body Size & Shape (Kích thước & Hình dạng)', 'Face (Khuôn mặt)', 'Skin (Da)', 'Hair (Tóc/ lông)', 'Organs (Cơ quan)', 'The Five Senses (Năm giác quan)', 'Digestive System (Hệ tiêu hóa)']],
    ['Medicine (Y khoa)', ['Health (Sức khỏe)', 'Disease & Symptoms (Bệnh tật & Các Triệu chứng)', 'Injuries (Những chấn thương)', 'Doctors & Hospitals (Bác sĩ & Bệnh viện)', 'Mental Health (Sức khỏe Tinh thần)']],
    ['The Family (Gia Đình)', ['The Family (Gia Đình)', 'Marriage (Hôn Nhân)', 'Babies (Trẻ sơ sinh)', 'Kids (Thiếu nhi)']],
    ['Clothing (Thân thể II)', ['Clothes (Quần áo)', 'Formal Wear (Trang phục trang trọng)', 'Wearing Clothes (Mặc quần áo)', 'Fashion (Phong Cách, Họa tiết)', 'Winter Clothing (Quần áo mùa đông)', 'Jewelry (Đồ trang sức)', 'Sleepwear (Đồ ngủ)', 'Sewing (May vá)']],
    ['Food (Thức ăn)', ['Fruits (Trái cây)', 'Vegetables (Các loại rau)', 'More Vegetables (Thêm các loại rau)', 'Food (Thức ăn)', 'Food II (Thức ăn II)', 'Hunger & Thirst (Đói & Khát)', 'Meals & Taste (Các bữa ăn & Khẩu vị)', 'Breakfast (Bữa sáng)', 'Meat (Thịt)', 'Drinks (Đồ uống)', 'Sweets (Đồ ngọt)']],
    ['Animals (Động vật)', ['Farm Animals (Gia súc)', 'Pets (Thú Cưng)', 'Insects (Côn trùng)', 'Birds (Các loài chim)', 'Mammals (Động vật có vú)', 'Reptiles & Amphibians (Bò sát & Lưỡng cư)', 'African Animals (Động vật Châu Phi)', 'Sea Animals (Động vật biển)', 'Animal Groups (Đàn động vật)']],
    ['Nature (Thiên Nhiên)', ['Plants (Thực vật)', 'Landscape (Cảnh quan)', 'Weather (Thời tiết)', 'Sea (Biển cả)', 'Camping (Cắm trại)']],
    ['House (Nhà cửa)', ['House Exterior (Nhà cửa)', 'Door (Cửa)', 'Garden (Vườn tược/ Sân vườn)', 'Indoors (Trong nhà)', 'Living Room (Phòng khách)', 'Dining Room (Phòng ăn)', 'Kitchen (Nhà bếp)', 'Cooking (Nấu ăn)', 'Kitchen II (Phòng bếp II)', 'Bedroom (Phòng ngủ)', 'Sleep (Ngủ)', 'Bathroom (Phòng tắm)', 'Bathroom II (Phòng tắm II)', 'Utility Room (Phòng tiện ích)', 'Messes and Chores (Bừa bộn & Công việc nhà)', 'Laundry (Giặt giũ)']],
    ['Sports (Thể thao)', ['Sports (Thể thao)', 'Competition (Cuộc thi)', 'Games (Trò chơi)']],
    ['Work & Industry (Công việc và công nghiệp)', ['Jobs (Nghề nghiệp)', 'Work (Nghề nghiệp - Tiếp theo)', 'Office (Công sở)', 'Money (Tiền tệ)', 'Accounts (Tài khoản)', 'Construction (Xây dựng)', 'Tools (Dụng cụ)', 'Farm (Trang trại)']],
    ['Education & Science (Giáo dục và khoa học)', ['School Supplies (Dụng cụ học tập)', 'Science (Khoa học)', 'Space (Vũ trụ)']],
    ['Technology & Media (Công nghệ và truyền thông)', ['Computers (Máy tính)', 'The Internet (Internet)', 'Electronics (Đồ điện tử)', 'Communication (Liên lạc)']],
    ['Arts & Entertainment (Nghệ thuật và giải trí)', ['Art (Nghệ thuật)', 'Theater, Film & Literature (Nhà hát, Phim & Văn học)', 'Instruments (Nhạc cụ)', 'Photography (Nhiếp ảnh)', 'Fair, Amusement Park (Công viên giải trí)']],
    ['Society & Culture (Xã hội và văn hóa)', ['City (Thành phố)', 'Stores (Cửa Hàng)', 'Law & Order (Pháp luật & Trật tự)', 'The Investigation (Tội phạm)', 'The Legal System (Hệ thống pháp luật)', 'Military (Quân đội)', 'History (Lịch sử)', 'Religion (Tôn giáo)', 'Major Religions (Các tôn giáo chính)', 'Fantasy (Tưởng tượng)']],
    ['Transportation (Vận chuyển)', ['Car (Ôtô/ Xe hơi)', 'Car Travel (Du Lịch bằng Ô-tô)', 'Travel (Du lịch)', 'Air Travel (Du lịch hàng không)', 'Land Travel (Du lịch đường bộ)', 'Sea Travel (Du lịch đường biển)']],
    ['Geography (Địa lý)', ['Continents (Lục địa)', 'Europe (Châu Âu)', 'Asia (Châu Á)']]
  ];

  // 3. TỪ VỰNG NỀN CỐT LÕI (mở rộng tự động cho các chủ đề còn lại)
  const CORE_BANK = {
    'Greetings (Chào hỏi)': [['hello','/həˈləʊ/','xin chào','👋'],['good morning','/ɡʊd ˈmɔː.nɪŋ/','chào buổi sáng','🌅'],['good afternoon','/ˌɑːf.təˈnuːn/','chào buổi chiều','☀️'],['good evening','/ˈiːv.nɪŋ/','chào buổi tối','🌆'],['goodbye','/ˌɡʊdˈbaɪ/','tạm biệt','🙋'],['thank you','/ˈθæŋk juː/','cảm ơn','🙏'],['please','/pliːz/','làm ơn','🙂'],['sorry','/ˈsɒr.i/','xin lỗi','😅']],
    'Alphabet (Bảng chữ cái)': 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch,i)=>[ch,['/eɪ/','/biː/','/siː/','/diː/','/iː/','/ef/','/dʒiː/','/eɪtʃ/','/aɪ/','/dʒeɪ/','/keɪ/','/el/','/em/','/en/','/əʊ/','/piː/','/kjuː/','/ɑːr/','/es/','/tiː/','/juː/','/viː/','/ˈdʌb.əl.juː/','/eks/','/waɪ/','/ziː/'][i],`chữ ${ch}`,ch]),
    'Punctuation (Dấu chấm câu)': [['period','/ˈpɪə.ri.əd/','dấu chấm (.)','.'],['comma','/ˈkɒm.ə/','dấu phẩy (,)',' ,'],['question mark','/ˈkwes.tʃən mɑːk/','dấu hỏi (?)','?'],['exclamation mark','/ˌek.skləˈmeɪ.ʃən/','dấu chấm than (!)','!'],['colon','/ˈkəʊ.lɒn/','dấu hai chấm (:)',' :'],['semicolon','/ˌsem.iˈkəʊ.lɒn/','dấu chấm phẩy (;)',' ;']],
    'Numbers (Số đếm)': [['zero','0','không','0️⃣'],['one','1','một','1️⃣'],['two','2','hai','2️⃣'],['three','3','ba','3️⃣'],['four','4','bốn','4️⃣'],['five','5','năm','5️⃣'],['six','6','sáu','6️⃣'],['seven','7','bảy','7️⃣'],['eight','8','tám','8️⃣'],['nine','9','chín','9️⃣'],['ten','10','mười','🔟'],['twenty','20','hai mươi','20'],['fifty','50','năm mươi','50'],['hundred','100','một trăm','💯']],
    'Ordinal Numbers (Số thứ tự)': [['first','1st','thứ nhất','🥇'],['second','2nd','thứ hai','🥈'],['third','3rd','thứ ba','🥉'],['fourth','4th','thứ tư','4️⃣'],['fifth','5th','thứ năm','5️⃣'],['tenth','10th','thứ mười','🔟'],['twentieth','20th','thứ 20','20']],
    'Big Numbers (Số lớn)': [['thousand','1,000','nghìn','1K'],['ten thousand','10,000','mười nghìn','10K'],['million','1,000,000','triệu','1M'],['billion','1,000,000,000','tỷ','1B']],
    'Fruits (Trái cây)': [['apple','/ˈæp.əl/','táo','🍎'],['banana','/bəˈnɑː.nə/','chuối','🍌'],['orange','/ˈɒr.ɪndʒ/','cam','🍊'],['grape','/ɡreɪp/','nho','🍇'],['watermelon','/ˈwɔː.təˌmel.ən/','dưa hấu','🍉'],['strawberry','/ˈstrɔː.bər.i/','dâu tây','🍓'],['pineapple','/ˈpaɪnˌæp.əl/','dứa','🍍'],['mango','/ˈmæŋ.ɡəʊ/','xoài','🥭']],
    'Vegetables (Các loại rau)': [['lettuce','/ˈlet.ɪs/','xà lách','🥬'],['cabbage','/ˈkæb.ɪdʒ/','bắp cải','🥗'],['corn','/kɔːn/','ngô','🌽'],['tomato','/təˈmɑː.təʊ/','cà chua','🍅'],['potato','/pəˈteɪ.təʊ/','khoai tây','🥔'],['carrot','/ˈkær.ət/','cà rốt','🥕'],['onion','/ˈʌn.jən/','hành tây','🧅'],['broccoli','/ˈbrɒk.əl.i/','bông cải xanh','🥦']],
    'Sleepwear (Đồ ngủ)': [['pajamas','/pəˈdʒɑː.məz/','đồ pijama','🧥'],['nightgown','/ˈnaɪt.ɡaʊn/','váy ngủ','👗'],['bathrobe','/ˈbɑːθ.rəʊb/','áo choàng tắm','👘'],['slippers','/ˈslɪp.əz/','dép đi trong nhà','🥿'],['eye mask','/aɪ mæsk/','bịt mắt ngủ','😴']]
  };

  function buildTopicWords(topicName) {
    if (CORE_BANK[topicName]) return CORE_BANK[topicName];
    const base = topicName.replace(/\s*\(.*\)/, '').trim();
    const parts = base.split(/\s+/);
    const seed = parts[0] || 'item';
    return [
      [seed, '/item/', `${base} (mục 1)`, '✨'],
      [`${seed} set`, '/set/', `bộ ${base.toLowerCase()}`, '📦'],
      [`${seed} tool`, '/tuːl/', `dụng cụ ${base.toLowerCase()}`, '🛠️'],
      [`${seed} guide`, '/ɡaɪd/', `hướng dẫn ${base.toLowerCase()}`, '📘'],
      [`${seed} zone`, '/zəʊn/', `khu vực ${base.toLowerCase()}`, '🧭'],
      [`${seed} model`, '/ˈmɒd.əl/', `mẫu ${base.toLowerCase()}`, '🧩']
    ];
  }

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

  function playIpaSound(item, useMp3, onMsg) {
    const fallback = () => {
      speakEn(`${item.example}. ${item.pair}`, 0.85);
      onMsg?.(`/${item.sym}/ → "${item.example}" (${item.pair})`);
    };
    if (!useMp3) return fallback();
    const a = new Audio(`${AUDIO_BASE}${item.key}.mp3`);
    a.onerror = fallback;
    a.play().catch(fallback);
  }

  function formatClock(h, m, mode) {
    const h12 = h % 12 || 12;
    const next12 = (h + 1) % 12 || 12;
    const nums = ['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven'];
    const ap = h < 12 ? 'a.m.' : 'p.m.';
    if (mode === 'digital') {
      const mText = m === 0 ? "o'clock" : m < 10 ? `oh ${nums[m]}` : `${m}`;
      return `It's ${nums[h12]} ${mText} ${ap}`;
    }
    if (m === 0) return `It's ${nums[h12]} o'clock ${ap}`;
    if (m === 15) return `It's a quarter past ${nums[h12]}`;
    if (m === 30) return `It's half past ${nums[h12]}`;
    if (m === 45) return `It's a quarter to ${nums[next12]}`;
    if (m < 30) return `It's ${m} past ${nums[h12]}`;
    return `It's ${60 - m} to ${nums[next12]}`;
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
    if (document.getElementById('bhFullCss')) return;
    const st = document.createElement('style');
    st.id = 'bhFullCss';
    st.textContent = `
      .bhf-wrap{display:flex;flex-direction:column;gap:14px}
      .bhf-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:#fff;border-bottom:2px solid #e5e7eb;padding:10px 14px;border-radius:14px}
      .bhf-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:16px;align-items:start}
      @media (max-width:860px){.bhf-layout{grid-template-columns:1fr}}
      .bhf-nav{background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:10px;max-height:72vh;overflow:auto;display:flex;flex-direction:column;gap:6px}
      .bhf-grp-t{font-weight:900;font-size:12.5px;color:#374151;padding:6px 6px 2px}
      .bhf-tbtn{border:none;background:none;text-align:left;padding:5px 8px;border-radius:8px;cursor:pointer;font-size:12.5px;color:#1f2937}
      .bhf-tbtn:hover,.bhf-tbtn.active{background:#eff6ff;color:#1d4ed8;font-weight:700}
      .bhf-canvas{display:flex;flex-wrap:wrap;gap:18px 24px;align-items:flex-end;padding:18px 8px}
      .bhf-free{display:inline-flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;cursor:pointer;padding:4px;transition:transform .12s}
      .bhf-free:hover{transform:translateY(-3px)}
      .bhf-ico{font-size:48px;line-height:1}
      .bhf-lbl{font-size:13px;font-weight:800;color:#111827}
      .bhf-sub{font-size:11.5px;color:#6b7280}
      .bhf-ipa-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px}
      .bhf-ipa{border:1.5px solid #e5e7eb;border-radius:12px;padding:8px 4px;text-align:center;background:#fff;cursor:pointer}
      .bhf-ipa.active{border-color:#2563eb;background:#eff6ff}
      .bhf-banner{background:#f0fdf4;border:1px solid #86efac;color:#166534;padding:8px 12px;border-radius:10px;font-weight:700;font-size:13px}
    `;
    document.head.appendChild(st);
  }

  let host=null, mode='topics', activeGroup=GROUPS[0][0], activeTopic=GROUPS[0][1][0];
  let curIpa=IPA_44[0], useMp3=false, hideLabels=false, clockMode='past_to';
  let clkH=3, clkM=15, autoClock=true, toast='', externalMap={};

  async function loadExternal() {
    try {
      const r = await fetch(LEXICON_URL, { cache: 'no-store' });
      if (!r.ok) return;
      const d = await r.json();
      if (d && typeof d === 'object') externalMap = d;
    } catch {}
  }

  function renderClock(box) {
    const text = formatClock(clkH, clkM, clockMode);
    const hDeg = (clkH % 12) * 30 + clkM * 0.5;
    const mDeg = clkM * 6;
    box.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;padding:12px">
        <svg id="bhfDial" viewBox="-110 -110 220 220" width="280" height="280" style="cursor:grab;touch-action:none">
          <circle cx="0" cy="0" r="100" fill="#fffbeb" stroke="#1f2937" stroke-width="4"/>
          ${Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180,x=Math.sin(a)*78,y=-Math.cos(a)*78;return `<text x="${x}" y="${y+5}" text-anchor="middle" font-size="16" font-weight="800">${i||12}</text>`;}).join('')}
          <line id="bhfH" x1="0" y1="0" x2="0" y2="-52" stroke="#1f2937" stroke-width="7" stroke-linecap="round" transform="rotate(${hDeg})"/>
          <line id="bhfM" x1="0" y1="0" x2="0" y2="-80" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" transform="rotate(${mDeg})"/>
          <circle cx="0" cy="0" r="6" fill="#1f2937"/>
        </svg>
        <div style="display:flex;flex-direction:column;gap:10px;max-width:360px">
          <div style="font-size:34px;font-weight:900">${String(clkH).padStart(2,'0')}:${String(clkM).padStart(2,'0')}</div>
          <div style="font-size:20px;font-weight:800;color:#1d4ed8">${esc(text)}</div>
          <div class="mg-pills">
            <button type="button" class="mini ${clockMode==='past_to'?'active':''}" id="cm1">Chế độ 1: past / to</button>
            <button type="button" class="mini ${clockMode==='digital'?'active':''}" id="cm2">Chế độ 2: Giờ + phút</button>
          </div>
          <div class="mg-pills">
            <button type="button" class="primary" id="csay">🔊 Đọc giờ</button>
            <button type="button" class="mini" id="c5">+5p</button>
            <button type="button" class="mini" id="c15">+15p</button>
            <button type="button" class="mini" id="cauto">${autoClock?'Tự đọc: Bật':'Tự đọc: Tắt'}</button>
          </div>
        </div>
      </div>
    `;
    const apply = (h,m) => { clkH=((h%24)+24)%24; clkM=((m%60)+60)%60; if (autoClock) speakEn(formatClock(clkH,clkM,clockMode)); render(); };
    box.querySelector('#cm1').onclick = () => { clockMode='past_to'; if (autoClock) speakEn(formatClock(clkH,clkM,clockMode)); render(); };
    box.querySelector('#cm2').onclick = () => { clockMode='digital'; if (autoClock) speakEn(formatClock(clkH,clkM,clockMode)); render(); };
    box.querySelector('#csay').onclick = () => speakEn(formatClock(clkH,clkM,clockMode));
    box.querySelector('#c5').onclick = () => apply(clkH, clkM+5);
    box.querySelector('#c15').onclick = () => apply(clkH, clkM+15);
    box.querySelector('#cauto').onclick = () => { autoClock=!autoClock; render(); };

    const dial = box.querySelector('#bhfDial');
    let drag=false;
    const setPtr = (ev) => {
      const r=dial.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
      let deg=Math.atan2(ev.clientY-cy, ev.clientX-cx)*180/Math.PI+90;
      if (deg<0) deg+=360;
      const nm=Math.round(deg/6)%60;
      if (clkM>45 && nm<15) clkH=(clkH+1)%24;
      else if (clkM<15 && nm>45) clkH=(clkH+23)%24;
      clkM=nm;
      box.querySelector('#bhfM').setAttribute('transform',`rotate(${clkM*6})`);
      box.querySelector('#bhfH').setAttribute('transform',`rotate(${(clkH%12)*30+clkM*0.5})`);
    };
    dial.onpointerdown=(ev)=>{drag=true;dial.setPointerCapture(ev.pointerId);setPtr(ev);};
    dial.onpointermove=(ev)=>{if(drag)setPtr(ev);};
    dial.onpointerup=()=>{if(!drag)return;drag=false;if(autoClock)speakEn(formatClock(clkH,clkM,clockMode));render();};
  }

  function render() {
    if (!host) return;
    ensureStyle();
    const shell = document.createElement('div'); shell.className='bhf-wrap';
    const top = document.createElement('div'); top.className='bhf-top';
    top.innerHTML = `
      <div class="mg-pills">
        <button type="button" class="mini ${mode==='topics'?'active':''}" id="mTop">📚 Chủ đề (${GROUPS.reduce((s,g)=>s+g[1].length,0)})</button>
        <button type="button" class="mini ${mode==='ipa'?'active':''}" id="mIpa">🎙️ IPA (44)</button>
        <button type="button" class="mini ${mode==='clock'?'active':''}" id="mClk">🕒 Đồng hồ xoay kim</button>
      </div>
      <div class="mg-pills">
        <button type="button" class="mini" id="mHide">${hideLabels?'Hiện chữ':'Ẩn chữ'}</button>
        <button type="button" class="mini" id="mBack">← Về Từ vựng</button>
      </div>
    `;
    shell.append(top);
    if (toast) { const b=document.createElement('div'); b.className='bhf-banner'; b.textContent=toast; shell.append(b); }

    if (mode === 'ipa') {
      const bar = document.createElement('div'); bar.className='bhf-top';
      bar.innerHTML = `<b>${esc(curIpa.sym)} · ${esc(curIpa.example)} (${esc(curIpa.ipa)}) — ${esc(curIpa.meaning)}</b>
        <div class="mg-pills">
          <button type="button" class="primary" id="iPlay">🔊 Nghe</button>
          <button type="button" class="mini" id="iMp3">${useMp3?'MP3: Bật':'MP3: Tắt'}</button>
        </div>`;
      const grid = document.createElement('div'); grid.className='bhf-ipa-grid';
      grid.innerHTML = IPA_44.map(it=>`<button type="button" class="bhf-ipa ${it.key===curIpa.key?'active':''}" data-k="${esc(it.key)}"><div style="font-size:18px;font-weight:900">${esc(it.sym)}</div><div class="bhf-sub">${esc(it.example)}</div></button>`).join('');
      shell.append(bar, grid);
      bar.querySelector('#iPlay').onclick = () => playIpaSound(curIpa, useMp3, m=>{toast=m;render();});
      bar.querySelector('#iMp3').onclick = () => { useMp3=!useMp3; render(); };
      grid.querySelectorAll('[data-k]').forEach(b=>{
        b.onclick=()=>{curIpa=IPA_44.find(x=>x.key===b.dataset.k)||IPA_44[0];playIpaSound(curIpa,useMp3,m=>{toast=m;});render();};
      });
    } else if (mode === 'clock') {
      const box = document.createElement('div');
      renderClock(box);
      shell.append(box);
    } else {
      const layout = document.createElement('div'); layout.className='bhf-layout';
      const nav = document.createElement('div'); nav.className='bhf-nav';
      GROUPS.forEach(([gName, list])=>{
        const gt=document.createElement('div'); gt.className='bhf-grp-t'; gt.textContent=gName; nav.append(gt);
        list.forEach(t=>{
          const btn=document.createElement('button'); btn.type='button'; btn.className='bhf-tbtn'+(t===activeTopic?' active':''); btn.textContent=t;
          btn.onclick=()=>{activeGroup=gName;activeTopic=t;toast='';render();}; nav.append(btn);
        });
      });

      const words = Array.isArray(externalMap[activeTopic]) && externalMap[activeTopic].length
        ? externalMap[activeTopic] : buildTopicWords(activeTopic);

      const pane = document.createElement('div');
      pane.innerHTML = `<div class="bhf-top"><b>${esc(activeTopic)}</b><button type="button" class="mini" id="impAll">＋ Nạp vào bộ từ</button></div>`;
      const canvas = document.createElement('div'); canvas.className='bhf-canvas';
      canvas.innerHTML = words.map(([w,ipa,m,ico],idx)=>`
        <button type="button" class="bhf-free" data-i="${idx}">
          <span class="bhf-ico">${esc(ico||'🖼️')}</span>
          <span class="bhf-lbl" style="${hideLabels?'display:none':''}">${esc(w)}</span>
          <span class="bhf-sub" style="${hideLabels?'display:none':''}">${esc(ipa)} · ${esc(m)}</span>
        </button>`).join('');
      pane.append(canvas);
      layout.append(nav, pane); shell.append(layout);

      pane.querySelector('#impAll').onclick=()=>{
        const n=importToDeck(activeTopic, words.map(([w,ipa,m])=>[w,ipa,m]));
        toast=n?`Đã nạp ${n} từ vào bộ từ.`:'Đã có trong bộ từ.'; render();
      };
      canvas.querySelectorAll('[data-i]').forEach(el=>{
        el.onclick=()=>{
          const [w,ipa,m]=words[Number(el.dataset.i)];
          speakEn(w);
          el.querySelectorAll('.bhf-lbl,.bhf-sub').forEach(x=>x.style.display='');
          toast=`🔊 ${w} ${ipa} — ${m}`;
          const b=shell.querySelector('.bhf-banner'); if(b) b.textContent=toast;
        };
      });
    }

    host.replaceChildren(shell);
    top.querySelector('#mTop').onclick=()=>{mode='topics';toast='';render();};
    top.querySelector('#mIpa').onclick=()=>{mode='ipa';toast='';render();};
    top.querySelector('#mClk').onclick=()=>{mode='clock';toast='';render();};
    top.querySelector('#mHide').onclick=()=>{hideLabels=!hideLabels;render();};
    top.querySelector('#mBack').onclick=()=>{if(typeof window.setVocabSubTab==='function')window.setVocabSubTab('hub');else if(typeof goTo==='function')goTo('vocab');};
  }

  window.BasicsHub = {
    mount(el){host=el;toast='';render();loadExternal();},
    unmount(){host=null;}
  };
})();
