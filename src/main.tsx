import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { days, hotel, numbers, phrases, type Name, type Stop } from './data'
import { cityExtras } from './city'
import { cityAttractions, type CityArea, type CityAttraction } from './cityAttractions'
import { guides } from './guides'
import { dayPhotos, photoUrl, photos, stopPhotos } from './photos'
import './style.css'

type Page = 'home' | 'schedule' | 'city' | 'phrases' | 'info'
const nav: { id: Page; label: string; icon: string }[] = [
  { id: 'home', label: '홈', icon: '⌂' }, { id: 'schedule', label: '여행 일정', icon: '▤' },
  { id: 'city', label: '시내 관광', icon: '⌖' }, { id: 'phrases', label: '여행 회화', icon: '語' }, { id: 'info', label: '여행 정보', icon: 'ℹ' }
]
const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
const todayIndex = () => {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const day = Number(date.slice(-2))
  return date.startsWith('2026-12-') && day >= 5 && day <= 9 ? day - 5 : 0
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [dayIndex, setDayIndex] = useState(todayIndex)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [phraseCategory, setPhraseCategory] = useState('전체')
  const [toast, setToast] = useState('')
  const [twd, setTwd] = useState('100')
  const [rate, setRate] = useState('')
  const [checks, setChecks] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('taichung-checks') || '{}') } catch { return {} }
  })
  useEffect(() => { localStorage.setItem('taichung-checks', JSON.stringify(checks)) }, [checks])
  useEffect(() => { if (toast) { const timer = setTimeout(() => setToast(''), 2200); return () => clearTimeout(timer) } }, [toast])
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setToast('복사했어요')
    } catch {
      const input = document.createElement('textarea')
      input.value = value; document.body.appendChild(input); input.select()
      const ok = document.execCommand('copy'); input.remove()
      setToast(ok ? '복사했어요' : '복사하지 못했어요')
    }
  }
  const move = (next: Page, index?: number) => {
    setPage(next); if (index !== undefined) setDayIndex(index)
    setExpanded(null); window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <div className="app-shell">
    <header className="topbar"><button className="brand" onClick={() => move('home')} aria-label="홈으로 이동"><span className="brand-mark">台</span><span>TAICHUNG <strong>2026</strong></span></button><span className="topbar-date">DEC 05 — 09</span></header>
    <main>
      {page === 'home' && <>
        <section className="hero">
          <img className="hero-photo" src={photoUrl('gaomei')} alt={photos.gaomei.alt} fetchPriority="high"/>
          <div className="hero-content"><div className="eyebrow light">FAMILY TRAVEL GUIDE · TAIWAN</div><h1>우리 가족의<br/><em>타이중 여행</em></h1><p>함께 걷고, 먹고, 기억할 4박 5일</p><div className="hero-meta"><span>2026. 12. 05 — 12. 09</span><span>7명 · 4박 5일</span></div></div>
        </section>
        <section className="section intro"><div className="eyebrow">THE JOURNEY</div><div className="section-heading"><h2>여행을 한눈에</h2><p>날짜를 누르면 일정과 장소 이야기가 이어집니다.</p></div>
          <div className="day-grid">{days.map((day, i) => <button key={day.date} className="day-preview" onClick={() => move('schedule', i)}><img className="day-photo" src={photoUrl(dayPhotos[i])} alt={photos[dayPhotos[i]].alt} loading="lazy"/><span className="day-badge">DAY {i + 1}</span><span className="day-date">{day.date} <small>{day.weekday}</small></span><strong>{day.label}</strong><span className="day-caption">{day.subtitle}</span><span className="day-link">일정 보기 <span aria-hidden="true">›</span></span></button>)}</div>
        </section>
        <section className="section quick-section"><div className="eyebrow">QUICK ACCESS</div><h2>현지에서 바로 쓰기</h2><div className="quick-grid"><div className="quick-card"><div className="quick-icon">⌖</div><div><h3>우리 숙소</h3><p>{hotel.ko}</p><small>{hotel.zh}</small></div><div className="button-row"><CopyButton label="숙소 이름 복사" onClick={() => copy(hotel.zh)}/><a href={mapUrl(hotel.zh)} target="_blank" rel="noopener noreferrer">지도 보기</a></div></div><button className="quick-card quick-action" onClick={() => move('phrases')}><div className="quick-icon">語</div><h3>말이 필요할 때</h3><p>식당·택시에서 바로 보여줄 여행 회화</p><span>회화 열기 ›</span></button></div></section>
        <section className="section guide-note"><span className="note-symbol">✳</span><div><h3>현장 정보는 한 번 더 확인해 주세요</h3><p>영업시간, 요금, 배편, 데크 개방은 바뀔 수 있습니다. ‘후보’ 표시는 아직 확정되지 않은 장소예요.</p></div></section>
      </>}
      {page === 'schedule' && <>
        <section className="page-title"><div className="eyebrow">ITINERARY</div><h1>우리의 여행 일정</h1><p>장소를 눌러 지역 이야기와 먹거리를 살펴보세요.</p></section>
        <div className="date-tabs" role="tablist" aria-label="여행 날짜">{days.map((day, i) => <button key={day.date} role="tab" aria-selected={dayIndex === i} className={dayIndex === i ? 'active' : ''} onClick={() => { setDayIndex(i); setExpanded(null) }}><small>DAY {i + 1}</small><strong>{day.date}</strong><span>{day.weekday}</span></button>)}</div>
        <section className="section schedule-head"><div className="schedule-kicker">DAY {dayIndex + 1} <span>·</span> 12월 {5 + dayIndex}일 {days[dayIndex].weekday}요일</div><h2>{days[dayIndex].label}</h2><p>{days[dayIndex].subtitle}</p><div className="status-note">{days[dayIndex].note}</div></section>
        <section className="section timeline" aria-label={`${days[dayIndex].date} 장소 자세히 보기`}>{days[dayIndex].stops.map((stop, i) => {
          const key = `${dayIndex}-${i}`; const open = expanded === key
          return <article className={`stop ${open ? 'is-open' : ''}`} key={key}><div className="time-col"><span className="time-dot"/><span>{stop.time || '자유'}</span></div><div className="stop-card"><button className="stop-trigger" aria-expanded={open} onClick={() => setExpanded(open ? null : key)}>{stopPhotos[stop.name.zh] && <img className="stop-photo" src={photoUrl(stopPhotos[stop.name.zh])} alt={photos[stopPhotos[stop.name.zh]].alt} loading="lazy"/>}<span className="stop-top"><span className="type-label">{stop.type}</span>{stop.status && <span className="status-pill">{stop.status}</span>}</span><strong>{stop.name.ko}</strong><span className="stop-zh" lang="zh-Hant">{stop.name.zh}</span><span className="stop-summary">{stop.summary}</span><span className="expand-label">{open ? '접기' : '자세히 보기'} <span aria-hidden="true">{open ? '−' : '+'}</span></span></button>{open && <StopDetails stop={stop} copy={copy}/>}</div></article>
        })}</section>
      </>}
      {page === 'city' && <CityPlaces copy={copy}/>}
      {page === 'phrases' && <><section className="page-title"><div className="eyebrow">PHRASEBOOK</div><h1>여행 회화</h1><p>중국어 문장을 복사하거나 화면을 보여주세요.</p></section><section className="section"><div className="notice-small">한글 발음은 참고용 근사치입니다. 병음의 성조를 함께 확인해 주세요.</div><div className="filter-row" aria-label="회화 분류">{['전체', '기본', '이동', '식당', '도움'].map(c => <button key={c} className={phraseCategory === c ? 'active' : ''} onClick={() => setPhraseCategory(c)}>{c}</button>)}</div><div className="phrase-list">{phrases.filter(p => phraseCategory === '전체' || p.category === phraseCategory).map(p => <article className="phrase-card" key={p.zh}><span className="phrase-ko">{p.ko}</span><strong lang="zh-Hant">{p.zh}</strong><div className="pronunciation"><span>{p.py}</span><span>{p.sound}</span></div><button onClick={() => copy(p.zh)}>중국어 복사</button></article>)}</div><div className="subhead"><div className="eyebrow">NUMBERS</div><h2>숫자 말하기</h2><p>가격이나 인원수를 확인할 때 사용하세요.</p></div><div className="number-grid">{numbers.map(([num, zh, py, sound]) => <button key={num} onClick={() => copy(zh)}><span>{num}</span><strong lang="zh-Hant">{zh}</strong><small>{py} · {sound}</small></button>)}</div></section></>}
      {page === 'info' && <><section className="page-title"><div className="eyebrow">TRAVEL ESSENTIALS</div><h1>여행 정보</h1><p>출발 전 확인할 것과 현지에서 필요한 링크를 모았습니다.</p></section><section className="section info-stack"><div className="info-card"><div className="card-label">BEFORE DEPARTURE</div><h2>준비 체크리스트</h2><p>체크 상태는 이 기기에만 저장됩니다.</p><div className="checklist">{['여권·항공권·숙소 예약 확인', '대만 온라인 입국신고서(TWAC) 제출', '전용차량 일정과 기사 연락 방법 확인', '현금·해외 결제 수단 준비', 'eSIM 또는 로밍 준비', '수영복·수영모 준비(온천 방문 시)', '귀국편 공항·출발 시간 확인'].map(item => <label key={item}><input type="checkbox" checked={!!checks[item]} onChange={e => setChecks({ ...checks, [item]: e.target.checked })}/><span>{item}</span></label>)}</div></div>
          <div className="info-card accent-card"><div className="card-label">TAIWAN ARRIVAL CARD</div><h2>입국신고서 · TWAC</h2><p>공식 사이트에서 무료로 작성합니다. 현재 공식 안내는 입국 전 7일 이내 제출입니다.</p><a className="solid-link" href="https://twac.immigration.gov.tw/" target="_blank" rel="noopener noreferrer">공식 사이트 열기</a><small>여권 등 개인정보는 이 사이트에 입력하거나 저장하지 않습니다.</small></div>
          <div className="info-card"><div className="card-label">MONEY</div><h2>금액 가늠하기</h2><p>직접 확인한 환율을 입력하면 대략적인 원화 금액을 볼 수 있어요.</p><div className="currency-row"><label>대만달러 (NT$)<input inputMode="decimal" type="number" min="0" value={twd} onChange={e => setTwd(e.target.value)}/></label><label>1 NT$당 원화 (₩)<input inputMode="decimal" type="number" min="0" placeholder="환율 입력" value={rate} onChange={e => setRate(e.target.value)}/></label></div><div className="currency-result">{rate && Number(rate) > 0 ? `약 ₩${Math.round(Number(twd || 0) * Number(rate)).toLocaleString('ko-KR')}` : '환율을 입력해 주세요'}</div><small>카드 수수료와 실제 환전 금액은 다를 수 있습니다.</small></div>
          <div className="info-card"><div className="card-label">ON THE ROAD</div><h2>현장 확인 메모</h2><ul><li>가오메이습지 데크: 날씨·조위에 따른 개방 확인</li><li>일월담 유람선: 현장 배 시간과 마지막 배 확인</li><li>식당: 7명 좌석과 당일 영업 확인</li><li>차량 투어: 추가 경유·초과시간 여부 기사님과 조율</li></ul><div className="source-links"><a href="https://travel.taichung.gov.tw/zh-tw/attractions/intro/54" target="_blank" rel="noopener noreferrer">가오메이습지 공식 안내</a><a href="https://www.sunmoonlake.gov.tw/en/explore/ArticlesCollapsed?a=52" target="_blank" rel="noopener noreferrer">일월담 공식 교통 안내</a><a href="https://eng.taiwan.net.tw/m1.aspx?sNo=0042416" target="_blank" rel="noopener noreferrer">루강 지역 공식 안내</a><a href="https://twac.immigration.gov.tw/" target="_blank" rel="noopener noreferrer">대만 공식 입국신고</a></div></div>
          <div className="info-card photo-credits"><div className="card-label">PHOTO CREDITS</div><h2>사진 출처</h2><p>위키미디어 공용 사진을 크기 조정하고 화면에 맞춰 잘라 표시했습니다.</p><ul>{Object.values(photos).map(photo => <li key={photo.file}><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.place} · {photo.author}</a> <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a></li>)}</ul></div>
        </section></>}
    </main><nav className="bottom-nav" aria-label="주요 메뉴">{nav.map(item => <button key={item.id} className={page === item.id ? 'active' : ''} aria-current={page === item.id ? 'page' : undefined} onClick={() => move(item.id)}><span className="nav-icon" aria-hidden="true">{item.icon}</span><span>{item.label}</span></button>)}</nav>{toast && <div className="toast" role="status">{toast}</div>}
  </div>
}

