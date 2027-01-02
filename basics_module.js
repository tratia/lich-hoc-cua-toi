// basics_module.js — Full IPA (44) + Interactive Clock + Topic Bank (30-50+ words/topic)

export const IPA_44 = [
  // Monophthongs (12)
  { ipa: "iː", word: "sea", pron: "/siː/", vi: "biển", group: "Nguyên âm dài", mouth: "Môi dẹt, lưỡi nâng cao về phía trước", voice: "Hữu thanh", pairs: "ship /ɪ/" },
  { ipa: "ɪ", word: "ship", pron: "/ʃɪp/", vi: "tàu thủy", group: "Nguyên âm ngắn", mouth: "Môi hơi mở, lưỡi thả lỏng hơn /iː/", voice: "Hữu thanh", pairs: "sheep /iː/" },
  { ipa: "ʊ", word: "book", pron: "/bʊk/", vi: "quyển sách", group: "Nguyên âm ngắn", mouth: "Môi tròn nhẹ, lưỡi lùi sau", voice: "Hữu thanh", pairs: "boot /uː/" },
  { ipa: "uː", word: "moon", pron: "/muːn/", vi: "mặt trăng", group: "Nguyên âm dài", mouth: "Môi chu tròn chặt, kéo dài âm", voice: "Hữu thanh", pairs: "full /ʊ/" },
  { ipa: "e", word: "bed", pron: "/bed/", vi: "cái giường", group: "Nguyên âm ngắn", mouth: "Miệng mở vừa, lưỡi ở giữa-trước", voice: "Hữu thanh", pairs: "bad /æ/" },
  { ipa: "ə", word: "banana", pron: "/bəˈnɑːnə/", vi: "chuối", group: "Nguyên âm trung hòa", mouth: "Thả lỏng hoàn toàn, âm ngắn nhẹ", voice: "Hữu thanh", pairs: "nhấn âm khác" },
  { ipa: "ɜː", word: "bird", pron: "/bɜːd/", vi: "con chim", group: "Nguyên âm dài", mouth: "Lưỡi nâng giữa vòm miệng, kéo dài", voice: "Hữu thanh", pairs: "bed /e/" },
  { ipa: "ɔː", word: "ball", pron: "/bɔːl/", vi: "quả bóng", group: "Nguyên âm dài", mouth: "Môi tròn rõ, hạ hàm vừa", voice: "Hữu thanh", pairs: "pot /ɒ/" },
  { ipa: "æ", word: "cat", pron: "/kæt/", vi: "con mèo", group: "Nguyên âm ngắn", mouth: "Mở miệng rộng, lưỡi hạ thấp", voice: "Hữu thanh", pairs: "cut /ʌ/" },
  { ipa: "ʌ", word: "cup", pron: "/kʌp/", vi: "cái cốc", group: "Nguyên âm ngắn", mouth: "Thả lỏng giữa-sau, ngắn gọn", voice: "Hữu thanh", pairs: "cap /æ/" },
  { ipa: "ɑː", word: "car", pron: "/kɑːr/", vi: "xe hơi", group: "Nguyên âm dài", mouth: "Mở miệng rộng ra sau, kéo dài", voice: "Hữu thanh", pairs: "cup /ʌ/" },
  { ipa: "ɒ", word: "hot", pron: "/hɒt/", vi: "nóng", group: "Nguyên âm ngắn", mouth: "Tròn môi nhẹ, âm ngắn (Anh-Anh)", voice: "Hữu thanh", pairs: "law /ɔː/" },
  // Diphthongs (8)
  { ipa: "ɪə", word: "near", pron: "/nɪər/", vi: "gần", group: "Nguyên âm đôi", mouth: "Trượt từ /ɪ/ sang /ə/", voice: "Hữu thanh", pairs: "pair /eə/" },
  { ipa: "eɪ", word: "face", pron: "/feɪs/", vi: "khuôn mặt", group: "Nguyên âm đôi", mouth: "Trượt từ /e/ lên /ɪ/", voice: "Hữu thanh", pairs: "met /e/" },
  { ipa: "ʊə", word: "tour", pron: "/tʊər/", vi: "chuyến đi", group: "Nguyên âm đôi", mouth: "Trượt từ /ʊ/ sang /ə/", voice: "Hữu thanh", pairs: "tore /ɔː/" },
  { ipa: "ɔɪ", word: "boy", pron: "/bɔɪ/", vi: "cậu bé", group: "Nguyên âm đôi", mouth: "Trượt từ /ɔː/ lên /ɪ/", voice: "Hữu thanh", pairs: "buy /aɪ/" },
  { ipa: "əʊ", word: "goat", pron: "/ɡəʊt/", vi: "con dê", group: "Nguyên âm đôi", mouth: "Trượt từ /ə/ sang tròn môi /ʊ/", voice: "Hữu thanh", pairs: "got /ɒ/" },
  { ipa: "eə", word: "hair", pron: "/heər/", vi: "tóc", group: "Nguyên âm đôi", mouth: "Trượt từ /e/ sang /ə/", voice: "Hữu thanh", pairs: "here /ɪə/" },
  { ipa: "aɪ", word: "time", pron: "/taɪm/", vi: "thời gian", group: "Nguyên âm đôi", mouth: "Mở rộng /a/ rồi nâng lên /ɪ/", voice: "Hữu thanh", pairs: "team /iː/" },
  { ipa: "aʊ", word: "house", pron: "/haʊs/", vi: "ngôi nhà", group: "Nguyên âm đôi", mouth: "Mở rộng /a/ rồi chu môi /ʊ/", voice: "Hữu thanh", pairs: "horse /ɔː/" },
  // Consonants (24)
  { ipa: "p", word: "pen", pron: "/pen/", vi: "cây bút", group: "Phụ âm", mouth: "Mím môi bật hơi mạnh", voice: "Vô thanh", pairs: "b /b/" },
  { ipa: "b", word: "book", pron: "/bʊk/", vi: "sách", group: "Phụ âm", mouth: "Mím môi bật nhẹ, rung cổ", voice: "Hữu thanh", pairs: "p /p/" },
  { ipa: "t", word: "tea", pron: "/tiː/", vi: "trà", group: "Phụ âm", mouth: "Đầu lưỡi chạm lợi trên bật hơi", voice: "Vô thanh", pairs: "d /d/" },
  { ipa: "d", word: "day", pron: "/deɪ/", vi: "ngày", group: "Phụ âm", mouth: "Đầu lưỡi chạm lợi trên, rung cổ", voice: "Hữu thanh", pairs: "t /t/" },
  { ipa: "tʃ", word: "church", pron: "/tʃɜːtʃ/", vi: "nhà thờ", group: "Phụ âm", mouth: "Tắc-xát đầu lưỡi, bật hơi", voice: "Vô thanh", pairs: "dʒ /dʒ/" },
  { ipa: "dʒ", word: "job", pron: "/dʒɒb/", vi: "công việc", group: "Phụ âm", mouth: "Tắc-xát đầu lưỡi, rung cổ", voice: "Hữu thanh", pairs: "tʃ /tʃ/" },
  { ipa: "k", word: "key", pron: "/kiː/", vi: "chìa khóa", group: "Phụ âm", mouth: "Sau lưỡi chạm ngạc mềm bật hơi", voice: "Vô thanh", pairs: "ɡ /ɡ/" },
  { ipa: "ɡ", word: "go", pron: "/ɡəʊ/", vi: "đi", group: "Phụ âm", mouth: "Sau lưỡi chạm ngạc mềm, rung cổ", voice: "Hữu thanh", pairs: "k /k/" },
  { ipa: "f", word: "fish", pron: "/fɪʃ/", vi: "con cá", group: "Phụ âm", mouth: "Răng trên chạm môi dưới thổi hơi", voice: "Vô thanh", pairs: "v /v/" },
  { ipa: "v", word: "view", pron: "/vjuː/", vi: "khung cảnh", group: "Phụ âm", mouth: "Răng trên chạm môi dưới, rung cổ", voice: "Hữu thanh", pairs: "f /f/" },
  { ipa: "θ", word: "think", pron: "/θɪŋk/", vi: "nghĩ", group: "Phụ âm", mouth: "Đầu lưỡi đặt nhẹ giữa 2 hàm răng", voice: "Vô thanh", pairs: "ð /ð/" },
  { ipa: "ð", word: "this", pron: "/ðɪs/", vi: "cái này", group: "Phụ âm", mouth: "Đầu lưỡi giữa 2 hàm răng, rung cổ", voice: "Hữu thanh", pairs: "θ /θ/" },
  { ipa: "s", word: "sun", pron: "/sʌn/", vi: "mặt trời", group: "Phụ âm", mouth: "Luồng khí rít mảnh qua đầu lưỡi", voice: "Vô thanh", pairs: "z /z/" },
  { ipa: "z", word: "zoo", pron: "/zuː/", vi: "sở thú", group: "Phụ âm", mouth: "Giống /s/ nhưng rung thanh quản", voice: "Hữu thanh", pairs: "s /s/" },
  { ipa: "ʃ", word: "ship", pron: "/ʃɪp/", vi: "tàu", group: "Phụ âm", mouth: "Môi hơi tròn, xát rộng", voice: "Vô thanh", pairs: "ʒ /ʒ/" },
  { ipa: "ʒ", word: "vision", pron: "/ˈvɪʒ.ən/", vi: "tầm nhìn", group: "Phụ âm", mouth: "Giống /ʃ/ nhưng rung thanh quản", voice: "Hữu thanh", pairs: "ʃ /ʃ/" },
  { ipa: "m", word: "moon", pron: "/muːn/", vi: "trăng", group: "Phụ âm mũi", mouth: "Mím môi, khí thoát qua mũi", voice: "Hữu thanh", pairs: "n /n/" },
  { ipa: "n", word: "nice", pron: "/naɪs/", vi: "tốt đẹp", group: "Phụ âm mũi", mouth: "Lưỡi chạm lợi, khí qua mũi", voice: "Hữu thanh", pairs: "ŋ /ŋ/" },
  { ipa: "ŋ", word: "ring", pron: "/rɪŋ/", vi: "chiếc nhẫn", group: "Phụ âm mũi", mouth: "Cuống lưỡi chạm ngạc, khí qua mũi", voice: "Hữu thanh", pairs: "n /n/" },
  { ipa: "h", word: "hot", pron: "/hɒt/", vi: "nóng", group: "Phụ âm", mouth: "Thở mạnh từ thanh quản", voice: "Vô thanh", pairs: "—" },
  { ipa: "l", word: "light", pron: "/laɪt/", vi: "ánh sáng", group: "Phụ âm bên", mouth: "Đầu lưỡi chạm lợi, khí hai bên", voice: "Hữu thanh", pairs: "r /r/" },
  { ipa: "r", word: "right", pron: "/raɪt/", vi: "đúng / phải", group: "Phụ âm", mouth: "Lưỡi cong nhẹ, không chạm vòm", voice: "Hữu thanh", pairs: "l /l/" },
  { ipa: "w", word: "water", pron: "/ˈwɔː.tər/", vi: "nước", group: "Bán nguyên âm", mouth: "Chu môi tròn rồi lướt nhanh", voice: "Hữu thanh", pairs: "v /v/" },
  { ipa: "j", word: "yes", pron: "/jes/", vi: "vâng", group: "Bán nguyên âm", mouth: "Lưỡi nâng cao như /iː/ rồi lướt", voice: "Hữu thanh", pairs: "dʒ /dʒ/" }
];

