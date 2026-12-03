export type Name = { ko: string; zh: string; py: string; sound: string }
export type Detail = { title: string; text: string }
export type Stop = {
  time?: string
  name: Name
  type: '이동' | '볼거리' | '식사' | '휴식' | '쇼핑'
  status?: '후보' | '확인 필요'
  summary: string
  story?: string
  sights?: Detail[]
  food?: Detail[]
  nearby?: { name: Name; note: string }[]
  tip?: string
  map?: string
}
export type Day = { date: string; weekday: string; label: string; subtitle: string; note: string; stops: Stop[] }

const n = (ko: string, zh: string, py: string, sound: string): Name => ({ ko, zh, py, sound })
export const hotel = n('노르덴 루더 타이중역점', '路得行旅台中站前館', 'Lùdé Xínglǚ Táizhōng Zhànqián Guǎn', '루더 싱뤼 타이중 잔첸 관')

export const days: Day[] = [
  {
    date: '12.05', weekday: '토', label: '도착 · 타이중 구도심', subtitle: '첫날은 가볍게, 숙소 주변부터',
    note: '도착 시간에 따라 유연하게 조정하는 자유 일정입니다. 식당과 방문 순서는 확정되지 않았어요.',
    stops: [
      { name: hotel, type: '이동', status: '확인 필요', summary: '공항 이동 후 숙소에 짐을 맡기고 여행 시작', map: hotel.zh, tip: '체크인 시간과 공항 픽업 장소는 예약 내역에서 다시 확인해 주세요.' },
      { name: n('궁원안과', '宮原眼科', 'Gōngyuán Yǎnkē', '궁위안 옌커'), type: '식사', status: '후보', summary: '옛 안과 건물을 활용한 디저트 가게', story: '일제시대 안과 건물의 외관을 살려 재생한 공간입니다. 아이스크림과 과자 선물로 유명해요.', food: [{ title: '아이스크림', text: '맛과 토핑을 고른 뒤 주문합니다. 대기줄이 길면 외관만 보고 이동해도 좋아요.' }], nearby: [{ name: n('제4신용합작소', '第四信用合作社', 'Dìsì Xìnyòng Hézuòshè', '디쓰 신용 허쭤서'), note: '궁원안과와 같은 계열의 디저트 공간' }], map: '宮原眼科 台中' },
      { name: n('심계신촌', '審計新村', 'Shěnjì Xīncūn', '선지 신춘'), type: '쇼핑', status: '후보', summary: '작은 상점과 주말 마켓 산책', story: '옛 공무원 숙소를 창작 상점과 공방의 거리로 바꾼 곳입니다.', sights: [{ title: '주말 마켓', text: '토요일 마켓 운영과 참여 상점은 당일 공지를 확인해 주세요.' }], nearby: [{ name: n('초오도', '草悟道', 'Cǎowùdào', '차오우다오'), note: '가까운 녹지 산책길' }, { name: n('근미성품', '勤美誠品綠園道', 'Qínměi Chéngpǐn Lǜyuándào', '친메이 청핀 뤼위안다오'), note: '실내 쇼핑과 식사 대안' }], map: '審計新村' }
    ]
  },
  {
    date: '12.06', weekday: '일', label: '장화 · 루강 · 해안', subtitle: '차량 투어 09:00–19:00',
    note: '예약된 큰 동선은 숙소 → 무지개마을 → 루강 → 가오메이습지 → 펑지아 야시장입니다. 아래 추가 경유지와 시간은 제안안으로 기사님 확인이 필요해요.',
    stops: [
      { time: '09:00', name: hotel, type: '이동', summary: '숙소에서 차량 탑승', map: hotel.zh },
      { time: '09:25', name: n('무지개마을', '彩虹眷村', 'Cǎihóng Juàncūn', '차이훙 쥐안춘'), type: '볼거리', summary: '색색의 벽화와 짧은 사진 산책', story: '퇴역 군인 황융푸가 오래된 군인 가족 마을의 벽과 집에 그림을 그리며 알려졌습니다.', sights: [{ title: '벽화 골목', text: '규모가 크지 않아 짧게 둘러보고 사진을 남기기 좋습니다.' }], tip: '현장 개방 범위는 변경될 수 있어 출발 전 확인해 주세요.', map: '彩虹眷村 台中' },
      { time: '10:25', name: n('팔괘산 대불', '八卦山大佛', 'Bāguàshān Dàfó', '바과산 따포'), type: '볼거리', status: '후보', summary: '장화 시내가 내려다보이는 대불', story: '팔괘산의 거대한 석가모니 불상은 장화의 대표 상징입니다.', sights: [{ title: '전망', text: '불상 앞 광장과 주변에서 장화 시내를 바라볼 수 있습니다.' }], tip: '차량 투어에 추가 경유가 가능한지 기사님에게 확인해 주세요.', map: '八卦山大佛' },
      { time: '11:50', name: n('루강', '鹿港', 'Lùgǎng', '루강'), type: '볼거리', summary: '점심과 옛거리 도보 관광', story: '루강은 청대에 항구와 무역으로 번성했습니다. 하천 퇴적과 항구 기능의 쇠퇴 뒤에도 사원, 골목, 전통 상점이 남아 있습니다.', sights: [{ title: '루강 옛거리 · 鹿港老街', text: '붉은 벽돌 거리와 오래된 상점을 천천히 걸어보세요.' }, { title: '용산사 · 鹿港龍山寺', text: '목조 건축과 조각을 볼 수 있는 오래된 사원입니다.' }, { title: '천후궁 · 鹿港天后宮', text: '바다의 수호신 마조 신앙을 엿볼 수 있습니다.' }, { title: '모루샹 · 摸乳巷', text: '사람 둘이 비켜가기 어려운 좁은 골목입니다.' }], food: [{ title: '굴전 · 蚵仔煎', text: '굴과 달걀, 전분을 구워 달콤한 소스와 먹는 대만식 간식.' }, { title: '고기 찐빵 · 肉包', text: '루강의 대표 간식. 이동 중 먹거나 선물로 사기 좋아요.' }, { title: '우설병 · 牛舌餅', text: '혀 모양으로 길쭉한 전통 과자.' }], nearby: [{ name: n('아전육포', '阿振肉包', 'Āzhèn Ròubāo', '아전 러우바오'), note: '고기 찐빵 후보 · 영업 여부 확인' }, { name: n('옥진재', '玉珍齋', 'Yùzhēnzhāi', '위전자이'), note: '전통 과자 후보 · 영업 여부 확인' }], tip: '점심 식당은 예약된 곳이 없습니다. 7명 좌석과 영업시간을 현장에서 확인해 주세요.', map: '鹿港老街' },
      { time: '15:00', name: n('우치 관광어항', '梧棲觀光漁港', 'Wúqī Guānguāng Yúgǎng', '우치 관광 위강'), type: '식사', status: '후보', summary: '수산시장과 해산물 간식', story: '타이중 해안의 어항으로 수산물 판매와 식당가가 모여 있습니다.', food: [{ title: '구운 오징어 · 烤魷魚', text: '간식으로 먹기 좋고, 주문 전 가격을 확인하세요.' }, { title: '해산물 요리', text: '시세·조리비·인원에 맞는 양을 먼저 물어보세요.' }], tip: '가오메이 일몰 시간을 우선으로 보고, 시간이 부족하면 생략하세요.', map: '梧棲觀光漁港' },
      { time: '15:55', name: n('가오메이습지', '高美濕地', 'Gāoměi Shīdì', '가오메이 스디'), type: '볼거리', summary: '습지 생태와 해안 일몰', story: '갯벌과 하구 생태를 보호하는 습지입니다. 풍력발전기와 얕은 물에 비친 하늘이 풍경을 만듭니다.', sights: [{ title: '데크 산책', text: '생태 보호를 위해 정해진 길만 이용하세요. 개방은 조위와 날씨에 따라 달라집니다.' }, { title: '일몰', text: '12월에는 해가 일찍 지므로 도착·출발 시간을 기사님과 다시 맞추세요.' }], tip: '당일 데크 개방 공지와 날씨를 확인하세요.', map: '高美濕地' },
      { time: '19:00 전', name: n('펑지아 야시장', '逢甲夜市', 'Féngjiǎ Yèshì', '펑지아 예스'), type: '식사', summary: '차량 하차, 저녁과 자유 쇼핑', food: [{ title: '대장포소장 · 大腸包小腸', text: '찹쌀 소시지에 고기 소시지를 끼운 야시장 간식.' }, { title: '계란전병 · 蛋餅', text: '간단히 나눠 먹기 좋은 대만식 전병.' }, { title: '닭튀김 · 雞排', text: '한 장이 커서 가족끼리 나눠 먹기 좋아요.' }], tip: '식사 후 숙소 복귀 교통은 별도로 계획해 주세요.', map: '逢甲夜市' }
    ]
  },
  {
    date: '12.07', weekday: '월', label: '푸리 · 일월담', subtitle: '차량 투어 08:00–18:00',
    note: '예약된 큰 동선은 숙소 → 푸리 → 일월담 → 숙소입니다. 세부 장소와 배 시간은 아직 확정되지 않았고, 제안 일정은 빠듯할 수 있어요.',
    stops: [
      { time: '08:00', name: hotel, type: '이동', summary: '숙소에서 차량 탑승', map: hotel.zh },
      { time: '09:10', name: n('청바오 셴유탸오', '埔里清寶鹹油條總店', 'Pǔlǐ Qīngbǎo Xián Yóutiáo Zǒngdiàn', '푸리 칭바오 셴 요우탸오 쭝뎬'), type: '식사', status: '후보', summary: '푸리식 아침 식사 후보', food: [{ title: '짭짤한 유탸오 · 鹹油條', text: '튀긴 빵에 달걀 등을 곁들이는 푸리의 아침 간식.' }], tip: '조기 품절 가능성이 있어 영업과 재고를 확인하세요.', map: '埔里清寶鹹油條總店' },
      { time: '09:45', name: n('푸리 양조장', '埔里酒廠', 'Pǔlǐ Jiǔchǎng', '푸리 지우창'), type: '볼거리', status: '후보', summary: '소흥주와 지역 특산품', story: '푸리는 물과 기후로 주조 문화가 발달했으며 양조장에서는 관련 전시와 특산품을 볼 수 있습니다.', sights: [{ title: '전시와 기념품', text: '술 관련 전시와 지역 과자를 짧게 둘러보세요.' }], map: '埔里酒廠' },
      { time: '10:15', name: n('대만 지리중심비', '臺灣地理中心碑', 'Táiwān Dìlǐ Zhōngxīn Bēi', '타이완 디리 중신 베이'), type: '볼거리', status: '후보', summary: '푸리의 지리 표지', story: '대만 지리 중심을 기념하는 표지와 산책 공간입니다.', map: '臺灣地理中心碑' },
      { time: '10:35', name: n('호두산 전망대', '虎頭山觀景平台', 'Hǔtóushān Guānjǐng Píngtái', '후터우산 관징 핑타이'), type: '볼거리', status: '확인 필요', summary: '푸리 분지를 바라보는 전망', tip: '차량 직접 진입 가능 여부와 걷는 거리를 기사님에게 확인해 주세요.', map: '虎頭山觀景平台 埔里' },
      { time: '11:10', name: n('보호궁 지모묘', '寶湖宮天地堂地母廟', 'Bǎohúgōng Tiāndìtáng Dìmǔmiào', '바오후궁 톈디탕 디무먀오'), type: '볼거리', status: '후보', summary: '푸리 산자락의 사원', story: '지모 신앙과 푸른 지붕, 산을 배경으로 한 계단 풍경이 특징입니다.', map: '寶湖宮天地堂地母廟' },
      { time: '11:55', name: n('야뱌오 식당', '亞標小吃部', 'Yàbiāo Xiǎochībù', '야뱌오 샤오츠부'), type: '식사', status: '후보', summary: '푸리 점심 식당 후보', food: [{ title: '면과 만두', text: '메뉴와 당일 영업을 확인한 뒤 7명 좌석을 문의하세요.' }], map: '亞標小吃部 埔里' },
      { time: '12:50', name: n('니나 초콜릿 성', '妮娜巧克力夢想城堡', 'Nīnà Qiǎokèlì Mèngxiǎng Chéngbǎo', '니나 차오커리 멍샹 청바오'), type: '휴식', status: '후보', summary: '초콜릿과 젤라또 휴식', tip: '입장권·영업시간을 확인하고 시간이 빠듯하면 생략하세요.', map: '妮娜巧克力夢想城堡' },
      { time: '13:45', name: n('수이서 선착장', '水社碼頭', 'Shuǐshè Mǎtóu', '수이서 마터우'), type: '이동', status: '확인 필요', summary: '유람선 표와 배 시간 확인', story: '일월담은 대만 중부의 큰 호수로, 수이서·현광사·이다사오를 잇는 배가 운항합니다.', tip: '수이서 → 현광사 → 이다사오 방향입니다. 마지막 배와 현장 배차를 확인하세요.', map: '水社碼頭' },
      { time: '14:00', name: n('현광사', '玄光寺', 'Xuánguāng Sì', '쉬안광 쓰'), type: '볼거리', status: '후보', summary: '유람선 첫 하선지', sights: [{ title: '호숫가 전망', text: '짧게 내려 사원과 호수를 보고 다음 배를 타세요.' }], food: [{ title: '버섯 차계란 · 香菇茶葉蛋', text: '현광사 선착장 주변의 유명한 간식.' }], map: '玄光寺 日月潭' },
      { time: '15:00', name: n('이다사오', '伊達邵', 'Yīdáshào', '이다사오'), type: '식사', status: '후보', summary: '옛거리 산책과 간식', story: '일월담 주변 타오족 문화와 상점, 먹거리를 만날 수 있는 지역입니다.', food: [{ title: '산돼지 소시지 · 山豬肉香腸', text: '대표 길거리 간식. 주문 전 매운맛 여부를 확인하세요.' }, { title: '좁쌀 모찌 · 小米麻糬', text: '현지식 달콤한 간식.' }], tip: '기사님과 재합류 위치를 미리 정하세요.', map: '伊達邵老街' },
      { time: '16:00', name: n('문무묘', '文武廟', 'Wénwǔ Miào', '원우 먀오'), type: '볼거리', status: '후보', summary: '호수를 내려다보는 사원', story: '문신과 무신을 함께 모시는 사원으로, 일월담을 바라보는 전망이 좋습니다.', map: '日月潭文武廟' },
      { time: '18:00 전', name: hotel, type: '이동', summary: '숙소 복귀 · 차량 투어 종료', map: hotel.zh }
    ]
  },
  {
    date: '12.08', weekday: '화', label: '타이중 시내 · 휴식', subtitle: '자유 일정',
    note: '아래 방문지는 추천 후보입니다. 온천 예약, 이동 방법, 식당 영업은 확인되지 않았어요.',
    stops: [
      { name: n('제2시장', '臺中第二市場', "Táizhōng Dì'èr Shìchǎng", '타이중 디얼 스창'), type: '식사', status: '후보', summary: '시장 아침 식사', story: '타이중 구도심의 오래된 시장으로 현지 음식과 상점이 모여 있습니다.', food: [{ title: '무떡 · 蘿蔔糕', text: '겉을 구운 대만식 무떡.' }, { title: '육조반 · 肉燥飯', text: '양념한 돼지고기를 얹은 밥.' }], map: '臺中第二市場' },
      { name: n('일광온천', '台中日光溫泉會館', 'Táizhōng Rìguāng Wēnquán Huìguǎn', '타이중 르광 원취안 후이관'), type: '휴식', status: '후보', summary: '가족 온천 휴식', tip: '7명 예약 가능 여부, 화요일 운영시간, 수영복·수영모 규정을 공식 사이트에서 확인하세요.', map: '台中日光溫泉會館' },
      { name: n('국립 타이중 가극원', '臺中國家歌劇院', 'Táizhōng Guójiā Gējùyuàn', '타이중 궈자 거쥐위안'), type: '볼거리', status: '후보', summary: '곡면 건축과 실내 관람', story: '건축가 이토 도요오가 설계한 곡선형 공연장입니다. 건물 안팎의 공간 자체가 볼거리입니다.', map: '臺中國家歌劇院' },
      { name: n('초오도', '草悟道', 'Cǎowùdào', '차오우다오'), type: '쇼핑', status: '후보', summary: '녹지 산책과 근처 쇼핑', nearby: [{ name: n('근미성품', '勤美誠品綠園道', 'Qínměi Chéngpǐn Lǜyuándào', '친메이 청핀 뤼위안다오'), note: '쇼핑과 식사 장소' }], map: '草悟道 台中' }
    ]
  },
  {
    date: '12.09', weekday: '수', label: '마지막 산책 · 귀국', subtitle: '이동 여유를 넉넉히',
    note: '귀국편 출발은 18:30으로 공유되었지만 공항·체크인·이동 세부 시간은 예약 내역에서 다시 확인해 주세요.',
    stops: [
      { name: hotel, type: '이동', status: '확인 필요', summary: '체크아웃과 짐 보관 가능 여부 확인', map: hotel.zh },
      { name: n('타이중역 주변', '臺中車站', 'Táizhōng Chēzhàn', '타이중 처잔'), type: '쇼핑', status: '후보', summary: '가벼운 식사와 기념품 구매', tip: '공항 이동 시간을 먼저 정한 뒤 남은 시간에만 산책하세요.', map: '臺中車站' },
      { name: n('타이중 공항', '臺中國際機場', 'Táizhōng Guójì Jīchǎng', '타이중 궈지 지창'), type: '이동', status: '확인 필요', summary: '귀국편 체크인', tip: '출발 공항과 항공편 시간을 항공권에서 재확인하세요.', map: '臺中國際機場' }
    ]
  }
]

