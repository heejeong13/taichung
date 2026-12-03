import type { Name } from './data'

export type CityArea = 'station' | 'west' | 'opera'
export type CitySpot = {
  name: Name
  area: CityArea | 'outside'
  kind: '방문 예정' | '자유 선택' | '식당 후보' | '휴식 후보' | '기존 후보'
  note: string
  map: string
  source?: string
}

const n = (ko: string, zh: string, py: string, sound: string): Name => ({ ko, zh, py, sound })

// 지도는 동네 범위만 보여줍니다. 개별 장소의 정확한 위치는 지도 열기 링크로 확인합니다.
export const cityAreas: { id: CityArea; label: string; bounds: string; intro: string }[] = [
  { id: 'station', label: '타이중역·구도심', bounds: '120.666,24.126,120.698,24.153', intro: '타이중역 주변의 옛 건물, 시장과 공원을 묶어 둘러보기 좋습니다.' },
  { id: 'west', label: '심계신촌·초오도', bounds: '120.635,24.131,120.679,24.169', intro: '심계신촌에서 녹지 산책길, 미술관과 상점가로 이어지는 지역입니다.' },
  { id: 'opera', label: '가극원 주변', bounds: '120.618,24.148,120.662,24.183', intro: '가극원 방문 전후로 쇼핑이나 식사를 선택할 수 있는 지역입니다.' }
]

