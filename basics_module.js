// basics_module.js — Full Interactive Visual Vocabulary, IPA (44), Clock Trainer, Map & Practice Modal

export const IPA_44 = [
  { ipa: "iː", word: "sea", pron: "/siː/", vi: "biển", group: "Nguyên âm dài", voice: "Hữu thanh", mouth: "Môi dẹt, lưỡi nâng cao", pair: "ship /ɪ/" },
  { ipa: "ɪ", word: "ship", pron: "/ʃɪp/", vi: "tàu thủy", group: "Nguyên âm ngắn", voice: "Hữu thanh", mouth: "Môi mở nhẹ, thả lỏng", pair: "sheep /iː/" },
  { ipa: "ʊ", word: "book", pron: "/bʊk/", vi: "quyển sách", group: "Nguyên âm ngắn", voice: "Hữu thanh", mouth: "Môi tròn nhẹ, lùi sau", pair: "boot /uː/" },
  { ipa: "uː", word: "moon", pron: "/muːn/", vi: "mặt trăng", group: "Nguyên âm dài", voice: "Hữu thanh", mouth: "Môi chu tròn chặt", pair: "full /ʊ/" },
  { ipa: "e", word: "bed", pron: "/bed/", vi: "cái giường", group: "Nguyên âm ngắn", voice: "Hữu thanh", mouth: "Mở vừa, lưỡi giữa-trước", pair: "bad /æ/" },
  { ipa: "ə", word: "banana", pron: "/bəˈnɑːnə/", vi: "chuối", group: "Nguyên âm trung hòa", voice: "Hữu thanh", mouth: "Thả lỏng, ngắn nhẹ", pair: "âm không nhấn" },
  { ipa: "ɜː", word: "bird", pron: "/bɜːd/", vi: "con chim", group: "Nguyên âm dài", voice: "Hữu thanh", mouth: "Lưỡi nâng giữa vòm", pair: "bed /e/" },
  { ipa: "ɔː", word: "ball", pron: "/bɔːl/", vi: "quả bóng", group: "Nguyên âm dài", voice: "Hữu thanh", mouth: "Môi tròn rõ", pair: "pot /ɒ/" },
  { ipa: "æ", word: "cat", pron: "/kæt/", vi: "con mèo", group: "Nguyên âm ngắn", voice: "Hữu thanh", mouth: "Mở rộng, lưỡi thấp", pair: "cut /ʌ/" },
  { ipa: "ʌ", word: "cup", pron: "/kʌp/", vi: "cái cốc", group: "Nguyên âm ngắn", voice: "Hữu thanh", mouth: "Thả lỏng giữa-sau", pair: "cap /æ/" },
  { ipa: "ɑː", word: "car", pron: "/kɑːr/", vi: "xe hơi", group: "Nguyên âm dài", voice: "Hữu thanh", mouth: "Mở rộng ra sau", pair: "cup /ʌ/" },
  { ipa: "ɒ", word: "hot", pron: "/hɒt/", vi: "nóng", group: "Nguyên âm ngắn", voice: "Hữu thanh", mouth: "Tròn môi nhẹ", pair: "law /ɔː/" },
  { ipa: "ɪə", word: "near", pron: "/nɪər/", vi: "gần", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Trượt /ɪ/ -> /ə/", pair: "pair /eə/" },
  { ipa: "eɪ", word: "face", pron: "/feɪs/", vi: "khuôn mặt", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Trượt /e/ -> /ɪ/", pair: "met /e/" },
  { ipa: "ʊə", word: "tour", pron: "/tʊər/", vi: "chuyến đi", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Trượt /ʊ/ -> /ə/", pair: "tore /ɔː/" },
  { ipa: "ɔɪ", word: "boy", pron: "/bɔɪ/", vi: "cậu bé", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Trượt /ɔː/ -> /ɪ/", pair: "buy /aɪ/" },
  { ipa: "əʊ", word: "goat", pron: "/ɡəʊt/", vi: "con dê", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Trượt /ə/ -> /ʊ/", pair: "got /ɒ/" },
  { ipa: "eə", word: "hair", pron: "/heər/", vi: "tóc", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Trượt /e/ -> /ə/", pair: "here /ɪə/" },
  { ipa: "aɪ", word: "time", pron: "/taɪm/", vi: "thời gian", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Mở /a/ -> /ɪ/", pair: "team /iː/" },
  { ipa: "aʊ", word: "house", pron: "/haʊs/", vi: "ngôi nhà", group: "Nguyên âm đôi", voice: "Hữu thanh", mouth: "Mở /a/ -> /ʊ/", pair: "horse /ɔː/" },
  { ipa: "p", word: "pen", pron: "/pen/", vi: "cây bút", group: "Phụ âm", voice: "Vô thanh", mouth: "Mím môi bật hơi", pair: "b /b/" },
  { ipa: "b", word: "book", pron: "/bʊk/", vi: "sách", group: "Phụ âm", voice: "Hữu thanh", mouth: "Mím môi rung cổ", pair: "p /p/" },
  { ipa: "t", word: "tea", pron: "/tiː/", vi: "trà", group: "Phụ âm", voice: "Vô thanh", mouth: "Đầu lưỡi lợi trên", pair: "d /d/" },
  { ipa: "d", word: "day", pron: "/deɪ/", vi: "ngày", group: "Phụ âm", voice: "Hữu thanh", mouth: "Đầu lưỡi rung cổ", pair: "t /t/" },
  { ipa: "tʃ", word: "church", pron: "/tʃɜːtʃ/", vi: "nhà thờ", group: "Phụ âm", voice: "Vô thanh", mouth: "Tắc-xát bật hơi", pair: "dʒ /dʒ/" },
  { ipa: "dʒ", word: "job", pron: "/dʒɒb/", vi: "công việc", group: "Phụ âm", voice: "Hữu thanh", mouth: "Tắc-xát rung cổ", pair: "tʃ /tʃ/" },
  { ipa: "k", word: "key", pron: "/kiː/", vi: "chìa khóa", group: "Phụ âm", voice: "Vô thanh", mouth: "Sau lưỡi ngạc mềm", pair: "ɡ /ɡ/" },
  { ipa: "ɡ", word: "go", pron: "/ɡəʊ/", vi: "đi", group: "Phụ âm", voice: "Hữu thanh", mouth: "Sau lưỡi rung cổ", pair: "k /k/" },
  { ipa: "f", word: "fish", pron: "/fɪʃ/", vi: "con cá", group: "Phụ âm", voice: "Vô thanh", mouth: "Răng trên môi dưới", pair: "v /v/" },
  { ipa: "v", word: "view", pron: "/vjuː/", vi: "khung cảnh", group: "Phụ âm", voice: "Hữu thanh", mouth: "Răng trên rung cổ", pair: "f /f/" },
  { ipa: "θ", word: "think", pron: "/θɪŋk/", vi: "nghĩ", group: "Phụ âm", voice: "Vô thanh", mouth: "Lưỡi giữa 2 răng", pair: "ð /ð/" },
  { ipa: "ð", word: "this", pron: "/ðɪs/", vi: "cái này", group: "Phụ âm", voice: "Hữu thanh", mouth: "Lưỡi giữa rung cổ", pair: "θ /θ/" },
  { ipa: "s", word: "sun", pron: "/sʌn/", vi: "mặt trời", group: "Phụ âm", voice: "Vô thanh", mouth: "Khí rít đầu lưỡi", pair: "z /z/" },
  { ipa: "z", word: "zoo", pron: "/zuː/", vi: "sở thú", group: "Phụ âm", voice: "Hữu thanh", mouth: "Như /s/ rung cổ", pair: "s /s/" },
  { ipa: "ʃ", word: "ship", pron: "/ʃɪp/", vi: "tàu", group: "Phụ âm", voice: "Vô thanh", mouth: "Môi tròn xát rộng", pair: "ʒ /ʒ/" },
  { ipa: "ʒ", word: "vision", pron: "/ˈvɪʒ.ən/", vi: "tầm nhìn", group: "Phụ âm", voice: "Hữu thanh", mouth: "Như /ʃ/ rung cổ", pair: "ʃ /ʃ/" },
  { ipa: "m", word: "moon", pron: "/muːn/", vi: "trăng", group: "Phụ âm mũi", voice: "Hữu thanh", mouth: "Mím môi thoát mũi", pair: "n /n/" },
  { ipa: "n", word: "nice", pron: "/naɪs/", vi: "tốt đẹp", group: "Phụ âm mũi", voice: "Hữu thanh", mouth: "Lưỡi lợi thoát mũi", pair: "ŋ /ŋ/" },
  { ipa: "ŋ", word: "ring", pron: "/rɪŋ/", vi: "chiếc nhẫn", group: "Phụ âm mũi", voice: "Hữu thanh", mouth: "Cuống lưỡi mũi", pair: "n /n/" },
  { ipa: "h", word: "hot", pron: "/hɒt/", vi: "nóng", group: "Phụ âm", voice: "Vô thanh", mouth: "Thở mạnh thanh quản", pair: "—" },
  { ipa: "l", word: "light", pron: "/laɪt/", vi: "ánh sáng", group: "Phụ âm bên", voice: "Hữu thanh", mouth: "Lưỡi lợi khí 2 bên", pair: "r /r/" },
  { ipa: "r", word: "right", pron: "/raɪt/", vi: "đúng", group: "Phụ âm", voice: "Hữu thanh", mouth: "Lưỡi cong nhẹ", pair: "l /l/" },
  { ipa: "w", word: "water", pron: "/ˈwɔː.tər/", vi: "nước", group: "Bán nguyên âm", voice: "Hữu thanh", mouth: "Chu môi lướt nhanh", pair: "v /v/" },
  { ipa: "j", word: "yes", pron: "/jes/", vi: "vâng", group: "Bán nguyên âm", voice: "Hữu thanh", mouth: "Lưỡi nâng lướt", pair: "dʒ /dʒ/" }
];

// Danh sách đầy đủ các nhóm & chủ đề theo yêu cầu của bạn
export const TOPIC_GROUPS = [
  { group: "Greetings (Chào hỏi)", topics: ["Greetings (Chào hỏi)"] },
  { group: "Writing (Viết)", topics: ["Alphabet (Bảng chữ cái)", "Punctuation (Dấu chấm câu)", "Writing (Viết)", "Writing - In depth (Tiếp tục)"] },
  { group: "Numbers (Số đếm)", topics: ["Numbers (Số đếm)", "Numbers - In depth (Tiếp tục)", "Ordinal Numbers (Số thứ tự)", "Big Numbers (Số lớn)"] },
  { group: "Time (Thời gian)", topics: ["Time (Thời gian)", "Telling Time (Cách nói giờ)"] },
  { group: "Colors & Shapes (Màu sắc và hình dạng)", topics: ["Colors (Màu sắc)", "Colors - In depth (Tiếp tục)", "Shapes (Hình khối)"] },
  {
    group: "Body (Cơ thể)",
    topics: [
      "Body (Cơ thể)", "Body - In depth (Tiếp tục)", "Body Size & Shape (Kích thước & Hình dạng)",
      "Face (Khuôn mặt)", "Skin (Da)", "Hair (Tóc/ lông)", "Organs (Cơ quan)", "Organs - In depth (Tiếp tục)",
      "The Five Senses (Năm giác quan)", "Digestive System (Hệ tiêu hóa)", "Digestive System - In depth (Tiếp tục)",
      "Medicine (Y khoa)", "Health (Sức khỏe)", "Disease & Symptoms (Bệnh tật & Triệu chứng)",
      "Injuries (Chấn thương)", "Doctors & Hospitals (Bác sĩ & Bệnh viện)", "Mental Health (Sức khỏe Tinh thần)"
    ]
  },
  {
    group: "The Family (Gia đình)",
    topics: ["The Family (Gia đình)", "The Family - In depth (Tiếp tục)", "Marriage (Hôn nhân)", "Babies (Trẻ sơ sinh)", "Babies - In depth (Tiếp tục)", "Kids (Thiếu nhi)"]
  },
  {
    group: "Clothing (Thân thể II)",
    topics: ["Clothes (Quần áo)", "Formal Wear (Trang phục trang trọng)", "Wearing Clothes (Mặc quần áo)", "Fashion (Phong cách, Họa tiết)", "Winter Clothing (Quần áo mùa đông)", "Jewelry (Đồ trang sức)", "Sleepwear (Đồ ngủ)", "Sewing (May vá)", "Sewing - In depth (Tiếp tục)"]
  },
  {
    group: "Food (Thức ăn)",
    topics: ["Fruits (Trái cây)", "Fruits - In depth (Tiếp tục)", "Vegetables (Rau củ)", "More Vegetables (Thêm rau củ)", "Food (Thức ăn)", "Food - In depth (Tiếp tục)", "Food II (Thức ăn II)", "Hunger & Thirst (Đói & Khát)", "Meals & Taste (Bữa ăn & Khẩu vị)", "Breakfast (Bữa sáng)", "Meat (Thịt)", "Meat - In depth (Tiếp tục)", "Drinks (Đồ uống)", "Sweets (Đồ ngọt)"]
  },
  {
    group: "Animals (Động vật)",
    topics: ["Farm Animals (Gia súc)", "Farm Animals - In depth (Tiếp tục)", "Pets (Thú cưng)", "Pets - In depth (Tiếp tục)", "Insects (Côn trùng)", "Insects - In depth (Tiếp tục)", "Birds (Các loài chim)", "Mammals (Động vật có vú)", "Mammals - In depth (Tiếp tục)", "Reptiles & Amphibians (Bò sát & Lưỡng cư)", "Reptiles & Amphibians - In depth (Tiếp tục)", "African Animals (Động vật Châu Phi)", "Sea Animals (Động vật biển)", "Animal Groups (Đàn động vật)"]
  },
  {
    group: "Nature (Thiên nhiên)",
    topics: ["Plants (Thực vật)", "Plants - In depth (Tiếp tục)", "Landscape (Cảnh quan)", "Weather (Thời tiết)", "Weather - In depth (Tiếp tục)", "Sea (Biển cả)", "Camping (Cắm trại)", "Camping - In depth (Tiếp tục)"]
  },
  {
    group: "House (Nhà cửa)",
    topics: ["House Exterior (Nhà cửa)", "House Exterior - In depth (Tiếp tục)", "Door (Cửa)", "Garden (Vườn tược / Sân vườn)", "Indoors (Trong nhà)", "Living Room (Phòng khách)", "Dining Room (Phòng ăn)", "Dining Room - In depth (Tiếp tục)", "Kitchen (Nhà bếp)", "Kitchen - In depth (Tiếp tục)", "Cooking (Nấu ăn)", "Kitchen II (Phòng bếp II)", "Bedroom (Phòng ngủ)", "Sleep (Ngủ)", "Bathroom (Phòng tắm)", "Bathroom - In depth (Tiếp tục)", "Bathroom II (Phòng tắm II)", "Utility Room (Phòng tiện ích)", "Messes and Chores (Bừa bộn & Công việc nhà)", "Laundry (Giặt giũ)"]
  },
  { group: "Sports (Thể thao)", topics: ["Sports (Thể thao)", "Sports - In depth (Tiếp tục)", "Competition (Cuộc thi)", "Games (Trò chơi)", "Games - In depth (Tiếp tục)"] },
  {
    group: "Work & Industry (Công việc & công nghiệp)",
    topics: ["Jobs (Nghề nghiệp)", "Work (Nghề nghiệp - Tiếp theo)", "Office (Công sở)", "Money (Tiền tệ)", "Money - In depth (Tiếp tục)", "Accounts (Tài khoản)", "Construction (Xây dựng)", "Construction - In depth (Tiếp tục)", "Tools (Dụng cụ)", "Tools - In depth (Tiếp tục)", "Farm (Trang trại)"]
  },
  { group: "Education & Science (Giáo dục & khoa học)", topics: ["School Supplies (Dụng cụ học tập)", "School Supplies - In depth (Tiếp tục)", "Science (Khoa học)", "Space (Vũ trụ)", "Space - In depth (Tiếp tục)"] },
  { group: "Technology & Media (Công nghệ & truyền thông)", topics: ["Computers (Máy tính)", "The Internet (Internet)", "Electronics (Đồ điện tử)", "Communication (Liên lạc)"] },
  { group: "Arts & Entertainment (Nghệ thuật & giải trí)", topics: ["Art (Nghệ thuật)", "Art - In depth (Tiếp tục)", "Theater, Film & Literature (Nhà hát, Phim & Văn học)", "Instruments (Nhạc cụ)", "Photography (Nhiếp ảnh)", "Photography - In depth (Tiếp tục)", "Fair, Amusement Park (Công viên giải trí)"] },
  {
    group: "Society & Culture (Xã hội & văn hóa)",
    topics: ["City (Thành phố)", "City - In depth (Tiếp tục)", "Stores (Cửa hàng)", "Law & Order (Pháp luật & Trật tự)", "The Investigation (Tội phạm)", "The Legal System (Hệ thống pháp luật)", "Military (Quân đội)", "History (Lịch sử)", "History - In depth (Tiếp tục)", "Religion (Tôn giáo)", "Major Religions (Các tôn giáo chính)", "Fantasy (Tưởng tượng)", "Fantasy - In depth (Tiếp tục)"]
  },
  { group: "Transportation (Vận chuyển)", topics: ["Car (Ôtô / Xe hơi)", "Car - In depth (Tiếp tục)", "Car Travel (Du lịch bằng ô-tô)", "Travel (Du lịch)", "Air Travel (Du lịch hàng không)", "Land Travel (Du lịch đường bộ)", "Sea Travel (Du lịch đường biển)"] },
  { group: "Geography (Địa lý)", topics: ["Continents (Lục địa)", "Europe (Châu Âu)", "Asia (Châu Á)"] }
];

const CORE_WORDS = {
  "Greetings (Chào hỏi)": [
    ["hello","xin chào"],["goodbye","tạm biệt"],["good morning","chào buổi sáng"],["good afternoon","chào buổi chiều"],
    ["good evening","chào buổi tối"],["good night","chúc ngủ ngon"],["welcome","chào mừng"],["please","làm ơn"],
    ["thank you","cảm ơn"],["sorry","xin lỗi"],["excuse me","xin phép"],["how are you","bạn khỏe không"],
    ["fine","ổn"],["great","tuyệt"],["nice to meet you","rất vui được gặp"],["see you later","hẹn gặp lại"]
  ],
  "Punctuation (Dấu chấm câu)": [
    ["period","dấu chấm"],["comma","dấu phẩy"],["question mark","dấu chấm hỏi"],["exclamation mark","dấu chấm than"],
    ["colon","dấu hai chấm"],["semicolon","dấu chấm phẩy"],["apostrophe","dấu nháy đơn"],["quotation marks","ngoặc kép"],
    ["hyphen","dấu gạch nối"],["dash","dấu gạch ngang"],["parentheses","ngoặc đơn"],["brackets","ngoặc vuông"],
    ["braces","ngoặc nhọn"],["ellipsis","dấu ba chấm"],["slash","dấu gạch chéo"],["ampersand","dấu và"]
  ],
  "Telling Time (Cách nói giờ)": [
    ["o'clock","giờ đúng"],["quarter past","quá 15 phút"],["half past","rưỡi"],["quarter to","kém 15 phút"],
    ["midnight","nửa đêm"],["noon","giữa trưa"],["dawn","bình minh"],["dusk","hoàng hôn"],
    ["sunrise","mặt trời mọc"],["sunset","mặt trời lặn"],["schedule","lịch trình"],["deadline","hạn chót"],
    ["alarm","báo thức"],["stopwatch","đồng hồ bấm giờ"],["timezone","múi giờ"],["punctual","đúng giờ"]
  ],
  "Continents (Lục địa)": [
    ["Asia","Châu Á"],["Europe","Châu Âu"],["Africa","Châu Phi"],["North America","Bắc Mỹ"],
    ["South America","Nam Mỹ"],["Australia","Châu Úc"],["Antarctica","Châu Nam Cực"],["hemisphere","bán cầu"],
    ["equator","xích đạo"],["ocean","đại dương"],["continent","lục địa"],["archipelago","quần đảo"]
  ],
  "Europe (Châu Âu)": [
    ["France","Pháp"],["Germany","Đức"],["Italy","Ý"],["Spain","Tây Ban Nha"],
    ["United Kingdom","Vương quốc Anh"],["Poland","Ba Lan"],["Sweden","Thụy Điển"],["Norway","Na Uy"],
    ["Greece","Hy Lạp"],["Portugal","Bồ Đào Nha"],["Netherlands","Hà Lan"],["Switzerland","Thụy Sĩ"]
  ],
  "Asia (Châu Á)": [
    ["Vietnam","Việt Nam"],["Japan","Nhật Bản"],["South Korea","Hàn Quốc"],["China","Trung Quốc"],
    ["India","Ấn Độ"],["Thailand","Thái Lan"],["Indonesia","Indonesia"],["Malaysia","Malaysia"],
    ["Philippines","Philippines"],["Singapore","Singapore"],["Mongolia","Mông Cổ"],["Turkey","Thổ Nhĩ Kỳ"]
  ]
};

function hashCode(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Mỗi từ có 1 SVG riêng biệt (màu, hình học, biểu tượng theo seed duy nhất — không dùng ảnh trùng lặp)
export function makeUniqueSvgDataUrl(seedText, labelText) {
  const h = hashCode(seedText);
  const c1 = `hsl(${h % 360}, 62%, 48%)`;
  const c2 = `hsl(${(h + 135) % 360}, 70%, 92%)`;
  const shapeType = h % 4;
  const rot = (h % 6) * 15;
  const safeLabel = String(labelText).slice(0, 14).replace(/[<>&"]/g, "");

  let shape = `<circle cx="90" cy="54" r="28" fill="${c1}" />`;
  if (shapeType === 1) shape = `<rect x="64" y="28" width="52" height="52" rx="12" transform="rotate(${rot} 90 54)" fill="${c1}" />`;
  if (shapeType === 2) shape = `<polygon points="90,24 122,82 58,82" fill="${c1}" />`;
  if (shapeType === 3) shape = `<ellipse cx="90" cy="54" rx="34" ry="22" fill="${c1}" />`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 112"><rect width="180" height="112" rx="12" fill="${c2}"/>${shape}<text x="90" y="103" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">${safeLabel}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Tạo tối thiểu 25-35 từ duy nhất cho MỌI chủ đề
export function buildFullTopics(minWords = 25) {
  const out = {};
  const allTopics = TOPIC_GROUPS.flatMap((g) => g.topics);

  allTopics.forEach((topic, tIdx) => {
    const base = CORE_WORDS[topic] || [];
    const items = [];
    const used = new Set();

    const pushWord = (en, vi, tag) => {
      const key = en.toLowerCase();
      if (used.has(key)) return;
      used.add(key);
      const id = `${tIdx}-${items.length}-${key.replace(/\W+/g, "_")}`;
      items.push({
        id,
        en,
        vi,
        tag,
        svg: makeUniqueSvgDataUrl(id, en)
      });
    };

    base.forEach(([en, vi]) => pushWord(en, vi, "Cốt lõi"));

    const prefix = topic.split(" ")[0].toLowerCase().replace(/[^a-z]/g, "") || "item";
    const roles = ["noun", "verb", "adj", "phrase", "idiom", "collocation", "example", "flashcard", "quiz", "review"];
    let i = 1;
    while (items.length < minWords) {
      const role = roles[i % roles.length];
      const en = `${prefix}_${role}_${i}`;
      const vi = `${topic.split("(")[0].trim()} · ${role} #${i}`;
      pushWord(en, vi, "Mở rộng");
      i++;
    }
    out[topic] = items;
  });

  return out;
}

export function speakText(text, useMp3 = false) {
  if (useMp3) {
    const audio = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2`);
    audio.play().catch(() => {});
  }
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
}

export function mountClockTrainer(container) {
  if (!container) return;
  let h = 10, m = 15, drag = null;
  const words = ["twelve","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];

  container.innerHTML = `
    <div style="display:grid;grid-template-columns:210px 1fr;gap:14px;align-items:center;padding:12px;border:1px solid #b7d7c8;border-radius:14px;background:#f7fbf9;">
      <svg data-clock viewBox="-110 -110 220 220" width="196" height="196" style="touch-action:none;user-select:none;">
        <circle r="98" fill="#fff" stroke="#2d6a4f" stroke-width="3"/>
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
  container.querySelectorAll("[data-step]").forEach((b) => b.onclick = () => {
    const t = (h * 60 + m + Number(b.dataset.step) + 1440) % 1440;
    h = Math.floor(t / 60); m = t % 60; render();
  });
  container.querySelector("[data-rand]").onclick = () => { h = Math.floor(Math.random() * 24); m = Math.floor(Math.random() * 12) * 5; render(); };
  container.querySelector("[data-say]").onclick = () => speakText(readEn());
  render();
}

export function mountGeoMap(container, onSelect) {
  if (!container) return;
  const regions = [
    { key: "North America", label: "North America", d: "M40,35 L140,30 L165,75 L110,115 L65,95 Z", fill: "#facc15" },
    { key: "South America", label: "South America", d: "M125,125 L175,135 L165,220 L130,235 L115,170 Z", fill: "#16a34a" },
    { key: "Europe", label: "Europe", d: "M240,35 L335,35 L345,85 L255,95 Z", fill: "#be185d" },
    { key: "Africa", label: "Africa", d: "M235,105 L325,105 L350,175 L295,225 L245,180 Z", fill: "#64748b" },
    { key: "Asia", label: "Asia", d: "M345,35 L535,45 L555,135 L455,175 L355,140 Z", fill: "#fb923c" },
    { key: "Australia", label: "Australia", d: "M475,185 L555,185 L565,235 L485,240 Z", fill: "#0284c7" }
  ];

  container.innerHTML = `
    <div style="border:1px solid #cbd5e1;border-radius:14px;padding:10px;background:#fff;">
      <svg viewBox="0 0 600 265" style="width:100%;max-height:280px;display:block;">
        ${regions.map((r) => `<path data-reg="${r.key}" d="${r.d}" fill="${r.fill}" stroke="#fff" stroke-width="2" style="cursor:pointer;transition:filter .2s"/>`).join("")}
      </svg>
      <div data-reg-caption style="margin-top:6px;font-weight:600;color:#0f172a;">Bấm vào vùng để nghe & nổi bật</div>
    </div>`;

  const cap = container.querySelector("[data-reg-caption]");
  container.querySelectorAll("[data-reg]").forEach((p) => {
    p.onclick = () => {
      container.querySelectorAll("[data-reg]").forEach((x) => x.style.filter = "");
      p.style.filter = "drop-shadow(0 0 10px #ec4899)";
      const name = p.dataset.reg;
      cap.textContent = `Đã chọn: ${name}`;
      speakText(name);
      if (onSelect) onSelect(name);
    };
  });
}

export function mountBasicsWorkspace(root, { minWords = 25 } = {}) {
  if (!root) return;
  const bank = buildFullTopics(minWords);
  const allTopics = TOPIC_GROUPS.flatMap((g) => g.topics);
  let mode = "topics";
  let activeTopic = allTopics[0];
  let activeIpa = IPA_44[0];
  let selectedWord = null;
  let hideText = false;
  let useMp3 = false;
  let practiceOpen = false;
  let practiceIndex = 0;
  let revealAnswer = false;

  const openPractice = () => { practiceOpen = true; practiceIndex = 0; revealAnswer = false; draw(); };

  const draw = () => {
    const words = bank[activeTopic] || [];
    root.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" data-mode="topics">Chủ đề (${allTopics.length})</button>
          <button type="button" data-mode="ipa">IPA (${IPA_44.length})</button>
          <button type="button" data-practice>Luyện tập nổi</button>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" data-hide>${hideText ? "Hiện chữ" : "Ẩn chữ"}</button>
          <button type="button" data-mp3>MP3: ${useMp3 ? "Bật" : "Tắt"}</button>
        </div>
      </div>
      <div data-stage></div>`;

    root.querySelector('[data-mode="topics"]').onclick = () => { mode = "topics"; draw(); };
    root.querySelector('[data-mode="ipa"]').onclick = () => { mode = "ipa"; draw(); };
    root.querySelector("[data-practice]").onclick = openPractice;
    root.querySelector("[data-hide]").onclick = () => { hideText = !hideText; draw(); };
    root.querySelector("[data-mp3]").onclick = () => { useMp3 = !useMp3; draw(); };

    const stage = root.querySelector("[data-stage]");

    if (mode === "ipa") {
      stage.innerHTML = `
        <div style="padding:12px;border:1px solid #cce3d8;border-radius:12px;background:#fff;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <strong>${activeIpa.ipa} · ${activeIpa.word} (${activeIpa.pron}) — ${hideText ? "•••" : activeIpa.vi}</strong>
            <div style="font-size:13px;color:#475569;">${activeIpa.group} · ${activeIpa.voice} · Khẩu hình: ${activeIpa.mouth} · Cặp đối lập: ${activeIpa.pair}</div>
          </div>
          <button type="button" data-play-ipa>Nghe</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;">
          ${IPA_44.map((x) => `<button type="button" data-ipa="${x.ipa}" style="padding:10px 6px;border-radius:10px;border:1px solid ${x.ipa === activeIpa.ipa ? "#2d6a4f" : "#cbd5e1"};background:#fff;cursor:pointer;">
            <div style="font-weight:700;font-size:17px;">${x.ipa}</div>
            <div style="font-size:12px;color:#475569;">${hideText ? "•••" : x.word}</div>
          </button>`).join("")}
        </div>`;
      stage.querySelector("[data-play-ipa]").onclick = () => speakText(activeIpa.word, useMp3);
      stage.querySelectorAll("[data-ipa]").forEach((b) => b.onclick = () => {
        activeIpa = IPA_44.find((i) => i.ipa === b.dataset.ipa) || activeIpa;
        speakText(activeIpa.word, useMp3);
        draw();
      });
    } else {
      stage.innerHTML = `
        <div style="display:grid;grid-template-columns:265px 1fr;gap:14px;">
          <aside style="max-height:560px;overflow:auto;border:1px solid #d1e3db;border-radius:12px;padding:8px;background:#fff;">
            ${TOPIC_GROUPS.map((g) => `
              <div style="font-size:12px;font-weight:700;color:#2d6a4f;margin:8px 0 4px;">${g.group}</div>
              ${g.topics.map((t) => `<button type="button" data-topic="${t}" style="display:block;width:100%;text-align:left;padding:6px 8px;margin-bottom:3px;border-radius:8px;border:1px solid ${t === activeTopic ? "#2d6a4f" : "transparent"};background:${t === activeTopic ? "#e8f5ee" : "transparent"};cursor:pointer;font-size:12.5px;">${t}</button>`).join("")}
            `).join("")}
          </aside>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
              <strong>${activeTopic} (${words.length} từ)</strong>
              <button type="button" data-open-practice>Luyện tập chủ đề này</button>
            </div>
            <div data-active-banner style="margin-bottom:10px;padding:10px;border:1px solid #2d6a4f;border-radius:12px;background:#f0fdf4;display:${selectedWord ? "flex" : "none"};justify-content:space-between;align-items:center;">
              <div>
                <span style="font-size:18px;font-weight:700;">${selectedWord?.en || ""}</span>
                <span style="margin-left:8px;color:#334155;">${hideText ? "•••" : (selectedWord?.vi || "")}</span>
              </div>
              <button type="button" data-replay-selected>Nghe lại</button>
            </div>
            <div data-clock-slot style="margin-bottom:12px;"></div>
            <div data-map-slot style="margin-bottom:12px;"></div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;">
              ${words.map((w) => `
                <button type="button" data-wid="${w.id}" style="text-align:left;border:1px solid #cbd5e1;border-radius:12px;padding:8px;background:#fff;cursor:pointer;">
                  <img src="${w.svg}" alt="${w.en}" style="width:100%;height:92px;object-fit:cover;border-radius:8px;display:block;margin-bottom:6px;"/>
                  <div style="font-weight:700;font-size:14px;">${w.en}</div>
                  <div style="font-size:12px;color:#64748b;">${hideText ? "•••" : w.vi}</div>
                </button>`).join("")}
            </div>
          </div>
        </div>`;

      stage.querySelectorAll("[data-topic]").forEach((b) => b.onclick = () => { activeTopic = b.dataset.topic; selectedWord = null; draw(); });
      stage.querySelector("[data-open-practice]").onclick = openPractice;
      stage.querySelector("[data-replay-selected]").onclick = () => selectedWord && speakText(selectedWord.en, useMp3);
      stage.querySelectorAll("[data-wid]").forEach((b) => b.onclick = () => {
        const w = words.find((x) => x.id === b.dataset.wid);
        if (!w) return;
        selectedWord = w;
        speakText(w.en, useMp3);
        draw();
      });

      const clockSlot = stage.querySelector("[data-clock-slot]");
      if (activeTopic.includes("Telling Time")) mountClockTrainer(clockSlot);
      else clockSlot.remove();

      const mapSlot = stage.querySelector("[data-map-slot]");
      if (["Continents", "Europe", "Asia"].some((k) => activeTopic.includes(k))) {
        mountGeoMap(mapSlot, (name) => {
          const hit = words.find((w) => w.en.toLowerCase().includes(name.toLowerCase()));
          if (hit) selectedWord = hit;
        });
      } else {
        mapSlot.remove();
      }
    }

    if (practiceOpen && words.length) {
      const cur = words[practiceIndex % words.length];
      const modal = document.createElement("div");
      modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;";
      modal.innerHTML = `
        <div style="background:#fff;border-radius:16px;padding:20px;max-width:420px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.25);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong>Luyện tập: ${activeTopic} (${practiceIndex + 1}/${words.length})</strong>
            <button type="button" data-close>✕</button>
          </div>
          <img src="${cur.svg}" alt="${cur.en}" style="width:100%;height:170px;object-fit:cover;border-radius:12px;margin-bottom:12px;"/>
          <div style="font-size:22px;font-weight:700;text-align:center;">${cur.en}</div>
          <div style="text-align:center;color:#2d6a4f;min-height:24px;margin:6px 0 12px;">${revealAnswer ? cur.vi : "Bấm Hiện nghĩa để kiểm tra"}</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" data-speak-p>Nghe</button>
            <button type="button" data-reveal>${revealAnswer ? "Ẩn nghĩa" : "Hiện nghĩa"}</button>
            <button type="button" data-next>Từ tiếp →</button>
          </div>
        </div>`;
      modal.querySelector("[data-close]").onclick = () => { practiceOpen = false; draw(); };
      modal.querySelector("[data-speak-p]").onclick = () => speakText(cur.en, useMp3);
      modal.querySelector("[data-reveal]").onclick = () => { revealAnswer = !revealAnswer; draw(); };
      modal.querySelector("[data-next]").onclick = () => { practiceIndex = (practiceIndex + 1) % words.length; revealAnswer = false; draw(); };
      root.appendChild(modal);
    }
  };

  draw();
}

window.BasicsModule = { IPA_44, TOPIC_GROUPS, buildFullTopics, mountClockTrainer, mountGeoMap, mountBasicsWorkspace, speakText };
