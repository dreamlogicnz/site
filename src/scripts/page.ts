// Small things every page shares.

window.addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('settled'), 200));

// Drawings marked data-draw play once, the first time they come into view. Until then only their lines
// are held back, so nothing to read is ever hidden.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.replace('wait', 'play');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -25% 0px' });
  for (const el of document.querySelectorAll('[data-draw]')) {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.75 && r.height) continue;
    el.classList.add('wait');
    io.observe(el);
  }

  // Point at one of the jobs on the home page and its drawing plays again.
  for (const job of document.querySelectorAll('[data-replay]')) {
    const drawing = job.querySelector('[data-draw]')!;
    job.addEventListener('pointerenter', (e) => {
      if ((e as PointerEvent).pointerType !== 'mouse' || drawing.classList.contains('wait') || drawing.getAnimations({ subtree: true }).length) return;
      drawing.classList.remove('play');
      drawing.getBoundingClientRect();
      drawing.classList.add('play');
    });
  }
}

// Copy buttons. data-copy is what to copy; empty means this page's address.
if (navigator.clipboard) {
  for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-copy]')) {
    const label = button.textContent;
    const status = button.parentElement!.querySelector('[data-copy-status]');
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy || location.origin + location.pathname);
      } catch {
        return;
      }
      button.textContent = button.dataset.copied!;
      if (status) status.textContent = button.dataset.copied!;
      setTimeout(() => { button.textContent = label; if (status) status.textContent = ''; }, 2500);
    });
  }
}

// Somebody copies text from a site about copying and pasting. Say so, once. Nothing is remembered.
document.addEventListener('copy', () => {
  const note = document.querySelector<HTMLTemplateElement>('template[data-noted]')!.content.firstElementChild!.cloneNode(true) as HTMLElement;
  document.body.append(note);
  setTimeout(() => note.remove(), 6000);
}, { once: true });
export {};
