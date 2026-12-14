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
  gtag('js', new Date());
  gtag('config', gaId, { anonymize_ip: true });
})();
