document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.masonry .g-item'));
  if(!items.length) return;

  /* --- Lazy load images as they enter the viewport --- */
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const img = entry.target.querySelector('img');
        if(img && img.dataset.src){
          img.src = img.dataset.src;
          img.addEventListener('load', () => img.classList.add('loaded'));
          img.addEventListener('error', () => { entry.target.style.display = 'none'; });
        }
        imgObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '200px 0px' });
  items.forEach(item => imgObserver.observe(item));

  /* --- Lightbox --- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCounter = document.getElementById('lb-counter');
  const btnClose = document.getElementById('lb-close');
  const btnPrev = document.getElementById('lb-prev');
  const btnNext = document.getElementById('lb-next');
  let currentIndex = 0;

  function visibleItems(){
    return items.filter(i => i.style.display !== 'none');
  }

  function openLightbox(index){
    const list = visibleItems();
    if(!list.length) return;
    currentIndex = index;
    showImage();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function showImage(){
    const list = visibleItems();
    const item = list[currentIndex];
    if(!item) return;
    const img = item.querySelector('img');
    lbImg.classList.remove('is-visible');
    const src = img.src || img.dataset.src;
    lbImg.src = src;
    lbImg.alt = img.alt;
    lbCounter.textContent = `${currentIndex + 1} / ${list.length}`;
    requestAnimationFrame(() => lbImg.classList.add('is-visible'));
  }

  function closeLightbox(){
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function nextImage(){
    const list = visibleItems();
    currentIndex = (currentIndex + 1) % list.length;
    showImage();
  }

  function prevImage(){
    const list = visibleItems();
    currentIndex = (currentIndex - 1 + list.length) % list.length;
    showImage();
  }

  items.forEach((item) => {
    item.addEventListener('click', () => {
      const list = visibleItems();
      const idx = list.indexOf(item);
      openLightbox(idx);
    });
  });

  btnClose.addEventListener('click', closeLightbox);
  btnNext.addEventListener('click', nextImage);
  btnPrev.addEventListener('click', prevImage);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if(!lightbox.classList.contains('is-open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowRight') nextImage();
    if(e.key === 'ArrowLeft') prevImage();
  });

  /* Swipe support for mobile */
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive:true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if(Math.abs(dx) > 50){ dx > 0 ? prevImage() : nextImage(); }
  }, { passive:true });
});
