export const LAPS = 3;
const coarse = typeof matchMedia !== 'undefined' && matchMedia('(pointer:coarse)').matches;

// ox: 차체 중심의 전방 오프셋, hx/hz: 충돌 박스 반길이/반폭
export const CARS = [
    { id: 'f458', name: '458 이탈리아', desc: '미드십 V8 · 실차 3D 모델', model: 'ferrari', snd: 'v8', mass: 1380, power: 1.2, top: 84, grip: 2.7, color: '#d1142a', hx: 2.26, hz: 0.97, ox: 0.2 },
    { id: 'cc', name: '컨셉 GT', desc: '중앙 운전석 미드십 하이퍼카 · 3D 모델', model: 'concept', snd: 'v12', mass: 1250, power: 1.25, top: 86, grip: 2.7, color: '#d4141c', hx: 2.2, hz: 0.98, ox: 0.15 },
    { id: 'g8', name: '바이에른 G8 쿠페', desc: '직렬 6기통 트윈터보 FR 쿠페 · 단단하고 경쾌한 핸들링', design: 'bav', snd: 'i6t', mass: 1450, power: 1.08, top: 79, grip: 2.6, color: '#2f6fd0', hx: 2.29, hz: 0.96, ox: -0.05 },
    { id: 'v10', name: '잉골 V10 플러스', desc: '자연흡기 V10 미드십 · 높은 회전수와 날카로운 사운드', design: 'ing', snd: 'v10', mass: 1420, power: 1.24, top: 90, grip: 2.75, color: '#e8e8e8', hx: 2.22, hz: 0.98, ox: -0.02 },
];
export const COLORS = ['#d1142a', '#2fb6e8', '#f2b632', '#eef1f7', '#1d1f26', '#7bd16a', '#a06bff', '#ff7a1a'];
export const RIM_COLORS = ['#d9dde6', '#ffb454', '#14161c', '#e5483a', '#3fd0c9'];
export const WHEEL_SIZES = [0.33, 0.36, 0.39];
export const SPOKES = [5, 6, 10];
// corner/brake: 코너·제동 한계 대비 비율, pace: 목표 속도 배율, err: 실수 빈도·크기, rb: 뒤처진 AI 따라잡기 정도
export const AI_LEVELS = [
    { name: '쉬움', corner: 0.8, brake: 0.78, pace: 0.9, err: 2.2, rb: 1 },
    { name: '보통', corner: 0.89, brake: 0.88, pace: 0.96, err: 1.2, rb: 0.7 },
    { name: '어려움', corner: 0.96, brake: 0.96, pace: 1.0, err: 0.5, rb: 0.3 },
    { name: '프로', corner: 1.0, brake: 1.0, pace: 1.02, err: 0.15, rb: 0 },
];
export const QUALITY = [
    { pr: 0.75, shadow: 0, fog: 300, bloom: 0, msaa: 0, trees: 0.35 },
    { pr: 1, shadow: 1024, fog: 450, bloom: 0, msaa: 0, trees: 0.6 },
    { pr: 1.5, shadow: 2048, fog: 650, bloom: 1, msaa: 4, trees: 1 },
    { pr: 2, shadow: 4096, fog: 900, bloom: 1, msaa: 4, trees: 1 },
];
// cloud: [햇빛 받는 구름색, 그늘진 구름색, 구름 양]
export const TIMES = {
    dusk: { name: '황혼', top: 0x1c2858, mid: 0x6c5a8c, hor: 0xffa060, fog: 0x86688a, sun: 0xffa65e, sunI: 2.4, sky: [0x9a9cd8, 0x2c2430, 0.85], dir: [-0.55, 0.2, -0.78], win: 0.75, lamp: 1, stars: 0, head: 160, exp: 1.0, cloud: [0xffb488, 0x4a3a5e, 0.44], grade: [1.04, 0.98, 0.94] },
    night: { name: '밤', top: 0x03061a, mid: 0x0b1230, hor: 0x1a2148, fog: 0x0f1532, sun: 0x8aa4ff, sunI: 0.6, sky: [0x4a5aa0, 0x080a14, 0.7], dir: [0.3, 0.5, 0.6], win: 1.0, lamp: 1, stars: 1, head: 320, exp: 1.05, cloud: [0x2a3150, 0x0a0d18, 0.3], grade: [0.94, 0.98, 1.08] },
    morning: { name: '아침', top: 0x3a78c8, mid: 0x9cc3ea, hor: 0xffd2a0, fog: 0xc6cdd8, sun: 0xffd9a8, sunI: 2.7, sky: [0xbcd4f0, 0x5a5448, 0.95], dir: [0.62, 0.2, 0.55], win: 0.12, lamp: 0, stars: 0, head: 0, exp: 0.95, cloud: [0xfff0dc, 0x8a90a8, 0.38], grade: [1.03, 1.0, 0.97] },
    day: { name: '낮', top: 0x2a6fd0, mid: 0x7fb5ec, hor: 0xdbeaff, fog: 0xb9d0e6, sun: 0xfff0d8, sunI: 3.0, sky: [0xbfd8ff, 0x58604a, 1.05], dir: [-0.45, 0.8, -0.35], win: 0.08, lamp: 0, stars: 0, head: 0, exp: 0.9, cloud: [0xffffff, 0x9eadc4, 0.46], grade: [1.0, 1.0, 1.0] },
};
export const TRACKS = [
    {
        id: 'downtown', name: '다운타운 서킷', desc: '초고층 빌딩·네온사인·전광판 사이를 가르는 빠른 시가지 코스', theme: 'city', seed: 7, scale: 1.3, buildings: 170, trees: 260,
        pts: [[0, -200], [150, -180], [250, -60], [200, 80], [80, 150], [-60, 100], [-150, 170], [-260, 60], [-220, -90], [-100, -160]]
    },
    {
        id: 'riverside', name: '리버사이드 스프린트', desc: '아치교로 강을 두 번 건너는 공원·주택가 코스, 대관람차와 보트', theme: 'river', seed: 21, scale: 1.1, buildings: 150, trees: 320,
        pts: [[0, -260], [210, -250], [330, -110], [260, 30], [340, 170], [160, 280], [-40, 220], [-110, 90], [-300, 130], [-360, -70], [-210, -230]]
    },
    {
        id: 'harbor', name: '하버 나이트 서킷', desc: '컨테이너 부두와 크레인, 바다를 끼고 도는 기술적인 항구 코스', theme: 'harbor', seed: 33, scale: 1.15, buildings: 160, trees: 200,
        pts: [[0, -220], [160, -230], [300, -150], [330, -10], [260, 90], [290, 200], [180, 290], [40, 250], [-40, 150], [-150, 190], [-280, 120], [-320, -20], [-240, -120], [-130, -90], [-60, -170]]
    },
    {
        id: 'canyon', name: '레드 캐니언', desc: '붉은 메사 절벽 사이를 지나는 사막 고속도로 · 길가의 주유소와 모텔, 끝없이 뻗은 전신주', theme: 'desert', seed: 61, scale: 1.3, buildings: 0, trees: 380,
        pts: [[0, -260], [230, -250], [430, -190], [520, -50], [460, 90], [320, 140], [250, 260], [70, 300], [-90, 230], [-210, 290], [-390, 220], [-470, 60], [-420, -90], [-290, -170], [-150, -200]]
    },
    {
        id: 'coast', name: '블루 코스트', desc: '해수욕장과 등대 곶을 따라 달리는 탁 트인 해안도로 · 언덕 위 풍력발전기와 요트', theme: 'coast', seed: 47, scale: 1.2, buildings: 45, trees: 420,
        coast: { z: 128, cape: [600, 150, 110] },
        pts: [[-420, 40], [-250, 78], [-80, 64], [90, 86], [250, 66], [390, 30], [470, -60], [430, -170], [300, -200], [190, -150], [80, -230], [-60, -205], [-150, -120], [-280, -150], [-420, -110], [-480, -30]]
    },
    {
        id: 'alpine', name: '스노우 패스', desc: '설산과 눈 덮인 침엽수림 사이 산악 도로 · 얼어붙은 호수, 스키 리프트, 눈사태 방지 터널, 내리는 눈', theme: 'snow', seed: 77, scale: 1.25, buildings: 0, trees: 650,
        gallery: [0.52, 0.57], lift: 0.3,
        pts: [[-140, 110], [0, 160], [150, 140], [260, 60], [300, -40], [400, -90], [440, -190], [330, -250], [180, -200], [60, -260], [-80, -230], [-140, -130], [-260, -160], [-380, -120], [-460, -40], [-430, 60], [-300, 120]]
    },
];
export const DEFAULTS = { quality: coarse ? 1 : 3, master: 0.8, engine: 0.7, fov: 70, cam: 'chase', shift: 'auto', assist: 1, steer: 1, mouse: false, touch: 'auto', units: 'kmh', map: true, time: 'dusk' };
export const SCHEMA = [
    { k: 'quality', t: 'sel', l: '3D 품질', o: [[0, '낮음'], [1, '보통'], [2, '높음'], [3, '최고']] },
    { k: 'time', t: 'sel', l: '시간대', o: [['morning', '아침'], ['day', '낮'], ['dusk', '황혼'], ['night', '밤']] },
    { k: 'master', t: 'range', l: '전체 볼륨', min: 0, max: 1, step: 0.05 },
    { k: 'engine', t: 'range', l: '엔진 사운드', min: 0, max: 1, step: 0.05 },
    { k: 'fov', t: 'range', l: '시야각(FOV)', min: 55, max: 100, step: 1 },
    { k: 'cam', t: 'sel', l: '기본 시점', o: [['chase', '3인칭'], ['far', '3인칭 (멀리)'], ['hood', '보닛'], ['cockpit', '1인칭']] },
    { k: 'shift', t: 'sel', l: '기어 모드', o: [['auto', '자동'], ['manual', '수동 (E/Q)']] },
    { k: 'assist', t: 'sel', l: '주행 보조', o: [[0, '끔'], [1, '조향 보조'], [2, '조향 + 구동력 제어']] },
    { k: 'steer', t: 'range', l: '키보드 조향 민감도', min: 0.5, max: 2, step: 0.1 },
    { k: 'mouse', t: 'chk', l: '마우스 위치로 조향' },
    { k: 'touch', t: 'sel', l: '터치 버튼', o: [['auto', '자동'], ['on', '항상 표시'], ['off', '숨김']] },
    { k: 'units', t: 'sel', l: '속도 단위', o: [['kmh', 'km/h'], ['mph', 'mph']] },
    { k: 'map', t: 'chk', l: '미니맵 표시' },
];
