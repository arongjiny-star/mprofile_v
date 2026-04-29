/* ─── Navbar scroll effect ─────────────────────── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  highlightNav();
});

function highlightNav() {
  const scrollY = window.scrollY + 80;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + h);
  });
}

/* ─── Mobile hamburger ─────────────────────────── */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  })
);

/* ─── Typing animation ─────────────────────────── */
const roles = ['사업가', '창업자', '전략 컨설턴트', '제품 빌더'];
const typingEl = document.querySelector('.typing-text');
let roleIdx = 0, charIdx = 0, deleting = false;

function type() {
  const current = roles[roleIdx];
  typingEl.textContent = deleting
    ? current.slice(0, charIdx--)
    : current.slice(0, charIdx++);

  let delay = deleting ? 60 : 110;

  if (!deleting && charIdx > current.length) {
    delay = 1800;
    deleting = true;
  } else if (deleting && charIdx < 0) {
    deleting = false;
    charIdx = 0;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

/* ─── Scroll reveal ────────────────────────────── */
const revealEls = document.querySelectorAll(
  '.service-card, .portfolio-card, .about-grid, .contact-wrap, .stat, .skill-bar'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.15 }
);
revealEls.forEach(el => revealObserver.observe(el));

/* ─── Animated counter ─────────────────────────── */
const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting || e.target.dataset.done) return;
    e.target.dataset.done = true;
    const target = +e.target.dataset.target;
    const duration = 1400;
    const step = Math.ceil(duration / target);
    let count = 0;
    const timer = setInterval(() => {
      count = Math.min(count + 1, target);
      e.target.textContent = count;
      if (count >= target) clearInterval(timer);
    }, step);
  });
}, { threshold: 0.5 });
statNums.forEach(el => counterObserver.observe(el));

/* ─── Skill bars ───────────────────────────────── */
const skillBars = document.querySelectorAll('.skill-bar');

skillBars.forEach(bar => {
  const pct = bar.dataset.pct;

  // percentage label
  const pctEl = document.createElement('span');
  pctEl.className = 'bar-pct';
  pctEl.textContent = pct + '%';
  bar.appendChild(pctEl);

  // fill div
  const fill = document.createElement('div');
  fill.className = 'bar-fill';
  bar.appendChild(fill);
});

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting || e.target.dataset.animated) return;
    e.target.dataset.animated = true;
    const fill = e.target.querySelector('.bar-fill');
    fill.style.width = e.target.dataset.pct + '%';
  });
}, { threshold: 0.4 });
skillBars.forEach(el => skillObserver.observe(el));

/* ─── Portfolio filter ─────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        card.classList.toggle('hidden', !match);
        if (match) {
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = '';
          });
        }
      }, 150);
    });
  });
});

/* ─── Contact form ─────────────────────────────── */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '전송 중...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '전송 완료!';
    btn.style.background = '#22c55e';
    e.target.reset();
    setTimeout(() => {
      btn.textContent = '메시지 보내기';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1000);
});
