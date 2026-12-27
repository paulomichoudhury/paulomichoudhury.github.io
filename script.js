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

/* PsychExcel: analytics starts only after the visitor opts in. */
(() => {
  const ID = 'G-3PLCDZZN1C';
  const KEY = 'psychexcel_analytics_preference_v1';
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  let active = false;
  let choice = null;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && ['granted', 'denied'].includes(saved.value) &&
        Date.now() - saved.at >= 0 && Date.now() - saved.at < MAX_AGE) choice = saved.value;
  } catch {}
  window['ga-disable-' + ID] = true;

  // Avoid including arbitrary query parameters or fragments in page URLs.
  const pageUrl = new URL(location.origin + location.pathname);
  const incoming = new URL(location.href);
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const value = incoming.searchParams.get(key);
    if (value && /^[a-zA-Z0-9._-]{1,80}$/.test(value)) pageUrl.searchParams.set(key, value);
  }
  let referrer = '';
  try { const ref = new URL(document.referrer); referrer = ref.origin === location.origin ? ref.origin + ref.pathname : ref.origin; } catch {}

  function startAnalytics() {
    if (active || choice !== 'granted') return;
    active = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('set', { page_location: pageUrl.href, page_referrer: referrer });
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 15552000,
      cookie_update: false,
      send_page_view: true
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(tag);
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', ';domain=' + location.hostname, ';domain=.learnpsychexcel.com']) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      }
    }
  }

  const panel = document.createElement('section');
  panel.className = 'px-consent';
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.hidden = true;
  panel.innerHTML = '<div class="px-consent-copy"><strong>Website analytics</strong><p>With your permission, PsychExcel uses Google Analytics to understand which resources visitors find useful, including pages visited, referral sources and resource link clicks. Optional analytics cookies are off unless you accept. You can change your choice at any time. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a>.</p></div><div class="px-consent-actions"><button type="button" data-consent="denied">Reject analytics</button><button type="button" data-consent="granted">Accept analytics</button></div>';
  document.body.appendChild(panel);
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'px-consent-settings';
  settings.textContent = 'Analytics preferences';
  settings.setAttribute('aria-expanded', 'false');
  const footer = document.querySelector('.site-footer .container') || document.querySelector('.linkhub-footer') || document.body;
  footer.appendChild(settings);

  function showPanel(show) {
    panel.hidden = !show;
    settings.setAttribute('aria-expanded', String(show));
  }

  function saveChoice(value) {
    const wasActive = active;
    choice = value;
    try { localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() })); } catch {}
    showPanel(false);
    settings.focus();
    if (value === 'granted') startAnalytics();
    else {
      window['ga-disable-' + ID] = true;
      if (wasActive && window.gtag) {
        window.gtag('consent', 'update', { analytics_storage: 'denied' });
      }
      clearAnalyticsCookies();
      if (wasActive) location.reload();
    }
  }

  panel.querySelectorAll('button[data-consent]').forEach(button => {
    button.addEventListener('click', () => saveChoice(button.dataset.consent));
  });
  settings.addEventListener('click', () => {
    showPanel(panel.hidden);
    if (!panel.hidden) panel.querySelector('button').focus();
  });
  if (choice === 'granted') startAnalytics();
  else if (choice === 'denied') clearAnalyticsCookies();
  else showPanel(true);

  function classify(link) {
    let url;
    try { url = new URL(link.href); } catch { return null; }
    const here = url.origin === location.origin;
    const external = url.hostname === 'paulomi-pchoudhury.systeme.io';
    if (external && url.pathname === '/25ccc1dc') return 'starter_library_click';
    if (external && url.pathname === '/psychexcel-resources') {
      return link.dataset.psychexcelDestination === 'revision_cheatsheets' ||
        location.pathname.endsWith('/ib-psychology-revision-cheatsheets.html')
        ? 'revision_cheatsheets_store_click' : 'paid_resources_click';
    }
    if (here && url.pathname.endsWith('/ib-psychology-revision-cheatsheets.html')) return 'revision_cheatsheets_page_click';
    if (here && url.pathname.endsWith('/tutoring.html')) return 'accelerator_page_click';
    if (url.protocol === 'mailto:' && location.pathname.endsWith('/tutoring.html') &&
        url.searchParams.get('subject') === 'PsychExcel Accelerator enquiry') return 'accelerator_enquiry_click';
    return null;
  }

  function trackLink(event) {
    if (!active || choice !== 'granted' || !window.gtag) return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    const eventName = classify(link);
    if (eventName) window.gtag('event', eventName, {
      source_page: location.pathname,
      resource_channel: location.pathname.startsWith('/start/') ? 'bio_hub' : 'website'
    });
  }
  document.addEventListener('click', trackLink, true);
  document.addEventListener('auxclick', trackLink, true);
})();