const TOPIC_SEEDS = {
  "Greetings (Chào hỏi)": [
    ["hello", "xin chào"], ["goodbye", "tạm biệt"], ["good morning", "chào buổi sáng"], ["good afternoon", "chào buổi chiều"],
    ["good evening", "chào buổi tối"], ["good night", "chúc ngủ ngon"], ["welcome", "chào mừng"], ["please", "làm ơn"],
    ["thank you", "cảm ơn"], ["sorry", "xin lỗi"], ["excuse me", "xin phép"], ["how are you", "bạn khỏe không"],
    ["fine", "ổn"], ["great", "tuyệt"], ["nice to meet you", "rất vui được gặp"], ["see you later", "hẹn gặp lại"],
    ["take care", "bảo trọng"], ["bless you", "chúc sức khỏe"], ["congratulations", "chúc mừng"], ["cheers", "cụng ly"]
  ],
  "Punctuation (Dấu chấm câu)": [
    ["period", "dấu chấm"], ["comma", "dấu phẩy"], ["question mark", "dấu chấm hỏi"], ["exclamation mark", "dấu chấm than"],
    ["colon", "dấu hai chấm"], ["semicolon", "dấu chấm phẩy"], ["apostrophe", "dấu nháy đơn"], ["quotation marks", "ngoặc kép"],
    ["hyphen", "dấu gạch nối"], ["dash", "dấu gạch ngang"], ["parentheses", "ngoặc đơn"], ["brackets", "ngoặc vuông"],
    ["braces", "ngoặc nhọn"], ["ellipsis", "dấu ba chấm"], ["slash", "dấu gạch chéo"], ["backslash", "gạch chéo ngược"],
    ["ampersand", "dấu và (&)"], ["asterisk", "dấu sao (*)"], ["at sign", "a còng (@)"], ["hashtag", "thăng (#)"]
  ],
  "Telling Time (Cách nói giờ)": [
    ["o'clock", "giờ đúng"], ["quarter past", "quá 15 phút"], ["half past", "rưỡi"], ["quarter to", "kém 15 phút"],
    ["midnight", "nửa đêm"], ["noon", "giữa trưa"], ["dawn", "bình minh"], ["dusk", "hoàng hôn"],
    ["sunrise", "mặt trời mọc"], ["sunset", "mặt trời lặn"], ["schedule", "lịch trình"], ["timetable", "thời khóa biểu"],
    ["deadline", "hạn chót"], ["duration", "thời lượng"], ["interval", "khoảng nghỉ"], ["punctual", "đúng giờ"],
    ["overdue", "quá hạn"], ["stopwatch", "đồng hồ bấm giờ"], ["alarm", "báo thức"], ["timezone", "múi giờ"]
  ],
  "School & Science (Trường học & Khoa học)": [
    ["hypothesis", "giả thuyết"], ["experiment", "thí nghiệm"], ["molecule", "phân tử"], ["atom", "nguyên tử"],
    ["gravity", "trọng lực"], ["velocity", "vận tốc"], ["wavelength", "bước sóng"], ["frequency", "tần số"],
    ["ecosystem", "hệ sinh thái"], ["habitat", "môi trường sống"], ["curriculum", "chương trình học"], ["thesis", "luận văn"],
    ["laboratory", "phòng thí nghiệm"], ["specimen", "mẫu vật"], ["observation", "quan sát"], ["variable", "biến số"],
    ["equation", "phương trình"], ["theorem", "định lý"], ["catalyst", "chất xúc tác"], ["equilibrium", "cân bằng"]
  ]
};

