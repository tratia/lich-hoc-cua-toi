(() => {
  'use strict';

  const VOCAB_KEY = 'lichhoc-vocab-v1';
  const BASIC_KEY = 'lichhoc-basics-v1';

  const IPA_ITEMS = [
    { sym: 'iː', group: 'mono', title: 'Âm i dài', kind: 'Nguyên âm đơn', example: 'sea', ipa: '/siː/', meaning: 'biển', mouth: 'Môi kéo bè sang hai bên nhẹ như cười.', tongue: 'Lưỡi nâng cao và đẩy ra trước hết cỡ.', breath: 'Ngân dài hơn /ɪ/, giữ nguyên khẩu hình.', confuse: '/ɪ/ (it, bin)', tip: '"sheep" cười nhẹ, "ship" thả lỏng.', words: [['sea','biển','/siː/'],['green','xanh lá','/ɡriːn/'],['eat','ăn','/iːt/'],['tree','cái cây','/triː/']] },
    { sym: 'ɪ', group: 'mono', title: 'Âm i ngắn', kind: 'Nguyên âm đơn', example: 'his', ipa: '/hɪz/', meaning: 'của anh ấy', mouth: 'Môi thả lỏng, mở hẹp.', tongue: 'Lưỡi hơi hạ thấp hơn /iː/.', breath: 'Bật ngắn, dứt khoát.', confuse: '/iː/ (seat, bean)', tip: 'Ngắn và nhẹ như tiếng "ư-i" lướt.', words: [['sit','ngồi','/sɪt/'],['ship','tàu thủy','/ʃɪp/'],['milk','sữa','/mɪlk/'],['fish','cá','/fɪʃ/']] },
    { sym: 'ʊ', group: 'mono', title: 'Âm u ngắn', kind: 'Nguyên âm đơn', example: 'good', ipa: '/ɡʊd/', meaning: 'tốt', mouth: 'Môi hơi tròn, không chu mạnh.', tongue: 'Lưỡi kéo nhẹ về sau.', breath: 'Ngắn, gọn.', confuse: '/uː/ (food, boot)', tip: 'Đọc nhanh như "gút" nhẹ.', words: [['book','sách','/bʊk/'],['look','nhìn','/lʊk/'],['foot','bàn chân','/fʊt/'],['cook','nấu ăn','/kʊk/']] },
    { sym: 'uː', group: 'mono', title: 'Âm u dài', kind: 'Nguyên âm đơn', example: 'soon', ipa: '/suːn/', meaning: 'sớm', mouth: 'Môi tròn và chu về phía trước.', tongue: 'Lưỡi nâng cao về phía sau.', breath: 'Kéo dài, đều hơi.', confuse: '/ʊ/ (pull, wood)', tip: 'Chu môi giữ ổn định đến hết âm.', words: [['moon','mặt trăng','/muːn/'],['blue','xanh dương','/bluː/'],['food','thức ăn','/fuːd/'],['school','trường học','/skuːl/']] },
    { sym: 'e', group: 'mono', title: 'Âm e ngắn', kind: 'Nguyên âm đơn', example: 'bed', ipa: '/bed/', meaning: 'giường', mouth: 'Môi mở vừa, hơi bè sang ngang.', tongue: 'Lưỡi ở vị trí giữa-trước.', breath: 'Ngắn, rõ.', confuse: '/æ/ (bad, man)', tip: 'Gần giống "e" tiếng Việt nhưng gọn.', words: [['pen','bút','/pen/'],['red','đỏ','/red/'],['ten','mười','/ten/'],['head','đầu','/hed/']] },
    { sym: 'ə', group: 'mono', title: 'Âm ơ ngắn (Schwa)', kind: 'Nguyên âm đơn', example: 'banana', ipa: '/bəˈnɑː.nə/', meaning: 'chuối', mouth: 'Hoàn toàn thả lỏng.', tongue: 'Ở trung tâm khoang miệng.', breath: 'Rất nhẹ, không nhấn trọng âm.', confuse: '/ɜː/ (bird, burn)', tip: 'Âm "lười" xuất hiện nhiều nhất trong tiếng Anh.', words: [['about','về','/əˈbaʊt/'],['sofa','ghế sofa','/ˈsəʊ.fə/'],['teacher','giáo viên','/ˈtiː.tʃər/'],['panda','gấu trúc','/ˈpæn.də/']] },
    { sym: 'ɜː', group: 'mono', title: 'Âm ơ dài', kind: 'Nguyên âm đơn', example: 'burn', ipa: '/bɜːn/', meaning: 'cháy', mouth: 'Môi mở vừa, hơi tròn nhẹ.', tongue: 'Cuộn nhẹ giữa lưỡi.', breath: 'Kéo dài, có trọng âm.', confuse: '/ə/ (ago, sister)', tip: 'Nhấn mạnh hơn schwa.', words: [['bird','chim','/bɜːd/'],['learn','học','/lɜːn/'],['work','làm việc','/wɜːk/'],['nurse','y tá','/nɜːs/']] },
    { sym: 'ɔː', group: 'mono', title: 'Âm o dài', kind: 'Nguyên âm đơn', example: 'ball', ipa: '/bɔːl/', meaning: 'quả bóng', mouth: 'Môi tròn rõ.', tongue: 'Lưỡi hạ thấp và lùi sau.', breath: 'Kéo dài.', confuse: '/ɒ/ (box, hot)', tip: 'Tròn môi hơn "o" thường.', words: [['door','cửa','/dɔːr/'],['wall','tường','/wɔːl/'],['talk','nói chuyện','/tɔːk/'],['water','nước','/ˈwɔː.tər/']] },
    { sym: 'æ', group: 'mono', title: 'Âm a bẹt', kind: 'Nguyên âm đơn', example: 'trap', ipa: '/træp/', meaning: 'cái bẫy', mouth: 'Mở miệng rộng, kéo nhẹ sang ngang.', tongue: 'Hạ thấp phần trước lưỡi.', breath: 'Rõ, hơi vang.', confuse: '/e/ (men, set)', tip: 'Lai giữa "a" và "e".', words: [['cat','mèo','/kæt/'],['map','bản đồ','/mæp/'],['hand','bàn tay','/hænd/'],['apple','táo','/ˈæp.əl/']] },
    { sym: 'ʌ', group: 'mono', title: 'Âm á ngắn', kind: 'Nguyên âm đơn', example: 'come', ipa: '/kʌm/', meaning: 'đến', mouth: 'Thả lỏng, mở vừa.', tongue: 'Hạ thấp, hơi lùi sau.', breath: 'Ngắn, dứt khoát.', confuse: '/æ/ (cap, bag)', tip: 'Gần "ă/â" ngắn nhưng không tròn môi.', words: [['sun','mặt trời','/sʌn/'],['cup','cái cốc','/kʌp/'],['bus','xe buýt','/bʌs/'],['luck','may mắn','/lʌk/']] },
    { sym: 'ɑː', group: 'mono', title: 'Âm a dài', kind: 'Nguyên âm đơn', example: 'start', ipa: '/stɑːt/', meaning: 'bắt đầu', mouth: 'Mở miệng rộng theo chiều dọc.', tongue: 'Hạ thấp và lùi sâu.', breath: 'Kéo dài.', confuse: '/ʌ/ (cut, run)', tip: 'Giống tiếng "a" mở to khi khám họng.', words: [['car','xe hơi','/kɑːr/'],['star','ngôi sao','/stɑːr/'],['park','công viên','/pɑːk/'],['arm','cánh tay','/ɑːm/']] },
    { sym: 'ɒ', group: 'mono', title: 'Âm o ngắn', kind: 'Nguyên âm đơn', example: 'hot', ipa: '/hɒt/', meaning: 'nóng', mouth: 'Tròn nhẹ, mở vừa.', tongue: 'Thấp và lùi sau.', breath: 'Ngắn.', confuse: '/ɔː/ (law, call)', tip: 'Cắt gọn, không kéo dài.', words: [['dog','chó','/dɒɡ/'],['box','hộp','/bɒks/'],['clock','đồng hồ','/klɒk/'],['stop','dừng','/stɒp/']] },
    { sym: 'ɪə', group: 'dip', title: 'Nguyên âm đôi /ɪə/', kind: 'Nguyên âm đôi', example: 'near', ipa: '/nɪər/', meaning: 'gần', mouth: 'Từ hơi bè sang thả lỏng.', tongue: 'Trượt từ /ɪ/ sang /ə/.', breath: 'Mượt, liền mạch.', confuse: '/eə/ (hair)', tip: 'Lướt nhanh từ i sang ơ.', words: [['ear','tai','/ɪər/'],['hear','nghe','/hɪər/'],['idea','ý tưởng','/aɪˈdɪə/']] },
    { sym: 'eɪ', group: 'dip', title: 'Nguyên âm đôi /eɪ/', kind: 'Nguyên âm đôi', example: 'face', ipa: '/feɪs/', meaning: 'khuôn mặt', mouth: 'Mở vừa rồi khép nhẹ.', tongue: 'Trượt từ /e/ lên /ɪ/.', breath: 'Rõ 2 pha.', confuse: '/e/ (met)', tip: 'Giống "ây" nhẹ.', words: [['day','ngày','/deɪ/'],['name','tên','/neɪm/'],['rain','mưa','/reɪn/']] },
    { sym: 'ʊə', group: 'dip', title: 'Nguyên âm đôi /ʊə/', kind: 'Nguyên âm đôi', example: 'tourist', ipa: '/ˈtʊə.rɪst/', meaning: 'du khách', mouth: 'Tròn môi rồi thả lỏng.', tongue: 'Trượt từ /ʊ/ sang /ə/.', breath: 'Nhẹ.', confuse: '/ɔː/', tip: 'Nhiều người đọc gần /ɔː/ ở giao tiếp nhanh.', words: [['tour','chuyến đi','/tʊər/'],['sure','chắc chắn','/ʃʊər/'],['pure','thuần khiết','/pjʊər/']] },
    { sym: 'ɔɪ', group: 'dip', title: 'Nguyên âm đôi /ɔɪ/', kind: 'Nguyên âm đôi', example: 'choice', ipa: '/tʃɔɪs/', meaning: 'lựa chọn', mouth: 'Tròn môi rồi bè nhẹ.', tongue: 'Trượt từ /ɔ/ sang /ɪ/.', breath: 'Rõ.', confuse: '/aɪ/', tip: 'Giống "oi" trong tiếng Việt.', words: [['boy','bé trai','/bɔɪ/'],['coin','đồng xu','/kɔɪn/'],['toy','đồ chơi','/tɔɪ/']] },
    { sym: 'əʊ', group: 'dip', title: 'Nguyên âm đôi /əʊ/', kind: 'Nguyên âm đôi', example: 'goat', ipa: '/ɡəʊt/', meaning: 'con dê', mouth: 'Thả lỏng rồi chu tròn.', tongue: 'Trượt từ /ə/ sang /ʊ/.', breath: 'Mượt.', confuse: '/ɔː/', tip: 'Không đọc thành "ô" cứng một nhịp.', words: [['home','nhà','/həʊm/'],['go','đi','/ɡəʊ/'],['snow','tuyết','/snəʊ/']] },
    { sym: 'eə', group: 'dip', title: 'Nguyên âm đôi /eə/', kind: 'Nguyên âm đôi', example: 'hair', ipa: '/heər/', meaning: 'tóc', mouth: 'Mở vừa rồi thả lỏng.', tongue: 'Trượt từ /e/ sang /ə/.', breath: 'Nhẹ.', confuse: '/ɪə/', tip: 'Giống "e-ơ" nối liền.', words: [['care','chăm sóc','/keər/'],['chair','ghế','/tʃeər/'],['bear','gấu','/beər/']] },
    { sym: 'aɪ', group: 'dip', title: 'Nguyên âm đôi /aɪ/', kind: 'Nguyên âm đôi', example: 'nice', ipa: '/naɪs/', meaning: 'đẹp / hay', mouth: 'Mở rộng rồi khép nhẹ.', tongue: 'Trượt từ /a/ lên /ɪ/.', breath: 'Rõ.', confuse: '/eɪ/', tip: 'Giống "ai".', words: [['time','thời gian','/taɪm/'],['sky','bầu trời','/skaɪ/'],['light','ánh sáng','/laɪt/']] },
    { sym: 'aʊ', group: 'dip', title: 'Nguyên âm đôi /aʊ/', kind: 'Nguyên âm đôi', example: 'mouth', ipa: '/maʊθ/', meaning: 'miệng', mouth: 'Mở rộng rồi chu tròn.', tongue: 'Trượt từ /a/ sang /ʊ/.', breath: 'Rõ.', confuse: '/əʊ/', tip: 'Giống "ao".', words: [['house','ngôi nhà','/haʊs/'],['cloud','đám mây','/klaʊd/'],['town','thị trấn','/taʊn/']] },
    { sym: 'p', group: 'cons', title: 'Phụ âm /p/', kind: 'Vô thanh', example: 'pen', ipa: '/pen/', meaning: 'bút', mouth: 'Mím chặt 2 môi.', tongue: 'Trung lập.', breath: 'Bật hơi mạnh.', confuse: '/b/', tip: 'Đặt tờ giấy trước miệng sẽ thấy gió.', words: [['pen','bút','/pen/'],['map','bản đồ','/mæp/']] },
    { sym: 'b', group: 'cons', title: 'Phụ âm /b/', kind: 'Hữu thanh', example: 'back', ipa: '/bæk/', meaning: 'phía sau', mouth: 'Mím môi, bật nhẹ.', tongue: 'Trung lập.', breath: 'Rung dây thanh.', confuse: '/p/', tip: 'Bớt gió hơn /p/.', words: [['book','sách','/bʊk/'],['ball','bóng','/bɔːl/']] },
    { sym: 't', group: 'cons', title: 'Phụ âm /t/', kind: 'Vô thanh', example: 'tea', ipa: '/tiː/', meaning: 'trà', mouth: 'Mở nhẹ.', tongue: 'Đầu lưỡi chạm nướu trên.', breath: 'Bật hơi.', confuse: '/d/', tip: 'Giữ đầu lưỡi gọn.', words: [['time','thời gian','/taɪm/'],['cat','mèo','/kæt/']] },
    { sym: 'd', group: 'cons', title: 'Phụ âm /d/', kind: 'Hữu thanh', example: 'day', ipa: '/deɪ/', meaning: 'ngày', mouth: 'Mở nhẹ.', tongue: 'Đầu lưỡi chạm nướu trên.', breath: 'Rung dây thanh.', confuse: '/t/', tip: 'Có độ rung cổ.', words: [['dog','chó','/dɒɡ/'],['door','cửa','/dɔːr/']] },
    { sym: 'tʃ', group: 'cons', title: 'Phụ âm /tʃ/', kind: 'Vô thanh', example: 'church', ipa: '/tʃɜːtʃ/', meaning: 'nhà thờ', mouth: 'Hơi chu môi.', tongue: 'Chạm vòm cứng rồi bật.', breath: 'Mạnh.', confuse: '/dʒ/', tip: 'Gần "ch" bật hơi.', words: [['chair','ghế','/tʃeər/'],['teacher','giáo viên','/ˈtiː.tʃər/']] },
    { sym: 'dʒ', group: 'cons', title: 'Phụ âm /dʒ/', kind: 'Hữu thanh', example: 'age', ipa: '/eɪdʒ/', meaning: 'tuổi', mouth: 'Hơi chu môi.', tongue: 'Chạm vòm cứng rồi bật.', breath: 'Rung dây thanh.', confuse: '/tʃ/', tip: 'Rung cổ rõ.', words: [['job','công việc','/dʒɒb/'],['juice','nước ép','/dʒuːs/']] },
    { sym: 'k', group: 'cons', title: 'Phụ âm /k/', kind: 'Vô thanh', example: 'key', ipa: '/kiː/', meaning: 'chìa khóa', mouth: 'Mở.', tongue: 'Cuống lưỡi chạm ngạc mềm.', breath: 'Bật hơi.', confuse: '/ɡ/', tip: 'Có luồng hơi thoát ra.', words: [['cat','mèo','/kæt/'],['cake','bánh','/keɪk/']] },
    { sym: 'ɡ', group: 'cons', title: 'Phụ âm /ɡ/', kind: 'Hữu thanh', example: 'get', ipa: '/ɡet/', meaning: 'nhận', mouth: 'Mở.', tongue: 'Cuống lưỡi chạm ngạc mềm.', breath: 'Rung dây thanh.', confuse: '/k/', tip: 'Rung cổ.', words: [['go','đi','/ɡəʊ/'],['game','trò chơi','/ɡeɪm/']] },
    { sym: 'f', group: 'cons', title: 'Phụ âm /f/', kind: 'Vô thanh', example: 'fat', ipa: '/fæt/', meaning: 'béo', mouth: 'Răng trên chạm môi dưới.', tongue: 'Thư giãn.', breath: 'Ma sát gió.', confuse: '/v/', tip: 'Không rung cổ.', words: [['fish','cá','/fɪʃ/'],['food','thức ăn','/fuːd/']] },
    { sym: 'v', group: 'cons', title: 'Phụ âm /v/', kind: 'Hữu thanh', example: 'view', ipa: '/vjuː/', meaning: 'tầm nhìn', mouth: 'Răng trên chạm môi dưới.', tongue: 'Thư giãn.', breath: 'Rung dây thanh.', confuse: '/f/', tip: 'Rung nhẹ ở môi dưới.', words: [['van','xe tải','/væn/'],['voice','giọng nói','/vɔɪs/']] },
    { sym: 'θ', group: 'cons', title: 'Phụ âm /θ/', kind: 'Vô thanh', example: 'thin', ipa: '/θɪn/', meaning: 'mỏng', mouth: 'Đặt đầu lưỡi giữa 2 hàm răng.', tongue: 'Thò nhẹ ~2mm.', breath: 'Thổi gió nhẹ.', confuse: '/s/, /t/', tip: 'Không rung cổ.', words: [['think','nghĩ','/θɪŋk/'],['three','ba','/θriː/']] },
    { sym: 'ð', group: 'cons', title: 'Phụ âm /ð/', kind: 'Hữu thanh', example: 'this', ipa: '/ðɪs/', meaning: 'này', mouth: 'Đặt đầu lưỡi giữa 2 hàm răng.', tongue: 'Thò nhẹ ~2mm.', breath: 'Rung dây thanh.', confuse: '/z/, /d/', tip: 'Rung nhẹ ở đầu lưỡi.', words: [['that','kia','/ðæt/'],['mother','mẹ','/ˈmʌð.ər/']] },
    { sym: 's', group: 'cons', title: 'Phụ âm /s/', kind: 'Vô thanh', example: 'soon', ipa: '/suːn/', meaning: 'sớm', mouth: 'Răng khép hờ.', tongue: 'Gần nướu trên, không chạm.', breath: 'Xì mảnh.', confuse: '/ʃ/, /z/', tip: 'Không chu môi.', words: [['sun','mặt trời','/sʌn/'],['star','ngôi sao','/stɑːr/']] },
    { sym: 'z', group: 'cons', title: 'Phụ âm /z/', kind: 'Hữu thanh', example: 'zero', ipa: '/ˈzɪə.rəʊ/', meaning: 'số không', mouth: 'Răng khép hờ.', tongue: 'Gần nướu trên.', breath: 'Rung như ong.', confuse: '/s/', tip: 'Rung dây thanh.', words: [['zoo','sở thú','/zuː/'],['zone','vùng','/zəʊn/']] },
    { sym: 'ʃ', group: 'cons', title: 'Phụ âm /ʃ/', kind: 'Vô thanh', example: 'ship', ipa: '/ʃɪp/', meaning: 'tàu thủy', mouth: 'Chu môi nhẹ.', tongue: 'Lùi sau /s/ một chút.', breath: 'Xì rộng.', confuse: '/s/', tip: 'Giống bảo người khác "suỵt".', words: [['shoe','giày','/ʃuː/'],['shop','cửa hàng','/ʃɒp/']] },
    { sym: 'ʒ', group: 'cons', title: 'Phụ âm /ʒ/', kind: 'Hữu thanh', example: 'pleasure', ipa: '/ˈpleʒ.ər/', meaning: 'niềm vui', mouth: 'Chu môi nhẹ.', tongue: 'Lùi sau /z/.', breath: 'Rung dây thanh.', confuse: '/ʃ/', tip: 'Giống /ʃ/ nhưng có rung cổ.', words: [['vision','tầm nhìn','/ˈvɪʒ.ən/'],['measure','đo lường','/ˈmeʒ.ər/']] },
    { sym: 'm', group: 'cons', title: 'Phụ âm /m/', kind: 'Hữu thanh', example: 'money', ipa: '/ˈmʌn.i/', meaning: 'tiền', mouth: 'Khép môi.', tongue: 'Thư giãn.', breath: 'Thoát qua mũi.', confuse: '/n/', tip: 'Âm mũi môi.', words: [['moon','trăng','/muːn/'],['map','bản đồ','/mæp/']] },
    { sym: 'n', group: 'cons', title: 'Phụ âm /n/', kind: 'Hữu thanh', example: 'nice', ipa: '/naɪs/', meaning: 'đẹp', mouth: 'Mở nhẹ.', tongue: 'Chạm nướu trên.', breath: 'Thoát qua mũi.', confuse: '/ŋ/', tip: 'Âm mũi đầu lưỡi.', words: [['name','tên','/neɪm/'],['night','đêm','/naɪt/']] },
    { sym: 'ŋ', group: 'cons', title: 'Phụ âm /ŋ/', kind: 'Hữu thanh', example: 'ring', ipa: '/rɪŋ/', meaning: 'chiếc nhẫn', mouth: 'Mở.', tongue: 'Cuống lưỡi chạm ngạc mềm.', breath: 'Thoát qua mũi.', confuse: '/n/', tip: 'Cuối từ "sing", "song".', words: [['song','bài hát','/sɒŋ/'],['king','vua','/kɪŋ/']] },
    { sym: 'h', group: 'cons', title: 'Phụ âm /h/', kind: 'Vô thanh', example: 'hot', ipa: '/hɒt/', meaning: 'nóng', mouth: 'Mở theo nguyên âm sau.', tongue: 'Thư giãn.', breath: 'Thở hắt nhẹ.', confuse: '/', tip: 'Không cọ xát mạnh ở cổ.', words: [['house','nhà','/haʊs/'],['happy','vui','/ˈhæp.i/']] },
    { sym: 'l', group: 'cons', title: 'Phụ âm /l/', kind: 'Hữu thanh', example: 'light', ipa: '/laɪt/', meaning: 'ánh sáng', mouth: 'Mở nhẹ.', tongue: 'Đầu lưỡi chạm nướu trên.', breath: 'Luồng hơi vòng 2 bên.', confuse: '/r/', tip: 'Đầu lưỡi có chạm.', words: [['leaf','lá','/liːf/'],['lake','hồ','/leɪk/']] },
    { sym: 'r', group: 'cons', title: 'Phụ âm /r/', kind: 'Hữu thanh', example: 'right', ipa: '/raɪt/', meaning: 'đúng / phải', mouth: 'Hơi chu môi nhẹ.', tongue: 'Cuộn nhẹ, không chạm nướu.', breath: 'Rung dây thanh.', confuse: '/l/', tip: 'Không rung đầu lưỡi như tiếng Việt.', words: [['rain','mưa','/reɪn/'],['river','sông','/ˈrɪv.ər/']] },
    { sym: 'w', group: 'cons', title: 'Phụ âm /w/', kind: 'Hữu thanh', example: 'wet', ipa: '/wet/', meaning: 'ướt', mouth: 'Chu tròn môi rồi mở.', tongue: 'Nâng sau lưỡi.', breath: 'Rung dây thanh.', confuse: '/v/', tip: 'Khởi đầu như /uː/ ngắn.', words: [['water','nước','/ˈwɔː.tər/'],['wind','gió','/wɪnd/']] },
    { sym: 'j', group: 'cons', title: 'Phụ âm /j/', kind: 'Hữu thanh', example: 'yes', ipa: '/jes/', meaning: 'vâng', mouth: 'Hơi bè nhẹ.', tongue: 'Nâng giữa lưỡi lên.', breath: 'Rung dây thanh.', confuse: '/dʒ/', tip: 'Giống "d/gi" nhẹ miền Nam.', words: [['year','năm','/jɪər/'],['yellow','vàng','/ˈjel.əʊ/']] }
  ];

  const VISUAL_SETS = [
    {
      id: 'veg', title: 'Vegetables (Các loại rau)',
      items: [
        ['lettuce', '/ˈlet.ɪs/', 'xà lách', '🥬'], ['cabbage', '/ˈkæb.ɪdʒ/', 'bắp cải', '🥗'], ['corn', '/kɔːn/', 'ngô / bắp', '🌽'],
        ['tomato', '/təˈmɑː.təʊ/', 'cà chua', '🍅'], ['potato', '/pəˈteɪ.təʊ/', 'khoai tây', '🥔'], ['carrot', '/ˈkær.ət/', 'cà rốt', '🥕'],
        ['garlic', '/ˈɡɑː.lɪk/', 'tỏi', '🧄'], ['onion', '/ˈʌn.jən/', 'hành tây', '🧅'], ['broccoli', '/ˈbrɒk.əl.i/', 'bông cải xanh', '🥦'],
        ['eggplant', '/ˈeɡ.plɑːnt/', 'cà tím', '🍆'], ['chili', '/ˈtʃɪl.i/', 'ớt', '🌶️'], ['pumpkin', '/ˈpʌmp.kɪn/', 'bí ngô', '🎃']
      ]
    },
    {
      id: 'fruit', title: 'Fruits (Trái cây)',
      items: [
        ['apple', '/ˈæp.əl/', 'táo', '🍎'], ['banana', '/bəˈnɑː.nə/', 'chuối', '🍌'], ['orange', '/ˈɒr.ɪndʒ/', 'cam', '🍊'],
        ['grape', '/ɡreɪp/', 'nho', '🍇'], ['watermelon', '/ˈwɔː.təˌmel.ən/', 'dưa hấu', '🍉'], ['strawberry', '/ˈstrɔː.bər.i/', 'dâu tây', '🍓']
      ]
    },
    {
      id: 'anim', title: 'Animals (Động vật)',
      items: [
        ['cat', '/kæt/', 'mèo', '🐱'], ['dog', '/dɒɡ/', 'chó', '🐶'], ['cow', '/kaʊ/', 'bò', '🐮'],
        ['bird', '/bɜːd/', 'chim', '🐦'], ['fish', '/fɪʃ/', 'cá', '🐟'], ['frog', '/frɒɡ/', 'ếch', '🐸']
      ]
    }
  ];

  const SECTIONS = [
    {
      id: 'pron', num: 1, title: 'Phát âm', sub: 'Bảng chữ cái & Phiên âm IPA',
      items: [
        {
          id: 'alpha', badge: 'Aa', label: 'Bảng chữ cái', type: 'vocab',
          theory: 'Tiếng Anh có 26 chữ cái nhưng khoảng 44 âm. Khi đánh vần, chú ý tên chữ cái thường khác âm đầu của từ (ví dụ: H đọc /eɪtʃ/, W đọc /ˈdʌb.əl.juː/).',
          cards: [
            ['A', 'ey', 'chữ A', '🍎'], ['B', 'bee', 'chữ B', '🐝'], ['C', 'see', 'chữ C', '🐱'],
            ['D', 'dee', 'chữ D', '🐶'], ['E', 'ee', 'chữ E', '🦅'], ['F', 'ef', 'chữ F', '🦊'],
            ['G', 'jee', 'chữ G', '🍇'], ['H', 'aitch', 'chữ H', '🏠'], ['I', 'eye', 'chữ I', '🍨']
          ]
        },
        { id: 'ipa', badge: '/ə/', label: 'Phiên âm IPA', type: 'ipa' }
      ]
    },
    {
      id: 'phrases', num: 2, title: 'Câu sáo dỡ', sub: 'Giao tiếp ngắn gọn hằng ngày',
      items: [
        {
          id: 'wh', badge: 'WH?', label: 'Câu hỏi WH', type: 'vocab',
          theory: 'Công thức: Từ để hỏi (What/Where/When/Why/How) + trợ động từ (do/does/is/are) + chủ ngữ + động từ. Giọng thường hạ ở cuối câu hỏi WH.',
          cards: [
            ['What is this?', '/wɒt ɪz ðɪs/', 'Đây là cái gì?', '❓'],
            ['Where are you going?', '/weər ɑː juː ˈɡəʊ.ɪŋ/', 'Bạn đang đi đâu?', '🧭'],
            ['How much is it?', '/haʊ mʌtʃ ɪz ɪt/', 'Cái này bao nhiêu tiền?', '🏷️'],
            ['Why not?', '/waɪ nɒt/', 'Tại sao không?', '💡']
          ]
        },
        {
          id: 'intro', badge: 'Hi', label: 'Giới thiệu bản thân', type: 'vocab',
          theory: 'Dùng "Nice to meet you" khi gặp lần đầu; dùng "Can you repeat that?" hoặc "Could you speak slower?" để xin nhắc lại lịch sự.',
          cards: [
            ['Nice to meet you', '/naɪs tuː miːt juː/', 'Rất vui được gặp bạn', '🤝'],
            ['I am a student', '/aɪ æm ə ˈstjuː.dənt/', 'Tôi là học sinh', '🎒'],
            ['Can you repeat that?', '/kæn juː rɪˈpiːt ðæt/', 'Bạn nhắc lại được không?', '🔁']
          ]
        }
      ]
    },
    {
      id: 'numbers', num: 3, title: 'Đếm số', sub: 'Số đếm, thứ tự & số lớn',
      items: [
        {
          id: 'cardinal', badge: '123', label: 'Số đếm', type: 'vocab',
          theory: 'Phân biệt "-teen" (13–19, nhấn âm cuối /ˌtiːn/) và "-ty" (20, 30... nhấn âm đầu). Số hàng trăm/nghìn dùng dấu phẩy phân tách nhóm 3 chữ số.',
          cards: [
            ['one', '/wʌn/', '1', '1️⃣'], ['two', '/tuː/', '2', '2️⃣'], ['three', '/θriː/', '3', '3️⃣'],
            ['ten', '/ten/', '10', '🔟'], ['twenty', '/ˈtwen.ti/', '20', '🔢'], ['hundred', '/ˈhʌn.drəd/', '100', '💯']
          ]
        },
        {
          id: 'ordinal', badge: '1st', label: 'Số thứ tự', type: 'vocab',
          theory: 'Dùng cho ngày tháng, tầng lầu, thứ hạng. Bất quy tắc: 1st (first), 2nd (second), 3rd (third); còn lại đa số thêm -th (nhớ bỏ -e ở fifth/ninth).',
          cards: [
            ['first', '/fɜːst/', 'thứ nhất', '🥇'], ['second', '/ˈsek.ənd/', 'thứ hai', '🥈'],
            ['third', '/θɜːd/', 'thứ ba', '🥉'], ['last', '/lɑːst/', 'cuối cùng', '🏁']
          ]
        }
      ]
    },
    {
      id: 'time', num: 4, title: 'Thời gian', sub: 'Lịch, thứ ngày & cách nói giờ',
      items: [
        {
          id: 'days', badge: 'Mon', label: 'Thứ & Buổi', type: 'vocab',
          theory: 'Giới từ: "on" + thứ/ngày cụ thể (on Monday); "in" + tháng/năm/buổi (in the morning); "at" + giờ cụ thể hoặc midnight/noon.',
          cards: [
            ['Monday', '/ˈmʌn.deɪ/', 'Thứ Hai', '📅'], ['morning', '/ˈmɔː.nɪŋ/', 'buổi sáng', '🌅'],
            ['afternoon', '/ˌɑːf.təˈnuːn/', 'buổi chiều', '☀️'], ['midnight', '/ˈmɪd.naɪt/', 'nửa đêm', '🌙']
          ]
        },
        {
          id: 'clock', badge: '3:30', label: 'Cách nói giờ', type: 'vocab',
          theory: 'Phút 01–30 dùng "past" (hơn); phút 31–59 dùng "to" (kém giờ kế tiếp). 15 phút = a quarter, 30 phút = half.',
          cards: [
            ['half past three', '/hɑːf pɑːst θriː/', '3 giờ 30', '🕒'],
            ['a quarter to four', '/ə ˈkwɔː.tər tuː fɔːr/', '4 giờ kém 15', '⏰'],
            ['on time', '/ɒn taɪm/', 'đúng giờ', '✅']
          ]
        }
      ]
    },
    {
      id: 'life', num: 5, title: 'Đời sống', sub: 'Tiền tệ, màu sắc & đồ vật quanh ta',
      items: [
        {
          id: 'money', badge: '$', label: 'Tiền & Giá cả', type: 'vocab',
          theory: 'Khi hỏi giá dùng "How much is this?" (số ít) hoặc "How much are these?" (số nhiều). Tiền thừa khi thanh toán gọi là "change".',
          cards: [
            ['receipt', '/rɪˈsiːt/', 'hóa đơn', '🧾'], ['change', '/tʃeɪndʒ/', 'tiền thừa', '🪙'],
            ['discount', '/ˈdɪs.kaʊnt/', 'giảm giá', '🏷️'], ['cash', '/kæʃ/', 'tiền mặt', '💵']
          ]
        },
        {
          id: 'colors', badge: '🎨', label: 'Màu sắc & Hình', type: 'vocab',
          theory: 'Tính từ màu sắc/hình dạng đứng trước danh từ (a red triangle). Trong hình học phẳng: circle (tròn), triangle (tam giác), square (vuông).',
          cards: [
            ['triangle', '/ˈtraɪ.æŋ.ɡəl/', 'hình tam giác', '🔺'], ['circle', '/ˈsɜː.kəl/', 'hình tròn', '⭕'],
            ['purple', '/ˈpɜː.pəl/', 'màu tím', '🟣'], ['emerald', '/ˈem.ər.əld/', 'xanh ngọc', '🟢']
          ]
        }
      ]
    },
    {
      id: 'math', num: 6, title: 'Toán', sub: 'Phép tính, phân số & tỷ lệ',
      items: [
        {
          id: 'ops', badge: '+−×÷', label: 'Phép tính cơ bản', type: 'vocab',
          theory: 'Đọc phép tính: 3 + 2 = 5 (three plus two is five), 8 − 3 = 5 (eight minus three is five), 4 × 2 = 8 (four times two is eight), 10 ÷ 2 = 5.',
          cards: [
            ['addition', '/əˈdɪʃ.ən/', 'phép cộng (+)', '➕'], ['subtraction', '/səbˈtræk.ʃən/', 'phép trừ (−)', '➖'],
            ['multiplication', '/ˌmʌl.tɪ.plɪˈkeɪ.ʃən/', 'phép nhân (×)', '✖️'], ['division', '/dɪˈvɪʒ.ən/', 'phép chia (÷)', '➗']
          ]
        },
        {
          id: 'frac', badge: '1/2', label: 'Phân số & Phần trăm', type: 'vocab',
          theory: 'Tử số đọc bằng số đếm, mẫu số đọc bằng số thứ tự (thêm "s" nếu tử > 1): 1/3 = one third, 2/3 = two thirds. 50% = fifty percent.',
          cards: [
            ['fraction', '/ˈfræk.ʃən/', 'phân số', '½'], ['percent', '/pəˈsent/', 'phần trăm (%)', '%'],
            ['average', '/ˈæv.ər.ɪdʒ/', 'trung bình', '📊'], ['equation', '/ɪˈkweɪ.ʒən/', 'phương trình', '📐']
          ]
        }
      ]
    }
  ];

  const esc = (v) => String(v ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  function speakEn(text, rate = 1) {
    if (!text || !('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = rate;
      speechSynthesis.speak(u);
    } catch {}
  }

  // Phát âm mô phỏng ngắn (Web Audio) để tách cảm giác "âm" khỏi "từ đầy đủ"
  function playIpaTone(item) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return speakEn(item.example, 0.85);
      const ctx = new Ctx();
      const now = ctx.currentTime;
      const isVowel = item.group !== 'cons';
      const dur = item.sym.includes('ː') ? 0.55 : item.group === 'dip' ? 0.48 : 0.24;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isVowel ? 'triangle' : 'sawtooth';
      const baseF = isVowel ? (item.sym.includes('i') ? 320 : item.sym.includes('u') ? 210 : 260) : 140;
      osc.frequency.setValueAtTime(baseF, now);
      if (item.group === 'dip') osc.frequency.exponentialRampToValueAtTime(baseF * 1.35, now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
      setTimeout(() => ctx.close().catch(() => {}), (dur + 0.2) * 1000);
    } catch {
      speakEn(item.example, 0.85);
    }
  }

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(BASIC_KEY) || '{}'); }
    catch { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(BASIC_KEY, JSON.stringify(p)); } catch {}
  }

  function importToVocabDeck(deckTitle, entries) {
    let store = { updatedAt: 0, decks: [] };
    try {
      const raw = JSON.parse(localStorage.getItem(VOCAB_KEY) || 'null');
      if (raw && Array.isArray(raw.decks)) store = { updatedAt: raw.updatedAt || 0, decks: raw.decks };
    } catch {}
    const id = 'basics-' + deckTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    let deck = store.decks.find((d) => d.id === id);
    if (!deck) { deck = { id, name: 'Căn bản · ' + deckTitle, cards: [] }; store.decks.unshift(deck); }
    const existing = new Set((deck.cards || []).map((c) => String(c.word || '').toLowerCase()));
    let added = 0;
    for (const [word, ipa, meaning] of entries) {
      const k = String(word).toLowerCase();
      if (existing.has(k)) continue;
      deck.cards.push({ id: 'b_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), word, ipa: ipa || '', meaning, srs: { reps: 0, interval: 0, ease: 2.5, due: 0 } });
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
      .bh-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(260px,0.85fr);gap:18px;align-items:start}
      @media (max-width:860px){.bh-grid{grid-template-columns:1fr}}
      .bh-path{display:flex;flex-direction:column;gap:18px;background:#fcfaf4;border:1.5px solid #e7decb;border-radius:24px;padding:20px}
      .bh-sec-hdr{display:flex;align-items:center;gap:10px;background:#f59e0b;color:#fff;font-weight:900;padding:10px 16px;border-radius:16px;box-shadow:0 4px 0 #d97706}
      .bh-sec-hdr.muted{background:#fff;color:#374151;border:1.5px solid #e5e7eb;box-shadow:none}
      .bh-nodes{display:flex;flex-direction:column;align-items:center;gap:12px;padding:14px 0 4px}
      .bh-node{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:none;cursor:pointer;padding:4px}
      .bh-circle{width:68px;height:68px;border-radius:999px;background:#fff;border:3px solid #f59e0b;display:grid;place-items:center;font-weight:900;font-size:18px;color:#1f2937;box-shadow:0 5px 0 #e5e7eb}
      .bh-node.done .bh-circle{background:#fef3c7;border-color:#16a34a}
      .bh-side{background:#fff;border:1.5px solid #e7decb;border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:12px;position:sticky;top:14px}
      .bh-theory{background:#fffbeb;border:1.5px solid #fcd34d;border-radius:16px;padding:12px 14px;font-size:13.5px;line-height:1.55}
      .bh-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:12px}
      .bh-card{background:#fff;border:1.5px solid #e7decb;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:6px;cursor:pointer;text-align:left;transition:transform .12s,border-color .12s}
      .bh-card:hover{transform:translateY(-2px);border-color:#f59e0b}
      .bh-ipa-layout{display:grid;grid-template-columns:minmax(270px,1.05fr) minmax(280px,1fr);gap:16px}
      @media (max-width:860px){.bh-ipa-layout{grid-template-columns:1fr}}
      .bh-ipa-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
      @media (max-width:520px){.bh-ipa-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
      .bh-ipa-tile{border:1.5px solid #e5e7eb;border-radius:14px;padding:10px 6px;text-align:center;cursor:pointer;background:#fff}
      .bh-ipa-tile.mono{background:#fdf2f4}.bh-ipa-tile.dip{background:#fef7e6}.bh-ipa-tile.cons{background:#eff6ff}
      .bh-ipa-tile.active{border-color:#ea580c;box-shadow:0 0 0 2px rgba(234,88,12,.25)}
      .bh-detail{background:#fff;border:1.5px solid #e7decb;border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:12px}
      .bh-mouth{background:#f7f3e8;border-radius:16px;padding:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center}
      .bh-vis-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:12px;background:#fff;border:1.5px solid #e7decb;border-radius:22px;padding:18px}
      .bh-vis-item{border:1.5px solid #e5e7eb;border-radius:16px;padding:12px 10px;background:#fcfaf4;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;text-align:center;transition:transform .12s,border-color .12s}
      .bh-vis-item:hover,.bh-vis-item.active{transform:translateY(-2px);border-color:#2563eb;background:#eff6ff}
      .bh-vis-ico{font-size:44px;line-height:1}
      .bh-toast{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;padding:8px 12px;border-radius:12px;font-weight:800;font-size:13px}
    `;
    document.head.appendChild(st);
  }

  let host = null, view = 'path', activeTopic = null, displayMode = 'both';
  let selectedIpa = IPA_ITEMS[0], visualSetId = VISUAL_SETS[0].id, revealedVisual = new Set(), listenTarget = null, toastMsg = '';

  function renderPath(shell) {
    const prog = loadProgress();
    const doneCount = Object.values(prog).filter(Boolean).length;
    const top = document.createElement('div'); top.className = 'bh-top';
    top.innerHTML = `<b>📘 Căn bản · Lộ trình 6 chủ đề tương tác</b><span class="sub">Đã học: <b>${doneCount}</b> mục</span>`;
    const btns = document.createElement('div'); btns.className = 'mg-pills';
    const visBtn = document.createElement('button'); visBtn.type = 'button'; visBtn.className = 'mini primary'; visBtn.textContent = '🖼️ Hình ảnh tương tác';
    visBtn.onclick = () => { view = 'visual'; render(); };
    const back = document.createElement('button'); back.type = 'button'; back.className = 'mini'; back.textContent = '← Về Từ vựng';
    back.onclick = () => { if (typeof window.setVocabSubTab === 'function') window.setVocabSubTab('hub'); else if (typeof goTo === 'function') goTo('vocab'); };
    btns.append(visBtn, back); top.appendChild(btns);

    const grid = document.createElement('div'); grid.className = 'bh-grid';
    const pathCol = document.createElement('div'); pathCol.className = 'bh-path';
    SECTIONS.forEach((sec, idx) => {
      const hdr = document.createElement('div'); hdr.className = 'bh-sec-hdr' + (idx > 0 ? ' muted' : '');
      hdr.innerHTML = `<span>${sec.num}</span><span>${esc(sec.title)}</span><small style="margin-left:auto;opacity:.85">${esc(sec.sub)}</small>`;
      pathCol.appendChild(hdr);
      const nodes = document.createElement('div'); nodes.className = 'bh-nodes';
      sec.items.forEach((it) => {
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'bh-node' + (prog[it.id] ? ' done' : '');
        btn.innerHTML = `<span class="bh-circle">${esc(it.badge)}</span><b>${esc(it.label)}</b>`;
        btn.onclick = () => {
          prog[it.id] = true; saveProgress(prog);
          if (it.type === 'ipa') view = 'ipa';
          else { activeTopic = { section: sec.title, ...it }; view = 'topic'; }
          render();
        };
        nodes.appendChild(btn);
      });
      pathCol.appendChild(nodes);
    });

    const side = document.createElement('div'); side.className = 'bh-side';
    side.innerHTML = `
      <div class="sub">Học trực quan kiểu LanguageGuide</div>
      <h3 style="margin:0">Bảng hình ảnh tương tác</h3>
      <div class="sub">Bấm vào hình rau củ, trái cây, động vật để nghe phát âm và hiện chữ tiếng Anh.</div>
      <button type="button" class="primary" id="bhOpenVisual">Mở bảng hình ảnh</button>
      <button type="button" class="mini" id="bhOpenIpa">Mở bảng phiên âm IPA</button>
      ${toastMsg ? `<div class="bh-toast">${esc(toastMsg)}</div>` : ''}
    `;
    grid.append(pathCol, side); shell.replaceChildren(top, grid);
    side.querySelector('#bhOpenVisual').onclick = () => { view = 'visual'; render(); };
    side.querySelector('#bhOpenIpa').onclick = () => { view = 'ipa'; render(); };
  }

  function renderTopic(shell) {
    const t = activeTopic;
    if (!t) { view = 'path'; render(); return; }
    const top = document.createElement('div'); top.className = 'bh-top';
    top.innerHTML = `<b>📘 ${esc(t.section)} · ${esc(t.label)}</b>`;
    const btns = document.createElement('div'); btns.className = 'mg-pills';
    btns.innerHTML = `
      <button type="button" class="mini ${displayMode === 'both' ? 'active' : ''}" data-dm="both">Hình + Chữ</button>
      <button type="button" class="mini ${displayMode === 'img' ? 'active' : ''}" data-dm="img">Chỉ hình (tự đoán)</button>
      <button type="button" class="mini" id="bhImport">＋ Nạp vào bộ từ</button>
      <button type="button" class="mini" id="bhBack">← Lộ trình</button>
    `;
    top.appendChild(btns);

    const theory = document.createElement('div');
    theory.className = 'bh-theory';
    theory.innerHTML = `<b>📖 Lý thuyết trọng tâm:</b> ${esc(t.theory || '')}`;

    const grid = document.createElement('div'); grid.className = 'bh-cards';
    grid.innerHTML = t.cards.map(([word, ipa, meaning, ico]) => `
      <button type="button" class="bh-card" data-say="${esc(word)}">
        <div style="font-size:34px">${ico}</div>
        ${displayMode === 'img' ? '<div class="sub">Bấm để nghe & hiện nghĩa</div>' : `
          <b style="font-size:17px">${esc(word)}</b>
          <div class="sub">${esc(ipa)}</div>
          <div>${esc(meaning)}</div>
        `}
      </button>
    `).join('');

    shell.replaceChildren(top, theory, grid);
    if (toastMsg) { const toast = document.createElement('div'); toast.className = 'bh-toast'; toast.textContent = toastMsg; shell.insertBefore(toast, theory); }
    btns.querySelectorAll('[data-dm]').forEach((b) => { b.onclick = () => { displayMode = b.dataset.dm; render(); }; });
    btns.querySelector('#bhImport').onclick = () => {
      const n = importToVocabDeck(t.label, t.cards.map(([w, ipa, m]) => [w, ipa, m]));
      toastMsg = n ? `Đã nạp ${n} mục vào bộ từ "${t.label}".` : 'Các mục này đã có trong bộ từ.'; render();
    };
    btns.querySelector('#bhBack').onclick = () => { toastMsg = ''; view = 'path'; render(); };
    grid.querySelectorAll('[data-say]').forEach((card, idx) => {
      card.onclick = () => {
        speakEn(card.dataset.say);
        if (displayMode === 'img' && !card.dataset.open) {
          card.dataset.open = '1';
          const [w, ipa, m] = t.cards[idx];
          card.insertAdjacentHTML('beforeend', `<div style="margin-top:4px"><b>${esc(w)}</b> <span class="sub">${esc(ipa)}</span> · ${esc(m)}</div>`);
        }
      };
    });
  }

  function renderIpa(shell) {
    const cur = selectedIpa || IPA_ITEMS[0];
    const top = document.createElement('div'); top.className = 'bh-top';
    top.innerHTML = `<b>🎙️ Phiên âm IPA · ${IPA_ITEMS.length} âm chuẩn</b>`;
    const btns = document.createElement('div'); btns.className = 'mg-pills';
    btns.innerHTML = `<button type="button" class="mini" id="bhIpaImport">＋ Nạp từ mẫu vào bộ từ</button><button type="button" class="mini" id="bhBack">← Lộ trình</button>`;
    top.appendChild(btns);

    const layout = document.createElement('div'); layout.className = 'bh-ipa-layout';
    const groups = [['mono','Nguyên âm đơn (12)'],['dip','Nguyên âm đôi (8)'],['cons','Phụ âm (24)']];
    const left = document.createElement('div'); left.style.cssText = 'display:flex;flex-direction:column;gap:12px';
    left.innerHTML = groups.map(([g, label]) => `
      <div class="bh-detail" style="padding:12px"><b>${label}</b><div class="bh-ipa-grid">
        ${IPA_ITEMS.filter((x) => x.group === g).map((x) => `
          <button type="button" class="bh-ipa-tile ${g} ${cur.sym === x.sym ? 'active' : ''}" data-sym="${esc(x.sym)}">
            <div style="font-size:19px;font-weight:900">${esc(x.sym)}</div><div class="sub">${esc(x.example)}</div>
          </button>`).join('')}
      </div></div>`).join('');

    const right = document.createElement('div'); right.className = 'bh-detail';
    right.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div>
          <h2 style="margin:0">${esc(cur.title)} <span class="sub">(${esc(cur.sym)})</span></h2>
          <div class="sub">${esc(cur.kind)} · Mẫu: <b>${esc(cur.example)}</b> ${esc(cur.ipa)}</div>
        </div>
        <div class="mg-pills">
          <button type="button" class="primary" id="bhSayTone">🎵 Đọc âm</button>
          <button type="button" class="mini" id="bhSayWord">🔊 Nghe từ</button>
        </div>
      </div>
      <div class="bh-mouth">
        <div><b>Môi</b><div class="sub">${esc(cur.mouth)}</div></div>
        <div><b>Lưỡi</b><div class="sub">${esc(cur.tongue)}</div></div>
        <div><b>Hơi</b><div class="sub">${esc(cur.breath)}</div></div>
      </div>
      <div><b>Nghe trong từ</b><div class="mg-pills" style="margin-top:6px">
        ${cur.words.map(([w, m, ipa]) => `<button type="button" class="mini" data-w="${esc(w)}">🔊 <b>${esc(w)}</b> <span class="sub">${esc(ipa)} · ${esc(m)}</span></button>`).join('')}
      </div></div>
      <div class="sub"><b>Dễ nhầm với:</b> ${esc(cur.confuse)} · <b>Mẹo nhớ:</b> ${esc(cur.tip)}</div>
      ${toastMsg ? `<div class="bh-toast">${esc(toastMsg)}</div>` : ''}
    `;
    layout.append(left, right); shell.replaceChildren(top, layout);

    btns.querySelector('#bhBack').onclick = () => { toastMsg = ''; view = 'path'; render(); };
    btns.querySelector('#bhIpaImport').onclick = () => {
      const n = importToVocabDeck('IPA ' + cur.sym, cur.words.map(([w, m, ipa]) => [w, ipa, m]));
      toastMsg = n ? `Đã nạp ${n} từ mẫu của /${cur.sym}/ vào bộ từ.` : 'Đã có sẵn trong bộ từ.'; render();
    };
    left.querySelectorAll('[data-sym]').forEach((b) => {
      b.onclick = () => { selectedIpa = IPA_ITEMS.find((x) => x.sym === b.dataset.sym) || IPA_ITEMS[0]; playIpaTone(selectedIpa); render(); };
    });
    right.querySelector('#bhSayTone').onclick = () => playIpaTone(cur);
    right.querySelector('#bhSayWord').onclick = () => speakEn(cur.example, 0.9);
    right.querySelectorAll('[data-w]').forEach((b) => { b.onclick = () => speakEn(b.dataset.w); });
  }

  function renderVisual(shell) {
    const set = VISUAL_SETS.find((x) => x.id === visualSetId) || VISUAL_SETS[0];
    const hideLabels = displayMode === 'img';
    const top = document.createElement('div'); top.className = 'bh-top';
    top.innerHTML = `<b>🖼️ Học từ vựng qua hình ảnh · ${esc(set.title)}</b>`;
    const btns = document.createElement('div'); btns.className = 'mg-pills';
    VISUAL_SETS.forEach((s) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mini' + (s.id === set.id ? ' active' : ''); b.textContent = s.title.split(' ')[0];
      b.onclick = () => { visualSetId = s.id; revealedVisual.clear(); listenTarget = null; render(); };
      btns.appendChild(b);
    });
    const toggleLbl = document.createElement('button'); toggleLbl.type = 'button'; toggleLbl.className = 'mini';
    toggleLbl.textContent = hideLabels ? 'Hiện chữ' : 'Ẩn chữ (tự đoán)';
    toggleLbl.onclick = () => { displayMode = hideLabels ? 'both' : 'img'; render(); };
    const challenge = document.createElement('button'); challenge.type = 'button'; challenge.className = 'mini primary'; challenge.textContent = '🎧 Thử thách nghe';
    challenge.onclick = () => {
      const pick = set.items[Math.floor(Math.random() * set.items.length)];
      listenTarget = pick[0]; speakEn(pick[0]); toastMsg = 'Nghe và bấm vào hình đúng!'; render();
    };
    const back = document.createElement('button'); back.type = 'button'; back.className = 'mini'; back.textContent = '← Lộ trình';
    back.onclick = () => { listenTarget = null; toastMsg = ''; view = 'path'; render(); };
    btns.append(toggleLbl, challenge, back); top.appendChild(btns);

    const grid = document.createElement('div'); grid.className = 'bh-vis-grid';
    set.items.forEach(([word, ipa, meaning, ico]) => {
      const show = !hideLabels || revealedVisual.has(word);
      const item = document.createElement('button'); item.type = 'button';
      item.className = 'bh-vis-item' + (revealedVisual.has(word) ? ' active' : '');
      item.innerHTML = `<span class="bh-vis-ico">${ico}</span>${show ? `<b>${esc(word)}</b><span class="sub">${esc(ipa)} · ${esc(meaning)}</span>` : '<span class="sub">Bấm để nghe</span>'}`;
      item.onclick = () => {
        speakEn(word); revealedVisual.add(word);
        if (listenTarget) {
          toastMsg = listenTarget === word ? `Chuẩn rồi! "${word}" (${meaning}).` : `Chưa đúng, đang nghe "${listenTarget}" — thử lại nhé!`;
          if (listenTarget === word) listenTarget = null;
        } else toastMsg = `🔊 ${word} ${ipa} — ${meaning}`;
        render();
      };
      grid.appendChild(item);
    });

    shell.replaceChildren(top);
    if (toastMsg) { const toast = document.createElement('div'); toast.className = 'bh-toast'; toast.textContent = toastMsg; shell.appendChild(toast); }
    shell.appendChild(grid);
  }

  function render() {
    if (!host) return;
    ensureStyle();
    const shell = document.createElement('div'); shell.className = 'bh-wrap';
    if (view === 'ipa') renderIpa(shell);
    else if (view === 'topic') renderTopic(shell);
    else if (view === 'visual') renderVisual(shell);
    else renderPath(shell);
    host.replaceChildren(shell);
  }

  window.BasicsHub = {
    mount(el) { host = el; view = 'path'; toastMsg = ''; listenTarget = null; render(); },
    unmount() { host = null; }
  };
})();
