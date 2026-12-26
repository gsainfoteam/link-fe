import { defineConfig } from 'vite';
import { renderPage, toEnglishPage } from './src/render';

export default defineConfig({
  plugins: [
    {
      name: 'prerender-links',
      // 'pre'여야 삽입한 <img>의 경로도 Vite의 에셋 처리를 거친다
      transformIndexHtml: { order: 'pre', handler: renderPage },
      // 개발 서버에는 en/index.html 파일이 없으므로 같은 페이지를 내려준다
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          req.url = req.url?.replace(/^\/en\/?(?=\?|$)/, '/');
          next();
        });
      },
    },
    {
      name: 'emit-english-page',
      // Vite가 에셋 경로까지 채운 index.html을 받아야 하므로 뒤에서 실행한다
      enforce: 'post',
      generateBundle(_options, bundle) {
        const page = bundle['index.html'];
        if (page?.type !== 'asset') this.error('index.html을 찾지 못했습니다');
        this.emitFile({ type: 'asset', fileName: 'en/index.html', source: toEnglishPage(String(page.source)) });
      },
    },
  ],
});