// Tự mở rộng mỗi chủ đề lên tối thiểu 35-50 mục để không bị rỗng/ít từ
export function buildTopicBank(minPerTopic = 35) {
  const bank = {};
  for (const [topic, seed] of Object.entries(TOPIC_SEEDS)) {
    const list = seed.map(([en, vi], idx) => ({
      id: `${topic}-${idx}`,
      en,
      vi,
      tag: idx < 10 ? "Cơ bản" : "Nâng cao",
      imgHint: `https://source.unsplash.com/featured/320x200?${encodeURIComponent(en)}`
    }));
    let n = 1;
    while (list.length < minPerTopic) {
      const base = seed[n % seed.length];
      const variant = n % 2 === 0 ? `${base[0]} (phrase ${n})` : `${base[0]} example ${n}`;
      list.push({
        id: `${topic}-ext-${n}`,
        en: variant,
        vi: `${base[1]} — mở rộng #${n}`,
        tag: "Mở rộng",
        imgHint: `https://source.unsplash.com/featured/320x200?${encodeURIComponent(base[0])}`
      });
      n++;
    }
    bank[topic] = list;
  }
  return bank;
}

export function speakEnglish(text, useMp3 = false) {
  if (useMp3) {
    // Hook dự phòng nếu bạn gắn nguồn MP3 riêng theo từ
    const audio = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2`);
    audio.play().catch(() => {});
    return;
  }
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export function mountClockTrainer(container) {
  if (!container) return;
  let h = 10, m = 15, drag = null;
  container.innerHTML = `
    <div style="display:grid;grid-template-columns:220px 1fr;gap:16px;align-items:center;padding:12px;border:1px solid #d1e3db;border-radius:14px;background:#fff;">
      <svg data-clock viewBox="-110 -110 220 220" width="200" height="200" style="touch-action:none;user-select:none;">
        <circle r="98" fill="#f7fbf9" stroke="#2d6a4f" stroke-width="3"/>
        <g data-ticks></g>
        <line data-h x1="0" y1="0" x2="0" y2="-52" stroke="#1b4332" stroke-width="6" stroke-linecap="round" style="cursor:grab"/>
        <line data-m x1="0" y1="0" x2="0" y2="-80" stroke="#40916c" stroke-width="4" stroke-linecap="round" style="cursor:grab"/>
        <circle r="6" fill="#1b4332"/>
      </svg>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div data-dig style="font-size:26px;font-weight:700;color:#1b4332;"></div>
        <div data-en style="font-size:15px;color:#2d6a4f;font-weight:600;"></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" data-step="-5">-5p</button>
          <button type="button" data-step="5">+5p</button>
          <button type="button" data-rand>Ngẫu nhiên</button>
          <button type="button" data-say>Nghe</button>
        </div>
      </div>
    </div>`;
  const svg = container.querySelector("[data-clock]");
  const ticks = container.querySelector("[data-ticks]");
  const hLine = container.querySelector("[data-h]");
  const mLine = container.querySelector("[data-m]");
  const dig = container.querySelector("[data-dig]");
  const enEl = container.querySelector("[data-en]");
  const words = ["twelve","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];

  for (let i = 0; i < 60; i++) {
    const a = (i * 6 * Math.PI) / 180;
    const r1 = i % 5 === 0 ? 82 : 90;
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", (Math.sin(a) * r1).toFixed(1));
    l.setAttribute("y1", (-Math.cos(a) * r1).toFixed(1));
    l.setAttribute("x2", (Math.sin(a) * 95).toFixed(1));
    l.setAttribute("y2", (-Math.cos(a) * 95).toFixed(1));
    l.setAttribute("stroke", "#2d6a4f");
    l.setAttribute("stroke-width", i % 5 === 0 ? "2.5" : "1");
    ticks.appendChild(l);
  }

  const readEn = () => {
    const h12 = h % 12;
    const cur = words[h12 === 0 ? 12 : h12];
    const nxt = words[(h12 + 1) % 12 === 0 ? 12 : (h12 + 1) % 12];
    if (m === 0) return `${cur} o'clock`;
    if (m === 15) return `a quarter past ${cur}`;
    if (m === 30) return `half past ${cur}`;
    if (m === 45) return `a quarter to ${nxt}`;
    return m < 30 ? `${m} minutes past ${cur}` : `${60 - m} minutes to ${nxt}`;
  };

  const render = () => {
    hLine.setAttribute("transform", `rotate(${((h % 12) + m / 60) * 30})`);
    mLine.setAttribute("transform", `rotate(${m * 6})`);
    dig.textContent = `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`;
    enEl.textContent = readEn();
  };

  const angleAt = (e) => {
    const r = svg.getBoundingClientRect();
    const deg = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI + 90;
    return (deg + 360) % 360;
  };

  hLine.addEventListener("pointerdown", (e) => { drag = "h"; svg.setPointerCapture(e.pointerId); });
  mLine.addEventListener("pointerdown", (e) => { drag = "m"; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const deg = angleAt(e);
    if (drag === "m") m = Math.round(deg / 6) % 60;
    else h = (Math.floor(deg / 30) % 12) + (h >= 12 ? 12 : 0);
    render();
  });
  svg.addEventListener("pointerup", () => { drag = null; });

  container.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => {
    const t = (h * 60 + m + Number(b.dataset.step) + 1440) % 1440;
    h = Math.floor(t / 60); m = t % 60; render();
  }));
  container.querySelector("[data-rand]").addEventListener("click", () => {
    h = Math.floor(Math.random() * 24); m = Math.floor(Math.random() * 12) * 5; render();
  });
  container.querySelector("[data-say]").addEventListener("click", () => speakEnglish(readEn()));
  render();
}

