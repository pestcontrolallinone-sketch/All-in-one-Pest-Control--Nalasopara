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
          // Fallback in case load fired before listener attached
          if (link.sheet) {
            link.media = 'all';
          }
        }
      }
    }
  }

  unlockAll();
  if (document.readyState !== 'complete') {
    window.addEventListener('load', function () {
      var links = document.querySelectorAll('link[data-async-css="1"]');
      for (var i = 0; i < links.length; i++) {
        if (links[i] && links[i].media !== 'all') {
          links[i].media = 'all';
        }
      }
    }, { once: true });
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
