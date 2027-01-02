// basics_module.js — Lộ trình từ vựng tương tác theo sách PDF + Đồng hồ + Bản đồ + Thử thách

export const BOOK_TOPICS = [
  {
    id: "food-sweets",
    title: "Food & Sweets (Đồ ăn & Đồ ngọt)",
    page: "Tr. 1–2",
    words: [
      ["cream cake", "/kriːm keɪk/", "bánh kem"],
      ["biscuit", "/ˈbɪskɪt/", "bánh quy"],
      ["chocolate cake", "/ˈtʃɒklət keɪk/", "bánh sô-cô-la"],
      ["tart", "/tɑːt/", "bánh có mứt"],
      ["tea cup", "/ˈtiː kʌp/", "tách trà"],
      ["juice", "/dʒuːs/", "nước ép trái cây"],
      ["milk", "/mɪlk/", "sữa"],
      ["ice cream", "/ˈaɪs kriːm/", "kem ăn"],
      ["yoghurt", "/ˈjɒɡət/", "sữa chua"],
      ["jam", "/dʒæm/", "mứt"],
      ["toast", "/təʊst/", "bánh mì nướng"],
      ["spaghetti", "/spəˈɡeti/", "mì Ý"],
      ["hot dog", "/ˈhɒt dɒɡ/", "xúc xích kẹp bánh mì"],
      ["roll", "/rəʊl/", "ổ bánh mì nhỏ"],
      ["bread", "/bred/", "bánh mì"],
      ["baguette", "/bæˈɡet/", "bánh mì dài"],
      ["hamburger", "/ˈhæmbɜːɡə/", "bánh hăm-bơ-gơ"],
      ["butter", "/ˈbʌtə/", "bơ"],
      ["sausages", "/ˈsɒsɪdʒɪz/", "xúc xích"],
      ["pizza", "/ˈpiːtsə/", "pizza"]
    ]
  },
  {
    id: "alphabet",
    title: "Alphabet (Bảng chữ cái minh họa)",
    page: "Tr. 3",
    words: [
      ["apple", "/ˈæpl/", "quả táo"],
      ["baby", "/ˈbeɪbi/", "em bé"],
      ["car", "/kɑː/", "xe ô-tô"],
      ["dog", "/dɒɡ/", "con chó"],
      ["egg", "/eɡ/", "quả trứng"],
      ["fish", "/fɪʃ/", "con cá"],
      ["gift", "/ɡɪft/", "quà tặng"],
      ["house", "/haʊs/", "nhà ở"],
      ["jar", "/dʒɑː/", "lọ, bình"],
      ["key", "/kiː/", "chìa khóa"],
      ["lemon", "/ˈlemən/", "quả chanh"],
      ["mango", "/ˈmæŋɡəʊ/", "quả xoài"],
      ["orange", "/ˈɒrɪndʒ/", "quả cam"],
      ["pen", "/pen/", "cây bút"],
      ["queen", "/kwiːn/", "nữ hoàng"],
      ["rose", "/rəʊz/", "hoa hồng"],
      ["umbrella", "/ʌmˈbrelə/", "cái ô, dù"],
      ["watch", "/wɒtʃ/", "đồng hồ đeo tay"],
      ["xylophone", "/ˈzaɪləfəʊn/", "đàn mộc cầm"],
      ["zebra", "/ˈzebrə/", "ngựa vằn"]
    ]
  },
  {
    id: "bathroom-care",
    title: "Bathroom & Hygiene (Phòng tắm & Vệ sinh)",
    page: "Tr. 4",
    words: [
      ["toothbrush", "/ˈtuːθbrʌʃ/", "bàn chải đánh răng"],
      ["toothpaste", "/ˈtuːθpeɪst/", "kem đánh răng"],
      ["soap", "/səʊp/", "xà bông"],
      ["shampoo", "/ʃæmˈpuː/", "dầu gội đầu"],
      ["comb", "/kəʊm/", "cái lược"],
      ["hairbrush", "/ˈheəbrʌʃ/", "bàn chải tóc"],
      ["tissues", "/ˈtɪʃuːz/", "khăn giấy"],
      ["perfume", "/ˈpɜːfjuːm/", "nước hoa"],
      ["towel", "/ˈtaʊəl/", "khăn tắm"],
      ["razor", "/ˈreɪzə/", "dao cạo râu"],
      ["tap", "/tæp/", "vòi nước"],
      ["wash basin", "/ˈwɒʃ beɪsn/", "chậu rửa mặt"],
      ["bath", "/bɑːθ/", "bồn tắm"]
    ]
  },
  {
    id: "plants-flowers",
    title: "Plants & Flowers (Thực vật & Hoa)",
    page: "Tr. 5, 22–23",
    words: [
      ["cactus", "/ˈkæktəs/", "xương rồng"],
      ["moss", "/mɒs/", "rêu"],
      ["willow", "/ˈwɪləʊ/", "cây liễu"],
      ["trunk", "/trʌŋk/", "thân cây"],
      ["roots", "/ruːts/", "rễ cây"],
      ["pine cone", "/ˈpaɪn kəʊn/", "quả thông"],
      ["sunflower", "/ˈsʌnflaʊə/", "hoa hướng dương"],
      ["lotus", "/ˈləʊtəs/", "hoa sen"],
      ["tulip", "/ˈtjuːlɪp/", "hoa tulip"],
      ["orchid", "/ˈɔːkɪd/", "hoa phong lan"],
      ["daisy", "/ˈdeɪzi/", "hoa cúc"],
      ["jasmine", "/ˈdʒæzmɪn/", "hoa lài"]
    ]
  },
  {
    id: "animals-all",
    title: "Animals, Birds, Fish & Insects (Động vật)",
    page: "Tr. 6–9, 15–17, 28–31",
    words: [
      ["cat", "/kæt/", "mèo"],
      ["dog", "/dɒɡ/", "chó"],
      ["rabbit", "/ˈræbɪt/", "thỏ"],
      ["cow", "/kaʊ/", "bò cái"],
      ["sheep", "/ʃiːp/", "cừu"],
      ["eagle", "/ˈiːɡl/", "đại bàng"],
      ["owl", "/aʊl/", "cú"],
      ["swan", "/swɒn/", "thiên nga"],
      ["lion", "/ˈlaɪən/", "sư tử"],
      ["tiger", "/ˈtaɪɡə/", "hổ"],
      ["elephant", "/ˈelɪfənt/", "voi"],
      ["giraffe", "/dʒəˈrɑːf/", "hươu cao cổ"],
      ["whale", "/weɪl/", "cá voi"],
      ["shark", "/ʃɑːk/", "cá mập"],
      ["butterfly", "/ˈbʌtəflaɪ/", "bướm"],
      ["ant", "/ænt/", "kiến"]
    ]
  },
  {
    id: "body-actions",
    title: "Body & Actions (Cơ thể & Hành động)",
    page: "Tr. 10–11, 24–25",
    words: [
      ["head", "/hed/", "đầu"],
      ["eye", "/aɪ/", "mắt"],
      ["ear", "/ɪə/", "tai"],
      ["nose", "/nəʊz/", "mũi"],
      ["mouth", "/maʊθ/", "miệng"],
      ["shoulder", "/ˈʃəʊldə/", "vai"],
      ["knee", "/niː/", "đầu gối"],
      ["walk", "/wɔːk/", "đi bộ"],
      ["run", "/rʌn/", "chạy"],
      ["jump", "/dʒʌmp/", "nhảy"],
      ["read", "/riːd/", "đọc"],
      ["write", "/raɪt/", "viết"]
    ]
  },
  {
    id: "toys-transport-signs",
    title: "Toys, Transport & Signs (Đồ chơi, Xe & Biển báo)",
    page: "Tr. 12–13, 19–21",
    words: [
      ["teddy bear", "/ˈtedi beə/", "gấu bông"],
      ["puzzle", "/ˈpʌzl/", "trò chơi ghép hình"],
      ["bicycle", "/ˈbaɪsɪkl/", "xe đạp"],
      ["motorcycle", "/ˈməʊtəsaɪkl/", "xe mô-tô"],
      ["train", "/treɪn/", "tàu hỏa"],
      ["ambulance", "/ˈæmbjələns/", "xe cấp cứu"],
      ["traffic light", "/ˈtræfɪk laɪt/", "đèn giao thông"],
      ["roundabout", "/ˈraʊndəbaʊt/", "vòng xoay"]
    ]
  },
  {
    id: "home-school-office",
    title: "Home, School, Office & Tools (Nhà, Trường & Dụng cụ)",
    page: "Tr. 14, 26–27, 41, 51–54",
    words: [
      ["clock", "/klɒk/", "đồng hồ"],
      ["lamp", "/læmp/", "đèn"],
      ["sofa", "/ˈsəʊfə/", "ghế sô-pha"],
      ["notebook", "/ˈnəʊtbʊk/", "vở ghi"],
      ["ruler", "/ˈruːlə/", "thước kẻ"],
      ["computer", "/kəmˈpjuːtə/", "máy tính"],
      ["hammer", "/ˈhæmə/", "cái búa"],
      ["screwdriver", "/ˈskruːdraɪvə/", "tuốc-nơ-vít"],
      ["fridge", "/frɪdʒ/", "tủ lạnh"],
      ["microwave", "/ˈmaɪkrəweɪv/", "lò vi sóng"]
    ]
  },
  {
    id: "food-veg-sports-time",
    title: "Vegetables, Sports, Weather & Holidays (Rau, Thể thao, Thời tiết)",
    page: "Tr. 42–50, 56",
    words: [
      ["carrot", "/ˈkærət/", "cà rốt"],
      ["tomato", "/təˈmɑːtəʊ/", "cà chua"],
      ["football", "/ˈfʊtbɔːl/", "bóng đá"],
      ["tennis", "/ˈtenɪs/", "quần vợt"],
      ["rainbow", "/ˈreɪnbəʊ/", "cầu vồng"],
      ["lightning", "/ˈlaɪtnɪŋ/", "sấm sét"],
      ["coat", "/kəʊt/", "áo khoác"],
      ["birthday", "/ˈbɜːθdeɪ/", "sinh nhật"]
    ]
  },
  {
    id: "continents-countries",
    title: "Continents & Countries (Châu lục & Quốc gia)",
    page: "Bản đồ tương tác",
    words: [
      ["Asia", "/ˈeɪʒə/", "Châu Á"],
      ["Europe", "/ˈjʊərəp/", "Châu Âu"],
      ["Africa", "/ˈæfrɪkə/", "Châu Phi"],
      ["North America", "/ˌnɔːθ əˈmerɪkə/", "Bắc Mỹ"],
      ["South America", "/ˌsaʊθ əˈmerɪkə/", "Nam Mỹ"],
      ["Australia", "/ɒˈstreɪliə/", "Châu Úc"],
      ["Antarctica", "/ænˈtɑːktɪkə/", "Châu Nam Cực"],
      ["Vietnam", "/ˌviːetˈnæm/", "Việt Nam"],
      ["Japan", "/dʒəˈpæn/", "Nhật Bản"],
      ["South Korea", "/ˌsaʊθ kəˈrɪə/", "Hàn Quốc"],
      ["France", "/frɑːns/", "Pháp"],
      ["Germany", "/ˈdʒɜːməni/", "Đức"]
    ]
  }
];

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeUniqueWordSvg(seed, label) {
  const h = hashSeed(seed);
  const bg = `hsl(${(h + 150) % 360}, 65%, 93%)`;
  const fg = `hsl(${h % 360}, 62%, 44%)`;
  const kind = h % 4;
  const text = String(label).slice(0, 16).replace(/[<>&"]/g, "");
  const shape =
    kind === 0 ? `<circle cx="90" cy="48" r="26" fill="${fg}"/>`
    : kind === 1 ? `<rect x="64" y="24" width="52" height="48" rx="12" fill="${fg}"/>`
    : kind === 2 ? `<polygon points="90,20 122,74 58,74" fill="${fg}"/>`
    : `<ellipse cx="90" cy="48" rx="34" ry="20" fill="${fg}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 106"><rect width="180" height="106" rx="12" fill="${bg}"/>${shape}<text x="90" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#143628">${text}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function speakEn(text) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

const TIME_WORDS = ["twelve","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
export function formatTimeEn(h24, min) {
  const m = ((min % 60) + 60) % 60;
  const h12 = h24 % 12;
  const cur = TIME_WORDS[h12 === 0 ? 12 : h12];
  const nxt = TIME_WORDS[(h12 + 1) % 12 === 0 ? 12 : (h12 + 1) % 12];
  if (m === 0) return `${cur} o'clock`;
  if (m === 15) return `a quarter past ${cur}`;
  if (m === 30) return `half past ${cur}`;
  if (m === 45) return `a quarter to ${nxt}`;
  return m < 30 ? `${m} minutes past ${cur}` : `${60 - m} minutes to ${nxt}`;
}

export function formatTimeDigitalEn(h24, min) {
  const m = ((min % 60) + 60) % 60;
  const h12 = h24 % 12 || 12;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const hrWord = TIME_WORDS[h12];
  if (m === 0) return `${hrWord} hundred (${ampm})`;
  const minWord = m < 10 ? `oh ${TIME_WORDS[m]}` : String(m);
  return `${hrWord} ${minWord} ${ampm}`;
}

export function mountClockBox(el) {
  if (!el) return;
  let h = 10, m = 15, drag = null, mode = "both";
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:196px 1fr;gap:14px;align-items:center;padding:14px;border:1.5px solid var(--line,#4a3560);border-radius:20px;background:linear-gradient(135deg,var(--toan,#ffd3e0) 0%,var(--card,#fff) 58%,var(--hsa,#eadcff) 100%);box-shadow:var(--shadow-soft,0 6px 20px rgba(74,53,96,.08));margin-bottom:12px;">
      <svg data-svg viewBox="-105 -105 210 210" width="180" height="180" style="touch-action:none;user-select:none;filter:drop-shadow(0 6px 12px rgba(74,53,96,.12));">
        <circle r="97" fill="#fffdf9" stroke="#4a3560" stroke-width="3.5"/>
        <circle r="89" fill="none" stroke="#ff9ec4" stroke-width="2" stroke-dasharray="4 6"/>
        <g data-ticks></g>
        <line data-h x1="0" y1="0" x2="0" y2="-48" stroke="#4a3560" stroke-width="6.5" stroke-linecap="round" style="cursor:grab"/>
        <line data-m x1="0" y1="0" x2="0" y2="-76" stroke="#ff6fa8" stroke-width="4.2" stroke-linecap="round" style="cursor:grab"/>
        <circle r="8" fill="#ff9ec4" stroke="#4a3560" stroke-width="2.5"/>
        <text x="0" y="-60" text-anchor="middle" font-size="11" font-weight="800" fill="#4a3560">🐰</text>
      </svg>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:800;color:#4a3560;">🐰 ĐỒNG HỒ CUTE · KÉO KIM HOẶC CHỈNH GIỜ</span>
          <div style="display:flex;gap:4px;">
            <button type="button" data-mode="both" class="mini">2 kiểu</button>
            <button type="button" data-mode="formal" class="mini">Past/To</button>
            <button type="button" data-mode="digital" class="mini">Số/AM-PM</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span data-dig style="font-size:28px;font-weight:800;color:#4a3560;background:#fff;border:1.5px solid #4a3560;border-radius:14px;padding:2px 12px;"></span>
          <button type="button" data-ampm class="mini" style="background:#ffe3ef;">AM</button>
          <input type="time" data-time style="width:auto;min-height:36px;padding:4px 8px;border-radius:12px;">
        </div>
        <div data-read-formal style="font-size:14px;font-weight:800;color:#8a2be2;background:#ffffffcc;border-radius:12px;padding:6px 10px;"></div>
        <div data-read-digital style="font-size:14px;font-weight:800;color:#0f766e;background:#ffffffcc;border-radius:12px;padding:6px 10px;"></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" data-step="-5">-5 phút</button>
          <button type="button" data-step="5">+5 phút</button>
          <button type="button" data-rand>🎲 Ngẫu nhiên</button>
          <button type="button" data-say="formal">🔊 Đọc Past/To</button>
          <button type="button" data-say="digital">🔊 Đọc kiểu số</button>
        </div>
      </div>
    </div>`;

  const svg = el.querySelector("[data-svg]");
  const ticks = el.querySelector("[data-ticks]");
  const hLine = el.querySelector("[data-h]");
  const mLine = el.querySelector("[data-m]");
  const dig = el.querySelector("[data-dig]");
  const ampmBtn = el.querySelector("[data-ampm]");
  const timeInput = el.querySelector("[data-time]");
  const formalEl = el.querySelector("[data-read-formal]");
  const digitalEl = el.querySelector("[data-read-digital]");

  for (let i = 0; i < 60; i++) {
    const a = (i * 6 * Math.PI) / 180;
    const isHour = i % 5 === 0;
    const r1 = isHour ? 79 : 88;
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", (Math.sin(a) * r1).toFixed(1));
    l.setAttribute("y1", (-Math.cos(a) * r1).toFixed(1));
    l.setAttribute("x2", (Math.sin(a) * 94).toFixed(1));
    l.setAttribute("y2", (-Math.cos(a) * 94).toFixed(1));
    l.setAttribute("stroke", isHour ? "#4a3560" : "#ff9ec4");
    l.setAttribute("stroke-width", isHour ? "2.6" : "1.2");
    ticks.appendChild(l);
  }

  const sync = () => {
    hLine.setAttribute("transform", `rotate(${((h % 12) + m / 60) * 30})`);
    mLine.setAttribute("transform", `rotate(${m * 6})`);
    const hh = String(h).padStart(2, "0");
    const mm = String(m).padStart(2, "0");
    dig.textContent = `${hh}:${mm}`;
    ampmBtn.textContent = h >= 12 ? "PM" : "AM";
    timeInput.value = `${hh}:${mm}`;

    const formalTxt = formatTimeEn(h, m);
    const digitalTxt = formatTimeDigitalEn(h, m);
    formalEl.textContent = `Kiểu 1 (Past / To): ${formalTxt}`;
    digitalEl.textContent = `Kiểu 2 (Giờ & phút): ${digitalTxt}`;
    formalEl.style.display = mode === "digital" ? "none" : "block";
    digitalEl.style.display = mode === "formal" ? "none" : "block";
    el.querySelectorAll("[data-mode]").forEach((b) => {
      b.style.background = b.dataset.mode === mode ? "#ff9ec4" : "#fff";
    });
  };

  const angle = (e) => {
    const r = svg.getBoundingClientRect();
    const deg = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI + 90;
    return (deg + 360) % 360;
  };
  hLine.addEventListener("pointerdown", (e) => { drag = "h"; svg.setPointerCapture(e.pointerId); });
  mLine.addEventListener("pointerdown", (e) => { drag = "m"; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const d = angle(e);
    if (drag === "m") m = Math.round(d / 6) % 60;
    else h = (Math.floor(d / 30) % 12) + (h >= 12 ? 12 : 0);
    sync();
  });
  svg.addEventListener("pointerup", () => { drag = null; });

  ampmBtn.onclick = () => { h = (h + 12) % 24; sync(); };
  timeInput.onchange = () => {
    if (!/^\d{2}:\d{2}$/.test(timeInput.value)) return;
    h = Number(timeInput.value.slice(0, 2));
    m = Number(timeInput.value.slice(3, 5));
    sync();
  };
  el.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => { mode = b.dataset.mode; sync(); }));
  el.querySelectorAll("[data-step]").forEach((b) => (b.onclick = () => {
    const t = (h * 60 + m + Number(b.dataset.step) + 1440) % 1440;
    h = Math.floor(t / 60); m = t % 60; sync();
  }));
  el.querySelector("[data-rand]").onclick = () => { h = Math.floor(Math.random() * 24); m = Math.floor(Math.random() * 12) * 5; sync(); };
  el.querySelectorAll("[data-say]").forEach((b) => (b.onclick = () => {
    speakEn(b.dataset.say === "digital" ? formatTimeDigitalEn(h, m) : formatTimeEn(h, m));
  }));
  sync();
}


export function mountWorldMapBox(el, onPick) {
  if (!el) return;
  const parts = [
    { name: "North America", d: "M35,32 L145,28 L170,76 L112,112 L62,92 Z", fill: "#facc15" },
    { name: "South America", d: "M128,122 L182,132 L166,222 L130,234 L114,168 Z", fill: "#16a34a" },
    { name: "Europe", d: "M240,32 L338,32 L348,84 L255,94 Z", fill: "#be185d" },
    { name: "Africa", d: "M236,104 L328,104 L352,174 L296,224 L244,178 Z", fill: "#64748b" },
    { name: "Asia", d: "M348,32 L542,44 L562,136 L458,176 L356,140 Z", fill: "#fb923c" },
    { name: "Australia", d: "M478,184 L558,184 L568,234 L486,240 Z", fill: "#0284c7" }
  ];
  el.innerHTML = `
    <div style="border:1px solid #cbd5e1;border-radius:14px;padding:10px;background:#fff;margin-bottom:12px;">
      <svg viewBox="0 0 600 260" style="width:100%;max-height:250px;display:block;">
        ${parts.map((p) => `<path data-p="${p.name}" d="${p.d}" fill="${p.fill}" stroke="#fff" stroke-width="2" style="cursor:pointer;transition:filter .2s"/>`).join("")}
      </svg>
      <div data-cap style="font-size:13px;font-weight:600;color:#0f172a;margin-top:6px;">Nhấn vào châu lục để nghe phát âm & làm nổi bật</div>
    </div>`;
  const cap = el.querySelector("[data-cap]");
  el.querySelectorAll("[data-p]").forEach((path) => {
    path.onclick = () => {
      el.querySelectorAll("[data-p]").forEach((x) => (x.style.filter = ""));
      path.style.filter = "drop-shadow(0 0 10px #ec4899)";
      cap.textContent = `Đang chọn: ${path.dataset.p}`;
      speakEn(path.dataset.p);
      onPick?.(path.dataset.p);
    };
  });
}

export async function mountVocabRoadmap(root) {
  if (!root) return;
  let manifest = null;
  try {
    const res = await fetch("./assets/vocab/manifest.json", { cache: "no-store" });
    if (res.ok) manifest = await res.json();
  } catch {}

  let topicIdx = 0;
  let activeWord = null;
  let hoverRead = true;
  let challengeOpen = false;
  let qIdx = 0;
  let score = 0;
  let feedback = "";

  const imgOf = (topicId, en) => {
    const slug = en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const mapped = manifest?.topics?.[topicId]?.[en.toLowerCase()];
    return mapped ? `./assets/vocab/${topicId}/${mapped}` : makeUniqueWordSvg(`${topicId}:${en}`, en);
  };

  const render = () => {
    const topic = BOOK_TOPICS[topicIdx];
    const items = topic.words.map(([en, ipa, vi]) => ({
      en, ipa, vi, img: imgOf(topic.id, en)
    }));

    root.innerHTML = `
      <div style="border:1px solid #cce3d8;border-radius:16px;padding:14px;background:#fff;font-family:system-ui,-apple-system,sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;color:#1b4332;">Từ vựng tương tác theo lộ trình</h3>
            <div style="font-size:13px;color:#475569;">Khám phá từ vựng tiếng Anh với âm thanh tích hợp. Nhấn hoặc di chuột để nghe phát âm và thực hành với các thử thách tương tác.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-hover>${hoverRead ? "Hover đọc: Bật" : "Hover đọc: Tắt"}</button>
            <button type="button" data-challenge style="background:#2d6a4f;color:#fff;border:0;border-radius:8px;padding:7px 12px;cursor:pointer;">Thử thách tương tác</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:250px 1fr;gap:14px;">
          <div style="display:flex;flex-direction:column;gap:6px;max-height:520px;overflow:auto;">
            ${BOOK_TOPICS.map((t, i) => `
              <button type="button" data-ti="${i}" style="text-align:left;padding:9px 10px;border-radius:10px;border:1px solid ${i === topicIdx ? "#2d6a4f" : "#cbd5e1"};background:${i === topicIdx ? "#e8f5ee" : "#fff"};cursor:pointer;">
                <div style="font-weight:700;font-size:13px;">${t.title}</div>
                <div style="font-size:11px;color:#64748b;">${t.page} · ${t.words.length} từ</div>
              </button>`).join("")}
          </div>

          <div>
            <div data-picked style="padding:10px 12px;border-radius:12px;border:1px solid #2d6a4f;background:#f0fdf4;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;">
              <div>
                <strong style="font-size:17px;">${activeWord ? activeWord.en : topic.title}</strong>
                <span style="margin-left:8px;color:#475569;">${activeWord ? `${activeWord.ipa} — ${activeWord.vi}` : "Bấm vào thẻ từ để nghe & hiện nghĩa"}</span>
              </div>
              ${activeWord ? `<button type="button" data-replay>Nghe lại</button>` : ""}
            </div>

            <div data-clock></div>
            <div data-map></div>

            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;">
              ${items.map((w, idx) => `
                <button type="button" data-wi="${idx}" style="text-align:left;border:1px solid #cbd5e1;border-radius:12px;padding:8px;background:#fff;cursor:pointer;">
                  <img src="${w.img}" alt="${w.en}" style="width:100%;height:88px;object-fit:cover;border-radius:8px;display:block;margin-bottom:6px;"/>
                  <div style="font-weight:700;font-size:13.5px;">${w.en}</div>
                  <div style="font-size:11.5px;color:#64748b;">${w.ipa} · ${w.vi}</div>
                </button>`).join("")}
            </div>
          </div>
        </div>
      </div>`;

    root.querySelector("[data-hover]").onclick = () => { hoverRead = !hoverRead; render(); };
    root.querySelector("[data-challenge]").onclick = () => { challengeOpen = true; qIdx = 0; score = 0; feedback = ""; render(); };
    root.querySelectorAll("[data-ti]").forEach((b) => (b.onclick = () => { topicIdx = Number(b.dataset.ti); activeWord = null; render(); }));
    root.querySelector("[data-replay]")?.addEventListener("click", () => activeWord && speakEn(activeWord.en));

    root.querySelectorAll("[data-wi]").forEach((card) => {
      const w = items[Number(card.dataset.wi)];
      card.addEventListener("mouseenter", () => { if (hoverRead) speakEn(w.en); });
      card.addEventListener("click", () => { activeWord = w; speakEn(w.en); render(); });
    });

    mountClockBox(root.querySelector("[data-clock]"));
    if (topic.id === "continents-countries") {
      mountWorldMapBox(root.querySelector("[data-map]"), (name) => {
        const hit = items.find((x) => x.en.toLowerCase() === name.toLowerCase());
        if (hit) { activeWord = hit; render(); }
      });
    } else {
      root.querySelector("[data-map]")?.remove();
    }

    if (challengeOpen && items.length) {
      const target = items[qIdx % items.length];
      const options = [target, ...items.filter((x) => x.en !== target.en).slice(0, 3)].sort(() => Math.random() - 0.5);
      const modal = document.createElement("div");
      modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;";
      modal.innerHTML = `
        <div style="background:#fff;border-radius:16px;padding:18px;max-width:430px;width:100%;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong>Thử thách: ${topic.title} (${qIdx + 1}/${items.length}) · Điểm: ${score}</strong>
            <button type="button" data-x>✕</button>
          </div>
          <img src="${target.img}" alt="${target.en}" style="width:100%;height:150px;object-fit:cover;border-radius:12px;margin-bottom:10px;"/>
          <div style="font-size:15px;margin-bottom:10px;">Nghĩa tiếng Việt: <strong>${target.vi}</strong> <button type="button" data-listen>Nghe</button></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
            ${options.map((o) => `<button type="button" data-ans="${o.en}" style="padding:9px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-weight:600;">${o.en}</button>`).join("")}
          </div>
          <div style="min-height:22px;font-size:13px;color:#2d6a4f;">${feedback}</div>
          <div style="text-align:right;margin-top:8px;"><button type="button" data-next>Câu tiếp →</button></div>
        </div>`;
      modal.querySelector("[data-x]").onclick = () => { challengeOpen = false; render(); };
      modal.querySelector("[data-listen]").onclick = () => speakEn(target.en);
      modal.querySelectorAll("[data-ans]").forEach((b) => (b.onclick = () => {
        if (b.dataset.ans === target.en) { score++; feedback = `Chính xác: ${target.en} (${target.ipa})`; speakEn(target.en); }
        else feedback = `Chưa đúng — đáp án là: ${target.en}`;
        render();
      }));
      modal.querySelector("[data-next]").onclick = () => { qIdx = (qIdx + 1) % items.length; feedback = ""; render(); };
      root.appendChild(modal);
    }
  };

  render();
}

window.BasicsRoadmap = { BOOK_TOPICS, mountClockBox, mountWorldMapBox, mountVocabRoadmap, speakEn };

window.BasicsHub = {
  mount: (el) => mountVocabRoadmap(el),
  unmount: () => {}
};
