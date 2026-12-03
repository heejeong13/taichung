import type { Name } from './data'

export type CityArea = 'oldtown' | 'west' | 'north' | 'newtown'
export type CityAttraction = {
  id: number
  area: CityArea
  name: Name
  english: string
  location: string
  address: string
  hours: string
  indoorHours: string
  closure: string
  duration: string
  categories: string[]
  intro: string
  sights: string[]
  food: string[]
  shopping: string[]
  visitTip: string
  note: string
  priority: 'S' | 'A' | 'B'
  planned: boolean
}

// 사용자가 제공한 관광 메모를 정리한 데이터입니다. 운영시간·휴관은 방문 전 재확인하세요.
export const cityAttractions: CityAttraction[] = [
  {
    "id": 1,
    "area": "oldtown",
    "name": {
      "ko": "궁원안과",
      "zh": "宮原眼科",
      "py": "Gōngyuán Yǎnkē",
      "sound": "궁위안 옌커"
    },
    "english": "Miyahara",
    "location": "중구 중산로 20호",
    "address": "台中市中區中山路20號",
    "hours": "10:00~22:00",
    "indoorHours": "",
    "closure": "",
    "duration": "40~60분",
    "categories": [
      "역사",
      "디저트",
      "기념품"
    ],
    "intro": "1927년 일본인 안과 의사가 운영하던 병원을 리모델링한 디저트 및 기념품 전문점. 과거 건축물의 외벽을 보존하면서 내부를 고풍스러운 도서관처럼 꾸몄다.",
    "sights": [
      "해리포터를 연상시키는 대형 서가",
      "높은 천장과 유리 지붕",
      "역사적인 붉은 벽돌 외관",
      "화려한 디저트 패키지"
    ],
    "food": [
      "아이스크림",
      "펑리수",
      "누가 크래커",
      "초콜릿"
    ],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "S",
    "planned": false
  },
  {
    "id": 2,
    "area": "oldtown",
    "name": {
      "ko": "제4신용합작사",
      "zh": "第四信用合作社",
      "py": "Dìsì Xìnyòng Hézuòshè",
      "sound": "디쓰 신용 허쭤서"
    },
    "english": "Fourth Credit Union",
    "location": "중구 중산로 72호",
    "address": "台中市中區中山路72號",
    "hours": "대체로 10:00~21:00",
    "indoorHours": "",
    "closure": "",
    "duration": "30~45분",
    "categories": [
      "디저트",
      "역사",
      "카페"
    ],
    "intro": "옛 금융기관 건물을 개조한 디저트 매장. 궁원안과와 같은 브랜드에서 운영한다.",
    "sights": [
      "옛 은행 건축물",
      "금고를 활용한 인테리어",
      "복고풍 실내 공간"
    ],
    "food": [
      "아이스크림 선데",
      "와플",
      "대만식 빙수"
    ],
    "shopping": [],
    "visitTip": "",
    "note": "궁원안과와 가까워 함께 방문하기 좋다.",
    "priority": "A",
    "planned": false
  },
  {
    "id": 3,
    "area": "oldtown",
    "name": {
      "ko": "타이중 구역사",
      "zh": "臺中舊車站",
      "py": "Táizhōng Jiù Chēzhàn",
      "sound": "타이중 지우 처잔"
    },
    "english": "Old Taichung Railway Station",
    "location": "중구 타이중역 앞",
    "address": "",
    "hours": "외관 상시 관람",
    "indoorHours": "",
    "closure": "",
    "duration": "15~25분",
    "categories": [
      "역사",
      "건축"
    ],
    "intro": "1917년에 완공된 일제강점기 철도역. 타이중의 근대 발전을 보여주는 대표적인 역사 건축물.",
    "sights": [
      "붉은 벽돌 외벽",
      "바로크풍 건축 양식",
      "중앙 시계탑",
      "야간 조명"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "A",
    "planned": false
  },
  {
    "id": 4,
    "area": "oldtown",
    "name": {
      "ko": "타이중역 철도문화원구",
      "zh": "臺中驛鐵道文化園區",
      "py": "Táizhōng Yì Tiědào Wénhuà Yuánqū",
      "sound": "타이중 이 톄다오 원화 위안취"
    },
    "english": "Taichung Railway Cultural Park",
    "location": "타이중역 및 구역사 주변",
    "address": "",
    "hours": "야외 개방, 실내 시설별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "30~60분",
    "categories": [
      "역사",
      "철도",
      "문화"
    ],
    "intro": "옛 철도시설과 기차역 주변을 활용하여 조성한 철도문화 복합공간.",
    "sights": [
      "옛 철도 선로",
      "철도 관련 전시",
      "기차와 역사 건축물",
      "철도 테마 상점"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 5,
    "area": "oldtown",
    "name": {
      "ko": "타이중 제2시장",
      "zh": "臺中第二市場",
      "py": "Táizhōng Dì'èr Shìchǎng",
      "sound": "타이중 디얼 스창"
    },
    "english": "Taichung Second Market",
    "location": "중구 삼민로 2단 87호",
    "address": "台中市中區三民路二段87號",
    "hours": "대체로 07:00~15:00",
    "indoorHours": "",
    "closure": "점포별 상이",
    "duration": "45~75분",
    "categories": [
      "전통시장",
      "먹거리"
    ],
    "intro": "1917년 개설된 전통시장으로, 타이중 현지인들의 아침 식사 명소.",
    "sights": [
      "방사형 시장 구조",
      "육각형 중앙 건축물",
      "전통적인 대만 시장 풍경"
    ],
    "food": [
      "루러우판 (滷肉飯)",
      "무떡 (蘿蔔糕)",
      "고기완자 (肉丸)",
      "대만식 소시지",
      "홍차"
    ],
    "shopping": [],
    "visitTip": "오전 8~11시",
    "note": "",
    "priority": "S",
    "planned": false
  },
  {
    "id": 6,
    "area": "oldtown",
    "name": {
      "ko": "류촨 수변산책로",
      "zh": "柳川水岸景觀步道",
      "py": "Liǔchuān Shuǐ'àn Jǐngguān Bùdào",
      "sound": "류촨 쉐이안 징관 부다오"
    },
    "english": "Liuchuan Riverside Walk",
    "location": "중구 류촨서로 일대",
    "address": "",
    "hours": "상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "20~40분",
    "categories": [
      "산책",
      "야경"
    ],
    "intro": "도심 하천을 정비하여 조성한 수변 산책 공간.",
    "sights": [
      "하천을 따라 이어지는 산책로",
      "다리와 조경시설",
      "야간 조명",
      "계절별 조명 장식"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "일몰 이후",
    "note": "크리스마스 조명 행사는 별도 확인 필요",
    "priority": "A",
    "planned": false
  },
  {
    "id": 7,
    "area": "oldtown",
    "name": {
      "ko": "뤼촨 수변산책로",
      "zh": "綠川水岸廊道",
      "py": "Lǜchuān Shuǐ'àn Lángdào",
      "sound": "뤼촨 쉐이안 랑다오"
    },
    "english": "Green River Waterfront Corridor",
    "location": "타이중역 서쪽, 궁원안과 주변",
    "address": "",
    "hours": "상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "15~30분",
    "categories": [
      "산책",
      "야경"
    ],
    "intro": "타이중역 주변의 오래된 하천을 복원하여 조성한 도심 수변공간.",
    "sights": [
      "도심 속 물길",
      "다리와 수변 조명",
      "주변 역사 건축물",
      "야간 사진 명소"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 8,
    "area": "oldtown",
    "name": {
      "ko": "타이중 시역소",
      "zh": "臺中市役所",
      "py": "Táizhōng Shìyìsuǒ",
      "sound": "타이중 스이쒀"
    },
    "english": "Taichung Shiyakusho",
    "location": "중구 민취안로 97호",
    "address": "台中市中區民權路97號",
    "hours": "실내 운영시간 별도 확인",
    "indoorHours": "",
    "closure": "",
    "duration": "20~40분",
    "categories": [
      "역사",
      "건축",
      "문화"
    ],
    "intro": "일제강점기 행정업무에 사용되던 서양식 역사 건축물.",
    "sights": [
      "바로크풍 외관",
      "원형 돔 지붕",
      "고전적인 기둥과 창문",
      "역사적인 실내 공간"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 9,
    "area": "oldtown",
    "name": {
      "ko": "계광가 상점거리",
      "zh": "繼光街商圈",
      "py": "Jìguāngjiē Shāngquān",
      "sound": "지광제 상취안"
    },
    "english": "Jiguang Street Shopping District",
    "location": "중구 지광가 일대",
    "address": "",
    "hours": "점포별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "30~45분",
    "categories": [
      "쇼핑",
      "먹거리",
      "골목"
    ],
    "intro": "타이중 구도심의 오래된 상점과 길거리 음식점이 모여 있는 상권.",
    "sights": [
      "오래된 상가 건물",
      "대만식 골목 풍경",
      "현지 음식점"
    ],
    "food": [
      "지파이",
      "대만식 튀김",
      "길거리 간식"
    ],
    "shopping": [],
    "visitTip": "11:00~21:00",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 10,
    "area": "oldtown",
    "name": {
      "ko": "타이중 문화자산원구",
      "zh": "文化部文化資產園區",
      "py": "Wénhuàbù Wénhuà Zīchǎn Yuánqū",
      "sound": "원화부 원화 쯔찬 위안취"
    },
    "english": "Cultural Heritage Park",
    "location": "남구 푸싱로 3단 362호",
    "address": "台中市南區復興路三段362號",
    "hours": "야외 06:00~22:00",
    "indoorHours": "전시시설별 상이",
    "closure": "",
    "duration": "40~70분",
    "categories": [
      "역사",
      "예술",
      "전시"
    ],
    "intro": "옛 양조장 시설을 보존하고 재생하여 만든 문화예술 복합공간.",
    "sights": [
      "붉은 벽돌 공장 건물",
      "산업유산 건축물",
      "문화예술 기획 전시",
      "야외 광장"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 11,
    "area": "west",
    "name": {
      "ko": "심계신촌",
      "zh": "審計新村",
      "py": "Shěnjì Xīncūn",
      "sound": "선지 신춘"
    },
    "english": "Shenji New Village",
    "location": "서구 민성로 368항 일대",
    "address": "台中市西區民生路368巷",
    "hours": "상점 대체로 11:00~19:00",
    "indoorHours": "",
    "closure": "",
    "duration": "60~90분",
    "categories": [
      "감성거리",
      "쇼핑",
      "카페"
    ],
    "intro": "과거 공무원 숙소를 청년 창업 및 문화예술 공간으로 재생한 마을.",
    "sights": [
      "오래된 관사 건축물",
      "주말 플리마켓",
      "핸드메이드 소품",
      "독립 브랜드 매장",
      "2층 연결 통로"
    ],
    "food": [],
    "shopping": [
      "엽서",
      "문구류",
      "액세서리",
      "디자인 소품"
    ],
    "visitTip": "토요일, 일요일",
    "note": "",
    "priority": "S",
    "planned": true
  },
  {
    "id": 12,
    "area": "west",
    "name": {
      "ko": "초오도",
      "zh": "草悟道",
      "py": "Cǎowùdào",
      "sound": "차오우다오"
    },
    "english": "Calligraphy Greenway",
    "location": "서구 공익로 및 관첸로 일대",
    "address": "",
    "hours": "상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "30~60분",
    "categories": [
      "산책",
      "문화",
      "거리"
    ],
    "intro": "자연과학박물관과 국립대만미술관 일대를 연결하는 도심 녹지 문화거리.",
    "sights": [
      "가로수 산책로",
      "거리 예술 작품",
      "거리 공연",
      "감성 카페",
      "디자인 상점"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "A",
    "planned": false
  },
  {
    "id": 13,
    "area": "west",
    "name": {
      "ko": "친메이 성품녹원도",
      "zh": "勤美誠品綠園道",
      "py": "Qínměi Chéngpǐn Lǜyuándào",
      "sound": "친메이 청핀 뤼위안다오"
    },
    "english": "CMP Block / Park Lane by CMP",
    "location": "서구 공익로 68호",
    "address": "台中市西區公益路68號",
    "hours": "대체로 11:00~21:30",
    "indoorHours": "",
    "closure": "",
    "duration": "45~90분",
    "categories": [
      "쇼핑",
      "서점",
      "라이프스타일"
    ],
    "intro": "성품서점과 패션 및 라이프스타일 브랜드가 입점한 복합 쇼핑공간.",
    "sights": [
      "식물로 꾸며진 건물 외벽",
      "성품서점",
      "대만 디자인 브랜드",
      "주변 거리 공연"
    ],
    "food": [],
    "shopping": [
      "문구류",
      "책",
      "패션",
      "생활용품"
    ],
    "visitTip": "",
    "note": "",
    "priority": "A",
    "planned": false
  },
  {
    "id": 14,
    "area": "west",
    "name": {
      "ko": "국립대만미술관",
      "zh": "國立臺灣美術館",
      "py": "Guólì Táiwān Měishùguǎn",
      "sound": "궈리 타이완 메이슈관"
    },
    "english": "National Taiwan Museum of Fine Arts",
    "location": "서구 우취안서로 1단 2호",
    "address": "台中市西區五權西路一段2號",
    "hours": "화요일~금요일: 09:00~17:00 / 토요일~일요일: 09:00~18:00 / 월요일: 휴관",
    "indoorHours": "",
    "closure": "",
    "duration": "90~120분",
    "categories": [
      "미술관",
      "예술"
    ],
    "intro": "대만의 근현대 미술과 다양한 기획 전시를 관람할 수 있는 국립미술관.",
    "sights": [
      "대만 현대미술",
      "회화 및 조각 작품",
      "기획 전시",
      "야외 조각공원",
      "미술관 건축"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 15,
    "area": "west",
    "name": {
      "ko": "타이중 문학관",
      "zh": "臺中文學館",
      "py": "Táizhōng Wénxuéguǎn",
      "sound": "타이중 원쉐관"
    },
    "english": "Taichung Literature Museum",
    "location": "서구 러췬가 38호",
    "address": "台中市西區樂群街38號",
    "hours": "야외 개방, 실내 전시시설 별도",
    "indoorHours": "",
    "closure": "",
    "duration": "30~50분",
    "categories": [
      "역사",
      "문학",
      "건축"
    ],
    "intro": "과거 일본식 경찰 관사를 보존하여 만든 문학 및 문화 전시공간.",
    "sights": [
      "일본식 목조 건축",
      "오래된 반얀트리",
      "대만 문학 전시",
      "전통 정원"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 16,
    "area": "west",
    "name": {
      "ko": "국가만화박물관",
      "zh": "國家漫畫博物館",
      "py": "Guójiā Mànhuà Bówùguǎn",
      "sound": "궈자 만화 보우관"
    },
    "english": "National Taiwan Museum of Comics",
    "location": "서구 린선로 33호",
    "address": "台中市西區林森路33號",
    "hours": "대체로 10:00~18:00",
    "indoorHours": "",
    "closure": "월요일 여부 및 전시별 운영 확인 필요",
    "duration": "50~80분",
    "categories": [
      "만화",
      "역사",
      "전시"
    ],
    "intro": "일제강점기 형무소 관련 관사와 무도장 등을 활용한 만화문화 전시시설.",
    "sights": [
      "일본식 역사 건축물",
      "대만 만화 전시",
      "만화 캐릭터 및 원화",
      "옛 무도장",
      "정원과 산책로"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "A",
    "planned": false
  },
  {
    "id": 17,
    "area": "west",
    "name": {
      "ko": "판타지 스토리 녹광계획",
      "zh": "范特喜文創聚落 綠光計畫",
      "py": "Fàntèxǐ Wénchuàng Jùluò Lǜguāng Jìhuà",
      "sound": "판터시 원촹 쥐뤄 뤼광 지화"
    },
    "english": "Fantasy Story Green Ray",
    "location": "서구 중싱1항 일대",
    "address": "台中市西區中興一巷",
    "hours": "매장별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "30~50분",
    "categories": [
      "감성거리",
      "쇼핑",
      "카페"
    ],
    "intro": "오래된 연립주택을 활용하여 조성한 소규모 문화창작 골목.",
    "sights": [
      "오래된 건물과 식물 장식",
      "독립 브랜드",
      "디자인 소품샵",
      "복고풍 골목"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "11:00~18:00",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 18,
    "area": "west",
    "name": {
      "ko": "PARK2 초오광장",
      "zh": "PARK2 草悟廣場",
      "py": "PARK2 Cǎowù Guǎngchǎng",
      "sound": "파크투 차오우 광창"
    },
    "english": "PARK2 Caowu Square",
    "location": "서구 잉차이로 534호 일대",
    "address": "台中市西區英才路534號",
    "hours": "야외 개방, 매장별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "30~60분",
    "categories": [
      "쇼핑",
      "건축",
      "감성공간"
    ],
    "intro": "지하로 이어지는 계단형 광장과 음식점, 라이프스타일 매장이 결합된 복합공간.",
    "sights": [
      "독특한 광장 건축",
      "식물과 조경",
      "디자인 브랜드",
      "야외 휴식공간"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 19,
    "area": "west",
    "name": {
      "ko": "중신시장",
      "zh": "忠信市場",
      "py": "Zhōngxìn Shìchǎng",
      "sound": "중신 스창"
    },
    "english": "Zhongxin Market",
    "location": "서구 우취안서로 1단 일대",
    "address": "",
    "hours": "점포별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "20~40분",
    "categories": [
      "예술",
      "골목",
      "시장"
    ],
    "intro": "오래된 전통시장 공간에 예술가들의 작업실과 소규모 갤러리가 들어선 문화공간.",
    "sights": [
      "오래된 시장 복도",
      "복고풍 골목",
      "독립 갤러리",
      "예술가 작업실"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "낮 시간대",
    "note": "입점 매장 및 운영 여부 확인 필요",
    "priority": "B",
    "planned": false
  },
  {
    "id": 20,
    "area": "west",
    "name": {
      "ko": "미술원도",
      "zh": "美術園道",
      "py": "Měishù Yuándào",
      "sound": "메이슈 위안다오"
    },
    "english": "Art Museum Parkway",
    "location": "서구 우취안서로 및 미술관 주변",
    "address": "",
    "hours": "상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "20~40분",
    "categories": [
      "산책",
      "카페",
      "음식거리"
    ],
    "intro": "국립대만미술관 주변에 조성된 녹지 거리로 다양한 레스토랑과 카페가 위치한다.",
    "sights": [
      "가로수 산책로",
      "개성 있는 레스토랑 건축물",
      "야외 조형물",
      "여유로운 거리 풍경"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 21,
    "area": "north",
    "name": {
      "ko": "타이중공원",
      "zh": "臺中公園",
      "py": "Táizhōng Gōngyuán",
      "sound": "타이중 궁위안"
    },
    "english": "Taichung Park",
    "location": "북구 솽스루 1단 65호",
    "address": "台中市北區雙十路一段65號",
    "hours": "상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "40~60분",
    "categories": [
      "공원",
      "역사",
      "산책"
    ],
    "intro": "1903년 조성된 타이중의 대표적인 역사공원. 타이중 시민들의 오랜 휴식 공간이다.",
    "sights": [
      "호수 위 쌍둥이 정자 (湖心亭)",
      "인공호수",
      "오래된 나무",
      "호수 주변 산책로",
      "역사적 기념물"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "A",
    "planned": false
  },
  {
    "id": 22,
    "area": "north",
    "name": {
      "ko": "이중상권",
      "zh": "一中商圈",
      "py": "Yīzhōng Shāngquān",
      "sound": "이중 상취안"
    },
    "english": "Yizhong Street Shopping District",
    "location": "북구 이중가 일대",
    "address": "",
    "hours": "점포별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "60~90분",
    "categories": [
      "쇼핑",
      "야시장",
      "먹거리"
    ],
    "intro": "학교와 학원가를 중심으로 발전한 젊은 층의 대표적인 쇼핑 및 먹거리 상권.",
    "sights": [
      "저렴한 패션 매장",
      "액세서리 상점",
      "대만 길거리 음식",
      "활기찬 학생 거리"
    ],
    "food": [
      "지파이",
      "버블티",
      "고구마볼",
      "대만식 튀김"
    ],
    "shopping": [],
    "visitTip": "12:00~22:00",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 23,
    "area": "north",
    "name": {
      "ko": "국립자연과학박물관",
      "zh": "國立自然科學博物館",
      "py": "Guólì Zìrán Kēxué Bówùguǎn",
      "sound": "궈리 쯔란 커쉐 보우관"
    },
    "english": "National Museum of Natural Science",
    "location": "북구 관첸로 1호",
    "address": "台中市北區館前路1號",
    "hours": "화요일~일요일 09:00~17:00",
    "indoorHours": "",
    "closure": "월요일",
    "duration": "90~180분",
    "categories": [
      "박물관",
      "과학",
      "체험"
    ],
    "intro": "자연사, 생명과학, 우주, 지구과학 등을 다루는 대만의 대표적인 과학박물관.",
    "sights": [
      "공룡 전시",
      "화석 및 자연사 전시",
      "인체와 생명과학",
      "과학 체험시설",
      "우주 관련 전시"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 24,
    "area": "north",
    "name": {
      "ko": "자연과학박물관 식물원",
      "zh": "國立自然科學博物館植物園",
      "py": "Guólì Zìrán Kēxué Bówùguǎn Zhíwùyuán",
      "sound": "궈리 쯔란 커쉐 보우관 즈우위안"
    },
    "english": "Botanical Garden of NMNS",
    "location": "북구 자연과학박물관 인근",
    "address": "",
    "hours": "대체로 09:00~17:00",
    "indoorHours": "",
    "closure": "월요일 및 시설별 확인",
    "duration": "45~75분",
    "categories": [
      "식물원",
      "자연"
    ],
    "intro": "대만의 다양한 식생과 열대식물을 관람할 수 있는 식물원.",
    "sights": [
      "대형 유리 온실",
      "열대우림 식물",
      "대만 자생식물",
      "야외 정원"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 25,
    "area": "north",
    "name": {
      "ko": "타이중 공자묘",
      "zh": "臺中孔廟",
      "py": "Táizhōng Kǒngmiào",
      "sound": "타이중 쿵먀오"
    },
    "english": "Taichung Confucius Temple",
    "location": "북구 솽스루 2단 30호",
    "address": "台中市北區雙十路二段30號",
    "hours": "대체로 09:00~17:00",
    "indoorHours": "",
    "closure": "",
    "duration": "30~45분",
    "categories": [
      "역사",
      "종교",
      "건축"
    ],
    "intro": "공자를 기리기 위해 조성된 유교 사당. 중국 송나라 궁전 양식의 건축이 특징이다.",
    "sights": [
      "대성전 (大成殿)",
      "중국식 전통 기와지붕",
      "대형 안뜰",
      "전통 의례 공간"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 26,
    "area": "north",
    "name": {
      "ko": "타이중 충렬사",
      "zh": "臺中忠烈祠",
      "py": "Táizhōng Zhōngliècí",
      "sound": "타이중 중례츠"
    },
    "english": "Taichung Martyrs' Shrine",
    "location": "북구 리싱로 일대",
    "address": "",
    "hours": "개방시간 별도 확인",
    "indoorHours": "",
    "closure": "",
    "duration": "20~30분",
    "categories": [
      "역사",
      "추모",
      "건축"
    ],
    "intro": "국가를 위해 희생한 사람들을 기리는 추모시설.",
    "sights": [
      "중국 전통 궁전식 건축",
      "정문과 회랑",
      "전통적인 추모 공간"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "추모시설이므로 조용히 관람할 것",
    "priority": "B",
    "planned": false
  },
  {
    "id": 27,
    "area": "north",
    "name": {
      "ko": "타이중 방송국",
      "zh": "臺中放送局",
      "py": "Táizhōng Fàngsòngjú",
      "sound": "타이중 팡쑹쥐"
    },
    "english": "Taichung Broadcasting Bureau",
    "location": "북구 뎬타이가 1호",
    "address": "台中市北區電台街1號",
    "hours": "시설 및 매장별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "30~45분",
    "categories": [
      "역사",
      "건축",
      "문화"
    ],
    "intro": "1935년 건립된 옛 라디오 방송국을 문화공간으로 재생한 시설.",
    "sights": [
      "일제강점기 근대 건축",
      "복고풍 실내",
      "정원",
      "방송 관련 역사"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 28,
    "area": "north",
    "name": {
      "ko": "보각선사",
      "zh": "寶覺禪寺",
      "py": "Bǎojué Chánsì",
      "sound": "바오쥐에 찬쓰"
    },
    "english": "Paochueh Temple",
    "location": "북구 젠싱로 140호",
    "address": "台中市北區健行路140號",
    "hours": "주간 방문 권장, 별도 확인",
    "indoorHours": "",
    "closure": "",
    "duration": "20~40분",
    "categories": [
      "불교",
      "사찰",
      "역사"
    ],
    "intro": "대형 황금색 미륵불상으로 유명한 불교 사찰.",
    "sights": [
      "황금빛 미륵불상",
      "불교 사찰 건축",
      "전통적인 불교 조각",
      "사찰 정원"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 29,
    "area": "north",
    "name": {
      "ko": "타이중 권촌문물관",
      "zh": "臺中眷村文物館",
      "py": "Táizhōng Juàncūn Wénwùguǎn",
      "sound": "타이중 쥐안춘 원우관"
    },
    "english": "Taichung Military Dependents' Village Museum",
    "location": "북둔구 톈샹가 19호",
    "address": "台中市北屯區天祥街19號",
    "hours": "대체로 10:00~12:00 / 14:00~17:00",
    "indoorHours": "",
    "closure": "월요일 및 별도 확인",
    "duration": "30~50분",
    "categories": [
      "역사",
      "생활문화"
    ],
    "intro": "과거 대만 군인과 그 가족들이 거주하던 군인가족마을의 생활문화를 소개하는 박물관.",
    "sights": [
      "옛 가정집",
      "전통 생활용품",
      "군인가족의 생활상",
      "복고풍 전시"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 30,
    "area": "oldtown",
    "name": {
      "ko": "러청궁",
      "zh": "樂成宮",
      "py": "Lèchénggōng",
      "sound": "러청궁"
    },
    "english": "Lecheng Temple",
    "location": "동구 한시가 48호",
    "address": "台中市東區旱溪街48號",
    "hours": "대체로 06:00~22:00",
    "indoorHours": "",
    "closure": "",
    "duration": "25~45분",
    "categories": [
      "도교",
      "사원",
      "역사"
    ],
    "intro": "바다의 여신 마조를 모시는 타이중의 역사적인 도교 사원.",
    "sights": [
      "화려한 지붕 장식",
      "용과 봉황 조각",
      "마조 여신 제단",
      "대만의 전통 참배문화"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 31,
    "area": "newtown",
    "name": {
      "ko": "국립타이중극장",
      "zh": "臺中國家歌劇院",
      "py": "Táizhōng Guójiā Gējùyuàn",
      "sound": "타이중 궈자 거쥐위안"
    },
    "english": "National Taichung Theater",
    "location": "서둔구 후이민로 101호",
    "address": "台中市西屯區惠來路二段101號",
    "hours": "일요일~목요일: 대체로 11:30~21:00 / 금요일~토요일: 대체로 11:30~22:00 / 월요일 운영 여부 별도 확인",
    "indoorHours": "",
    "closure": "",
    "duration": "60~90분",
    "categories": [
      "건축",
      "공연",
      "문화"
    ],
    "intro": "일본 건축가 이토 도요오가 설계한 공연예술시설. 직선보다 곡선을 중심으로 구성된 건축이 특징이다.",
    "sights": [
      "동굴을 연상시키는 곡선 벽면",
      "독특한 내부 계단",
      "천장과 벽이 이어지는 구조",
      "옥상정원",
      "디자인 소품샵",
      "야간 외관"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "S",
    "planned": true
  },
  {
    "id": 32,
    "area": "newtown",
    "name": {
      "ko": "추훙구 생태공원",
      "zh": "秋紅谷景觀生態公園",
      "py": "Qiūhónggǔ Jǐngguān Shēngtài Gōngyuán",
      "sound": "치우훙구 징관 성타이 궁위안"
    },
    "english": "Maple Garden",
    "location": "서둔구 차오마 일대",
    "address": "",
    "hours": "상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "30~45분",
    "categories": [
      "공원",
      "자연",
      "야경"
    ],
    "intro": "주변 도로보다 낮은 지형에 조성된 독특한 형태의 도심 생태공원.",
    "sights": [
      "인공호수",
      "수변 데크",
      "고층빌딩과 공원의 대비",
      "야간 조명"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "일몰 전후",
    "note": "",
    "priority": "A",
    "planned": false
  },
  {
    "id": 33,
    "area": "newtown",
    "name": {
      "ko": "펑지아 야시장",
      "zh": "逢甲夜市",
      "py": "Féngjiǎ Yèshì",
      "sound": "펑지아 예스"
    },
    "english": "Feng Chia Night Market",
    "location": "서둔구 원화로 및 푸싱로 일대",
    "address": "",
    "hours": "점포별 상이",
    "indoorHours": "",
    "closure": "",
    "duration": "90~150분",
    "categories": [
      "야시장",
      "먹거리",
      "쇼핑"
    ],
    "intro": "펑지아대학교 주변에 형성된 타이중의 대표적인 대형 야시장.",
    "sights": [
      "다양한 길거리 음식",
      "패션 및 액세서리 상점",
      "대만식 야시장 문화"
    ],
    "food": [
      "지파이 (雞排)",
      "취두부 (臭豆腐)",
      "대만식 소시지 찹쌀롤 (大腸包小腸)",
      "고구마볼 (地瓜球)",
      "고추빵 (胡椒餅)",
      "버블티 (珍珠奶茶)",
      "구운 오징어"
    ],
    "shopping": [],
    "visitTip": "17:00~23:30",
    "note": "",
    "priority": "S",
    "planned": true
  },
  {
    "id": 34,
    "area": "newtown",
    "name": {
      "ko": "타이중 중앙공원",
      "zh": "臺中中央公園",
      "py": "Táizhōng Zhōngyāng Gōngyuán",
      "sound": "타이중 중양 궁위안"
    },
    "english": "Taichung Central Park",
    "location": "서둔구 중커로 일대",
    "address": "",
    "hours": "야외 상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "45~90분",
    "categories": [
      "공원",
      "자연",
      "산책"
    ],
    "intro": "옛 공항 부지 일대에 조성된 대규모 도시공원. 다양한 감각을 주제로 한 체험공간을 갖추고 있다.",
    "sights": [
      "넓은 잔디밭",
      "테마별 산책 공간",
      "생태연못",
      "현대적인 야외 구조물",
      "도시 스카이라인"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 35,
    "area": "newtown",
    "name": {
      "ko": "타이중 녹미도",
      "zh": "臺中綠美圖",
      "py": "Táizhōng Lǜměitú",
      "sound": "타이중 뤼메이투"
    },
    "english": "Taichung Green Museumbrary",
    "location": "서둔구 중커로 2201호",
    "address": "台中市西屯區中科路2201號",
    "hours": "도서관 및 미술관별 확인 필요",
    "indoorHours": "",
    "closure": "",
    "duration": "60~120분",
    "categories": [
      "건축",
      "미술관",
      "도서관"
    ],
    "intro": "공공도서관과 미술관을 결합한 문화복합시설. 일본 건축사무소 SANAA의 설계로 알려져 있다.",
    "sights": [
      "여러 건물이 연결된 독특한 건축 구조",
      "밝고 개방적인 내부 공간",
      "미술 전시",
      "도서관",
      "중앙공원과 연결되는 풍경"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "A",
    "planned": false
  },
  {
    "id": 36,
    "area": "newtown",
    "name": {
      "ko": "신광미츠코시 타이중 중강점",
      "zh": "新光三越台中中港店",
      "py": "Xīnguāng Sānyuè Táizhōng Zhōnggǎng Diàn",
      "sound": "신광 싼위에 타이중 중강 뎬"
    },
    "english": "Shin Kong Mitsukoshi Taichung Zhonggang",
    "location": "서둔구 타이완대로 3단 301호",
    "address": "台中市西屯區台灣大道三段301號",
    "hours": "통상 11:00~22:00",
    "indoorHours": "",
    "closure": "",
    "duration": "60~120분",
    "categories": [
      "백화점",
      "쇼핑"
    ],
    "intro": "해외 명품 및 패션, 화장품, 식당가가 입점한 대형 백화점.",
    "sights": [
      "패션 브랜드",
      "화장품 매장",
      "식품관",
      "시즌별 장식"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "방문 전 실제 영업 여부 확인 필요",
    "priority": "B",
    "planned": false
  },
  {
    "id": 37,
    "area": "newtown",
    "name": {
      "ko": "타이중 다위안바이",
      "zh": "台中大遠百",
      "py": "Táizhōng Dà Yuǎnbǎi",
      "sound": "타이중 다 위안바이"
    },
    "english": "Top City Taichung",
    "location": "서둔구 타이완대로 3단 251호",
    "address": "台中市西屯區台灣大道三段251號",
    "hours": "대체로 11:00~22:00",
    "indoorHours": "",
    "closure": "",
    "duration": "60~120분",
    "categories": [
      "백화점",
      "쇼핑",
      "맛집"
    ],
    "intro": "신광미츠코시 옆에 위치한 대형 백화점. 다양한 패션 브랜드와 음식점을 갖추고 있다.",
    "sights": [
      "대만 및 해외 패션 브랜드",
      "식품관",
      "레스토랑",
      "생활용품 매장"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 38,
    "area": "newtown",
    "name": {
      "ko": "무지개마을",
      "zh": "彩虹眷村",
      "py": "Cǎihóng Juàncūn",
      "sound": "차이훙 쥐안춘"
    },
    "english": "Rainbow Village",
    "location": "남둔구 춘안로 56호",
    "address": "台中市南屯區春安路56號",
    "hours": "대체로 09:00~17:00",
    "indoorHours": "",
    "closure": "방문 전 확인 필요",
    "duration": "20~40분",
    "categories": [
      "예술",
      "벽화",
      "역사"
    ],
    "intro": "과거 군인가족마을의 철거를 막기 위해 퇴역 군인 황융푸가 벽화를 그리면서 유명해진 예술마을.",
    "sights": [
      "원색의 벽화",
      "사람과 동물 그림",
      "벽과 바닥을 채운 작품",
      "기념품 매장",
      "벽화 포토존"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "A",
    "planned": true
  },
  {
    "id": 39,
    "area": "newtown",
    "name": {
      "ko": "펑러 조각공원",
      "zh": "豐樂雕塑公園",
      "py": "Fēnglè Diāosù Gōngyuán",
      "sound": "펑러 댜오쑤 궁위안"
    },
    "english": "Fengle Sculpture Park",
    "location": "남둔구 원신남5로 일대",
    "address": "",
    "hours": "상시 개방",
    "indoorHours": "",
    "closure": "",
    "duration": "30~50분",
    "categories": [
      "공원",
      "예술",
      "산책"
    ],
    "intro": "다양한 조각작품과 녹지, 연못을 함께 감상할 수 있는 도심 공원.",
    "sights": [
      "야외 조각 작품",
      "연못",
      "녹지 산책로",
      "현지 주민들의 일상 풍경"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  },
  {
    "id": 40,
    "area": "newtown",
    "name": {
      "ko": "완허궁",
      "zh": "萬和宮",
      "py": "Wànhégōng",
      "sound": "완허궁"
    },
    "english": "Wanhe Temple",
    "location": "남둔구 완허로 1단 51호",
    "address": "台中市南屯區萬和路一段51號",
    "hours": "대체로 06:00~22:00",
    "indoorHours": "",
    "closure": "",
    "duration": "25~45분",
    "categories": [
      "종교",
      "역사",
      "전통문화"
    ],
    "intro": "오랜 역사를 지닌 마조 신앙의 사원으로 남둔 지역의 전통문화 중심지이다.",
    "sights": [
      "전통 목조 장식",
      "화려한 지붕 조각",
      "마조 여신 제단",
      "현지인의 참배문화",
      "주변 전통거리"
    ],
    "food": [],
    "shopping": [],
    "visitTip": "",
    "note": "",
    "priority": "B",
    "planned": false
  }
]
