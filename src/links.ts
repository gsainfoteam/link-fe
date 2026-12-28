// 경로는 Vite가 HTML을 처리하면서 해시가 붙은 에셋 주소(작으면 data URI)로 바꾼다
const icon = (name: string) => `/src/assets/services/${name}.svg`;

export type LinkItem = {
  /** Amplitude 이벤트의 link_id로 쓰인다. 바꾸면 기존 데이터와 끊기므로 고정한다 */
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
  highlight?: boolean;
  /** true면 메인 목록 대신 하단 '지난 글' 영역에 둔다 */
  archived?: boolean;
  /** 카드 왼쪽 위에 붙는 뱃지 문구 (예: NEW, UP!) */
  badge?: string;
  /** 영어 표기. 없으면 한국어 title/description을 그대로 쓴다 */
  en?: { title: string; description: string };
};

export const links: LinkItem[] = [
  {
    id: 'blog-ziggle-search',
    title: '지글 검색 시간 100배 줄이기',
    description: '평문 저장, 비정규화, pg_trgm 인덱스로 빨라진 공지 검색',
    url: 'https://blog.gistory.me/article/3ec365ea-27df-801f-9718-c0e50b55d1cb/%EC%A7%80%EA%B8%80%20%EA%B2%80%EC%83%89%20%EC%8B%9C%EA%B0%84%20100%EB%B0%B0%20%EC%A4%84%EC%9D%B4%EA%B8%B0',
    icon: icon('ziggle'),
    badge: 'UP!',
    en: { title: 'Making Ziggle Search 100x Faster', description: 'Faster notice search with plain text, denormalization and a pg_trgm index (Korean article)' },
  },
  {
    id: 'blog-ziggle-push',
    title: '2026년 9월 7일, 지글 모바일에서 다수의 알림이 발송 되었습니다',
    description: '지글 모바일 알림 대량 발송 건의 경위와 대응',
    url: 'https://blog.gistory.me/article/3d3365ea-27df-80f2-b05e-c73a181ba78a/2026%EB%85%84%209%EC%9B%94%207%EC%9D%BC,%20%EC%A7%80%EA%B8%80%20%EB%AA%A8%EB%B0%94%EC%9D%BC%EC%97%90%EC%84%9C%20%EB%8B%A4%EC%88%98%EC%9D%98%20%EC%95%8C%EB%A6%BC%EC%9D%B4%20%EB%B0%9C%EC%86%A1%20%EB%90%98%EC%97%88%EC%8A%B5%EB%8B%88%EB%8B%A4',
    icon: icon('ziggle'),
    archived: true,
    en: { title: 'On September 7, 2026, Ziggle Mobile Sent Many Notifications', description: 'What happened with the mass notifications in Ziggle Mobile, and how we responded (Korean article)' },
  },
  {
    id: 'blog-idp',
    title: 'infoteam-idp와 OAuth2.1',
    description: '인포팀 IdP의 OAuth 2.0→2.1 전환과 OpenID Connect',
    url: 'https://blog.gistory.me/article/1ad365ea-27df-808c-828b-c36c864a2b16/infoteam-idp%EC%99%80%20OAuth2.1',
    icon: icon('idp'),
    badge: 'UP!',
    en: { title: 'infoteam-idp and OAuth 2.1', description: "Our IdP's move from OAuth 2.0 to 2.1, and OpenID Connect (Korean article)" },
  },
  {
    id: 'blog-cafe',
    title: '(인포팀 개발자들은) 카페 어디가',
    description: '인포팀 개발자들이 추천하는 GIST 근처 카페 12곳',
    url: 'https://blog.gistory.me/article/435365ea-27df-808b-a765-ce7554b757ed/%EC%9D%B8%ED%8F%AC%ED%8C%80%20%EA%B0%9C%EB%B0%9C%EC%9E%90%EB%93%A4%EC%9D%80%20%EC%B9%B4%ED%8E%98%20%EC%96%B4%EB%94%94%EA%B0%80',
    icon: icon('cafe'),
    archived: true,
    en: { title: 'Where to Go for Coffee, Infoteam Devs Edition', description: '12 cafés near GIST recommended by Infoteam developers (Korean article)' },
  },
  {
    id: 'blog-heytaco',
    title: '포포야 🌮해~ HeyTaco 문화 도입기',
    description: '타코로 칭찬을 주고받는 인포팀 Slack 문화',
    url: 'https://blog.gistory.me/article/8d173f54-db60-41d0-914d-7adc8933873a/%ED%8F%AC%ED%8F%AC%EC%95%BC%20%F0%9F%8C%AE%ED%95%B4~%20%EC%9D%B8%ED%8F%AC%ED%8C%80%20HeyTaco%20%EB%AC%B8%ED%99%94%20%EB%8F%84%EC%9E%85%EA%B8%B0',
    icon: icon('taco'),
    archived: true,
    en: { title: 'Giving Tacos 🌮 — Adopting HeyTaco Culture', description: 'Our Slack culture of praising each other with tacos (Korean article)' },
  },
  { id: 'ziggle', title: '지글', description: '학교 공지를 한곳에서', url: 'https://ziggle.gistory.me', icon: icon('ziggle'), en: { title: 'Ziggle', description: 'School notices in one place' } },
  { id: 'pot-g', title: '팟쥐', description: '같이 택시 탈 사람 모집', url: 'https://pot-g.gistory.me', icon: icon('pot-g'), en: { title: 'Pot-G', description: 'Find people to share a taxi with' } },
  { id: 'chatbot', title: 'GIST 챗봇', description: 'GIST 학생들을 위한 챗봇', url: 'https://chatbot.gistory.me', icon: icon('chatbot'), en: { title: 'GIST Chatbot', description: 'A chatbot for GIST students' } },
  { id: 'bbun', title: '뻔라인스케이팅', description: '뻔선뻔후 찾기 서비스', url: 'https://bbun.gistory.me', icon: icon('bbun'), en: { title: 'Bbun Line Skating', description: 'Find your place in line, before or after' } },
  { id: 'blog', title: 'INFOTEAM 블로그', description: '만든 이야기와 기술 기록', url: 'https://blog.gistory.me', icon: icon('blog'), en: { title: 'INFOTEAM Blog', description: 'Behind-the-scenes stories and tech notes' } },
  {
    id: 'recruit',
    title: '리크루팅 지원하기',
    description: '함께 만들 팀원을 찾습니다',
    url: 'https://infoteam-rulrudino.notion.site/13c365ea27df80f28cc8e46e3d8ec84e?pvs=105',
    icon: icon('recruit'),
    highlight: true,
    en: { title: 'Apply to join us', description: "We're looking for teammates to build with" },
  },
  {
    id: 'blog-icarus',
    title: 'icarus: Cloud를 손에 잡으려다 추락한 자들',
    description: 'Lightsail에서 Kubernetes까지, 인프라 팀 이야기',
    url: 'https://blog.gistory.me/article/1d8365ea-27df-80ad-b4d7-efbb0910d7cb/icarus:%20Cloud%EB%A5%BC%20%EC%86%90%EC%97%90%20%EC%9E%A1%EC%9C%BC%EB%A0%A4%EB%8B%A4%20%EC%B6%94%EB%9D%BD%ED%95%9C%20%EC%9E%90%EB%93%A4',
    icon: icon('icarus'),
    archived: true,
    en: { title: 'icarus: Those Who Fell Reaching for the Cloud', description: "From Lightsail to Kubernetes: the infra team's story (Korean article)" },
  },
];

/** 외부로 나가는 링크에 붙는 UTM. 도착한 서비스 쪽 분석에서 이 페이지 유입을 구분하기 위함 */
export function withUtm(item: LinkItem): string {
  const url = new URL(item.url);
  url.searchParams.set('utm_source', 'infoteam_link');
  url.searchParams.set('utm_medium', 'link_page');
  url.searchParams.set('utm_campaign', 'link_in_bio');
  url.searchParams.set('utm_content', item.id);
  return url.toString();
}