function CopyButton({ label, onClick }: { label: string; onClick: () => void }) {
  return <button className="copy-icon-button" type="button" aria-label={label} title={label} onClick={onClick}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button>
}

function NameLine({ name, copy }: { name: Name; copy: (v: string) => void }) { return <div className="name-line"><div><strong lang="zh-Hant">{name.zh}</strong><span>{name.py}</span><span>한글 발음 · {name.sound}</span></div><CopyButton label={`${name.ko} 이름 복사`} onClick={() => copy(name.zh)}/></div> }

function StopDetails({ stop, copy }: { stop: Stop; copy: (v: string) => void }) {
  const guide = guides[stop.name.zh]
  return <div className="stop-details">
    <NameLine name={stop.name} copy={copy}/>
    {guide ? <div className="guide-story">
      <section><h4>어떤 곳인가요</h4><p>{guide.about}</p></section>
      <section><h4>이야기</h4><p>{guide.background}</p></section>
      <section><h4>현장에서 보기</h4><p>{guide.look}</p></section>
      <div className="guide-sources"><strong>설명 출처</strong>{guide.sources.map(source => <a href={source.url} key={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>)}</div>
    </div> : stop.story && <div className="detail-group"><h4>이야기</h4><p>{stop.story}</p></div>}
    {stop.sights && <div className="detail-group"><h4>여기서 볼 것</h4>{stop.sights.map(s => <div className="detail-item" key={s.title}><strong>{s.title}</strong><p>{s.text}</p></div>)}</div>}
    {stop.food && <div className="detail-group"><h4>먹어볼 것</h4>{stop.food.map(f => <div className="detail-item" key={f.title}><strong>{f.title}</strong><p>{f.text}</p></div>)}</div>}
    {stop.nearby && <div className="detail-group"><h4>근처에 있다면</h4>{stop.nearby.map(n => <div className="nearby" key={n.name.zh}><div><strong>{n.name.ko} <span lang="zh-Hant">{n.name.zh}</span></strong><small>{n.name.py} · {n.name.sound}</small><p>{n.note}</p></div><div className="nearby-actions"><CopyButton label={`${n.name.ko} 이름 복사`} onClick={() => copy(n.name.zh)}/><a href={mapUrl(n.name.zh)} target="_blank" rel="noopener noreferrer">지도</a></div></div>)}</div>}
    {stop.tip && <div className="tip"><strong>현장 메모</strong><p>{stop.tip}</p></div>}
    <a className="map-link" href={mapUrl(stop.map || stop.name.zh)} target="_blank" rel="noopener noreferrer">Google 지도에서 보기 <span aria-hidden="true">↗</span></a>
  </div>
}

const cityGroups: { id: CityArea; label: string; intro: string; route: string }[] = [
  { id: 'oldtown', label: '구도심', intro: '역사 건물과 시장, 수변 산책길을 가까운 곳끼리 골라 보세요.', route: '제2시장 → 시역소 → 류촨 → 계광가 → 궁원안과 → 뤼촨 → 구역사' },
  { id: 'west', label: '서구', intro: '심계신촌을 출발점으로 미술관·작은 상점·녹지 길을 잇는 지역입니다.', route: '문학관 → 만화박물관 → 미술관 → 심계신촌 → PARK2 → 초오도' },
  { id: 'north', label: '북구·북둔', intro: '오래된 공원과 사원, 박물관, 현지 상권을 취향에 따라 선택하세요.', route: '타이중공원 → 방송국 → 공자묘 → 자연과학박물관 → 이중상권' },
  { id: 'newtown', label: '서둔·남둔', intro: '가극원 방문 전후로 현대 건축과 공원, 야경을 함께 볼 수 있습니다.', route: '중앙공원 → 녹미도 → 가극원 → 추훙구 → 펑지아 야시장' }
]

function CityPlaces({ copy }: { copy: (v: string) => void }) {
  const [area, setArea] = useState<CityArea>('oldtown')
  const selected = cityGroups.find(item => item.id === area)!
  const visible = cityAttractions.filter(spot => spot.area === area)
  return <>
    <section className="page-title"><div className="eyebrow">TAICHUNG CITY GUIDE</div><h1>타이중 시내 관광</h1><p>자유 시간에 고를 수 있는 관광지 40곳을 지역별로 모았습니다.</p></section>
    <section className="section city-section">
      <div className="notice-small">‘방문 예정’ 외 장소는 자유 선택 후보입니다. 운영시간·휴관·행사는 제공 자료 기준이며 방문 전에 다시 확인해 주세요.</div>
      <div className="city-area-tabs" role="tablist" aria-label="타이중 시내 권역">{cityGroups.map(item => <button key={item.id} role="tab" aria-selected={area === item.id} className={area === item.id ? 'active' : ''} onClick={() => setArea(item.id)}>{item.label}</button>)}</div>
      <div className="city-heading"><div><h2>{selected.label}</h2><p>{selected.intro}</p></div><span>{visible.length}곳</span></div>
      <div className="city-route"><strong>함께 걷기 좋은 순서</strong><p>{selected.route}</p><small>전부 방문하는 확정 일정은 아니에요. 거리와 컨디션에 따라 골라 보세요.</small></div>
      <div className="city-spots">{visible.map(spot => <AttractionCard key={spot.id} spot={spot} copy={copy}/>)}</div>
      <div className="city-outside"><h2>일정 식당·휴식 후보</h2><p>관광지 목록과 별도로 기존 식사·휴식 선택지도 보관했습니다.</p><div className="city-spots">{cityExtras.map(spot => <article key={spot.name.zh} className="city-spot"><span className={`city-kind ${spot.kind === '방문 예정' ? 'planned' : ''}`}>{spot.kind}</span><h3>{spot.name.ko}</h3><div lang="zh-Hant" className="city-zh">{spot.name.zh}</div><small>{spot.name.py} · {spot.name.sound}</small><p>{spot.note}</p><div className="city-actions"><CopyButton label={`${spot.name.ko} 이름 복사`} onClick={() => copy(spot.name.zh)}/><a href={mapUrl(spot.map)} target="_blank" rel="noopener noreferrer">Google 지도 ↗</a>{spot.source && <a href={spot.source} target="_blank" rel="noopener noreferrer">공식 안내 ↗</a>}</div></article>)}</div></div>
      <p className="city-data-note">장소 기초 정보는 제공된 관광 메모를 정리했습니다. 자세한 역사·배경은 공식 안내로 확인한 장소부터 ‘장소 이야기’에 연결했습니다. <a href="https://travel.taichung.gov.tw/" target="_blank" rel="noopener noreferrer">타이중시 관광 안내 ↗</a></p>
    </section>
  </>
}

function AttractionCard({ spot, copy }: { spot: CityAttraction; copy: (v: string) => void }) {
  const guide = guides[spot.name.zh] || (spot.name.zh === '臺中舊車站' ? guides['臺中車站'] : undefined)
  return <article className="city-spot attraction-card">
    <div className="city-badges"><span className={`city-kind ${spot.planned ? 'planned' : ''}`}>{spot.planned ? '일정에 있음' : '자유 선택'}</span><span className="city-priority">추천 {spot.priority}</span></div>
    <h3>{spot.name.ko}</h3><div lang="zh-Hant" className="city-zh">{spot.name.zh}</div><small>{spot.name.py} · {spot.name.sound}</small>
    <div className="city-tags">{spot.categories.map(category => <span key={category}>{category}</span>)}</div>
    <p className="attraction-intro">{spot.intro}</p>
    <div className="attraction-meta"><span>권장 {spot.duration}</span><span>{spot.location}</span></div>
    <details className="city-guide"><summary>볼거리·방문 정보 자세히</summary><div>
      {guide && <><h4>장소 이야기</h4><p>{guide.background}</p><h4>현장에서 보기</h4><p>{guide.look}</p></>}
      <h4>주요 볼거리</h4><ul>{spot.sights.map(item => <li key={item}>{item}</li>)}</ul>
      {spot.food.length > 0 && <><h4>먹거리</h4><ul>{spot.food.map(item => <li key={item}>{item}</li>)}</ul></>}
      {spot.shopping.length > 0 && <><h4>쇼핑</h4><ul>{spot.shopping.map(item => <li key={item}>{item}</li>)}</ul></>}
      <h4>방문 메모</h4><p>운영: {spot.hours}{spot.indoorHours && ` · 실내: ${spot.indoorHours}`}{spot.closure && ` · 휴무: ${spot.closure}`}. 제공 자료 기준이며 당일 확인이 필요합니다.</p>
      {spot.visitTip && <p>추천 방문: {spot.visitTip}</p>}{spot.note && <p>{spot.note}</p>}{spot.address && <p>주소: <span lang="zh-Hant">{spot.address}</span></p>}
    </div></details>
    <div className="city-actions"><CopyButton label={`${spot.name.ko} 이름 복사`} onClick={() => copy(spot.name.zh)}/><a href={mapUrl(spot.address || `${spot.name.zh} 台中`)} target="_blank" rel="noopener noreferrer">Google 지도 ↗</a>{guide?.sources[0] && <a href={guide.sources[0].url} target="_blank" rel="noopener noreferrer">공식 안내 ↗</a>}</div>
  </article>
}

createRoot(document.getElementById('root')!).render(<App />)
