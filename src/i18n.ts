export type Lang = 'ko' | 'en';

const STORAGE_KEY = 'lang';

const dict = {
  ko: {
    title: 'INFOTEAM — 바로가기',
    description: 'GIST 개발 자치단체 INFOTEAM의 서비스 바로가기',
    ogDescription: '지글, 팟쥐, 챗봇, 뻔라인스케이팅, 블로그, 리크루팅',
    lede: '지속 가능한 개발 문화를 통해<br />지스트 학부생들의 삶의 질을 높이는 팀!',
    navLabel: '서비스 바로가기',
    switchTo: 'English',
    archive: '지난 글',
  },
  en: {
    title: 'INFOTEAM — Links',
    description: 'Quick links to services by INFOTEAM, the developer student group at GIST',
    ogDescription: 'Ziggle, Pot-G, Chatbot, Bbun Line Skating, Blog, Recruiting',
    lede: 'A team improving the quality of life<br />of GIST undergraduates through sustainable dev culture!',
    navLabel: 'Service links',
    switchTo: '한국어',
    archive: 'Archive',
  },
} as const;

export type MessageKey = keyof (typeof dict)['ko'];

function detect(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'ko' || q === 'en') return q;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') return saved;
  } catch {
    // 저장소 접근이 막힌 환경(사생활 보호 모드 등)에서는 무시한다
  }
  return navigator.language.toLowerCase().startsWith('ko') ? 'ko' : 'en';
}

let current: Lang = detect();

export const getLang = (): Lang => current;
export const t = (key: MessageKey): string => dict[current][key];

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // 위와 같음
  }
}

/** index.html의 정적 텍스트와 메타 태그를 현재 언어로 바꾼다 */
export function applyStaticText() {
  document.documentElement.lang = current;
  document.title = t('title');
  const setMeta = (sel: string, value: string) =>
    document.querySelector<HTMLMetaElement>(sel)?.setAttribute('content', value);
  setMeta('meta[name="description"]', t('description'));
  setMeta('meta[property="og:title"]', t('title'));
  setMeta('meta[property="og:description"]', t('ogDescription'));
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18n as MessageKey);
  });
  document.querySelectorAll<HTMLElement>('[data-i18n-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nLabel as MessageKey));
  });
}
