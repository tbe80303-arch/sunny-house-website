const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

export function scrollToSection(element) {
  element?.scrollIntoView({behavior: reducedMotion.matches ? 'instant' : 'smooth'});
}

export function bindPageScroll(header, backToTop) {
  function update() {
    header.classList.toggle('header-scrolled', window.scrollY > 12);
    backToTop.hidden = window.scrollY < 560;
  }
  window.addEventListener('scroll', update, {passive: true});
  backToTop.addEventListener('click', () => {
    header.querySelector('.brand').focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  });
  update();
}
