export type Photo = {
  file: string
  alt: string
  place: string
  author: string
  license: string
  licenseUrl: string
  source: string
}

export const photos = {
  gaomei: { file: 'gaomei', alt: '가오메이습지 해 질 무렵의 바다와 풍력발전기', place: '가오메이습지', author: '阿爾特斯', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Sunset_of_Gaomei_Wetland.JPG' },
  rainbow: { file: 'rainbow', alt: '화려한 벽화가 그려진 타이중 무지개마을', place: '무지개마을', author: 'allanlau2000', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/wiki/File:Rainbow_village_Taichung.jpg' },
  lukang: { file: 'lukang', alt: '붉은 벽돌과 등이 있는 루강 옛거리', place: '루강 옛거리', author: 'Aa940325', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:%E9%B9%BF%E6%B8%AF%E8%80%81%E8%A1%97.jpg' },
  sunmoon: { file: 'sunmoon', alt: '산으로 둘러싸인 일월담 호수 풍경', place: '일월담', author: 'Dquai', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Landscape_of_Sun_Moon_Lake_01.jpg' },
  miyahara: { file: 'miyahara', alt: '타이중 궁원안과의 벽돌 건물 외관', place: '궁원안과', author: 'YangChen(TW)', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Miyahara_Eye_Hospital_20180301.jpg' },
  theater: { file: 'theater', alt: '곡선형 건축이 돋보이는 국립 타이중 가극원', place: '국립 타이중 가극원', author: 'Nico Kaiser', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:National_Taichung_Theater_2019.jpg' },
  station: { file: 'station', alt: '타이중역 앞 광장과 역사 건물', place: '타이중역', author: 'Noroi', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:TRA_Taichung_Station_2019-03.jpg' }
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos
export const dayPhotos: PhotoKey[] = ['miyahara', 'lukang', 'sunmoon', 'theater', 'station']
export const stopPhotos: Record<string, PhotoKey> = {
  '宮原眼科': 'miyahara', '彩虹眷村': 'rainbow', '鹿港': 'lukang',
  '高美濕地': 'gaomei', '水社碼頭': 'sunmoon', '臺中國家歌劇院': 'theater',
  '臺中車站': 'station'
}
export const photoUrl = (key: PhotoKey) => `${import.meta.env.BASE_URL}images/${photos[key].file}.jpg`
