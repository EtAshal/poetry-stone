import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const categorySeo = {
  fasady: ['Фасады из натурального камня — Poetry Stone', 'Облицовка фасадов, входных групп, колонн и архитектурных элементов натуральным камнем. Реализованные работы Poetry Stone.', 'Фасады из натурального камня', 'Облицовка фасадов, входных групп, колонн и архитектурных элементов.'],
  kaminy: ['Камины и печи из камня — Poetry Stone', 'Каминные группы, порталы и облицовка печей из натурального камня. Реализованные работы Poetry Stone.', 'Камины и печи из натурального камня', 'Каминные группы, порталы и облицовка печей.'],
  lestnitsy: ['Лестницы и ступени из камня — Poetry Stone', 'Ступени, подступенки, площадки и декоративные детали из натурального камня. Реализованные работы Poetry Stone.', 'Лестницы и ступени из натурального камня', 'Ступени, подступенки, площадки и декоративные детали.'],
  panno: ['Каменные панно — Poetry Stone', 'Световые и декоративные панно из натурального камня для интерьеров. Реализованные работы Poetry Stone.', 'Панно из натурального камня', 'Световые и декоративные панно для интерьеров.'],
  podokonniki: ['Подоконники из камня — Poetry Stone', 'Подоконники и откосы из натурального камня на точный размер для квартир и загородных домов.', 'Подоконники из натурального камня', 'Подоконники и откосы на точный размер.'],
  stoleshnitsy: ['Столешницы из натурального камня — Poetry Stone', 'Столешницы, острова, барные стойки и столы из натурального камня. Реализованные работы Poetry Stone.', 'Столешницы из натурального камня', 'Столешницы, острова, барные стойки и столы.'],
  sanuzly: ['Санузлы из натурального камня — Poetry Stone', 'Столешницы, раковины, полки и облицовка из натурального камня для ванных комнат.', 'Санузлы из натурального камня', 'Столешницы, раковины, полки и облицовка для ванных комнат.'],
  kryltso: ['Крыльцо и входные группы из камня — Poetry Stone', 'Ступени, площадки, подиумы и входные группы из натурального камня. Реализованные работы Poetry Stone.', 'Крыльцо и входные группы из камня', 'Ступени, площадки, подиумы и входные группы.'],
  tsokol: ['Цоколь из натурального камня — Poetry Stone', 'Облицовка цоколя и нижней части фасада натуральным камнем. Реализованные работы Poetry Stone.', 'Цоколь из натурального камня', 'Облицовка цоколя и нижней части фасада натуральным камнем.']
};

const categorySeoPlugin = {
  name: 'category-seo',
  transformIndexHtml(html, context) {
    const slug = context.path.split('/').filter(Boolean)[0];
    const data = categorySeo[slug];
    if (!data) return html;
    const [title, description, heading, intro] = data;
    const canonical = `https://poetrystone.ru/${slug}/`;
    const breadcrumb = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://poetrystone.ru/' },
      { '@type': 'ListItem', position: 2, name: heading, item: canonical }
    ] });
    return html
      .replace('<meta name="robots" content="noindex, nofollow" />', `<title>${title}</title><meta name="description" content="${description}" /><meta name="robots" content="index, follow" /><link rel="canonical" href="${canonical}" /><script type="application/ld+json">${breadcrumb}</script>`)
      .replace('<div id="category-app"></div>', `<div id="category-app"><main><h1>${heading}</h1><p>${intro}</p><p><a href="/">Poetry Stone</a></p></main></div>`);
  }
};

export default defineConfig({
  plugins: [categorySeoPlugin, {
    name: 'site-icons',
    transformIndexHtml() {
      return [
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48.png' }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }, injectTo: 'head' }
      ];
    }
  }],
  server: {
    headers: {
      'Cache-Control': 'no-store'
    }
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        concept: resolve(import.meta.dirname, 'concept.html'),
        fasady: resolve(import.meta.dirname, 'fasady/index.html'),
        kaminy: resolve(import.meta.dirname, 'kaminy/index.html'),
        lestnitsy: resolve(import.meta.dirname, 'lestnitsy/index.html'),
        panno: resolve(import.meta.dirname, 'panno/index.html'),
        podokonniki: resolve(import.meta.dirname, 'podokonniki/index.html'),
        stoleshnitsy: resolve(import.meta.dirname, 'stoleshnitsy/index.html'),
        sanuzly: resolve(import.meta.dirname, 'sanuzly/index.html'),
        kryltso: resolve(import.meta.dirname, 'kryltso/index.html'),
        tsokol: resolve(import.meta.dirname, 'tsokol/index.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        consent: resolve(import.meta.dirname, 'consent.html'),
        offer: resolve(import.meta.dirname, 'offer.html'),
        admin: resolve(import.meta.dirname, 'admin.html')
      }
    }
  }
});
