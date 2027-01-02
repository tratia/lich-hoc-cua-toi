const BASE = "https://www.languageguide.org";

const LG_DATA = [
  {
    icon: "schedule",
    title: "Time (Thời gian)",
    items: [
      ["Time (Thời gian)", "/tieng-anh-my/tu-vung/thoi-gian/"],
      ["Telling Time (Cách nói giờ)", "/tieng-anh-my/tu-vung/cach-noi-gio/"]
    ]
  }
  // Giữ nguyên các nhóm còn lại của bạn
];

const NUM_WORDS = [
  "twelve", "one", "two", "three", "four", "five",
  "six", "seven", "eight", "nine", "ten", "eleven", "twelve"
];

export function formatEnglishTime(hour24, minute) {
  const m = ((minute % 60) + 60) % 60;
  const h12 = hour24 % 12;
  const curr = NUM_WORDS[h12 === 0 ? 12 : h12];
  const next = NUM_WORDS[(h12 + 1) % 12 === 0 ? 12 : (h12 + 1) % 12];

  if (m === 0) return `${curr} o'clock`;
  if (m === 15) return `a quarter past ${curr}`;
  if (m === 30) return `half past ${curr}`;
  if (m === 45) return `a quarter to ${next}`;
  if (m < 30) return `${m} ${m === 1 ? "minute" : "minutes"} past ${curr}`;
  const rem = 60 - m;
  return `${rem} ${rem === 1 ? "minute" : "minutes"} to ${next}`;
}

export function mountClockTrainer(container, { hour = 10, minute = 15 } = {}) {
  if (!container) return;
  let h = ((hour % 24) + 24) % 24;
  let m = ((minute % 60) + 60) % 60;
  let dragging = null; // "hour" | "minute" | null

  container.innerHTML = `
    <div class="lg-clock-box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;align-items:center;background:var(--card,#f8fafc);border:1px solid var(--border,#e2e8f0);border-radius:14px;padding:14px;">
      <div style="display:flex;justify-content:center;">
        <svg viewBox="-110 -110 220 220" width="210" height="210" style="touch-action:none;user-select:none;">
          <circle r="100" fill="var(--bg,#fff)" stroke="currentColor" stroke-width="3" />
          <g data-ticks></g>
          <line data-hand-hour x1="0" y1="0" x2="0" y2="-52" stroke="currentColor" stroke-width="6" stroke-linecap="round" style="cursor:grab;" />
          <line data-hand-min x1="0" y1="0" x2="0" y2="-80" stroke="#2563eb" stroke-width="4" stroke-linecap="round" style="cursor:grab;" />
          <circle r="6" fill="#2563eb" />
        </svg>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div style="font-size:26px;font-weight:700;letter-spacing:1px;" data-digital></div>
        <div style="font-size:15px;color:#2563eb;font-weight:600;" data-en-read></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="lg-vocab-btn" data-step="-5">-5 phút</button>
          <button type="button" class="lg-vocab-btn" data-step="5">+5 phút</button>
          <button type="button" class="lg-vocab-btn" data-random>Giờ ngẫu nhiên</button>
          <button type="button" class="lg-vocab-btn" data-speak>Đọc to</button>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <input type="time" data-time-input style="padding:6px 8px;border-radius:8px;border:1px solid var(--border,#cbd5e1);background:var(--bg,#fff);color:inherit;" />
          <a class="lg-vocab-btn" href="${BASE}/tieng-anh-my/tu-vung/cach-noi-gio/" target="_blank" rel="noopener noreferrer">Trang gốc</a>
        </div>
      </div>
    </div>
  `;

  const svg = container.querySelector("svg");
  const ticksEl = container.querySelector("[data-ticks]");
  const hourHand = container.querySelector("[data-hand-hour]");
  const minHand = container.querySelector("[data-hand-min]");
  const digitalEl = container.querySelector("[data-digital]");
  const enReadEl = container.querySelector("[data-en-read]");
  const timeInput = container.querySelector("[data-time-input]");

  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 * Math.PI) / 180;
    const isHour = i % 5 === 0;
    const r1 = isHour ? 82 : 90;
    const r2 = 96;
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", (Math.sin(angle) * r1).toFixed(2));
    line.setAttribute("y1", (-Math.cos(angle) * r1).toFixed(2));
    line.setAttribute("x2", (Math.sin(angle) * r2).toFixed(2));
    line.setAttribute("y2", (-Math.cos(angle) * r2).toFixed(2));
    line.setAttribute("stroke", "currentColor");
    line.setAttribute("stroke-width", isHour ? "2.5" : "1");
    ticksEl.appendChild(line);
  }

  const sync = () => {
    const hAngle = ((h % 12) + m / 60) * 30;
    const mAngle = m * 6;
    hourHand.setAttribute("transform", `rotate(${hAngle})`);
    minHand.setAttribute("transform", `rotate(${mAngle})`);

    const hh = String(h).padStart(2, "0");
    const mm = String(m).padStart(2, "0");
    digitalEl.textContent = `${hh}:${mm}`;
    timeInput.value = `${hh}:${mm}`;
    enReadEl.textContent = formatEnglishTime(h, m);
  };

  const angleFromEvent = (e) => {
    const rect = svg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const deg = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
    return (deg + 360) % 360;
  };

  hourHand.addEventListener("pointerdown", (e) => { dragging = "hour"; svg.setPointerCapture(e.pointerId); });
  minHand.addEventListener("pointerdown", (e) => { dragging = "minute"; svg.setPointerCapture(e.pointerId); });

  svg.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const deg = angleFromEvent(e);
    if (dragging === "minute") {
      m = Math.round(deg / 6) % 60;
    } else {
      const hourSlot = Math.floor(deg / 30) % 12;
      const isPM = h >= 12;
      h = (hourSlot === 0 ? 0 : hourSlot) + (isPM ? 12 : 0);
    }
    sync();
  });

  const stopDrag = () => { dragging = null; };
  svg.addEventListener("pointerup", stopDrag);
  svg.addEventListener("pointercancel", stopDrag);

  container.querySelectorAll("[data-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = Number(btn.dataset.step);
      const total = (h * 60 + m + delta + 1440) % 1440;
      h = Math.floor(total / 60);
      m = total % 60;
      sync();
    });
  });

  container.querySelector("[data-random]").addEventListener("click", () => {
    h = Math.floor(Math.random() * 24);
    m = Math.floor(Math.random() * 12) * 5;
    sync();
  });

  container.querySelector("[data-speak]").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    const utter = new SpeechSynthesisUtterance(formatEnglishTime(h, m));
    utter.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  });

  timeInput.addEventListener("change", () => {
    if (!timeInput.value) return;
    const [nh, nm] = timeInput.value.split(":").map(Number);
    if (!Number.isNaN(nh) && !Number.isNaN(nm)) {
      h = nh;
      m = nm;
      sync();
    }
  });

  sync();
}
