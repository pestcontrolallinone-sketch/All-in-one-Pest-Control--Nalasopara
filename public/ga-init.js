(function () {
  var scriptEl = document.currentScript;
  var gaId = scriptEl && scriptEl.getAttribute('data-ga-id');
  if (!gaId || !/^(G|AW|GT)-[A-Z0-9]+$/i.test(gaId)) {
    return;
  }
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  function bootAnalytics() {
    if (window.__gaBooted) return;
    window.__gaBooted = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', gaId, { anonymize_ip: true });
  }

  function scheduleAnalytics() {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(bootAnalytics, { timeout: 2500 });
    } else {
      window.setTimeout(bootAnalytics, 1500);
    }
  }

  if (document.readyState === 'complete') {
    scheduleAnalytics();
  } else {
    window.addEventListener('load', scheduleAnalytics, { once: true });
  }
})();
