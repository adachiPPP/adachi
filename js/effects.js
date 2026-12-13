function playSound(id){
  const audio = document.getElementById(id);
  audio.currentTime = 0;
  audio.play().catch(function(){});
}
let pfpClicks = 0;
let pfpTimer;
document.querySelectorAll('.card, .mreow, .logo, .logo img, nav, .hero-avatar img').forEach(function(el){
  if (el.classList.contains('mreow') && el.closest('.card')) return;
  const isPfp = el.matches('.logo img, .hero-avatar img');
  if (!isPfp) {
    el.addEventListener('mousemove', function(e){
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * 2 - 1;
      const y = (e.clientY - rect.top) / rect.height * 2 - 1;
      el.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg');
    });
    el.addEventListener('mouseleave', function(){
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  }
  el.addEventListener('click', function(e){
    if (isPfp) {
      e.stopPropagation();
      playSound('meow');
      if (document.body.classList.contains('no-pfp')) return;
      pfpClicks++;
      if (pfpClicks >= 15) {
        document.body.classList.add('no-pfp');
        pfpClicks = 0;
        clearTimeout(pfpTimer);
        pfpTimer = setTimeout(function(){
          document.body.classList.remove('no-pfp');
          document.body.classList.add('pfp-return');
          setTimeout(function(){
            document.body.classList.remove('pfp-return');
          }, 600);
        }, 15000);
      }
    } else {
      playSound('click');
    }
  });
});
