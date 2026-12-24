/* Styling only: separate the leading icon from the existing label; reapply after original i18n textContent updates. No links, listeners, external I/O, form values or episode data changed. */
(function () {
  'use strict';
  var links = document.querySelectorAll('nav.site-nav a');
  links.forEach(function (link) {
    function layoutIcon() {
      if (link.querySelector('.xmas-v2-label')) return;
      var match = link.textContent.trim().match(/^(🎧|🎬|🤝|📘|🎵)\s+(.+)$/u);
      if (!match) return;
      var icon = document.createElement('span');
      icon.className = 'xmas-v2-icon';
      icon.textContent = match[1];
      icon.setAttribute('aria-hidden', 'true');
      var label = document.createElement('span');
      label.className = 'xmas-v2-label';
      label.textContent = match[2];
      link.replaceChildren(icon, document.createTextNode(' '), label);
    }
    layoutIcon();
    if ('MutationObserver' in window) {
      new MutationObserver(layoutIcon).observe(link, { childList: true });
    }
  });
})();
