const SECTIONS = [
  {
    key: 'policy',
    title: 'Policies',
    questions: [
      'My booking, cancellation, no-show, and late arrival policies are clear and easy for clients to understand.',
      'Clients know my policies before they book, not after there’s a problem.',
      'I know what to say when a client cancels late, no-shows, asks for a refund, or pushes a boundary.',
      'I feel confident enforcing my policies without overexplaining, apologising, or feeling guilty.'
    ]
  },
  {
    key: 'pricing',
    title: 'Pricing',
    questions: [
      'I know what my services actually cost me to provide.',
      'I know my minimum hourly rate and what I need to charge to cover my business costs.',
      'My prices are based on my numbers, not just what other beauty businesses are charging.',
      'I know which services are profitable and which ones may be underpriced.'
    ]
  },
  {
    key: 'retail',
    title: 'Retail',
    questions: [
      'I offer aftercare or retail products that genuinely support my clients’ results.',
      'I know how much profit I make from my retail products.',
      'I feel confident talking about retail without feeling pushy, awkward, or salesy.',
      'I have a simple way to track stock, product sales, and retail opportunities.'
    ]
  },
  {
    key: 'systems',
    title: 'Systems',
    questions: [
      'I have a clear service menu that is easy for clients to understand and book from.',
      'I track my income regularly enough to know what is happening in my business.',
      'I have basic client systems in place, such as aftercare, records, notes, or follow-up processes.',
      'I feel like the back end of my business is organised enough to support the work I’m doing.'
    ]
  }
];

const RESULTS = {
  policy: {
    title: 'Start with the Policy Blueprint',
    level: 'Policies need the most support right now.',
    meaning: 'You may already have some rules in place, but they are probably not doing enough work for you yet. This can show up as clients pushing boundaries, cancellations feeling awkward, refund questions feeling stressful, or you overexplaining because your wording is not clear enough.',
    next: 'Your next step is to tighten your client expectations, clean up your policy wording, and create simple messages you can use when something goes wrong.',
    link: '/hausofm-nz/policy-blueprint/',
    cta: 'View Policy Blueprint',
  },
  pricing: {
    title: 'Start with the Pricing Blueprint',
    level: 'Pricing is your biggest opportunity right now.',
    meaning: 'You may be busy, but your prices may not be fully connected to your real costs, time, wages, expenses, or profit. This can leave you working hard without knowing whether the business is actually supporting you properly.',
    next: 'Your next step is to understand your service costs, calculate your minimum hourly rate, and identify which services are actually profitable.',
    link: '/hausofm-nz/pricing-blueprint/',
    cta: 'View Pricing Blueprint',
  },
  retail: {
    title: 'Start with the Retail Blueprint',
    level: 'Retail and extra revenue need more structure.',
    meaning: 'You may have products or aftercare options available, but they may not be part of a simple system yet. This can make retail feel awkward, inconsistent, or like an afterthought instead of something that genuinely supports your clients and your income.',
    next: 'Your next step is to simplify your product conversations, track stock and profit, and make retail feel useful instead of pushy.',
    link: '/hausofm-nz/retail-blueprint/',
    cta: 'View Retail Blueprint',
  },
  bundle: {
    title: 'Start with the Foundations Bundle',
    level: 'Your foundations need the most support overall.',
    meaning: 'This usually means the business does not need one tiny tweak. It needs more structure across the back end. Policies, pricing, retail, and systems may all be doing some of the job, but not enough to make the business feel clear, calm, and properly supported.',
    next: 'Your next step is to build the core foundations together so the business side stops feeling like something you are constantly winging.',
    link: '/hausofm-nz/foundations-bundle/',
    cta: 'View Foundations Bundle',
  },
  strong: {
    title: 'Your foundations look strong',
    level: 'Your business foundations are looking strong.',
    meaning: 'This does not mean there is nothing to improve. It means there is no obvious weak area from your answers. You are likely ready to refine, tidy, or choose the area that would create the most ease in your business right now.',
    next: 'Your next step is to choose what you want to strengthen first, or explore the Foundations Bundle if you want all three Blueprints and the bonus tools in one place.',
    link: '/hausofm-nz/foundations-bundle/',
    cta: 'View Foundations Bundle',
  }
};


const BUY = {
  policy: ['NZ$39.99', 'https://buy.stripe.com/aFa8wP75Oaud87YcCwcEw01'],
  pricing: ['NZ$39.99', 'https://buy.stripe.com/bJebJ175O9q94VM1XScEw03'],
  retail: ['NZ$39.99', 'https://buy.stripe.com/4gM8wP3TCbyh3RI8mgcEw02'],
  bundle: ['NZ$99', 'https://buy.stripe.com/5kQaEX4XG31L2NEgSMcEw04'],
};
const box = document.getElementById('quiz'), KEY = 'hw-health-check';
let answers = [], at = 0;
try { const s = JSON.parse(sessionStorage.getItem(KEY)); if (s) ({ answers, at } = s); } catch {}
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ answers, at })); } catch {} };

