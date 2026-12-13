import ziggleIcon from './assets/services/ziggle.svg';
import potgIcon from './assets/services/pot-g.svg';
import chatbotIcon from './assets/services/chatbot.svg';
import bbunIcon from './assets/services/bbun.svg';
import blogIcon from './assets/services/blog.svg';
import recruitIcon from './assets/services/recruit.svg';

export type LinkItem = {
  /** Amplitude 이벤트의 link_id로 쓰인다. 바꾸면 기존 데이터와 끊기므로 고정한다 */
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
  highlight?: boolean;
};

export const links: LinkItem[] = [
  { id: 'ziggle', title: '지글', description: '학교 공지를 한곳에서', url: 'https://ziggle.gistory.me', icon: ziggleIcon },
  { id: 'pot-g', title: 'pot-g', description: '앱 설치하고 같이 먹을 사람 찾기', url: 'https://pot-g.gistory.me', icon: potgIcon },
  { id: 'chatbot', title: 'GIST 챗봇', description: 'GIST 학생들을 위한 챗봇', url: 'https://chatbot.gistory.me', icon: chatbotIcon },
  { id: 'bbun', title: '뻔라인스케이팅', description: '뻔 서비스', url: 'https://bbun.gistory.me', icon: bbunIcon },
  { id: 'blog', title: 'INFOTEAM 블로그', description: '만든 이야기와 기술 기록', url: 'https://blog.gistory.me', icon: blogIcon },
  {
    id: 'recruit',
    title: '리크루팅 지원하기',
    description: '함께 만들 팀원을 찾습니다',
    url: 'https://infoteam-rulrudino.notion.site/13c365ea27df80f28cc8e46e3d8ec84e?pvs=105',
    icon: recruitIcon,
    highlight: true,
  },
];
