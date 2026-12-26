// 빌드 시점(vite.config.ts)에만 실행된다. 클라이언트 번들에는 포함되지 않는다
import { dict, type MessageKey } from './i18n';
import { links, withUtm, type LinkItem } from './links';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 두 언어를 모두 출력한다. 값은 HTML 그대로 들어간다 */
const bilingual = (ko: string, en: string) =>
  `<span data-l="ko" lang="ko">${ko}</span><span data-l="en" lang="en">${en}</span>`;

const message = (key: MessageKey) => bilingual(dict.ko[key], dict.en[key]);

function card(item: LinkItem) {
  const en = item.en ?? item;
  const badge = item.badge ? `<span class="card__badge">${escape(item.badge)}</span>` : '';
  return `<a class="card${item.highlight ? ' card--highlight' : ''}" href="${escape(withUtm(item))}" rel="noopener" data-id="${escape(item.id)}" data-url="${escape(item.url)}">
  <img class="card__icon" src="${item.icon}" alt="" width="44" height="44" />
  <span class="card__text">
    <span class="card__title">${bilingual(escape(item.title), escape(en.title))}</span>
    <span class="card__desc">${bilingual(escape(item.description), escape(en.description))}</span>
  </span>
  <span class="card__arrow" aria-hidden="true">↗</span>${badge}
</a>`;
}

export function renderPage(html: string) {
  const main = links.filter((l) => !l.archived);
  const archived = links.filter((l) => l.archived);
  const archive = archived.length
    ? `<section class="archive">
  <h2 class="archive__title">${message('archive')}</h2>
  <nav class="links">${archived.map(card).join('\n')}</nav>
</section>`
    : '';

  // 치환 문자열의 $ 패턴이 해석되지 않도록 함수로 넘긴다
  return html
    .replace('<!--i18n:lede-->', () => message('lede'))
    .replace('<!--links-->', () => main.map(card).join('\n'))
    .replace('<!--archive-->', () => archive);
}

/** 완성된 한국어 HTML에서 크롤러가 읽는 값(lang, 제목, 메타 태그)만 영어로 바꾼다 */
export function toEnglishPage(html: string) {
  const replace = (pattern: RegExp, value: string) => {
    // index.html이 바뀌어 조용히 한국어가 남는 일이 없도록 빌드를 실패시킨다
    if (!pattern.test(html)) throw new Error(`/en/ 생성 실패: ${pattern}을 찾지 못했습니다`);
    html = html.replace(pattern, (_, before: string, after: string) => before + escape(value) + after);
  };
  const meta = (name: string) => new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*(")`);

  replace(/(<html lang=")ko(")/, 'en');
  replace(/(<title>)[^<]*(<\/title>)/, dict.en.title);
  replace(meta('description'), dict.en.description);
  replace(meta('og:url'), 'https://link.gistory.me/en/');
  replace(meta('og:title'), dict.en.title);
  replace(meta('og:description'), dict.en.ogDescription);
  replace(/(aria-label=")[^"]*(" data-i18n-label="navLabel")/, dict.en.navLabel);
  return html;
}