const progress = () => `<ol class="prog" aria-hidden="true">${SECTIONS.map((s, i) => `<li><i><b style="width:${Math.max(0, Math.min(4, at - i * 4)) * 25}%"></b></i><span>${s.title}</span></li>`).join('')}</ol>`;
const show = (html, focus) => {
  box.innerHTML = html;
  if (!focus) return;
  const h = box.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true });
  const top = box.getBoundingClientRect().top;
  if (top < 80 || top > innerHeight * .5) box.scrollIntoView({ block: 'start' });
};

function question(focus) {
  const s = SECTIONS[Math.floor(at / 4)];
  show(`${progress()}<div class="q-area"><p class="qn">${s.title}, question ${at + 1} of 16</p><h2>${s.questions[at % 4]}</h2></div>
<div class="scale" role="group" aria-label="Rate from 1, not at all, to 5, fully in place">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-pressed="${answers[at] === n}">${n}</button>`).join('')}</div>
<div class="scale-ends"><span>Not at all</span><span>Fully in place</span></div>
<button type="button" class="back"${at ? '' : ' hidden'}>Back</button>`, focus);
  box.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => answer(+b.dataset.n)));
  box.querySelector('.back').addEventListener('click', () => { at--; save(); question(true); });
}
function answer(n) { answers[at] = n; at++; save(); at < 16 ? question(true) : email(true); }

function email(focus) {
  show(`${progress()}<h2>Done. Where should we send you?</h2><p style="margin-top:12px">Enter your email to see your scores and where to start.</p>
<form class="lead-form" novalidate><div><label for="l-name">First name</label><input id="l-name" autocomplete="given-name"></div>
<div><label for="l-email">Email</label><input id="l-email" type="email" autocomplete="email" required aria-describedby="l-err"><p class="err" id="l-err" hidden>Enter an email address like name@example.com.</p></div>
<label class="consent"><input type="checkbox" id="l-ok"><span>Send me occasional Haus of M updates. I can unsubscribe anytime.</span></label>
<button class="btn">Show my result</button></form><button type="button" class="back">Back</button>`.replace('Where should we send you?', 'Your result is ready.'), focus);
  box.querySelector('.back').addEventListener('click', () => { at = 15; save(); question(true); });
  box.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    const f = document.getElementById('l-email'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim());
    document.getElementById('l-err').hidden = ok; f.setAttribute('aria-invalid', !ok);
    if (!ok) { f.focus(); return; }
    const btn = box.querySelector('.btn'); btn.disabled = true; btn.textContent = 'Adding up your scores';
    const sc = scores(), key = choose(sc);
    const data = new URLSearchParams({ 'form-name': 'health-check-leads', name: document.getElementById('l-name').value.trim(), email: f.value.trim(), email_consent: document.getElementById('l-ok').checked ? 'yes' : '', recommendation: RESULTS[key].title, policy_score: sc.policy, pricing_score: sc.pricing, retail_score: sc.retail, systems_score: sc.systems });
    let saved = false;
    try { saved = (await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString(), signal: AbortSignal.timeout(6000) })).ok; } catch {}
    result(sc, key, saved);
  });
}
const scores = () => Object.fromEntries(SECTIONS.map((s, i) => [s.key, answers.slice(i * 4, i * 4 + 4).reduce((a, b) => a + b, 0)]));
const level = n => n <= 8 ? 'Needs attention' : n <= 12 ? 'Needs structure' : n <= 16 ? 'Getting there' : 'Strong area';
// Same rules as Miriam's current Health Check.
function choose(sc) {
  const v = Object.values(sc), min = Math.min(...v), max = Math.max(...v), low = Object.keys(sc).filter(k => sc[k] === min);
  if (min >= 17) return 'strong';
  if (v.filter(x => x <= 12).length >= 2 || v.filter(x => x <= 15).length >= 3) return 'bundle';
  if (low.includes('systems') || low.length > 1 || max - min <= 2) return 'bundle';
  return low[0];
}
function result(sc, key, saved) {
  const r = RESULTS[key], buy = BUY[key];
  show(`<div class="res">${saved ? '' : '<p class="warn">Your result is below, but your email didn’t save. Take a screenshot if you want to keep it.</p>'}<h2>${r.level}</h2>
<div class="scores">${SECTIONS.map(s => `<div class="${sc[s.key] <= 12 ? 'low' : ''}"><span>${s.title}</span><span>${sc[s.key]} / 20</span><i><b style="width:${sc[s.key] * 5}%"></b></i><small>${level(sc[s.key])}</small></div>`).join('')}</div>
<p>${r.meaning}</p><p>${r.next}</p>
<div class="actions">${buy ? `<a class="btn" href="${buy[1]}">${r.cta.replace('View', 'Buy the')}, ${buy[0]}</a><a class="link" href="${r.link}">See what’s in it</a>` : `<a class="btn" href="${r.link}">${r.cta.replace('View', 'See the')}</a>`}</div></div>
<button type="button" class="back">Start again</button>`, true);
  box.querySelector('.back').addEventListener('click', () => { answers = []; at = 0; save(); question(true); });
}

const from = location.hash.match(/^#a([1-5])$/);
if (from) { history.replaceState(null, '', location.pathname); answers = [+from[1]]; at = 1; save(); }
at < 16 ? question(false) : email(false);
