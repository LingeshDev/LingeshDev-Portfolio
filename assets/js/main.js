/* =========================================================
   LingeshDev portfolio · interactions
   Nav · menu · reveal · counters · rotator · projects ·
   skills tabs · modals · contact form · small delights
   ========================================================= */
'use strict';

{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer;
  const toast = (msg, ms = 2600) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
  };

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger');
  const menu = $('#menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('locked', open);
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Scroll: progress, nav state, floating buttons ---------- */
  const nav = $('#nav');
  const progress = $('#progress');
  const fab = $('#fab');
  const totop = $('#totop');
  const hero = $('#top');
  const contact = $('#contact');
  let lastY = 0;

  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle('scrolled', y > 10);
    // hide nav on scroll down, show on scroll up (not while menu is open)
    if (!menu.classList.contains('open')) nav.classList.toggle('hide', y > lastY && y > 400);
    lastY = y;

    const pastHero = y > hero.offsetHeight * 0.7;
    const atContact = contact.getBoundingClientRect().top < innerHeight * 0.8;
    fab.classList.toggle('show', pastHero && !atContact);
    totop.classList.toggle('show', y > 900);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  const navLinks = $$('.nav__links a');
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => sectionObs.observe(s));

  /* ---------- Reveal on scroll (with stagger) ---------- */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => {
    const sibs = $$(':scope > .reveal', el.parentElement);
    const i = sibs.indexOf(el);
    el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`);
    revealObs.observe(el);
  });

  /* ---------- Count-up stats ---------- */
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      countObs.unobserve(e.target);
      const el = e.target;
      const to = +el.dataset.to;
      const fmt = n => n.toLocaleString('en-IN');
      if (reduced) { el.textContent = fmt(to); return; }
      const t0 = performance.now();
      const dur = 1600;
      const step = now => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = fmt(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  $$('.count').forEach(el => countObs.observe(el));

  /* ---------- Hero rotating phrase ---------- */
  const pairs = [
    ['messy spreadsheets', 'systems that scale.'],
    ['raw data', 'decisions.'],
    ['five follow-up emails', 'one dashboard.'],
    ['manual exam workflows', 'a real product.'],
    ['"quick questions"', 'clear answers.'],
  ];
  const rot = $('#rot');
  const rot2 = $('#rot2');
  if (!reduced) {
    let k = 0;
    setInterval(() => {
      k = (k + 1) % pairs.length;
      rot.classList.add('out');
      rot2.classList.add('out');
      setTimeout(() => {
        [rot.textContent, rot2.textContent] = pairs[k];
        rot.classList.remove('out');
        rot2.classList.remove('out');
      }, 350);
    }, 3200);
  }

  /* ---------- Desktop-only: spotlight, tilt, magnetic buttons ---------- */
  if (finePointer && !reduced) {
    $$('.spot').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    $$('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    $$('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Modals ---------- */
  let lastFocus = null;
  const openModal = id => {
    const m = document.getElementById(id);
    if (!m) return;
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('locked');
    ($('.modal__x', m) || $('button', m))?.focus();
  };
  const closeModal = m => {
    m.hidden = true;
    if (!$$('.modal').some(x => !x.hidden)) document.body.classList.remove('locked');
    lastFocus?.focus?.();
  };
  $$('[data-open]').forEach(b => b.addEventListener('click', () => openModal(b.dataset.open)));
  $$('.modal').forEach(m => {
    $$('[data-close]', m).forEach(c => c.addEventListener('click', () => closeModal(m)));
  });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = $$('.modal').find(m => !m.hidden);
    if (open) closeModal(open);
    else if (menu.classList.contains('open')) setMenu(false);
  });

  /* ---------- Projects: filter + detail pop-up ---------- */
  const filters = $$('.filter');
  const projects = $$('.proj');
  filters.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach(b => {
      b.classList.toggle('is-on', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    projects.forEach(p => {
      const show = f === 'all' || p.dataset.cat.split(' ').includes(f);
      p.classList.toggle('is-hidden', !show);
      p.classList.remove('pop');
      if (show) { void p.offsetWidth; p.classList.add('pop'); }
    });
  }));

  const pm = {
    kicker: $('#pm-kicker'), title: $('#pm-title'), body: $('#pm-body'),
    tags: $('#pm-tags'), links: $('#pm-links'),
  };
  const openProject = card => {
    pm.kicker.textContent = $('.proj__kicker', card).textContent;
    pm.title.textContent = $('.proj__title', card).textContent;
    pm.body.innerHTML = $('.proj__detail', card).innerHTML;
    pm.tags.innerHTML = $('.tags', card).innerHTML;
    pm.links.innerHTML = '';
    $$('.proj__links a', card).forEach(a => {
      const b = a.cloneNode(true);
      b.className = 'btn btn--primary';
      pm.links.append(b);
    });
    const contactBtn = document.createElement('a');
    contactBtn.href = '#contact';
    contactBtn.className = 'btn btn--ghost';
    contactBtn.textContent = 'Ask me about it';
    contactBtn.dataset.close = '';
    contactBtn.addEventListener('click', () => closeModal($('#pmodal')));
    pm.links.append(contactBtn);
    openModal('pmodal');
  };
  projects.forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return; // real links open directly
      openProject(card);
    });
    card.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
        e.preventDefault();
        openProject(card);
      }
    });
  });

  /* ---------- Skills tabs ---------- */
  const tabs = $$('.tab');
  const showTab = tab => {
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-on', on);
      if (on) $$('li', panel).forEach((li, i) => {
        li.style.setProperty('--i', i);
        li.style.animation = 'none';
        void li.offsetWidth;
        li.style.animation = '';
      });
    });
    tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const next = tabs[(i + d + tabs.length) % tabs.length];
      next.focus();
      showTab(next);
    });
  });
  $$('.panel.is-on li').forEach((li, i) => li.style.setProperty('--i', i));

  /* ---------- Journey line fills as you scroll ---------- */
  const road = $('#road');
  const fillRoad = () => {
    const r = road.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
    road.style.setProperty('--fill', `${p * 100}%`);
  };
  addEventListener('scroll', fillRoad, { passive: true });
  fillRoad();

  /* ---------- Off-the-clock fun facts ---------- */
  $$('.fun__card').forEach(c => c.addEventListener('click', () => toast(c.dataset.fact, 4800)));

  /* ---------- Copy buttons ---------- */
  $$('.copy').forEach(b => b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      b.textContent = 'Copied';
      b.classList.add('ok');
      toast('Copied to clipboard');
      setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('ok'); }, 2000);
    } catch {
      toast(b.dataset.copy, 4000);
    }
  }));

  /* ---------- Contact form (Formspree, no page reload) ---------- */
  const form = $('#contact-form');
  const send = $('#send');
  const sendTxt = $('.send__txt', send);
  const required = $$('[required]', form);

  required.forEach(el => el.addEventListener('input', () => el.closest('.field').classList.remove('bad')));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    let firstBad = null;
    required.forEach(el => {
      const ok = el.value.trim() && (el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.closest('.field').classList.toggle('bad', !ok);
      if (!ok && !firstBad) firstBad = el;
    });
    if (firstBad) {
      firstBad.focus();
      toast(firstBad.type === 'email' ? 'That email looks a little off' : 'Please fill in the highlighted field');
      return;
    }

    send.classList.add('loading');
    sendTxt.textContent = 'Sending';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('bad status');
      form.reset();
      openModal('sent');
    } catch {
      toast('Could not send right now. Please email hello.lingeshdev@gmail.com instead.', 6000);
    } finally {
      send.classList.remove('loading');
      sendTxt.textContent = 'Send message';
    }
  });

  /* ---------- Easter egg: click the logo 5 times ---------- */
  let clicks = 0;
  let clickTimer;
  $('#logo').addEventListener('click', () => {
    clicks++;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => { clicks = 0; }, 1200);
    if (clicks === 5) {
      clicks = 0;
      toast('You found the easter egg. Attention to detail: hired? ☕', 4200);
    }
  });
}
