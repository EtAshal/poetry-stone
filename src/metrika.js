const counterId = 115257001;

export function startMetrika() {
  if (window.__poetryStoneMetrika) return;
  window.__poetryStoneMetrika = true;

  window.ym = window.ym || function metrikaQueue() {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = 1 * new Date();

  if (!Array.from(document.scripts).some(script => script.src === 'https://mc.yandex.ru/metrika/tag.js?id=115257001')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js?id=115257001';
    document.head.append(script);
  }

  window.ym(counterId, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true
  });
}

export function trackMetrikaGoal(name, params = {}) {
  try {
    if (localStorage.getItem('ps_analytics_consent') !== 'yes') return;
    startMetrika();
    window.ym?.(counterId, 'reachGoal', name, params);
  } catch {
    // Keep the visitor flow working if analytics is unavailable.
  }
}

try {
  if (localStorage.getItem('ps_analytics_consent') === 'yes') startMetrika();
} catch {
  // Keep analytics disabled when browser storage is unavailable.
}
