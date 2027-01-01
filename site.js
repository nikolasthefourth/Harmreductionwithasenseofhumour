/* Shared site shell · V1.0
   Edit the header or footer here once. Each page retains a static fallback
   for visitors with JavaScript disabled. */
(() => {
  const isHome = /\/(?:index\.html)?$/.test(location.pathname);
  const isAbout = /\/about\.html$/.test(location.pathname);
  const home = isHome ? '#site-navigation' : 'index.html#site-navigation';
  const explore = isHome ? '#explore' : 'index.html#explore';
  const header = document.querySelector('[data-hr-header]');
  const footer = document.querySelector('[data-hr-footer]');
  if (header) {
    header.innerHTML = `<div class="stripe" id="site-top"></div>
      <header><div class="masthead"><img alt="Harm Reduction with a Sense of Humour" class="logo" src="assets/branding/logo.png"></div>
      <nav aria-label="Main navigation" class="nav" id="site-navigation" tabindex="-1">
        <a href="${home}"${isHome ? ' aria-current="page"' : ''}>Home</a>
        <a href="${explore}">Explore</a>
        <a href="about.html"${isAbout ? ' aria-current="page"' : ''}>About</a>
      </nav></header>`;
  }
  if (footer) {
    footer.innerHTML = `<footer>
      <div class="site-endnote wrap"><p>Educational content, not a substitute for professional medical or mental health care.</p><p class="version">© 2026 NIKOLAS IV</p></div>
      <div class="foot wrap"><a class="footer-return" href="#site-top">Return to top <img class="hr-icon" src="icons/hr-icon-up.svg" alt="" width="18" height="18"></a></div>
      <div class="stripe"></div>
    </footer>`;
  }
})();
