import './style.css';
import { trackLinkClicked } from './analytics';
import { dict, type Lang } from './i18n';

const root = document.documentElement;
// 초기 언어는 index.html의 인라인 스크립트가 정해 둔다
const getLang = () => root.lang as Lang;

/** CSS로 바꿀 수 없는 텍스트(문서 제목, 메타 태그, aria-label)를 현재 언어로 맞춘다 */
function applyLang() {
  const t = dict[getLang()];
  document.title = t.title;
  const setMeta = (sel: string, value: string) =>
    document.querySelector<HTMLMetaElement>(sel)?.setAttribute('content', value);
  setMeta('meta[name="description"]', t.description);
  setMeta('meta[property="og:title"]', t.title);
  setMeta('meta[property="og:description"]', t.ogDescription);
  document.querySelectorAll<HTMLElement>('[data-i18n-label]').forEach((el) => {
    el.setAttribute('aria-label', t[el.dataset.i18nLabel as 'navLabel']);
  });
}

document.getElementById('lang')!.addEventListener('click', () => {
  root.lang = getLang() === 'ko' ? 'en' : 'ko';
  try {
    localStorage.setItem('lang', root.lang);
  } catch {
    // 저장소 접근이 막힌 환경(사생활 보호 모드 등)에서는 무시한다
  }
  // /en/에서 한국어로 바꾼 뒤 새로고침해도 유지되도록 주소를 언어에 맞춘다
  const path = root.lang === 'en' ? '/en/' : '/';
  history.replaceState(null, '', path + location.search + location.hash);
  applyLang();
});

applyLang();

// 문서 순서가 화면 노출 순서(메인 → 지난 글)이므로 position은 인덱스로 센다
document.querySelectorAll<HTMLAnchorElement>('a.card').forEach((a, index) => {
  a.addEventListener('click', async (e) => {
    const props = { link_id: a.dataset.id!, link_url: a.dataset.url!, position: index + 1 };
    // 새 탭/창으로 열리는 클릭은 페이지가 남으므로 기다리지 않는다
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {
      void trackLinkClicked(props);
      return;
    }
    e.preventDefault();
    await trackLinkClicked(props);
    window.location.href = a.href;
  });
});
