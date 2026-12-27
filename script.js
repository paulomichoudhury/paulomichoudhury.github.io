const STARTER_LIBRARY_URL = "https://paulomi-pchoudhury.systeme.io/25ccc1dc";
const STARTER_LIBRARY_LOGIN_URL = "https://paulomi-pchoudhury.systeme.io/school/course/starter-library";
const STORE_URL = "https://paulomi-pchoudhury.systeme.io/psychexcel-resources";
const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('#site-nav');
if (menuButton && nav) { menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); }); }
document.querySelectorAll('.starter-library-link').forEach(link => { link.href = STARTER_LIBRARY_URL; link.target='_blank'; link.rel='noopener'; });
document.querySelectorAll('.starter-library-login').forEach(link => { link.href = STARTER_LIBRARY_LOGIN_URL; link.target='_blank'; link.rel='noopener'; });
document.querySelectorAll('.store-link').forEach(link => { link.href = STORE_URL; link.target='_blank'; link.rel='noopener'; });

// Campaign labels for outbound resource links. No analytics cookies or requests are created here.
document.querySelectorAll('a[href]').forEach(link => {
  let url; try { url = new URL(link.href); } catch { return; }
  if (url.hostname !== 'paulomi-pchoudhury.systeme.io') return;
  const destination = link.dataset.psychexcelDestination || (url.pathname === '/25ccc1dc' ? 'starter_library' : url.pathname === '/psychexcel-resources' ? 'paid_resources' : null);
  if (!destination) return;
  const source = location.pathname.startsWith('/start/') ? 'psychexcel_bio_hub' : 'learnpsychexcel.com';
  if (!url.searchParams.has('utm_source')) url.searchParams.set('utm_source', source);
  if (!url.searchParams.has('utm_medium')) url.searchParams.set('utm_medium', 'referral');
  if (!url.searchParams.has('utm_campaign')) url.searchParams.set('utm_campaign', destination);
  link.href = url.href;
});
