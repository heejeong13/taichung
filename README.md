# 타이중 가족여행 웹 가이드

2026년 12월 5–9일 여행을 위한 모바일 우선 정적 웹사이트입니다. React, TypeScript, Vite를 사용하며 서버나 데이터베이스 없이 GitHub Pages에 배포합니다.

## 시작하기

```bash
npm ci
npm run dev
npm run build
```

날짜, 장소, 번체 중국어·병음·한글 발음, 후보 표시는 [`src/data.ts`](src/data.ts)에서 수정합니다. 관광지의 자세한 설명과 확인 출처는 [`src/guides.ts`](src/guides.ts)에 있습니다. 저장소 이름을 바꾸면 `vite.config.ts`의 `base`도 바꿔야 합니다.

시내 관광 탭의 관광지 40곳과 권역·볼거리·방문 메모는 [`src/cityAttractions.ts`](src/cityAttractions.ts)에서 수정합니다. 별도 식당·휴식 후보는 [`src/city.ts`](src/city.ts)에 있습니다. 각 카드에서 중국어 이름을 복사하거나 Google 지도로 장소를 열 수 있으며, 방문 예정과 자유 선택 후보를 구분해 표시합니다. 운영시간은 제공 자료 기준으로 방문 전 확인이 필요합니다.

## 배포

`npm run build`가 게시용 정적 파일을 `docs/`에 생성합니다. 변경 후 `docs/`를 함께 커밋해 `main`에 푸시합니다. 저장소 Settings → Pages → Build and deployment의 Source를 **Deploy from a branch**, Branch를 **main**, Folder를 **/docs**로 설정합니다. 예상 주소는 `https://heejeong13.github.io/taichung/`입니다.

## 일정 정확도와 개인정보

- 12월 6일·7일 전용차량의 출발/종료 시간과 큰 동선은 공유된 예약 내용에 따릅니다.
- 상세 경유지, 시각, 식당, 12월 5일·8일·9일 자유 일정은 제안안 또는 확인 필요 항목으로 표시했습니다.
- 여행 인원 외 가족 이름, 연락처, 예약번호, 비용, 여권 정보는 공개하지 않습니다.
- 준비 체크 상태만 방문자의 브라우저에 저장합니다.
- 장소 사진은 위키미디어 공용의 CC 라이선스 파일을 크기 조정하여 `public/images/`에 저장했습니다. 저작자와 라이선스는 사이트의 여행 정보 → 사진 출처 및 `src/photos.ts`에 표시합니다.

## 확인한 공식 자료

- [대만 공식 입국신고 TWAC](https://twac.immigration.gov.tw/) — 무료, 입국 전 7일 이내 제출
- [일월담 공식 교통 안내](https://www.sunmoonlake.gov.tw/en/explore/ArticlesCollapsed?a=52) — 수이서 → 현광사 → 이다사오 유람선 경로
- [타이중시 가오메이습지 안내](https://travel.taichung.gov.tw/zh-tw/attractions/intro/54) — 습지 생태와 데크·조위 안내
- [대만 관광청 루강 안내](https://eng.taiwan.net.tw/m1.aspx?sNo=0042416) — 항구 역사, 용산사, 천후궁
- [대만 관광청 무지개마을 안내](https://eng.taiwan.net.tw/m1.aspx?id=a12-00134&sno=0000208) — 벽화와 황융푸 이야기

영업시간, 입장료, 배편, 현장 개방은 변동 가능하므로 방문 당일 공식 안내와 현장에서 재확인해 주세요.