export const citySpots: CitySpot[] = [
  { name: n('타이중역', '臺中車站', 'Táizhōng Chēzhàn', '타이중 처잔'), area: 'station', kind: '자유 선택', note: '옛 붉은 벽돌 역사와 새 역을 함께 볼 수 있는 구도심의 기준점.', map: '臺中車站', source: 'https://travel.taichung.gov.tw/en/Attractions/Intro/1568' },
  { name: n('위스커 숯불토스트', 'Whisker 炭烤吐司', 'Whisker Tànkǎo Tǔsī', '위스커 탄카오 투쓰'), area: 'station', kind: '방문 예정', note: '12/5 12:00 첫 식사 장소. 작은 매장이라 7명 좌석과 당일 영업을 확인하세요.', map: 'Whisker 炭烤吐司 台中 民權路53巷3號' },
  { name: n('궁원안과', '宮原眼科', 'Gōngyuán Yǎnkē', '궁위안 옌커'), area: 'station', kind: '자유 선택', note: '옛 안과 건물을 살린 디저트 가게. 첫날이나 마지막 날 짧게 들를 후보.', map: '宮原眼科 台中', source: 'https://travel.taichung.gov.tw/en/attractions/intro/1239' },
  { name: n('제2시장', '臺中第二市場', "Táizhōng Dì'èr Shìchǎng", '타이중 디얼 스창'), area: 'station', kind: '자유 선택', note: '구도심의 오래된 재래시장. 아침이나 점심 식사와 묶기 좋습니다.', map: '臺中第二市場', source: 'https://travel.taichung.gov.tw/en/Attractions/Intro/1366' },
  { name: n('타이중 공원', '臺中公園', 'Táizhōng Gōngyuán', '타이중 궁위안'), area: 'station', kind: '자유 선택', note: '호수의 정자와 나무 그늘이 있는 도심 산책지.', map: '臺中公園', source: 'https://travel.taichung.gov.tw/en/attractions/intro/882' },
  { name: n('완자푸 더안점', '萬家福德安店', 'Wànjiāfú Dé’ān Diàn', '완자푸 더안 뎬'), area: 'station', kind: '방문 예정', note: '12/5 21:00 장보기 예정. 옛 이름은 家樂福德安店입니다.', map: '萬家福德安店 台中 復興路四段186號' },
  { name: n('심계신촌', '審計新村', 'Shěnjì Xīncūn', '선지 신춘'), area: 'west', kind: '방문 예정', note: '12/5 15:40 주말 마켓 방문 예정. 주변 자유 시간의 출발점.', map: '審計新村', source: 'https://travel.taichung.gov.tw/zh-tw/attractions/intro/1139' },
  { name: n('샨신 대만요리', '膳馨民間創作料理 創始店', 'Shànxīn Mínjiān Chuàngzuò Liàolǐ Chuàngshǐdiàn', '샨신 민젠 촹쭤 랴오리 촹스뎬'), area: 'west', kind: '방문 예정', note: '12/5 19:15 예약 예정 식당. 예약금 결제와 예약 확정 여부를 확인하세요.', map: '膳馨民間創作料理 創始店 台中', source: 'https://www.shan-shin.com/pages/booking-restaurant-locations' },
  { name: n('초오도', '草悟道', 'Cǎowùdào', '차오우다오'), area: 'west', kind: '자유 선택', note: '심계신촌 주변에서 이어 걸을 수 있는 녹지 산책길.', map: '草悟道 台中', source: 'https://travel.taichung.gov.tw/en/attractions/intro/1050' },
  { name: n('근미성품 녹원도', '勤美誠品綠園道', 'Qínměi Chéngpǐn Lǜyuándào', '친메이 청핀 뤼위안다오'), area: 'west', kind: '자유 선택', note: '초오도 옆의 실내 쇼핑·식사 공간. 비가 올 때도 선택하기 좋습니다.', map: '勤美誠品綠園道', source: 'https://travel.taichung.gov.tw/en/attractions/intro/1352' },
  { name: n('국립대만미술관', '國立臺灣美術館', 'Guólì Táiwān Měishùguǎn', '궈리 타이완 메이슈관'), area: 'west', kind: '자유 선택', note: '전시와 야외 조각 공간을 둘러볼 수 있는 미술관. 전시·휴관일은 확인 필요.', map: '國立臺灣美術館', source: 'https://travel.taichung.gov.tw/en/attractions/intro/901' },
  { name: n('국립자연과학박물관', '國立自然科學博物館', 'Guólì Zìrán Kēxué Bówùguǎn', '궈리 쯔란 커쉐 보우관'), area: 'west', kind: '자유 선택', note: '가족이 실내에서 과학 전시를 보고 싶을 때 고려할 만한 후보.', map: '國立自然科學博物館 台中', source: 'https://www.nmns.edu.tw/' },
  { name: n('국립 타이중 가극원', '臺中國家歌劇院', 'Táizhōng Guójiā Gējùyuàn', '타이중 궈자 거쥐위안'), area: 'opera', kind: '방문 예정', note: '12/8 15:30–18:00 방문 예정. 외관·곡면 공간·하늘정원·야경 순서.', map: '臺中國家歌劇院', source: 'https://www.npac-ntt.org/en/about/architecture/design' },
  { name: n('딘타이펑 타이중점', '鼎泰豐 台中店', 'Dǐngtàifēng Táizhōng Diàn', '딩타이펑 타이중 뎬'), area: 'opera', kind: '식당 후보', note: '대원백 백화점 지하의 식당 후보. 방문 여부와 대기 시간은 미정.', map: '鼎泰豐 台中店 大遠百' },
  { name: n('춘부라오 족욕·발마사지', '春不荖足湯養生館 中港行館', 'Chūn Bù Lǎo Zútāng Yǎngshēngguǎn Zhōnggǎng Hánguǎn', '춘 부 라오 주탕 양성관 중강 항관'), area: 'opera', kind: '휴식 후보', note: '12/7 20:30 이후 희망 일정. 7명 동시 이용과 예약 가능 여부를 확인하세요.', map: '春不荖足湯養生館 中港行館' },
  { name: n('일광온천', '台中日光溫泉會館', 'Táizhōng Rìguāng Wēnquán Huìguǎn', '타이중 르광 원취안 후이관'), area: 'outside', kind: '기존 후보', note: '이전 일정의 온천 후보. 시내 중심에서는 떨어져 있어 별도 이동이 필요하며 방문은 미정.', map: '台中日光溫泉會館', source: 'https://travel.taichung.gov.tw/zh-tw/shop/accommodation/504' }
]