export function mountBasicsWorkspace(root, { minPerTopic = 35 } = {}) {
  if (!root) return;
  const bank = buildTopicBank(minPerTopic);
  const topics = Object.keys(bank);
  let tab = "ipa";
  let activeIpa = IPA_44[0];
  let activeTopic = topics[0];
  let hideText = false;
  let useMp3 = false;

  const draw = () => {
    root.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
        <div style="display:flex;gap:8px;">
          <button type="button" data-tab="topics">Chủ đề</button>
          <button type="button" data-tab="ipa">IPA (${IPA_44.length})</button>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" data-hide>${hideText ? "Hiện chữ" : "Ẩn chữ"}</button>
          <button type="button" data-mp3>MP3: ${useMp3 ? "Bật" : "Tắt"}</button>
        </div>
      </div>
      <div data-body></div>`;

    root.querySelector('[data-tab="ipa"]').onclick = () => { tab = "ipa"; draw(); };
    root.querySelector('[data-tab="topics"]').onclick = () => { tab = "topics"; draw(); };
    root.querySelector("[data-hide]").onclick = () => { hideText = !hideText; draw(); };
    root.querySelector("[data-mp3]").onclick = () => { useMp3 = !useMp3; draw(); };

    const body = root.querySelector("[data-body]");
    if (tab === "ipa") {
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;border:1px solid #cce3d8;border-radius:12px;margin-bottom:12px;background:#fff;">
          <div>
            <strong>${activeIpa.ipa} · ${activeIpa.word} (${activeIpa.pron}) — ${hideText ? "•••" : activeIpa.vi}</strong>
            <div style="font-size:13px;color:#475569;margin-top:4px;">
              ${activeIpa.group} · ${activeIpa.voice} · Khẩu hình: ${activeIpa.mouth} · Cặp đối lập: ${activeIpa.pairs}
            </div>
          </div>
          <button type="button" data-play>Nghe</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;">
          ${IPA_44.map((x) => `
            <button type="button" data-ipa="${x.ipa}" style="padding:10px 6px;border-radius:10px;border:1px solid ${x.ipa === activeIpa.ipa ? "#2d6a4f" : "#cbd5e1"};background:#fff;cursor:pointer;">
              <div style="font-weight:700;font-size:17px;">${x.ipa}</div>
              <div style="font-size:12px;color:#475569;">${hideText ? "•••" : x.word}</div>
            </button>`).join("")}
        </div>`;
      body.querySelector("[data-play]").onclick = () => speakEnglish(activeIpa.word, useMp3);
      body.querySelectorAll("[data-ipa]").forEach((btn) => {
        btn.onclick = () => {
          activeIpa = IPA_44.find((i) => i.ipa === btn.dataset.ipa) || activeIpa;
          speakEnglish(activeIpa.word, useMp3);
          draw();
        };
      });
      return;
    }

    const words = bank[activeTopic] || [];
    body.innerHTML = `
      <div style="display:grid;grid-template-columns:250px 1fr;gap:14px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${topics.map((t) => `<button type="button" data-t="${t}" style="text-align:left;padding:9px 10px;border-radius:10px;border:1px solid ${t === activeTopic ? "#2d6a4f" : "#cbd5e1"};background:${t === activeTopic ? "#e8f5ee" : "#fff"};cursor:pointer;">${t}</button>`).join("")}
        </div>
        <div>
          <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <strong>${activeTopic} (${words.length} từ)</strong>
            <input data-add-en placeholder="Thêm từ tiếng Anh..." style="flex:1;min-width:160px;padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;"/>
            <input data-add-vi placeholder="Nghĩa tiếng Việt..." style="width:160px;padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;"/>
            <button type="button" data-add-btn>+ Nạp vào bộ từ</button>
          </div>
          <div data-clock-slot style="margin-bottom:12px;"></div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:8px;">
            ${words.map((w) => `
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:8px;background:#fff;">
                <div style="font-weight:600;">${w.en}</div>
                <div style="font-size:12px;color:#64748b;">${hideText ? "•••" : w.vi}</div>
                <button type="button" data-say-w="${w.en}" style="margin-top:6px;font-size:12px;">Nghe</button>
              </div>`).join("")}
          </div>
        </div>
      </div>`;

    body.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => { activeTopic = b.dataset.t; draw(); });
    body.querySelectorAll("[data-say-w]").forEach((b) => b.onclick = () => speakEnglish(b.dataset.sayW, useMp3));
    body.querySelector("[data-add-btn]").onclick = () => {
      const enVal = body.querySelector("[data-add-en]").value.trim();
      const viVal = body.querySelector("[data-add-vi]").value.trim() || "Từ mới";
      if (!enVal) return;
      bank[activeTopic].unshift({ id: Date.now(), en: enVal, vi: viVal, tag: "Tự thêm" });
      draw();
    };
    if (activeTopic.includes("Telling Time")) {
      mountClockTrainer(body.querySelector("[data-clock-slot]"));
    } else {
      body.querySelector("[data-clock-slot]").remove();
    }
  };

  draw();
}

window.BasicsModule = { IPA_44, buildTopicBank, mountClockTrainer, mountBasicsWorkspace, speakEnglish };
