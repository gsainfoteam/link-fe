export type Lang = 'ko' | 'en';

export const dict = {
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
