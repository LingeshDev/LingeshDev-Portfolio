/* =========================================================
   Lingeshwaran G · portfolio interactions
   ========================================================= */
'use strict';

{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Wrap every word of an element in spans, keeping inner tags like <em>. */
  const splitWords = (root, wrap) => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
            frag.append(wrap(part, i++));
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    };
    walk(root);
    return i;
  };

  /* ---------- Hero: words rise in on load ---------- */
  const heroTitle = $('[data-split]');
  splitWords(heroTitle, (word, i) => {
    const outer = document.createElement('span');
    outer.className = 'w';
    const inner = document.createElement('span');
    inner.textContent = word;
    inner.style.setProperty('--i', i);
    outer.append(inner);
    return outer;
  });
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));

  /* Hero glow drifts gently with the pointer */
  const glow = $('.glow');
  if (fine && !reduced) {
    addEventListener('pointermove', e => {
      const x = (e.clientX / innerWidth - 0.5) * 60;
      const y = (e.clientY / innerHeight - 0.5) * 60;
      glow.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  }

  /* ---------- Bengaluru clock ---------- */
  const clocks = $$('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
  const tickClock = () => { const t = fmt.format(new Date()); clocks.forEach(c => { c.textContent = t; }); };
  tickClock();
  setInterval(tickClock, 15000);

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menu-btn');
  const menu = $('#menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('locked', open);
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Nav hides on scroll down, returns on scroll up ---------- */
  const nav = $('#nav');
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (!menu.classList.contains('open')) nav.classList.toggle('hide', y > lastY && y > 200);
    lastY = y;
  }, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach(el => {
    const sibs = $$(':scope > [data-reveal]', el.parentElement);
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 5) * 80}ms`);
    io.observe(el);
  });

  /* ---------- About statement lights up word by word ---------- */
  const statement = $('[data-fill]');
  const total = splitWords(statement, word => {
    const s = document.createElement('span');
    s.className = 'fw';
    s.textContent = word;
    return s;
  });
  const fillWords = $$('.fw', statement);

  /* ---------- Count-up numbers ---------- */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const el = e.target;
      const to = +el.dataset.count;
      if (reduced) return;
      const t0 = performance.now();
      const step = now => {
        const p = Math.min((now - t0) / 1400, 1);
        el.textContent = Math.round(to * (1 - (1 - p) ** 4)).toLocaleString('en-IN');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ---------- Journey line + statement fill, driven by scroll ---------- */
  const road = $('#road');
  const stops = $$('li', road);
  const onScroll = () => {
    const vh = innerHeight;

    // statement
    const r = statement.getBoundingClientRect();
    const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
    const lit = reduced ? total : Math.round(p * total);
    fillWords.forEach((w, i) => w.classList.toggle('on', i < lit));

    // journey
    const rr = road.getBoundingClientRect();
    const mark = vh * 0.6;
    const fill = Math.min(Math.max((mark - rr.top) / rr.height, 0), 1);
    road.style.setProperty('--fill', `${fill * 100}%`);
    stops.forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < mark));
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Experience rows expand ---------- */
  $$('.row__head').forEach(btn => btn.addEventListener('click', () => {
    const row = btn.closest('.row');
    const open = !row.classList.contains('open');
    row.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }));

  /* ---------- Work: preview follows the cursor (desktop) ---------- */
  const peek = $('#peek');
  if (fine && getComputedStyle(peek).display !== 'none') {
    const cards = $$('.peek__card', peek);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, running = false, current = -1;
    const loop = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      peek.style.transform = `translate(${x + 36}px, ${y - 120}px)`;
      if (running) requestAnimationFrame(loop);
    };
    const list = $('#work-list');
    list.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    list.addEventListener('pointerenter', e => {
      x = tx = e.clientX; y = ty = e.clientY;
      peek.classList.add('show');
      if (!running) { running = true; loop(); }
    });
    list.addEventListener('pointerleave', () => { peek.classList.remove('show'); running = false; });
    $$('.work__item', list).forEach(item => item.addEventListener('pointerenter', () => {
      const next = cards.findIndex(c => c.dataset.p === item.dataset.preview);
      cards.forEach((c, i) => {
        c.classList.toggle('on', i === next);
        c.classList.toggle('up', current >= 0 && i === current && i !== next);
        if (i !== next && i !== current) c.classList.remove('up');
      });
      current = next;
    }));
  }

  /* ---------- Off the clock: notes (hover on desktop, tap on phone) ---------- */
  const notes = $$('.note');
  const placeNote = n => {
    n.classList.remove('edge-l', 'edge-r');
    const r = n.getBoundingClientRect();
    const mid = r.left + r.width / 2;
    if (mid < 150) n.classList.add('edge-l');
    else if (innerWidth - mid < 150) n.classList.add('edge-r');
  };
  notes.forEach(n => {
    n.addEventListener('pointerenter', () => placeNote(n));
    n.addEventListener('click', () => {
      const show = !n.classList.contains('show');
      notes.forEach(o => o.classList.remove('show'));
      if (show) { placeNote(n); n.classList.add('show'); }
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.note')) notes.forEach(o => o.classList.remove('show')); });

  /* ---------- Copy email ---------- */
  const copy = $('#copy');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      copy.textContent = 'Copied ✓';
    } catch {
      copy.textContent = copy.dataset.copy;
    }
    copy.classList.add('ok');
    setTimeout(() => { copy.textContent = 'Copy email'; copy.classList.remove('ok'); }, 2200);
  });

  /* ---------- Contact form (Formspree, stays on the page) ---------- */
  const form = $('#form');
  const send = $('#send');
  const label = $('.send__label', send);
  const status = $('#status');
  const fields = $$('[required]', form);
  fields.forEach(f => f.addEventListener('input', () => f.closest('.f').classList.remove('bad')));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    let bad = null;
    fields.forEach(f => {
      const v = f.value.trim();
      const ok = v && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      f.closest('.f').classList.toggle('bad', !ok);
      if (!ok && !bad) bad = f;
    });
    status.className = 'form__status';
    if (bad) {
      status.textContent = bad.type === 'email' ? 'That email looks a little off.' : 'Just need a little more from you.';
      bad.focus();
      return;
    }

    send.classList.add('busy');
    label.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      form.reset();
      status.classList.add('ok');
      status.textContent = 'Thanks! Your message is in. I\'ll reply within a day.';
      label.textContent = 'Sent ✓';
      setTimeout(() => { label.textContent = 'Send message'; }, 3000);
    } catch {
      status.textContent = 'Couldn\'t send right now. Please email hello.lingeshdev@gmail.com.';
      label.textContent = 'Send message';
    } finally {
      send.classList.remove('busy');
    }
  });
}
