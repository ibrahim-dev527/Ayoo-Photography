document.addEventListener('DOMContentLoaded', () => {
  const mount = document.getElementById('site-footer');
  if(!mount) return;
  mount.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <img src="images/logo.jpg" alt="Ayoo Complex Photo Studio logo">
            <strong>Ayoo Complex Photo Studio</strong>
          </div>
          <p class="footer-tag">Photography &bull; Memories &bull; Moments</p>
          <p style="max-width:34ch; font-size:.92rem;">Studio and location photography in Alajo, Accra — passport photos, portraits, families, weddings and events.</p>
          <div class="footer-social">
            <a href="#" aria-disabled="true" aria-label="Instagram (not yet verified)" title="Instagram — not yet verified">
              <svg viewBox="0 0 24 24"><path d="M12 2c2.7 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.46.66.26 1.22.6 1.77 1.15.55.55.89 1.11 1.15 1.77.24.64.41 1.37.46 2.43.05 1.06.06 1.42.06 4.13s-.01 3.07-.06 4.13c-.05 1.06-.22 1.79-.46 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.24-1.37.41-2.43.46-1.06.05-1.42.06-4.12.06s-3.07-.01-4.13-.06c-1.06-.05-1.79-.22-2.43-.46a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.24-.64-.41-1.37-.46-2.43C2.01 15.07 2 14.7 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.46-2.43.26-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.44 2.53c.64-.24 1.37-.41 2.43-.46C8.93 2.01 9.3 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-8.4a1.17 1.17 0 1 1 0-2.34 1.17 1.17 0 0 1 0 2.34z"/></svg>
            </a>
            <a href="#" aria-disabled="true" aria-label="Facebook (not yet verified)" title="Facebook — not yet verified">
              <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>
            </a>
            <a href="#" aria-disabled="true" aria-label="TikTok (not yet verified)" title="TikTok — not yet verified">
              <svg viewBox="0 0 24 24"><path d="M16.6 2h-3.1v13.7a2.9 2.9 0 1 1-2.06-2.78v-3.16a6.1 6.1 0 1 0 5.16 6.03V8.3a7.4 7.4 0 0 0 4.4 1.44V6.6a4.3 4.3 0 0 1-4.4-4.6z"/></svg>
            </a>
            <a href="#" data-whatsapp-link="Hi Ayoo Complex Photo Studio, I'd like to enquire about a photoshoot." aria-label="WhatsApp">
              <svg viewBox="0 0 24 24"><path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 0 0 3.85 1h.01a7.94 7.94 0 0 0 5.54-13.58z"/></svg>
            </a>
            <a href="#" aria-disabled="true" aria-label="YouTube (not yet verified)" title="YouTube — not yet verified">
              <svg viewBox="0 0 24 24"><path d="M23.5 6.5s-.23-1.64-.94-2.36c-.9-.94-1.9-.95-2.36-1C17 2.8 12 2.8 12 2.8h-.01s-5 0-8.2.34c-.46.05-1.46.06-2.36 1C.73 4.86.5 6.5.5 6.5S.25 8.42.25 10.35v1.79c0 1.93.25 3.85.25 3.85s.23 1.64.94 2.36c.9.95 2.08.92 2.6 1.02 1.9.18 8 .24 8 .24s5.01 0 8.21-.35c.46-.06 1.46-.06 2.36-1.01.71-.72.94-2.36.94-2.36s.25-1.92.25-3.85v-1.79c0-1.93-.25-3.85-.25-3.85zM9.6 14.6V7.9l6.4 3.36-6.4 3.34z"/></svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Quick Links</h5>
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="services.html">Services</a>
          <a href="gallery.html">Gallery</a>
          <a href="contact.html">Contact</a>
        </div>
        <div class="footer-col">
          <h5>Contact</h5>
          <a href="tel:+233244060681">024 406 0681</a>
          <a href="#" data-whatsapp-link="Hi Ayoo Complex Photo Studio, I'd like to enquire about a photoshoot.">Chat on WhatsApp</a>
          <a href="https://www.google.com/maps?cid=10397895437170409625" target="_blank" rel="noopener">Alajo Rd, Alajo, Accra</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Ayoo Complex Photo Studio. All rights reserved.</span>
        <span class="credit">Website by <a href="#" target="_blank" rel="noopener">Ibrahim Mohammed Lotsu</a></span>
      </div>
    </div>
  `;
  if(window.initFloatingWhatsApp) window.initFloatingWhatsApp();
  // Re-run whatsapp link binding for freshly injected footer links
  document.querySelectorAll('[data-whatsapp-link]').forEach(el => {
    if(el.getAttribute('href') === '#'){
      const msg = encodeURIComponent(el.getAttribute('data-whatsapp-link'));
      el.href = `https://wa.me/233244060681?text=${msg}`;
    }
  });
});