export const phrases = [
  { category: '기본', ko: '안녕하세요', zh: '你好', py: 'Nǐ hǎo', sound: '니 하오' },
  { category: '기본', ko: '감사합니다', zh: '謝謝', py: 'Xièxie', sound: '셰셰' },
  { category: '기본', ko: '죄송합니다', zh: '不好意思', py: 'Bù hǎoyìsi', sound: '부 하오이쓰' },
  { category: '기본', ko: '한국어 할 줄 아세요?', zh: '你會說韓文嗎？', py: 'Nǐ huì shuō Hánwén ma?', sound: '니 후이 슈어 한원 마?' },
  { category: '이동', ko: '여기로 가 주세요', zh: '請帶我們去這裡。', py: 'Qǐng dài wǒmen qù zhèlǐ.', sound: '칭 따이 워먼 취 쩌리' },
  { category: '이동', ko: '여기서 내려 주세요', zh: '請在這裡下車。', py: 'Qǐng zài zhèlǐ xiàchē.', sound: '칭 짜이 쩌리 샤처' },
  { category: '식당', ko: '일곱 명이에요', zh: '我們有七位。', py: 'Wǒmen yǒu qī wèi.', sound: '워먼 요우 치 웨이' },
  { category: '식당', ko: '이거 하나 주세요', zh: '請給我一份這個。', py: 'Qǐng gěi wǒ yí fèn zhège.', sound: '칭 게이 워 이 펀 쩌거' },
  { category: '식당', ko: '맵지 않게 해 주세요', zh: '請不要辣。', py: 'Qǐng bú yào là.', sound: '칭 부 야오 라' },
  { category: '식당', ko: '추천 메뉴가 뭐예요?', zh: '有什麼推薦的？', py: 'Yǒu shénme tuījiàn de?', sound: '요우 선머 투이젠 더?' },
  { category: '식당', ko: '계산해 주세요', zh: '請結帳。', py: 'Qǐng jiézhàng.', sound: '칭 지에장' },
  { category: '도움', ko: '화장실이 어디예요?', zh: '洗手間在哪裡？', py: 'Xǐshǒujiān zài nǎlǐ?', sound: '시쇼우젠 짜이 나리?' },
  { category: '도움', ko: '도와주세요', zh: '請幫幫我。', py: 'Qǐng bāngbang wǒ.', sound: '칭 방방 워' },
  { category: '도움', ko: '천천히 말씀해 주세요', zh: '請說慢一點。', py: 'Qǐng shuō màn yìdiǎn.', sound: '칭 슈어 만 이뎬' }
]

export const numbers = [
  ['0', '零', 'líng', '링'], ['1', '一', 'yī', '이'], ['2', '二', 'èr', '얼'], ['3', '三', 'sān', '싼'],
  ['4', '四', 'sì', '쓰'], ['5', '五', 'wǔ', '우'], ['6', '六', 'liù', '리우'], ['7', '七', 'qī', '치'],
  ['8', '八', 'bā', '빠'], ['9', '九', 'jiǔ', '지우'], ['10', '十', 'shí', '스'],
  ['100', '一百', 'yì bǎi', '이 바이'], ['1,000', '一千', 'yì qiān', '이 첸']
]
