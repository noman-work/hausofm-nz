const menu = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

document.querySelectorAll('[data-tabs]').forEach(box => {
  const tabs = [...box.querySelectorAll('[role=tab]')];
  const pick = t => tabs.forEach(x => {
    const on = x === t;
    x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute('aria-controls')).toggleAttribute('data-off', !on);
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
    });
  });
});

const val = id => Math.max(0, parseFloat(document.getElementById(id).value) || 0);
const cash = n => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-NZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const set = (id, t) => { document.getElementById(id).textContent = t; };
const wire = (id, run) => { const f = document.getElementById(id); if (!f) return; f.addEventListener('input', run); f.addEventListener('submit', e => e.preventDefault()); run(); };
wire('floor', () => {
  const hours = val('c-hours') * 52 / 12;
  if (!hours) { set('floor-out', '$0.00'); set('floor-sub', 'Add your client hours to see your number.'); return; }
  const rate = (val('c-cost') + val('c-pay')) / hours;
  set('floor-out', cash(rate * val('c-mins') / 60 + val('c-prod')));
  set('floor-sub', `That’s ${cash(rate)} an hour, plus product.`);
});
wire('margin', () => {
  const buy = val('r-buy'), sell = val('r-sell'), each = sell - buy;
  set('margin-worth', each > 0 ? `At ${cash(each)} profit each, ${Math.ceil(39.99 / each)} ${each >= 39.99 ? 'sale covers' : 'sales cover'} the cost.` : 'Change the numbers to see how many sales cover the cost.');
  if (!sell) { set('margin-out', '$0.00 each'); set('margin-sub', 'Add a selling price to see your number.'); return; }
  set('margin-out', cash(each) + ' each');
  set('margin-sub', each <= 0 ? 'You’re not making anything on this one.' : `That’s a ${Math.round(each / sell * 100)}% margin, or ${cash(each * val('r-week') * 52)} over a year.`);
});

// Phone only: show the buy bar once the main buy button has scrolled away, and hide it again at the footer.
const bar = document.querySelector('.buybar'), buy = document.querySelector('[data-buy]');
if (bar && buy) {
  const foot = document.querySelector('.close');
  let past = false, end = false;
  const draw = () => bar.classList.toggle('on', past && !end);
  new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; draw(); }).observe(buy);
  new IntersectionObserver(([e]) => { end = e.isIntersecting || e.boundingClientRect.top < 0; draw(); }).observe(foot);
}

const contact = document.getElementById('contact-form');
if (contact) contact.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contact.querySelector('.btn'), status = document.getElementById('m-status');
  btn.disabled = true; btn.textContent = 'Sending'; status.textContent = '';
  let ok = false;
  try { ok = (await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(contact)).toString(), signal: AbortSignal.timeout(8000) })).ok; } catch {}
  btn.disabled = false; btn.textContent = 'Send message';
  if (ok) contact.reset();
  status.textContent = ok ? 'Message sent. Miriam will reply by email.' : 'That didn’t send. Email hausofmnz@gmail.com instead.';
});

// Fade each block in once as it scrolls into view. Skipped for people who ask for less motion; blocks already on screen are left alone.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '99999px 0px -8% 0px' });
  document.querySelectorAll('main section:not(.hero,.phero,.ghero,.quiz) > *, .eps > li, .shop > li > *').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    if (el.matches('li')) el.style.transitionDelay = [...el.parentNode.children].indexOf(el) % 3 * 90 + 'ms';
    el.classList.add('fade'); io.observe(el);
  });
}

// Sticky header: draw a line under it once the page has moved.
const head = document.querySelector('.head');
const stick = () => head.classList.toggle('stuck', scrollY > 8);
addEventListener('scroll', stick, { passive: true }); stick();
