import type { Name } from './data'

export type CityExtra = {
  name: Name
  kind: '방문 예정' | '식당 후보' | '휴식 후보' | '기존 후보'
  note: string
  map: string
  source?: string
}

const n = (ko: string, zh: string, py: string, sound: string): Name => ({ ko, zh, py, sound })

// 관광지 40곳 외에 일정에서 이어지는 식당·휴식 선택지입니다.
export const cityExtras: CityExtra[] = [
  { name: n('위스커 숯불토스트', 'Whisker 炭烤吐司', 'Whisker Tànkǎo Tǔsī', '위스커 탄카오 투쓰'), kind: '방문 예정', note: '12/5 12:00 첫 식사. 작은 매장이라 7명 좌석과 영업을 확인하세요.', map: 'Whisker 炭烤吐司 台中 民權路53巷3號' },
  { name: n('샨신 대만요리', '膳馨民間創作料理 創始店', 'Shànxīn Mínjiān Chuàngzuò Liàolǐ Chuàngshǐdiàn', '샨신 민젠 촹쭤 랴오리 촹스뎬'), kind: '방문 예정', note: '12/5 19:15 예약 예정. 결제·예약 확정 여부를 확인하세요.', map: '膳馨民間創作料理 創始店 台中', source: 'https://www.shan-shin.com/pages/booking-restaurant-locations' },
  { name: n('완자푸 더안점', '萬家福德安店', 'Wànjiāfú Dé’ān Diàn', '완자푸 더안 뎬'), kind: '방문 예정', note: '12/5 21:00 장보기. 옛 이름은 家樂福德安店입니다.', map: '萬家福德安店 台中 復興路四段186號' },
  { name: n('딘타이펑 타이중점', '鼎泰豐 台中店', 'Dǐngtàifēng Táizhōng Diàn', '딩타이펑 타이중 뎬'), kind: '식당 후보', note: '가극원 방문일의 저녁 후보. 방문 여부와 대기 시간은 미정입니다.', map: '鼎泰豐 台中店 大遠百' },
  { name: n('춘부라오 족욕·발마사지', '春不荖足湯養生館 中港行館', 'Chūn Bù Lǎo Zútāng Yǎngshēngguǎn Zhōnggǎng Hánguǎn', '춘 부 라오 주탕 양성관 중강 항관'), kind: '휴식 후보', note: '12/7 20:30 이후 희망. 7명 동시 이용과 예약 가능 여부를 확인하세요.', map: '春不荖足湯養生館 中港行館' },
  { name: n('일광온천', '台中日光溫泉會館', 'Táizhōng Rìguāng Wēnquán Huìguǎn', '타이중 르광 원취안 후이관'), kind: '기존 후보', note: '이전 일정의 온천 후보. 시내 중심에서 별도 이동이 필요하며 방문은 미정입니다.', map: '台中日光溫泉會館', source: 'https://travel.taichung.gov.tw/zh-tw/shop/accommodation/504' }
]
