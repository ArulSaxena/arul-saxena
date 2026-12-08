(() => {
  const script = document.currentScript || [...document.scripts].find(s => s.src.endsWith('/portfolio-switch.js'));
  const root = new URL('./', script.src);
  const photo = location.pathname.startsWith(new URL('photography/', root).pathname);
  document.documentElement.dataset.portfolio = photo ? 'photography' : 'professional';
  const link = document.createElement('a');
  link.className = 'portfolio-switch';
  link.href = new URL(photo ? './' : 'photography/', root).href;
  link.setAttribute('aria-label', `Switch to ${photo ? 'professional' : 'photography'} portfolio`);
  link.innerHTML = '<span>Professional</span><i aria-hidden="true"></i><span>Photography</span>';
  document.body.append(link);
  const shade = document.createElement('div');
  shade.className = 'portfolio-transition';
  shade.setAttribute('aria-hidden', 'true');
  document.body.append(shade);
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    document.documentElement.classList.add('portfolio-leaving');
    setTimeout(() => location.assign(link.href), 520);
  });
  addEventListener('pageshow', () => document.documentElement.classList.remove('portfolio-leaving'));
})();
