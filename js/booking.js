document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('booking-form');
  if(!form) return;

  const serviceSelect = document.getElementById('service');
  const packageInput = document.getElementById('package');

  /* Preselect service/package from query string, e.g. contact.html?service=Family%20Shoot&package=... */
  const params = new URLSearchParams(window.location.search);
  const qService = params.get('service');
  const qPackage = params.get('package');
  if(qService){
    const match = Array.from(serviceSelect.options).find(o => o.value === qService);
    if(match) serviceSelect.value = qService;
  }
  if(qPackage){
    packageInput.value = qPackage;
  }

  const fields = {
    name: document.getElementById('name'),
    phone: document.getElementById('phone'),
    email: document.getElementById('email'),
    service: serviceSelect,
    package: packageInput,
    date: document.getElementById('date'),
    time: document.getElementById('time'),
    people: document.getElementById('people'),
    message: document.getElementById('message')
  };

  function setError(field, hasError){
    const wrap = field.closest('.field');
    if(!wrap) return;
    wrap.classList.toggle('has-error', hasError);
  }

  function validate(){
    let valid = true;

    if(!fields.name.value.trim()){ setError(fields.name, true); valid = false; }
    else setError(fields.name, false);

    const phoneDigits = fields.phone.value.replace(/\D/g, '');
    if(phoneDigits.length < 9){ setError(fields.phone, true); valid = false; }
    else setError(fields.phone, false);

    if(!fields.service.value){ setError(fields.service, true); valid = false; }
    else setError(fields.service, false);

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!validate()){
      const firstError = form.querySelector('.has-error');
      if(firstError) firstError.querySelector('input, select, textarea')?.focus();
      return;
    }

    const data = {
      name: fields.name.value.trim(),
      phone: fields.phone.value.trim(),
      email: fields.email.value.trim(),
      service: fields.service.value,
      package: fields.package.value.trim(),
      date: fields.date.value,
      time: fields.time.value,
      people: fields.people.value,
      message: fields.message.value.trim()
    };

    renderSummary(data);
    const link = buildWhatsAppBookingLink(data);
    const sendBtn = document.getElementById('whatsapp-send');
    sendBtn.href = link;

    document.getElementById('summary-box').classList.add('is-visible');
    document.getElementById('summary-box').scrollIntoView({ behavior:'smooth', block:'center' });
  });

  function renderSummary(data){
    const dl = document.getElementById('summary-list');
    const rows = [
      ['Name', data.name],
      ['Phone', data.phone],
      data.email ? ['Email', data.email] : null,
      ['Service', data.service],
      data.package ? ['Package', data.package] : null,
      data.date ? ['Date', data.date] : null,
      data.time ? ['Time', data.time] : null,
      data.people ? ['People', data.people] : null,
      data.message ? ['Message', data.message] : null
    ].filter(Boolean);

    dl.innerHTML = rows.map(([k,v]) => `<dt>${k}</dt><dd>${escapeHtml(v)}</dd>`).join('');
  }

  function escapeHtml(str){
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
});
