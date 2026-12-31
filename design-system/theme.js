// Light, dark or the setting of the device. Starts in light and remembers the choice on this device.
// Load it in <head>, without defer, so the page never flashes in the wrong colors:
//   <script src="theme.js"></script>
// Then put data-theme-switch on a group of radio buttons with the values light, dark and device. See components/ThemeSwitch.md.
(() => {
  const KEY = 'kardec-theme', root = document.documentElement, more = matchMedia('(prefers-contrast: more)');
  const read = () => { try { const v = localStorage.getItem(KEY); return v === 'dark' || v === 'device' ? v : 'light'; } catch { return 'light'; } };
  let choice = read();
  const show = () => {
    // With no data-theme, tokens.css gives light. Every choice keeps the high contrast the person asked their device for.
    if (choice === 'light') delete root.dataset.theme; else root.dataset.theme = choice === 'dark' && more.matches ? 'contrast-dark' : choice;
    for (const i of document.querySelectorAll('[data-theme-switch] input')) i.checked = i.value === choice;
    // The bar of the phone or browser takes the color of the top band.
    const bar = document.querySelector('meta[name="theme-color"]'), band = getComputedStyle(root).getPropertyValue('--band').trim();
    if (bar && band) bar.content = band;
  };
  const set = v => { choice = v === 'dark' || v === 'device' ? v : 'light'; try { choice === 'light' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, choice); } catch {} show(); };
  show();
  more.addEventListener('change', show);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', show);
  addEventListener('load', show);
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) { choice = read(); show(); } }); // another tab changed it
  document.addEventListener('DOMContentLoaded', show);
  document.addEventListener('change', e => { if (e.target.closest?.('[data-theme-switch]')) set(e.target.value); });
  window.kardecTheme = { get: () => choice, set };
})();
