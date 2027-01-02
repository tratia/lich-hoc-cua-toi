const BASE = "https://www.languageguide.org";

const LG_DATA = [
  {
    icon: "edit_note",
    title: "Writing (Viết)",
    items: [
      ["Alphabet (Bảng chữ cái)", "/tieng-anh-my/tu-vung/bang-chu-cai/"],
      ["Punctuation (Dấu chấm câu)", "/tieng-anh-my/tu-vung/dau-cham-cau/"],
      ["Writing (Viết)", "/tieng-anh-my/tu-vung/viet/"]
    ]
  },
  {
    icon: "school",
    title: "Education & Science (Giáo dục & khoa học)",
    items: [
      ["School (Trường học)", "/tieng-anh-my/tu-vung/truong-hoc/"],
      ["School Supplies (Dụng cụ học tập)", "/tieng-anh-my/tu-vung/dung-cu-hoc-tap/"],
      ["Science (Khoa học)", "/tieng-anh-my/tu-vung/khoa-hoc/"],
      ["Space (Vũ trụ)", "/tieng-anh-my/tu-vung/vu-tru/"]
    ]
  }
  // Giữ nguyên các nhóm còn lại từ bản trước
];

function ensureBasicsStyles() {
  if (document.getElementById("basics-module-style")) return;
  const style = document.createElement("style");
  style.id = "basics-module-style";
  style.textContent = `
    .lg-vocab-wrap { --bg:#fff; --card:#f8fafc; --text:#0f172a; --muted:#64748b; --border:#e2e8f0; --accent:#2563eb; font-family:system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--text); border:1px solid var(--border); border-radius:16px; padding:16px; }
    .lg-vocab-wrap[data-theme="dark"] { --bg:#0f172a; --card:#1e293b; --text:#f1f5f9; --muted:#94a3b8; --border:#334155; --accent:#60a5fa; }
    .lg-vocab-top { display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; margin-bottom:14px; }
    .lg-vocab-search { flex:1 1 220px; display:flex; align-items:center; gap:8px; background:var(--card); border:1px solid var(--border); border-radius:10px; padding:8px 12px; }
    .lg-vocab-search input { width:100%; border:0; outline:0; background:transparent; color:var(--text); font-size:14px; }
    .lg-vocab-actions { display:flex; gap:8px; align-items:center; }
    .lg-vocab-btn { border:1px solid var(--border); background:var(--card); color:var(--text); border-radius:10px; padding:8px 12px; font-size:13px; cursor:pointer; text-decoration:none; }
    .lg-vocab-groups { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:12px; }
    .lg-group { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:12px; }
    .lg-group h3 { margin:0 0 8px; font-size:14px; display:flex; align-items:center; gap:6px; }
    .lg-links { display:flex; flex-wrap:wrap; gap:6px; }
    .lg-link { font-size:12.5px; padding:5px 9px; border-radius:8px; background:var(--bg); border:1px solid var(--border); color:var(--text); text-decoration:none; }
    .lg-link:hover { border-color:var(--accent); color:var(--accent); }
    .lg-muted { color:var(--muted); font-size:12px; }
  `;
  document.head.appendChild(style);
}

export function mountBasicsModule(container, { theme = "light" } = {}) {
  if (!container) return;
  ensureBasicsStyles();

  container.innerHTML = `
    <section class="lg-vocab-wrap" data-theme="${theme}">
      <div class="lg-vocab-top">
        <div class="lg-vocab-search">
          <span class="material-symbols-outlined" aria-hidden="true">search</span>
          <input type="search" placeholder="Lọc chủ đề từ vựng..." />
          <span class="lg-muted" data-count></span>
        </div>
        <div class="lg-vocab-actions">
          <button type="button" class="lg-vocab-btn" data-theme-toggle>Đổi nền</button>
          <a class="lg-vocab-btn" href="https://www.languageguide.org/user/review.jsp?target=vi" target="_blank" rel="noopener noreferrer">Ôn tập</a>
        </div>
      </div>
      <div class="lg-vocab-groups" data-groups></div>
    </section>
  `;

  const wrap = container.querySelector(".lg-vocab-wrap");
  const groupsEl = container.querySelector("[data-groups]");
  const inputEl = container.querySelector("input");
  const countEl = container.querySelector("[data-count]");

  const render = (q = "") => {
    const key = q.trim().toLowerCase();
    let shown = 0;
    let total = 0;
    groupsEl.innerHTML = "";

    LG_DATA.forEach((group) => {
      const matched = group.items.filter(
        ([label]) => !key || group.title.toLowerCase().includes(key) || label.toLowerCase().includes(key)
      );
      total += group.items.length;
      if (!matched.length) return;
      shown += matched.length;

      const card = document.createElement("div");
      card.className = "lg-group";
      card.innerHTML = `<h3><span class="material-symbols-outlined" aria-hidden="true">${group.icon}</span>${group.title}</h3>`;

      const links = document.createElement("div");
      links.className = "lg-links";
      matched.forEach(([label, path]) => {
        const a = document.createElement("a");
        a.className = "lg-link";
        a.href = BASE + path;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = label;
        links.appendChild(a);
      });

      card.appendChild(links);
      groupsEl.appendChild(card);
    });

    countEl.textContent = `${shown}/${total} chủ đề`;
  };

  inputEl.addEventListener("input", (e) => render(e.target.value));
  container.querySelector("[data-theme-toggle]").addEventListener("click", () => {
    wrap.dataset.theme = wrap.dataset.theme === "dark" ? "light" : "dark";
  });

  render();
}
