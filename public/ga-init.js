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
  if (typeof window.gtag !== 'function') {
    window.gtag = gtag;
  }

  var expectedSrc = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
  var existing = document.querySelector('script[src="' + expectedSrc + '"]');
  if (!existing && !window.__gaBooted) {
    window.__gaBooted = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = expectedSrc;
    document.head.appendChild(s);
  }

  if (!window.__gaConfigured) {
    window.__gaConfigured = true;
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });
  }
})();
