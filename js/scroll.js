function updateScrollBackground() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;
  document.documentElement.style.setProperty("--scroll-progress", progress);
  document.querySelector('.back-to-top').classList.toggle('visible', scrollTop > 300);
}

window.addEventListener("scroll", updateScrollBackground, { passive: true });
window.addEventListener("resize", updateScrollBackground);
updateScrollBackground();
