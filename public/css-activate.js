(function () {
  function unlock(link) {
    if (link && link.media !== 'all') {
      link.media = 'all';
    }
  }

  function scan() {
    var links = document.querySelectorAll('link[data-async-css="1"]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      if (link.sheet) {
        unlock(link);
      } else {
        link.addEventListener('load', function () {
          unlock(this);
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scan, { once: true });
  }
  window.addEventListener(
    'load',
    function () {
      var links = document.querySelectorAll('link[data-async-css="1"]');
      for (var i = 0; i < links.length; i++) {
        unlock(links[i]);
      }
    },
    { once: true }
  );
  scan();
})();
