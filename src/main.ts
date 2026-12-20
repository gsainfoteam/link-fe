import './style.css';
import { trackLinkClicked } from './analytics';
import { links, withUtm } from './links';
import { applyStaticText, getLang, setLang, t } from './i18n';

const nav = document.getElementById('links')!;
const archiveNav = document.getElementById('archive')!;
const archiveSection = document.getElementById('archive-section')!;

function render() {
  nav.replaceChildren();
  archiveNav.replaceChildren();
  // position은 화면 노출 순서(메인 → 지난 글) 기준으로 센다
  const ordered = [...links.filter((l) => !l.archived), ...links.filter((l) => l.archived)];
  ordered.forEach((item, index) => {
    const text = getLang() === 'en' && item.en ? item.en : item;
    const a = document.createElement('a');
    a.className = item.highlight ? 'card card--highlight' : 'card';
    const href = withUtm(item);
    a.href = href;
    a.rel = 'noopener';
    a.innerHTML = `
      <img class="card__icon" alt="" width="44" height="44" />
      <span class="card__text">
        <span class="card__title"></span>
        <span class="card__desc"></span>
      </span>
      <span class="card__arrow" aria-hidden="true">↗</span>`;
    a.querySelector<HTMLImageElement>('.card__icon')!.src = item.icon;
    a.querySelector('.card__title')!.textContent = text.title;
    a.querySelector('.card__desc')!.textContent = text.description;
    if (item.badge) {
      const badge = document.createElement('span');
      badge.className = 'card__badge';
      badge.textContent = item.badge;
      a.appendChild(badge);
    }

    a.addEventListener('click', async (e) => {
      const props = { link_id: item.id, link_url: item.url, position: index + 1 };
      // 새 탭/창으로 열리는 클릭은 페이지가 남으므로 기다리지 않는다
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {
        void trackLinkClicked(props);
        return;
      }
      e.preventDefault();
      await trackLinkClicked(props);
      window.location.href = href;
    });

    (item.archived ? archiveNav : nav).appendChild(a);
  });
  archiveSection.hidden = archiveNav.childElementCount === 0;
  document.getElementById('archive-title')!.textContent = t('archive');
}

const langButton = document.getElementById('lang')!;

function refresh() {
  applyStaticText();
  langButton.textContent = t('switchTo');
  render();
}

langButton.addEventListener('click', () => {
  setLang(getLang() === 'ko' ? 'en' : 'ko');
  refresh();
});

refresh();
