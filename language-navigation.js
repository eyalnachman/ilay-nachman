// Both editions keep a stable page URL and share the same media assets.
(() => {
  const english = document.documentElement.lang === 'en';
  const file = location.pathname.split('/').pop() || 'index.html';
  const page = file.includes('.') ? file : file + '.html';
  if (!english && new URLSearchParams(location.search).get('lang') === 'en') {
    location.replace(new URL('en/' + page + location.hash, location.href));
    return;
  }
  const picker = document.querySelector('details.language-letters');
  if (!picker) return;
  const label = picker.querySelector('.selected-language');
  label.textContent = english ? 'EN' : 'עב';
  label.lang = english ? 'en' : 'he';
  picker.querySelector('summary').setAttribute('aria-label', english ? 'Select language: English' : 'בחירת שפה: עברית');
  picker.querySelectorAll('a').forEach(option => {
    option.hidden = option.lang === (english ? 'en' : 'he') || option.lang === 'es';
    if (option.lang === 'en') option.href = new URL((english ? '' : 'en/') + page + location.hash, location.href).href;
    if (option.lang === 'he') option.href = new URL((english ? '../' : '') + page + location.hash, location.href).href;
  });
})();
