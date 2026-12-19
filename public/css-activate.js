(function () {
  function unlockAll() {
    var links = document.querySelectorAll('link[data-async-css="1"]');
    for (var i = 0; i < links.length; i++) {
      if (links[i] && links[i].media !== 'all') {
        links[i].media = 'all';
      }
    }
  }

  if (document.readyState === 'complete') {
    unlockAll();
  } else {
    window.addEventListener('load', unlockAll, { once: true });
    window.setTimeout(unlockAll, 1500);
  }
})();
