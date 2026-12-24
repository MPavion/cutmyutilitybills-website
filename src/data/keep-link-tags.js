// Links in posts carry utm tags. This passes them along when someone moves to another page of the site, so the order
// form still knows which link brought them. They stay in the page address: nothing is stored in the browser.
// Used by the Base layout and by the home page, which has its own HTML.
(function () {
  var here = new URLSearchParams(location.search);
  var tags = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].filter(function (k) { return here.get(k); });
  if (!tags.length) return;
  function carry(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var to = new URL(a.href, location.href);
    if (to.origin !== location.origin) return;
    if (to.pathname === location.pathname && !to.search) to.search = location.search; // a jump on this page must not reload it
    else tags.forEach(function (k) { if (!to.searchParams.has(k)) to.searchParams.set(k, here.get(k).slice(0, 100)); });
    if (to.href !== a.href) a.href = to.href;
  }
  document.addEventListener('click', carry, true);
  document.addEventListener('auxclick', carry, true);
})();
