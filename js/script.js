/* ============================================================
   AYOO COMPLEX PHOTO STUDIO — Shared behaviour
   ============================================================ */

const AYOO = {
  phone: '0244060681',
  whatsapp: '233244060681', // international format, no leading zero/plus for wa.me
  email: '', // not supplied — omit email contact option
  location: 'Alajo, Accra, Ghana'
};

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initScrollReveal();
  initFloatingWhatsApp();
  initActiveNav();
});

/* Header: solid background after scroll */
function initHeader(){
  const header = document.querySelector('.site-header');
  if(!header) return;
  const onScroll = () => {
    if(window.scrollY > 40){ header.classList.add('is-solid'); }
    else { header.classList.remove('is-solid'); }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive:true });
}

/* Mobile hamburger nav */
function initMobileNav(){
  const btn = document.querySelector('.hamburger');
  const panel = document.querySelector('.mobile-nav');
  if(!btn || !panel) return;
  const toggle = () => {
    const open = panel.classList.toggle('is-open');
    btn.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', toggle);
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    panel.classList.remove('is-open');
    btn.classList.remove('is-open');
    document.body.style.overflow = '';
  }));
}

/* Highlight current page in nav */
function initActiveNav(){
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path || (path === '' && href === 'index.html')){
      a.classList.add('active');
    }
  });
}

/* IntersectionObserver-based reveal animation */
function initScrollReveal(){
  const targets = document.querySelectorAll('.reveal, .service-card, .g-item');
  if(!targets.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('reveal-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.12, rootMargin:'0px 0px -40px 0px' });
  targets.forEach(t => io.observe(t));
}

/* Floating WhatsApp button href */
function initFloatingWhatsApp(){
  document.querySelectorAll('[data-whatsapp-link]').forEach(el => {
    const msg = encodeURIComponent(el.getAttribute('data-whatsapp-link') || "Hi Ayoo Complex Photo Studio, I'd like to enquire about a photoshoot.");
    el.href = `https://wa.me/${AYOO.whatsapp}?text=${msg}`;
  });
}

/* Utility: build a WhatsApp booking link from form data, used on contact page */
function buildWhatsAppBookingLink(data){
  const lines = [
    'New booking request — Ayoo Complex Photo Studio',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Service: ${data.service}`,
    data.package ? `Package: ${data.package}` : null,
    data.date ? `Preferred date: ${data.date}` : null,
    data.time ? `Preferred time: ${data.time}` : null,
    data.people ? `Number of people: ${data.people}` : null,
    data.message ? `Message: ${data.message}` : null
  ].filter(Boolean).join('\n');
  return `https://wa.me/${AYOO.whatsapp}?text=${encodeURIComponent(lines)}`;
}
