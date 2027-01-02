(() => {
  'use strict';

  const VOCAB_KEY = 'lichhoc-vocab-v1';
  const BASIC_KEY = 'lichhoc-basics-v1';
  const AUDIO_BASE = 'audio/ipa/'; // Tùy chọn: đặt file <key>.mp3 nếu muốn nghe ghi âm thật

  const AZ_CARDS = [
    ['A','/eɪ/','chữ A (apple)','🍎'],['B','/biː/','chữ B (ball)','⚽'],['C','/siː/','chữ C (cat)','🐱'],
    ['D','/diː/','chữ D (dog)','🐶'],['E','/iː/','chữ E (egg)','🥚'],['F','/ef/','chữ F (fish)','🐟'],
    ['G','/dʒiː/','chữ G (goat)','🐐'],['H','/eɪtʃ/','chữ H (house)','🏠'],['I','/aɪ/','chữ I (ice)','🧊'],
    ['J','/dʒeɪ/','chữ J (jam)','🫙'],['K','/keɪ/','chữ K (kite)','🪁'],['L','/el/','chữ L (lion)','🦁'],
    ['M','/em/','chữ M (moon)','🌙'],['N','/en/','chữ N (nest)','🪺'],['O','/əʊ/','chữ O (owl)','🦉'],
    ['P','/piː/','chữ P (pen)','🖊️'],['Q','/kjuː/','chữ Q (queen)','👑'],['R','/ɑːr/','chữ R (rain)','🌧️'],
    ['S','/es/','chữ S (sun)','☀️'],['T','/tiː/','chữ T (tree)','🌳'],['U','/juː/','chữ U (umbrella)','☂️'],
    ['V','/viː/','chữ V (violin)','🎻'],['W','/ˈdʌb.əl.juː/','chữ W (whale)','🐋'],['X','/eks/','chữ X (xylophone)','🎼'],
    ['Y','/waɪ/','chữ Y (yacht)','⛵'],['Z','/ziː/','chữ Z (zebra)','🦓']
  ];

  const NUM_CARDS = [
    ['zero','/ˈzɪə.rəʊ/','0','0️⃣'],['one','/wʌn/','1','1️⃣'],['two','/tuː/','2','2️⃣'],['three','/θriː/','3','3️⃣'],
    ['four','/fɔːr/','4','4️⃣'],['five','/faɪv/','5','5️⃣'],['six','/sɪks/','6','6️⃣'],['seven','/ˈsev.ən/','7','7️⃣'],
    ['eight','/eɪt/','8','8️⃣'],['nine','/naɪn/','9','9️⃣'],['ten','/ten/','10','🔟'],['eleven','/ɪˈlev.ən/','11','11'],
    ['twelve','/twelv/','12','12'],['thirteen','/ˌθɜːˈtiːn/','13','13'],['fifteen','/ˌfɪfˈtiːn/','15','15'],['twenty','/ˈtwen.ti/','20','20'],
    ['thirty','/ˈθɜː.ti/','30','30'],['forty','/ˈfɔː.ti/','40','40'],['fifty','/ˈfɪf.ti/','50','50'],['eighty','/ˈeɪ.ti/','80','80'],
    ['hundred','/ˈhʌn.drəd/','100','💯'],['thousand','/ˈθaʊ.zənd/','1,000','1K'],['million','/ˈmɪl.jən/','1,000,000','1M'],['billion','/ˈbɪl.jən/','1,000,000,000','1B']
  ];

  const CLOCK_CARDS = [
    ['clock','/klɒk/','đồng hồ treo tường','🕰️'],['watch','/wɒtʃ/','đồng hồ đeo tay','⌚'],['alarm clock','/əˈlɑːm klɒk/','đồng hồ báo thức','⏰'],
    ['hour hand','/ˈaʊər hænd/','kim giờ','🕒'],['minute hand','/ˈmɪn.ɪt hænd/','kim phút','⏱️'],['second hand','/ˈsek.ənd hænd/','kim giây','⏳'],
    ['o\'clock','/əˈklɒk/','giờ đúng','🕐'],['half past','/hɑːf pɑːst/','rưỡi (30 phút)','🌗'],['quarter past','/ˈkwɔː.tər pɑːst/','hơn 15 phút',' Quarters'],
    ['quarter to','/ˈkwɔː.tər tuː/','kém 15 phút','◀️'],['a.m.','/ˌeɪˈem/','sáng (00:00–11:59)','🌅'],['p.m.','/ˌpiːˈem/','chiều/tối (12:00–23:59)','🌃']
  ];

  const IPA_ITEMS = [
    { key:'i_long', sym:'iː', group:'mono', title:'Âm i dài', kind:'Nguyên âm đơn', example:'sea', ipa:'/siː/', meaning:'biển', pair:'ship vs sheep',
      mouth:'Môi bè sang ngang nhẹ như cười.', tongue:'Lưỡi nâng cao nhất, đẩy ra trước.', breath:'Ngân dài hơn /ɪ/, giữ nguyên khẩu hình.',
      theory:'Xuất hiện ở các chữ viết ee, ea, ie, e... (see, leaf, piece). Không đọc thành "i" ngắn như tiếng Việt.',
      confuse:'/ɪ/ (it, sit, bin)', tip:'Cười nhẹ khi đọc "sheep", thả lỏng khi đọc "ship".',
      words:[['sea','biển','/siː/'],['green','xanh lá','/ɡriːn/'],['sheep','cừu','/ʃiːp/'],['tree','cây','/triː/']] },
    { key:'i_short', sym:'ɪ', group:'mono', title:'Âm i ngắn', kind:'Nguyên âm đơn', example:'ship', ipa:'/ʃɪp/', meaning:'tàu thủy', pair:'bit vs beat',
      mouth:'Môi thả lỏng, mở hẹp.', tongue:'Hạ nhẹ và lùi hơn /iː/.', breath:'Ngắn, dứt khoát.',
      theory:'Thường gặp ở chữ i trong âm tiết đóng (sit, milk, gift) hoặc tiền tố un-/in-.',
      confuse:'/iː/ (seat, bean)', tip:'Đọc gọn như "ư-i" lướt nhanh.',
      words:[['sit','ngồi','/sɪt/'],['milk','sữa','/mɪlk/'],['fish','cá','/fɪʃ/'],['city','thành phố','/ˈsɪt.i/']] },
    { key:'u_short', sym:'ʊ', group:'mono', title:'Âm u ngắn', kind:'Nguyên âm đơn', example:'book', ipa:'/bʊk/', meaning:'quyển sách', pair:'pull vs pool',
      mouth:'Môi hơi tròn, không chu mạnh.', tongue:'Kéo nhẹ về phía sau.', breath:'Ngắn, nhẹ.',
      theory:'Hay gặp ở oo (book, cook, foot), u (put, sugar), oul (could, would).',
      confuse:'/uː/ (food, boot)', tip:'Nhớ "good, look, book" đều ngắn.',
      words:[['good','tốt','/ɡʊd/'],['foot','bàn chân','/fʊt/'],['cook','nấu','/kʊk/'],['sugar','đường','/ˈʃʊɡ.ər/']] },
    { key:'u_long', sym:'uː', group:'mono', title:'Âm u dài', kind:'Nguyên âm đơn', example:'moon', ipa:'/muːn/', meaning:'mặt trăng', pair:'fool vs full',
      mouth:'Tròn môi và chu nhẹ.', tongue:'Nâng cao về phía sau.', breath:'Kéo dài, đều hơi.',
      theory:'Thường gặp ở oo (moon, zoo), ue (blue), ew (new), ui (fruit).',
      confuse:'/ʊ/ (pull, wood)', tip:'Giữ tròn môi ổn định đến hết âm.',
      words:[['blue','xanh','/bluː/'],['food','thức ăn','/fuːd/'],['school','trường','/skuːl/'],['shoe','giày','/ʃuː/']] },
    { key:'e_short', sym:'e', group:'mono', title:'Âm e ngắn', kind:'Nguyên âm đơn', example:'bed', ipa:'/bed/', meaning:'giường', pair:'pen vs pan',
      mouth:'Mở vừa, hơi bè.', tongue:'Giữa-trước khoang miệng.', breath:'Ngắn, rõ.',
      theory:'Thường là e (pen, ten, red) hoặc ea (head, bread, weather).',
      confuse:'/æ/ (bad, man)', tip:'Miệng mở nhỏ hơn /æ/.',
      words:[['pen','bút','/pen/'],['red','đỏ','/red/'],['ten','10','/ten/'],['head','đầu','/hed/']] },
    { key:'schwa', sym:'ə', group:'mono', title:'Âm ơ ngắn (Schwa)', kind:'Nguyên âm đơn', example:'banana', ipa:'/bəˈnɑː.nə/', meaning:'chuối', pair:'ago vs go',
      mouth:'Thả lỏng hoàn toàn.', tongue:'Trung tâm khoang miệng.', breath:'Rất nhẹ, không trọng âm.',
      theory:'Âm phổ biến nhất tiếng Anh; mọi nguyên âm không nhấn trọng âm đều có thể biến thành /ə/.',
      confuse:'/ɜː/ (bird, burn)', tip:'Lướt cực nhanh, không kéo dài.',
      words:[['about','về','/əˈbaʊt/'],['sofa','ghế','/ˈsəʊ.fə/'],['teacher','giáo viên','/ˈtiː.tʃər/'],['panda','gấu','/ˈpæn.də/']] },
    { key:'er_long', sym:'ɜː', group:'mono', title:'Âm ơ dài', kind:'Nguyên âm đơn', example:'bird', ipa:'/bɜːd/', meaning:'con chim', pair:'burn vs bun',
      mouth:'Mở vừa, hơi tròn nhẹ.', tongue:'Cuộn nhẹ giữa lưỡi.', breath:'Kéo dài, có trọng âm.',
      theory:'Gặp ở ir, ur, er, or khi được nhấn trọng âm (bird, nurse, learn, work).',
      confuse:'/ə/ (ago, sister)', tip:'Nhấn mạnh và giữ hơi dài hơn schwa.',
      words:[['burn','cháy','/bɜːn/'],['learn','học','/lɜːn/'],['work','làm','/wɜːk/'],['nurse','y tá','/nɜːs/']] },
    { key:'o_long', sym:'ɔː', group:'mono', title:'Âm o dài', kind:'Nguyên âm đơn', example:'ball', ipa:'/bɔːl/', meaning:'quả bóng', pair:'law vs low',
      mouth:'Tròn môi rõ.', tongue:'Hạ thấp, lùi sau.', breath:'Kéo dài.',
      theory:'Thường ở aw, au, al, oor (saw, autumn, talk, door).',
      confuse:'/ɒ/ (box, hot)', tip:'Tròn môi sâu hơn "o" thường.',
      words:[['door','cửa','/dɔːr/'],['talk','nói','/tɔːk/'],['water','nước','/ˈwɔː.tər/'],['four','4','/fɔːr/']] },
    { key:'ae', sym:'æ', group:'mono', title:'Âm a bẹt', kind:'Nguyên âm đơn', example:'cat', ipa:'/kæt/', meaning:'con mèo', pair:'man vs men',
      mouth:'Mở miệng rộng, kéo nhẹ ngang.', tongue:'Hạ thấp phần trước lưỡi.', breath:'Rõ, vang.',
      theory:'Thường là chữ a trong âm tiết đóng có trọng âm (cat, map, hand, apple).',
      confuse:'/e/ (bed, set)', tip:'Miệng mở như "a" nhưng hơi kéo ngang sang "e".',
      words:[['map','bản đồ','/mæp/'],['hand','tay','/hænd/'],['apple','táo','/ˈæp.əl/'],['bag','túi','/bæɡ/']] },
    { key:'wedge', sym:'ʌ', group:'mono', title:'Âm á ngắn', kind:'Nguyên âm đơn', example:'cup', ipa:'/kʌp/', meaning:'cái cốc', pair:'cut vs cat',
      mouth:'Thả lỏng, mở vừa.', tongue:'Hạ thấp, lùi sau.', breath:'Ngắn, gọn.',
      theory:'Thường gặp ở u (sun, bus, cup) hoặc o (come, love, money).',
      confuse:'/æ/ (cap, bag)', tip:'Không chu môi như /ʊ/ và không bè như /æ/.',
      words:[['sun','mặt trời','/sʌn/'],['bus','xe buýt','/bʌs/'],['come','đến','/kʌm/'],['luck','may','/lʌk/']] },
    { key:'a_long', sym:'ɑː', group:'mono', title:'Âm a dài', kind:'Nguyên âm đơn', example:'car', ipa:'/kɑːr/', meaning:'xe hơi', pair:'far vs fur',
      mouth:'Mở rộng theo chiều dọc.', tongue:'Hạ thấp, lùi sâu.', breath:'Kéo dài.',
      theory:'Phổ biến ở Anh-Anh với ar, a + f/s/th (car, star, park, bath).',
      confuse:'/ʌ/ (cut, run)', tip:'Mở dọc sâu, ít bè ngang.',
      words:[['star','sao','/stɑːr/'],['park','công viên','/pɑːk/'],['arm','tay','/ɑːm/'],['heart','tim','/hɑːt/']] },
    { key:'o_short', sym:'ɒ', group:'mono', title:'Âm o ngắn', kind:'Nguyên âm đơn', example:'hot', ipa:'/hɒt/', meaning:'nóng', pair:'cot vs caught',
      mouth:'Tròn nhẹ, mở vừa.', tongue:'Thấp và lùi sau.', breath:'Ngắn, dứt.',
      theory:'Thường là o trong âm tiết đóng (dog, box, clock, stop).',
      confuse:'/ɔː/ (law, call)', tip:'Ngắt gọn, không kéo dài.',
      words:[['dog','chó','/dɒɡ/'],['box','hộp','/bɒks/'],['clock','đồng hồ','/klɒk/'],['stop','dừng','/stɒp/']] },
    { key:'eɪ', sym:'eɪ', group:'dip', title:'Nguyên âm đôi /eɪ/', kind:'Nguyên âm đôi', example:'face', ipa:'/feɪs/', meaning:'mặt', pair:'late vs let',
      mouth:'Mở vừa rồi khép nhẹ.', tongue:'Trượt từ /e/ lên /ɪ/.', breath:'2 pha mượt.',
      theory:'Gặp ở a_e, ai, ay (name, rain, day).',
      confuse:'/e/ (met)', tip:'Bắt đầu rõ rồi lướt nhẹ lên /ɪ/.',
      words:[['day','ngày','/deɪ/'],['name','tên','/neɪm/'],['rain','mưa','/reɪn/']] },
    { key:'aɪ', sym:'aɪ', group:'dip', title:'Nguyên âm đôi /aɪ/', kind:'Nguyên âm đôi', example:'time', ipa:'/taɪm/', meaning:'thời gian', pair:'light vs late',
      mouth:'Mở rộng rồi khép nhẹ.', tongue:'Trượt từ /a/ lên /ɪ/.', breath:'Rõ 2 pha.',
      theory:'Gặp ở i_e, igh, y (time, night, sky).',
      confuse:'/eɪ/', tip:'Giống "ai" nhưng kết thúc gọn.',
      words:[['sky','bầu trời','/skaɪ/'],['light','ánh sáng','/laɪt/'],['my','của tôi','/maɪ/']] },
    { key:'ɔɪ', sym:'ɔɪ', group:'dip', title:'Nguyên âm đôi /ɔɪ/', kind:'Nguyên âm đôi', example:'boy', ipa:'/bɔɪ/', meaning:'bé trai', pair:'coin vs cone',
      mouth:'Tròn môi rồi bè nhẹ.', tongue:'Trượt từ /ɔ/ sang /ɪ/.', breath:'Rõ.',
      theory:'Gặp ở oi, oy (coin, toy, voice).',
      confuse:'/aɪ/', tip:'Đầu tròn rõ, đuôi bè nhẹ.',
      words:[['coin','đồng xu','/kɔɪn/'],['toy','đồ chơi','/tɔɪ/'],['voice','giọng','/vɔɪs/']] },
    { key:'əʊ', sym:'əʊ', group:'dip', title:'Nguyên âm đôi /əʊ/', kind:'Nguyên âm đôi', example:'goat', ipa:'/ɡəʊt/', meaning:'dê', pair:'go vs got',
      mouth:'Thả lỏng rồi chu tròn.', tongue:'Trượt từ /ə/ sang /ʊ/.', breath:'Mượt.',
      theory:'Gặp ở o, o_e, oa, ow (go, home, boat, snow).',
      confuse:'/ɔː/', tip:'Tránh đọc thành "ô" cứng một nhịp.',
      words:[['home','nhà','/həʊm/'],['go','đi','/ɡəʊ/'],['snow','tuyết','/snəʊ/']] },
    { key:'aʊ', sym:'aʊ', group:'dip', title:'Nguyên âm đôi /aʊ/', kind:'Nguyên âm đôi', example:'house', ipa:'/haʊs/', meaning:'nhà', pair:'loud vs load',
      mouth:'Mở rộng rồi chu tròn.', tongue:'Trượt từ /a/ sang /ʊ/.', breath:'Rõ.',
      theory:'Gặp ở ou, ow (house, mouth, town, cow).',
      confuse:'/əʊ/', tip:'Mở miệng lớn ở đầu âm.',
      words:[['mouth','miệng','/maʊθ/'],['cloud','mây','/klaʊd/'],['town','thị trấn','/taʊn/']] },
    { key:'ɪə', sym:'ɪə', group:'dip', title:'Nguyên âm đôi /ɪə/', kind:'Nguyên âm đôi', example:'near', ipa:'/nɪər/', meaning:'gần', pair:'beer vs bear',
      mouth:'Từ hơi bè sang thả lỏng.', tongue:'Trượt từ /ɪ/ sang /ə/.', breath:'Mượt.',
      theory:'Gặp ở ear, eer, ere (ear, hear, deer).',
      confuse:'/eə/ (hair)', tip:'Lướt nhẹ vào âm /ə/.',
      words:[['ear','tai','/ɪər/'],['hear','nghe','/hɪər/'],['idea','ý tưởng','/aɪˈdɪə/']] },
    { key:'eə', sym:'eə', group:'dip', title:'Nguyên âm đôi /eə/', kind:'Nguyên âm đôi', example:'hair', ipa:'/heər/', meaning:'tóc', pair:'pair vs pier',
      mouth:'Mở vừa rồi thả lỏng.', tongue:'Trượt từ /e/ sang /ə/.', breath:'Nhẹ.',
      theory:'Gặp ở air, are, ear (chair, care, bear).',
      confuse:'/ɪə/', tip:'Đầu mở rộng hơn /ɪə/.',
      words:[['chair','ghế','/tʃeər/'],['care','chăm','/keər/'],['bear','gấu','/beər/']] },
    { key:'ʊə', sym:'ʊə', group:'dip', title:'Nguyên âm đôi /ʊə/', kind:'Nguyên âm đôi', example:'tour', ipa:'/tʊər/', meaning:'chuyến đi', pair:'tour vs tore',
      mouth:'Tròn môi rồi thả lỏng.', tongue:'Trượt từ /ʊ/ sang /ə/.', breath:'Nhẹ.',
      theory:'Gặp ở oor, our, ure (tour, pure, jury).',
      confuse:'/ɔː/', tip:'Ở giao tiếp nhanh nhiều người rút gọn gần /ɔː/.',
      words:[['pure','thuần','/pjʊər/'],['sure','chắc','/ʃʊər/'],['tourist','khách','/ˈtʊə.rɪst/']] },
    { key:'p', sym:'p', group:'cons', title:'Phụ âm /p/', kind:'Vô thanh', example:'pen', ipa:'/pen/', meaning:'bút', pair:'pat vs bat',
      mouth:'Mím chặt 2 môi.', tongue:'Trung lập.', breath:'Bật hơi mạnh.',
      theory:'Đầu từ có trọng âm thì bật hơi rõ; cuối từ thường nén nhẹ không nổ to.',
      confuse:'/b/', tip:'Giấy trước miệng rung/bay mạnh.',
      words:[['map','bản đồ','/mæp/'],['apple','táo','/ˈæp.əl/']] },
    { key:'b', sym:'b', group:'cons', title:'Phụ âm /b/', kind:'Hữu thanh', example:'book', ipa:'/bʊk/', meaning:'sách', pair:'bat vs pat',
      mouth:'Mím môi, bật nhẹ.', tongue:'Trung lập.', breath:'Rung dây thanh.',
      theory:'Ít luồng gió hơn /p/, cổ có độ rung.',
      confuse:'/p/', tip:'Không thổi hơi mạnh.',
      words:[['ball','bóng','/bɔːl/'],['baby','em bé','/ˈbeɪ.bi/']] },
    { key:'t', sym:'t', group:'cons', title:'Phụ âm /t/', kind:'Vô thanh', example:'tea', ipa:'/tiː/', meaning:'trà', pair:'tie vs die',
      mouth:'Mở nhẹ.', tongue:'Đầu lưỡi chạm nướu trên.', breath:'Bật hơi.',
      theory:'Ở Anh-Mỹ giữa 2 nguyên âm (water, better) thường đọc nhẹ như flap /ɾ/.',
      confuse:'/d/', tip:'Đầu lưỡi đặt gọn sau răng trên.',
      words:[['time','thời gian','/taɪm/'],['cat','mèo','/kæt/']] },
    { key:'d', sym:'d', group:'cons', title:'Phụ âm /d/', kind:'Hữu thanh', example:'day', ipa:'/deɪ/', meaning:'ngày', pair:'die vs tie',
      mouth:'Mở nhẹ.', tongue:'Đầu lưỡi chạm nướu trên.', breath:'Rung cổ.',
      theory:'Cuối từ (bed, good) giữ rõ độ hữu thanh.',
      confuse:'/t/', tip:'Rung nhẹ ở cổ.',
      words:[['dog','chó','/dɒɡ/'],['door','cửa','/dɔːr/']] },
    { key:'ch', sym:'tʃ', group:'cons', title:'Phụ âm /tʃ/', kind:'Vô thanh', example:'church', ipa:'/tʃɜːtʃ/', meaning:'nhà thờ', pair:'cheap vs jeep',
      mouth:'Hơi chu môi.', tongue:'Chạm vòm rồi bật.', breath:'Mạnh.',
      theory:'Thường là ch hoặc tch (chair, match).',
      confuse:'/dʒ/', tip:'Không rung cổ.',
      words:[['chair','ghế','/tʃeər/'],['teacher','giáo viên','/ˈtiː.tʃər/']] },
    { key:'jh', sym:'dʒ', group:'cons', title:'Phụ âm /dʒ/', kind:'Hữu thanh', example:'job', ipa:'/dʒɒb/', meaning:'công việc', pair:'jeep vs cheap',
      mouth:'Hơi chu môi.', tongue:'Chạm vòm rồi bật.', breath:'Rung cổ.',
      theory:'Gặp ở j, g trước e/i/y, dge (job, giant, bridge).',
      confuse:'/tʃ/', tip:'Rung dây thanh rõ.',
      words:[['juice','nước ép','/dʒuːs/'],['age','tuổi','/eɪdʒ/']] },
    { key:'k', sym:'k', group:'cons', title:'Phụ âm /k/', kind:'Vô thanh', example:'key', ipa:'/kiː/', meaning:'chìa khóa', pair:'coat vs goat',
      mouth:'Mở.', tongue:'Cuống lưỡi chạm ngạc mềm.', breath:'Bật hơi.',
      theory:'Gặp ở k, c, ck, q (cat, cake, duck).',
      confuse:'/ɡ/', tip:'Có luồng bật hơi.',
      words:[['cat','mèo','/kæt/'],['cake','bánh','/keɪk/']] },
    { key:'g', sym:'ɡ', group:'cons', title:'Phụ âm /ɡ/', kind:'Hữu thanh', example:'go', ipa:'/ɡəʊ/', meaning:'đi', pair:'goat vs coat',
      mouth:'Mở.', tongue:'Cuống lưỡi chạm ngạc mềm.', breath:'Rung cổ.',
      theory:'Luôn giữ độ rung cổ.',
      confuse:'/k/', tip:'Giống "g" có rung cổ.',
      words:[['get','nhận','/ɡet/'],['game','trò chơi','/ɡeɪm/']] },
    { key:'f', sym:'f', group:'cons', title:'Phụ âm /f/', kind:'Vô thanh', example:'fish', ipa:'/fɪʃ/', meaning:'cá', pair:'fan vs van',
      mouth:'Răng trên chạm môi dưới.', tongue:'Thư giãn.', breath:'Ma sát gió.',
      theory:'Gặp ở f, ff, ph, gh (fish, phone, laugh).',
      confuse:'/v/', tip:'Không rung cổ.',
      words:[['food','thức ăn','/fuːd/'],['coffee','cà phê','/ˈkɒf.i/']] },
    { key:'v', sym:'v', group:'cons', title:'Phụ âm /v/', kind:'Hữu thanh', example:'view', ipa:'/vjuː/', meaning:'tầm nhìn', pair:'van vs fan',
      mouth:'Răng trên chạm môi dưới.', tongue:'Thư giãn.', breath:'Rung môi dưới.',
      theory:'Nhớ rung môi dưới rõ để không nhầm với /w/.',
      confuse:'/f/, /w/', tip:'Có răng chạm môi dưới.',
      words:[['van','xe tải','/væn/'],['voice','giọng','/vɔɪs/']] },
    { key:'th_voiceless', sym:'θ', group:'cons', title:'Phụ âm /θ/', kind:'Vô thanh', example:'think', ipa:'/θɪŋk/', meaning:'nghĩ', pair:'sink vs think',
      mouth:'Đầu lưỡi kẹp nhẹ 2 hàm răng.', tongue:'Thò ~2mm.', breath:'Thổi gió nhẹ.',
      theory:'Thường ở danh từ/động từ/tính từ (think, three, math, bath).',
      confuse:'/s/, /t/', tip:'Không rung cổ.',
      words:[['three','3','/θriː/'],['math','toán','/mæθ/']] },
    { key:'th_voiced', sym:'ð', group:'cons', title:'Phụ âm /ð/', kind:'Hữu thanh', example:'this', ipa:'/ðɪs/', meaning:'này', pair:'they vs day',
      mouth:'Đầu lưỡi kẹp nhẹ 2 hàm răng.', tongue:'Thò ~2mm.', breath:'Rung cổ.',
      theory:'Thường ở đại từ/mạo từ/trạng từ (this, that, the, mother).',
      confuse:'/z/, /d/', tip:'Rung nhẹ ở đầu lưỡi.',
      words:[['that','kia','/ðæt/'],['mother','mẹ','/ˈmʌð.ər/']] },
    { key:'s', sym:'s', group:'cons', title:'Phụ âm /s/', kind:'Vô thanh', example:'sun', ipa:'/sʌn/', meaning:'mặt trời', pair:'sip vs zip',
      mouth:'Răng khép hờ.', tongue:'Gần nướu, không chạm.', breath:'Xì mảnh.',
      theory:'Không chu môi.',
      confuse:'/ʃ/, /z/', tip:'Xì mảnh, gọn.',
      words:[['star','sao','/stɑːr/'],['bus','xe buýt','/bʌs/']] },
    { key:'z', sym:'z', group:'cons', title:'Phụ âm /z/', kind:'Hữu thanh', example:'zoo', ipa:'/zuː/', meaning:'sở thú', pair:'zip vs sip',
      mouth:'Răng khép hờ.', tongue:'Gần nướu.', breath:'Rung như ong.',
      theory:'Xuất hiện nhiều ở số nhiều sau phụ âm hữu thanh (dogs, pens).',
      confuse:'/s/', tip:'Rung dây thanh.',
      words:[['zero','0','/ˈzɪə.rəʊ/'],['zone','vùng','/zəʊn/']] },
    { key:'sh', sym:'ʃ', group:'cons', title:'Phụ âm /ʃ/', kind:'Vô thanh', example:'ship', ipa:'/ʃɪp/', meaning:'tàu thủy', pair:'she vs see',
      mouth:'Chu môi nhẹ.', tongue:'Lùi sau /s/.', breath:'Xì rộng.',
      theory:'Gặp ở sh, ti, ci (shoe, nation, special).',
      confuse:'/s/', tip:'Giống ra hiệu "suỵt".',
      words:[['shoe','giày','/ʃuː/'],['shop','cửa hàng','/ʃɒp/']] },
    { key:'zh', sym:'ʒ', group:'cons', title:'Phụ âm /ʒ/', kind:'Hữu thanh', example:'vision', ipa:'/ˈvɪʒ.ən/', meaning:'tầm nhìn', pair:'measure',
      mouth:'Chu môi nhẹ.', tongue:'Lùi sau /z/.', breath:'Rung cổ.',
      theory:'Ít đứng đầu từ; hay gặp ở -sion, -sure (vision, pleasure).',
      confuse:'/ʃ/', tip:'Giống /ʃ/ nhưng rung cổ.',
      words:[['pleasure','niềm vui','/ˈpleʒ.ər/'],['measure','đo','/ˈmeʒ.ər/']] },
    { key:'m', sym:'m', group:'cons', title:'Phụ âm /m/', kind:'Hữu thanh', example:'moon', ipa:'/muːn/', meaning:'trăng', pair:'sum vs sun',
      mouth:'Khép môi.', tongue:'Thư giãn.', breath:'Thoát mũi.',
      theory:'Âm mũi môi.',
      confuse:'/n/', tip:'Khép kín môi.',
      words:[['map','bản đồ','/mæp/'],['money','tiền','/ˈmʌn.i/']] },
    { key:'n', sym:'n', group:'cons', title:'Phụ âm /n/', kind:'Hữu thanh', example:'nice', ipa:'/naɪs/', meaning:'đẹp', pair:'sun vs sung',
      mouth:'Mở nhẹ.', tongue:'Chạm nướu trên.', breath:'Thoát mũi.',
      theory:'Âm mũi đầu lưỡi.',
      confuse:'/ŋ/', tip:'Đầu lưỡi chạm nướu.',
      words:[['name','tên','/neɪm/'],['night','đêm','/naɪt/']] },
    { key:'ng', sym:'ŋ', group:'cons', title:'Phụ âm /ŋ/', kind:'Hữu thanh', example:'ring', ipa:'/rɪŋ/', meaning:'nhẫn', pair:'sing vs sin',
      mouth:'Mở.', tongue:'Cuống lưỡi chạm ngạc mềm.', breath:'Thoát mũi.',
      theory:'Không đứng đầu từ tiếng Anh; hay gặp ở -ing, -nk.',
      confuse:'/n/', tip:'Không bật âm /ɡ/ tách rời ở cuối từ chuẩn.',
      words:[['song','bài hát','/sɒŋ/'],['king','vua','/kɪŋ/']] },
    { key:'h', sym:'h', group:'cons', title:'Phụ âm /h/', kind:'Vô thanh', example:'hot', ipa:'/hɒt/', meaning:'nóng', pair:'hat vs at',
      mouth:'Mở theo âm sau.', tongue:'Thư giãn.', breath:'Thở hắt.',
      theory:'Bị câm trong một số từ (hour, honest, honor).',
      confuse:'/', tip:'Thở hắt nhẹ, không cọ rát cổ.',
      words:[['house','nhà','/haʊs/'],['happy','vui','/ˈhæp.i/']] },
    { key:'l', sym:'l', group:'cons', title:'Phụ âm /l/', kind:'Hữu thanh', example:'light', ipa:'/laɪt/', meaning:'ánh sáng', pair:'light vs right',
      mouth:'Mở nhẹ.', tongue:'Đầu lưỡi chạm nướu.', breath:'Luồng hơi 2 bên.',
      theory:'Cuối từ (ball, feel) có "dark l" hơi trầm.',
      confuse:'/r/', tip:'Đầu lưỡi có chạm.',
      words:[['leaf','lá','/liːf/'],['lake','hồ','/leɪk/']] },
    { key:'r', sym:'r', group:'cons', title:'Phụ âm /r/', kind:'Hữu thanh', example:'right', ipa:'/raɪt/', meaning:'đúng', pair:'right vs light',
      mouth:'Chu nhẹ môi.', tongue:'Cuộn, không chạm nướu.', breath:'Rung cổ.',
      theory:'Không rung đầu lưỡi như tiếng Việt.',
      confuse:'/l/', tip:'Giữ lưỡi lơ lửng, không chạm.',
      words:[['rain','mưa','/reɪn/'],['river','sông','/ˈrɪv.ər/']] },
    { key:'w', sym:'w', group:'cons', title:'Phụ âm /w/', kind:'Hữu thanh', example:'water', ipa:'/ˈwɔː.tər/', meaning:'nước', pair:'west vs vest',
      mouth:'Chu tròn rồi mở.', tongue:'Nâng sau lưỡi.', breath:'Rung cổ.',
      theory:'Bị câm trước r (write, wrong).',
      confuse:'/v/', tip:'Không chạm răng vào môi.',
      words:[['wind','gió','/wɪnd/'],['wet','ướt','/wet/']] },
    { key:'j', sym:'j', group:'cons', title:'Phụ âm /j/', kind:'Hữu thanh', example:'yes', ipa:'/jes/', meaning:'vâng', pair:'yet vs jet',
      mouth:'Bè nhẹ.', tongue:'Nâng giữa lưỡi.', breath:'Rung cổ.',
      theory:'Gặp ở y hoặc u (yes, year, university).',
      confuse:'/dʒ/', tip:'Lướt nhẹ, không bật mạnh.',
      words:[['year','năm','/jɪər/'],['yellow','vàng','/ˈjel.əʊ/']] }
  ];

  const SECTIONS = [
    { id:'pron', num:1, title:'Phát âm', sub:'Bảng chữ cái A–Z & Phiên âm IPA', items:[
      { id:'alpha', badge:'Aa', label:'Bảng chữ cái (26)', type:'vocab',
        theory:'Tiếng Anh có 26 chữ cái nhưng 44 âm. Chú ý tên chữ cái thường khác âm đầu của từ (H đọc /eɪtʃ/, W đọc /ˈdʌb.əl.juː/, Q đọc /kjuː/). Khi đánh vần số điện thoại/mã, có thể gặp "double" (ví dụ 55 = double five).',
        rules:['A, E, I, O, U là 5 nguyên âm chữ cái; Y đôi khi là bán nguyên âm.','Khi đánh vần tên, luôn tách rõ từng âm tiết để tránh nhầm B/P/D/V.'],
        cards:AZ_CARDS },
      { id:'ipa', badge:'/ə/', label:'Phiên âm IPA (44)', type:'ipa' }
    ]},
    { id:'numbers', num:2, title:'Đếm số', sub:'0 → 1B, số thứ tự & đọc số lớn', items:[
      { id:'cardinal', badge:'123', label:'Số đếm (24 mốc)', type:'vocab',
        theory:'Phân biệt nhóm -teen (13–19, trọng âm cuối /ˌtiːn/) và nhóm -ty (20–90, trọng âm đầu). Ở Anh-Anh thường chèn "and" trước hàng chục/đơn vị của trăm (one hundred and twenty).',
        rules:['Số hàng nghìn/triệu không thêm "s" khi đi sau số cụ thể (two thousand, three million).','Dùng dấu phẩy tách nhóm 3 chữ số (1,000), dấu chấm cho thập phân (3.5).'],
        cards:NUM_CARDS },
      { id:'ordinal', badge:'1st', label:'Số thứ tự', type:'vocab',
        theory:'Dùng cho ngày tháng, tầng lầu, thứ hạng và phân số. 3 mốc bất quy tắc đầu tiên: 1st (first), 2nd (second), 3rd (third).',
        rules:['Đa số thêm -th; chú ý 5th (fifth), 8th (eighth), 9th (ninth), 12th (twelfth).','Số hàng chục kết thúc bằng -y đổi thành -ieth (twentieth, thirtieth).'],
        cards:[['first','/fɜːst/','thứ 1','🥇'],['second','/ˈsek.ənd/','thứ 2','🥈'],['third','/θɜːd/','thứ 3','🥉'],['fifth','/fɪfθ/','thứ 5','5️⃣'],['eighth','/eɪtθ/','thứ 8','8️⃣'],['ninth','/naɪnθ/','thứ 9','9️⃣'],['twelfth','/twelfθ/','thứ 12','12'],['twentieth','/ˈtwen.ti.əθ/','thứ 20','20']] }
    ]},
    { id:'time', num:3, title:'Thời gian', sub:'Đồng hồ xoay kim, từ vựng & cách nói giờ', items:[
      { id:'clockLab', badge:'🕒', label:'Đồng hồ xoay kim', type:'clock' },
      { id:'clockVocab', badge:'⌚', label:'Từ vựng đồng hồ', type:'vocab',
        theory:'Đọc giờ theo 2 cách: (1) Đọc thẳng giờ + phút (3:20 = three twenty); (2) Dùng past (hơn, phút 1–30) và to (kém, phút 31–59).',
        rules:['15 phút = a quarter; 30 phút = half.','Dùng "at" trước giờ cụ thể (at 7:00), "in" cho buổi (in the morning), "on" cho ngày/thứ.'],
        cards:CLOCK_CARDS }
    ]},
    { id:'phrases', num:4, title:'Câu sáo dỡ', sub:'Giao tiếp & cấu trúc câu nền tảng', items:[
      { id:'wh', badge:'WH?', label:'Câu hỏi WH', type:'vocab',
        theory:'Công thức: Từ để hỏi (What/Where/When/Why/How) + trợ động từ (do/does/did/is/are) + S + V. Với câu hỏi có từ để hỏi, ngữ điệu thường hạ dần về cuối.',
        rules:['Who hỏi người, What hỏi vật/sự việc, Where hỏi nơi chốn, When hỏi thời gian, Why hỏi lý do, How hỏi cách thức/mức độ.','Không dùng "do/does" khi từ để hỏi chính là chủ ngữ (Who called you?).'],
        cards:[['What is this?','/wɒt ɪz ðɪs/','Đây là gì?','❓'],['Where are you going?','/weər ɑː juː ˈɡəʊ.ɪŋ/','Bạn đi đâu?','🧭'],['When does class start?','/wen dʌz klɑːs stɑːt/','Giờ học bắt đầu khi nào?','🗓️'],['Why are you late?','/waɪ ɑː juː leɪt/','Sao bạn trễ?','😅'],['How do you say this?','/haʊ duː juː seɪ ðɪs/','Từ này đọc sao?','🗣️'],['How much is it?','/haʊ mʌtʃ ɪz ɪt/','Giá bao nhiêu?','🏷️']] }
    ]},
    { id:'life', num:5, title:'Đời sống', sub:'Tiền tệ, hình khối & từ vựng minh họa', items:[
      { id:'money', badge:'$', label:'Tiền & Mua sắm', type:'vocab',
        theory:'Trong giao tiếp mua bán, "change" vừa là tiền thừa vừa là đổi tiền. "Receipt" là hóa đơn sau khi thanh toán, còn "bill" thường dùng ở nhà hàng.',
        rules:['Hỏi giá số ít: How much is this? — Số nhiều: How much are these?','Discount /ˈdɪs.kaʊnt/ = giảm giá; refund /ˈriː.fʌnd/ = hoàn tiền.'],
        cards:[['cash','/kæʃ/','tiền mặt','💵'],['coin','/kɔɪn/','tiền xu','🪙'],['receipt','/rɪˈsiːt/','hóa đơn','🧾'],['change','/tʃeɪndʒ/','tiền thừa','🔄'],['discount','/ˈdɪs.kaʊnt/','giảm giá','🏷️'],['price','/praɪs/','giá cả','💲']] }
    ]},
    { id:'math', num:6, title:'Toán', sub:'Phép tính, phân số & tỷ lệ', items:[
      { id:'ops', badge:'+−×÷', label:'Phép tính & Phân số', type:'vocab',
        theory:'Phép cộng dùng plus/and; trừ dùng minus; nhân dùng times/multiplied by; chia dùng divided by. Phân số đọc tử (số đếm) + mẫu (số thứ tự, thêm s nếu tử > 1).',
        rules:['1/2 = a half, 1/4 = a quarter, 3/4 = three quarters.','50% = fifty percent; 0.5 = zero point five.'],
        cards:[['addition','/əˈdɪʃ.ən/','phép cộng (+)','➕'],['subtraction','/səbˈtræk.ʃən/','phép trừ (−)','➖'],['multiplication','/ˌmʌl.tɪ.plɪˈkeɪ.ʃən/','phép nhân (×)','✖️'],['division','/dɪˈvɪʒ.ən/','phép chia (÷)','➗'],['fraction','/ˈfræk.ʃən/','phân số','½'],['percent','/pəˈsent/','phần trăm (%)','%'],['average','/ˈæv.ər.ɪdʒ/','trung bình','📊'],['equation','/ɪˈkweɪ.ʒən/','phương trình','📐']] }
    ]}
  ];

  const esc = (v) => String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

  function speakEn(text, rate = 0.95) {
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

  // Phát âm IPA: ưu tiên file ghi âm thật nếu có, nếu không thì đọc cặp tối thiểu/từ mẫu chuẩn (không giả tiếng đàn)
  function playIpaReal(item, onMsg) {
    const audio = new Audio(`${AUDIO_BASE}${item.key}.mp3`);
    let fallbackDone = false;
    const runFallback = () => {
      if (fallbackDone) return;
      fallbackDone = true;
      speakEn(`${item.example}. ${item.pair}`, 0.85);
      onMsg?.(`Không có file ${AUDIO_BASE}${item.key}.mp3 → đang đọc mẫu chuẩn "${item.example}" (${item.pair}).`);
    };
    audio.onerror = runFallback;
    audio.play().then(() => {
      onMsg?.(`Đang phát file ghi âm /${item.sym}/.`);
    }).catch(runFallback);
  }

  function svgBadge(icon, label) {
    const bg = '#fff7ed', stroke = '#f59e0b';
    return `<svg viewBox="0 0 120 76" width="100%" height="72" aria-hidden="true">
      <rect x="4" y="4" width="112" height="68" rx="14" fill="${bg}" stroke="${stroke}" stroke-width="2"/>
      <text x="60" y="42" text-anchor="middle" font-size="28">${esc(icon)}</text>
      <text x="60" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">${esc(label.slice(0,18))}</text>
    </svg>`;
  }

  function describeTimeEn(h, m) {
    const h12 = h % 12 || 12;
    const next12 = (h + 1) % 12 || 12;
    const nums = ['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven'];
    const period = h < 12 ? 'a.m.' : 'p.m.';
    if (m === 0) return `It's ${nums[h12]} o'clock ${period}`;
    if (m === 15) return `It's a quarter past ${nums[h12]}`;
    if (m === 30) return `It's half past ${nums[h12]}`;
    if (m === 45) return `It's a quarter to ${nums[next12]}`;
    if (m < 30) return `It's ${m} past ${nums[h12]}`;
    return `It's ${60 - m} to ${nums[next12]}`;
  }

  function loadProgress() { try { return JSON.parse(localStorage.getItem(BASIC_KEY) || '{}'); } catch { return {}; } }
  function saveProgress(p) { try { localStorage.setItem(BASIC_KEY, JSON.stringify(p)); } catch {} }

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
    if (document.getElementById('basicsHubCss')) return;
    const st = document.createElement('style');
    st.id = 'basicsHubCss';
    st.textContent = `
      .bh-wrap{display:flex;flex-direction:column;gap:16px}
      .bh-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:var(--card,#fff);border:1.5px solid var(--line,#e7decb);border-radius:20px;padding:12px 16px}
      .bh-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(260px,0.9fr);gap:18px;align-items:start}
      @media (max-width:860px){.bh-grid{grid-template-columns:1fr}}
      .bh-path{display:flex;flex-direction:column;gap:16px;background:#fcfaf4;border:1.5px solid #e7decb;border-radius:24px;padding:18px}
      .bh-sec-hdr{display:flex;align-items:center;gap:10px;background:#f59e0b;color:#fff;font-weight:900;padding:10px 16px;border-radius:16px}
      .bh-sec-hdr.muted{background:#fff;color:#374151;border:1.5px solid #e5e7eb}
      .bh-nodes{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;padding:10px 0}
      .bh-node{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:none;cursor:pointer;width:110px}
      .bh-circle{width:64px;height:64px;border-radius:999px;background:#fff;border:3px solid #f59e0b;display:grid;place-items:center;font-weight:900;font-size:17px;color:#1f2937}
      .bh-node.done .bh-circle{background:#fef3c7;border-color:#16a34a}
      .bh-theory{background:#fffbeb;border:1.5px solid #fcd34d;border-radius:18px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;line-height:1.6}
      .bh-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:12px}
      .bh-card{background:#fff;border:1.5px solid #e7decb;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:6px;cursor:pointer;text-align:left}
      .bh-card:hover{border-color:#f59e0b;transform:translateY(-2px)}
      .bh-ipa-layout{display:grid;grid-template-columns:minmax(270px,1.05fr) minmax(280px,1fr);gap:16px}
      @media (max-width:860px){.bh-ipa-layout{grid-template-columns:1fr}}
      .bh-ipa-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
      .bh-ipa-tile{border:1.5px solid #e5e7eb;border-radius:14px;padding:9px 6px;text-align:center;cursor:pointer;background:#fff}
      .bh-ipa-tile.mono{background:#fdf2f4}.bh-ipa-tile.dip{background:#fef7e6}.bh-ipa-tile.cons{background:#eff6ff}
      .bh-ipa-tile.active{border-color:#ea580c;box-shadow:0 0 0 2px rgba(234,88,12,.25)}
      .bh-detail{background:#fff;border:1.5px solid #e7decb;border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:12px}
      .bh-mouth{background:#f7f3e8;border-radius:16px;padding:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center}
      .bh-clock-box{display:grid;grid-template-columns:minmax(260px,340px) minmax(0,1fr);gap:18px;align-items:center;background:#fff;border:1.5px solid #e7decb;border-radius:22px;padding:20px}
      @media (max-width:820px){.bh-clock-box{grid-template-columns:1fr}}
      .bh-toast{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;padding:8px 12px;border-radius:12px;font-weight:800;font-size:13px}
    `;
    document.head.appendChild(st);
  }

  let host=null, view='path', activeTopic=null, selectedIpa=IPA_ITEMS[0], toastMsg='';
  let clockHour=3, clockMin=15, autoSpeakClock=true;

  function renderPath(shell) {
    const prog = loadProgress();
    const top = document.createElement('div'); top.className='bh-top';
    top.innerHTML = `<b>📘 Căn bản · Lộ trình 6 chủ đề</b><span class="sub">Đã mở: <b>${Object.values(prog).filter(Boolean).length}</b> mục</span>`;
    const btns = document.createElement('div'); btns.className='mg-pills';
    const clkBtn = document.createElement('button'); clkBtn.type='button'; clkBtn.className='mini primary'; clkBtn.textContent='🕒 Đồng hồ xoay kim';
    clkBtn.onclick = () => { view='clock'; render(); };
    const back = document.createElement('button'); back.type='button'; back.className='mini'; back.textContent='← Về Từ vựng';
    back.onclick = () => { if (typeof window.setVocabSubTab==='function') window.setVocabSubTab('hub'); else if (typeof goTo==='function') goTo('vocab'); };
    btns.append(clkBtn, back); top.appendChild(btns);

    const pathCol = document.createElement('div'); pathCol.className='bh-path';
    SECTIONS.forEach((sec, i) => {
      const hdr = document.createElement('div'); hdr.className='bh-sec-hdr'+(i>0?' muted':'');
      hdr.innerHTML = `<span>${sec.num}</span><span>${esc(sec.title)}</span><small style="margin-left:auto">${esc(sec.sub)}</small>`;
      pathCol.appendChild(hdr);
      const nodes = document.createElement('div'); nodes.className='bh-nodes';
      sec.items.forEach((it) => {
        const b = document.createElement('button'); b.type='button'; b.className='bh-node'+(prog[it.id]?' done':'');
        b.innerHTML = `<span class="bh-circle">${esc(it.badge)}</span><b>${esc(it.label)}</b>`;
        b.onclick = () => {
          prog[it.id]=true; saveProgress(prog);
          if (it.type==='ipa') view='ipa';
          else if (it.type==='clock') view='clock';
          else { activeTopic={section:sec.title,...it}; view='topic'; }
          render();
        };
        nodes.appendChild(b);
      });
      pathCol.appendChild(nodes);
    });
    shell.replaceChildren(top, pathCol);
  }

  function renderTopic(shell) {
    const t = activeTopic;
    if (!t) { view='path'; render(); return; }
    const top = document.createElement('div'); top.className='bh-top';
    top.innerHTML = `<b>📘 ${esc(t.section)} · ${esc(t.label)} (${t.cards.length} mục)</b>`;
    const btns = document.createElement('div'); btns.className='mg-pills';
    btns.innerHTML = `<button type="button" class="mini" id="bhImp">＋ Nạp vào bộ từ</button><button type="button" class="mini" id="bhBack">← Lộ trình</button>`;
    top.appendChild(btns);

    const theory = document.createElement('div'); theory.className='bh-theory';
    theory.innerHTML = `<b>📖 Lý thuyết chi tiết</b><div>${esc(t.theory||'')}</div><ul>${(t.rules||[]).map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`;

    const grid = document.createElement('div'); grid.className='bh-cards';
    grid.innerHTML = t.cards.map(([w,ipa,m,ico]) => `
      <button type="button" class="bh-card" data-say="${esc(w)}">
        ${svgBadge(ico, w)}
        <b>${esc(w)}</b>
        <span class="sub">${esc(ipa)} · ${esc(m)}</span>
      </button>`).join('');

    shell.replaceChildren(top, theory, grid);
    if (toastMsg) { const toast=document.createElement('div'); toast.className='bh-toast'; toast.textContent=toastMsg; shell.insertBefore(toast,theory); }
    btns.querySelector('#bhBack').onclick = () => { toastMsg=''; view='path'; render(); };
    btns.querySelector('#bhImp').onclick = () => {
      const n = importToVocabDeck(t.label, t.cards.map(([w,ipa,m])=>[w,ipa,m]));
      toastMsg = n ? `Đã nạp ${n} mục vào bộ từ.` : 'Đã có sẵn trong bộ từ.'; render();
    };
    grid.querySelectorAll('[data-say]').forEach((b) => { b.onclick = () => speakEn(b.dataset.say); });
  }

  function renderIpa(shell) {
    const cur = selectedIpa || IPA_ITEMS[0];
    const top = document.createElement('div'); top.className='bh-top';
    top.innerHTML = `<b>🎙️ Phiên âm IPA · ${IPA_ITEMS.length} âm</b>`;
    const btns = document.createElement('div'); btns.className='mg-pills';
    btns.innerHTML = `<button type="button" class="mini" id="bhImp">＋ Nạp từ mẫu</button><button type="button" class="mini" id="bhBack">← Lộ trình</button>`;
    top.appendChild(btns);

    const layout = document.createElement('div'); layout.className='bh-ipa-layout';
    const groups = [['mono','Nguyên âm đơn (12)'],['dip','Nguyên âm đôi (8)'],['cons','Phụ âm (24)']];
    const left = document.createElement('div'); left.style.cssText='display:flex;flex-direction:column;gap:12px';
    left.innerHTML = groups.map(([g,lbl]) => `
      <div class="bh-detail" style="padding:12px"><b>${lbl}</b><div class="bh-ipa-grid">
        ${IPA_ITEMS.filter(x=>x.group===g).map(x=>`
          <button type="button" class="bh-ipa-tile ${g} ${cur.sym===x.sym?'active':''}" data-sym="${esc(x.sym)}">
            <div style="font-size:18px;font-weight:900">${esc(x.sym)}</div><div class="sub">${esc(x.example)}</div>
          </button>`).join('')}
      </div></div>`).join('');

    const right = document.createElement('div'); right.className='bh-detail';
    right.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center">
        <div><h2 style="margin:0">${esc(cur.title)} (${esc(cur.sym)})</h2><div class="sub">${esc(cur.kind)} · Cặp đối chiếu: <b>${esc(cur.pair)}</b></div></div>
        <div class="mg-pills">
          <button type="button" class="primary" id="bhPlayReal">🔊 Nghe âm/mẫu</button>
          <button type="button" class="mini" id="bhPlayWord">🗣️ Đọc từ "${esc(cur.example)}"</button>
        </div>
      </div>
      <div class="bh-theory"><b>📖 Lý thuyết & chính tả</b><div>${esc(cur.theory)}</div></div>
      <div class="bh-mouth">
        <div><b>Môi</b><div class="sub">${esc(cur.mouth)}</div></div>
        <div><b>Lưỡi</b><div class="sub">${esc(cur.tongue)}</div></div>
        <div><b>Hơi</b><div class="sub">${esc(cur.breath)}</div></div>
      </div>
      <div class="mg-pills">${cur.words.map(([w,m,ipa])=>`<button type="button" class="mini" data-w="${esc(w)}">🔊 <b>${esc(w)}</b> <span class="sub">${esc(ipa)} · ${esc(m)}</span></button>`).join('')}</div>
      <div class="sub"><b>Dễ nhầm:</b> ${esc(cur.confuse)} · <b>Mẹo:</b> ${esc(cur.tip)}</div>
      ${toastMsg?`<div class="bh-toast">${esc(toastMsg)}</div>`:''}
    `;
    layout.append(left, right); shell.replaceChildren(top, layout);

    btns.querySelector('#bhBack').onclick = () => { toastMsg=''; view='path'; render(); };
    btns.querySelector('#bhImp').onclick = () => {
      const n = importToVocabDeck('IPA '+cur.sym, cur.words.map(([w,m,ipa])=>[w,ipa,m]));
      toastMsg = n ? `Đã nạp ${n} từ mẫu.` : 'Đã có sẵn.'; render();
    };
    left.querySelectorAll('[data-sym]').forEach((b) => {
      b.onclick = () => { selectedIpa=IPA_ITEMS.find(x=>x.sym===b.dataset.sym)||IPA_ITEMS[0]; playIpaReal(selectedIpa, m=>{toastMsg=m;}); render(); };
    });
    right.querySelector('#bhPlayReal').onclick = () => { playIpaReal(cur, m=>{toastMsg=m; render();}); };
    right.querySelector('#bhPlayWord').onclick = () => speakEn(cur.example, 0.9);
    right.querySelectorAll('[data-w]').forEach((b) => { b.onclick = () => speakEn(b.dataset.w); });
  }

  function renderClock(shell) {
    const phrase = describeTimeEn(clockHour, clockMin);
    const top = document.createElement('div'); top.className='bh-top';
    top.innerHTML = `<b>🕒 Đồng hồ xoay kim tương tác & tự đọc giờ</b>`;
    const back = document.createElement('button'); back.type='button'; back.className='mini'; back.textContent='← Lộ trình';
    back.onclick = () => { view='path'; render(); }; top.appendChild(back);

    const hDeg = (clockHour % 12) * 30 + clockMin * 0.5;
    const mDeg = clockMin * 6;
    const box = document.createElement('div'); box.className='bh-clock-box';
    box.innerHTML = `
      <svg id="bhDial" viewBox="-110 -110 220 220" width="100%" style="max-width:300px;cursor:grab;user-select:none;touch-action:none">
        <circle cx="0" cy="0" r="100" fill="#fffbeb" stroke="#4a3560" stroke-width="4"/>
        ${Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180,x=Math.sin(a)*78,y=-Math.cos(a)*78;return `<text x="${x}" y="${y+5}" text-anchor="middle" font-size="16" font-weight="800" fill="#4a3560">${i||12}</text>`;}).join('')}
        <line id="bhHandH" x1="0" y1="0" x2="0" y2="-52" stroke="#4a3560" stroke-width="7" stroke-linecap="round" transform="rotate(${hDeg})"/>
        <line id="bhHandM" x1="0" y1="0" x2="0" y2="-80" stroke="#ea580c" stroke-width="4.5" stroke-linecap="round" transform="rotate(${mDeg})"/>
        <circle cx="0" cy="0" r="6" fill="#4a3560"/>
      </svg>
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="font-size:34px;font-weight:900">${String(clockHour).padStart(2,'0')}:${String(clockMin).padStart(2,'0')}</div>
        <div style="font-size:18px;font-weight:800;color:#b45309">${esc(phrase)}</div>
        <div class="mg-pills">
          <button type="button" class="primary" id="bhSayTime">🔊 Đọc ngay</button>
          <button type="button" class="mini" id="bhAdd5">+5 phút</button>
          <button type="button" class="mini" id="bhAdd15">+15 phút</button>
          <button type="button" class="mini" id="bhAddH">+1 giờ</button>
          <button type="button" class="mini" id="bhAuto">${autoSpeakClock?'Tự đọc: Bật':'Tự đọc: Tắt'}</button>
        </div>
        <div class="sub">Kéo chuột/ngón tay xoay quanh mặt đồng hồ để đổi kim phút và tự phát âm.</div>
      </div>
    `;
    shell.replaceChildren(top, box);

    const applyTime = (h, m) => {
      clockHour = ((h % 24) + 24) % 24;
      clockMin = ((m % 60) + 60) % 60;
      if (autoSpeakClock) speakEn(describeTimeEn(clockHour, clockMin));
      render();
    };
    box.querySelector('#bhSayTime').onclick = () => speakEn(describeTimeEn(clockHour, clockMin));
    box.querySelector('#bhAdd5').onclick = () => applyTime(clockHour, clockMin + 5);
    box.querySelector('#bhAdd15').onclick = () => applyTime(clockHour, clockMin + 15);
    box.querySelector('#bhAddH').onclick = () => applyTime(clockHour + 1, clockMin);
    box.querySelector('#bhAuto').onclick = () => { autoSpeakClock = !autoSpeakClock; render(); };

    const dial = box.querySelector('#bhDial');
    let dragging = false;
    const setFromPointer = (ev) => {
      const r = dial.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let deg = Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI + 90;
      if (deg < 0) deg += 360;
      const newMin = Math.round(deg / 6) % 60;
      if (clockMin > 45 && newMin < 15) clockHour = (clockHour + 1) % 24;
      else if (clockMin < 15 && newMin > 45) clockHour = (clockHour + 23) % 24;
      clockMin = newMin;
      box.querySelector('#bhHandM').setAttribute('transform', `rotate(${clockMin * 6})`);
      box.querySelector('#bhHandH').setAttribute('transform', `rotate(${(clockHour % 12) * 30 + clockMin * 0.5})`);
    };
    dial.onpointerdown = (ev) => { dragging = true; dial.setPointerCapture(ev.pointerId); setFromPointer(ev); };
    dial.onpointermove = (ev) => { if (dragging) setFromPointer(ev); };
    dial.onpointerup = () => { if (!dragging) return; dragging = false; if (autoSpeakClock) speakEn(describeTimeEn(clockHour, clockMin)); render(); };
  }

  function render() {
    if (!host) return;
    ensureStyle();
    const shell = document.createElement('div'); shell.className='bh-wrap';
    if (view==='ipa') renderIpa(shell);
    else if (view==='clock') renderClock(shell);
    else if (view==='topic') renderTopic(shell);
    else renderPath(shell);
    host.replaceChildren(shell);
  }

  window.BasicsHub = { mount(el){ host=el; view='path'; toastMsg=''; render(); }, unmount(){ host=null; } };
})();
