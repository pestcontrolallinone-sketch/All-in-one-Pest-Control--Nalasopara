(function () {
  function unlockAll() {
    var links = document.querySelectorAll('link[data-async-css="1"]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      if (link && link.media !== 'all') {
        if (link.sheet) {
          link.media = 'all';
        } else {
          link.addEventListener(
            'load',
            (function (el) {
              return function () {
                el.media = 'all';
              };
            })(link),
            { once: true }
          );
          if (link.sheet) {
            link.media = 'all';
          }
        }
      }
    }
  }

  function loadGoogleFonts() {
    if (document.getElementById('app-google-fonts')) return;
    var fontLink = document.createElement('link');
    fontLink.id = 'app-google-fonts';
    fontLink.rel = 'stylesheet';
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    document.head.appendChild(fontLink);
  }

  unlockAll();

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(loadGoogleFonts, { timeout: 1200 });
  } else {
    window.setTimeout(loadGoogleFonts, 250);
  }

  if (document.readyState !== 'complete') {
    window.addEventListener(
      'load',
      function () {
        var links = document.querySelectorAll('link[data-async-css="1"]');
        for (var i = 0; i < links.length; i++) {
          if (links[i] && links[i].media !== 'all') {
            links[i].media = 'all';
          }
        }
      },
      { once: true }
    );
    window.setTimeout(function () {
      var links = document.querySelectorAll('link[data-async-css="1"]');
      for (var i = 0; i < links.length; i++) {
        if (links[i] && links[i].media !== 'all') {
          links[i].media = 'all';
        }
      }
    }, 800);
  }
})();
