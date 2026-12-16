// Scroll-driven manga motion: reveals, counters, chapter index, progress, tilt, loader, hero 3D.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T & Element>(s)] as unknown as T[];

function loader() {
  const vol = document.getElementById('vol');
  if (!vol) return;
  if (reduced || sessionStorage.getItem('vol-seen')) { vol.classList.add('gone'); return; }
  sessionStorage.setItem('vol-seen', '1');
  vol.classList.add('go');
  const done = () => vol.classList.add('gone');
  vol.addEventListener('animationend', e => { if (e.target === vol) done(); });
  addEventListener('keydown', done, { once: true });
  addEventListener('pointerdown', done, { once: true });
  setTimeout(done, 1800);
}

function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count), suffix = el.dataset.suffix ?? '';
  const fmt = (n: number) => Math.round(n).toLocaleString('en-US') + suffix;
  const t0 = performance.now(), dur = 1300;
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    el.textContent = fmt(to * (1 - Math.pow(1 - k, 4)));
    if (k < 1) requestAnimationFrame(tick);
    else el.closest('.stat')?.classList.add('hit');
  };
  requestAnimationFrame(tick);
}

function reveals() {
  const panels = $$('[data-reveal], .case');
  if (reduced) {
    panels.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      $$<HTMLElement>('[data-count]', el).forEach(countUp);
      io.unobserve(el);
    }
  }, { rootMargin: '0px 0px 48px 0px' });
  panels.forEach(el => io.observe(el));
}

function chapterIndex() {
  const bar = document.querySelector('.mbar')!;
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('reading', entry.boundingClientRect.top < 60);
  }, { rootMargin: '-60px 0px 0px', threshold: 1 }).observe(document.querySelector('.vol-tag')!);

  const links = new Map($$<HTMLAnchorElement>('.chapters a').map(a => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach(a => a.removeAttribute('aria-current'));
      links.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('[data-chapter]').forEach(s => io.observe(s));
}

// Browsers with scroll timelines animate the bar entirely in CSS.
function scrollProgress() {
  const bar = document.querySelector<HTMLElement>('.progress');
  if (!bar || CSS.supports('animation-timeline: scroll()')) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();
}

function tilt() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$<HTMLElement>('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ry', String(((e.clientX - r.left) / r.width - 0.5) * 18));
      el.style.setProperty('--rx', String(-((e.clientY - r.top) / r.height - 0.5) * 12));
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--ry'); el.style.removeProperty('--rx'); });
  });
  const cover = document.getElementById('cover');
  const figure = cover?.querySelector<HTMLElement>('.hero-figure');
  const background = cover?.querySelector<HTMLImageElement>('.cover-bg img');
  cover?.addEventListener('pointermove', e => {
    const x = (e.clientX / innerWidth - 0.5).toFixed(3);
    const y = (e.clientY / innerHeight - 0.5).toFixed(3);
    figure?.style.setProperty('--mx', x);
    figure?.style.setProperty('--my', y);
    if (background && !cover.classList.contains('has-3d')) {
      background.style.setProperty('--mx', x);
      background.style.setProperty('--my', y);
    }
  });
}

function cards() {
  $$<HTMLButtonElement>('.card').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))));
}

function hero3d() {
  const canvas = document.getElementById('hero3d') as HTMLCanvasElement | null;
  if (!canvas || reduced) return;
  const desktop = matchMedia('(min-width: 981px) and (hover: hover)').matches;
  const lowPower = (navigator as Navigator & { deviceMemory?: number }).deviceMemory !== undefined && (navigator as Navigator & { deviceMemory?: number }).deviceMemory! < 4;
  if (!desktop || lowPower) return;
  const start = () => import('./hero3d').then(m => m.mountHero(canvas)).catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 }); else setTimeout(start, 600);
}

export function initMotion() {
  loader();
  reveals();
  chapterIndex();
  scrollProgress();
  tilt();
  cards();
  hero3d();
}
