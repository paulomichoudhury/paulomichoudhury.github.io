const STARTER_LIBRARY_URL = "https://paulomi-pchoudhury.systeme.io/25ccc1dc";
const STARTER_LIBRARY_LOGIN_URL = "https://paulomi-pchoudhury.systeme.io/school/course/starter-library";
const STORE_URL = "https://paulomi-pchoudhury.systeme.io/psychexcel-resources";
const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('#site-nav');
if (menuButton && nav) { menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); }); }
document.querySelectorAll('.starter-library-link').forEach(link => { link.href = STARTER_LIBRARY_URL; link.target='_blank'; link.rel='noopener'; });
document.querySelectorAll('.starter-library-login').forEach(link => { link.href = STARTER_LIBRARY_LOGIN_URL; link.target='_blank'; link.rel='noopener'; });
document.querySelectorAll('.store-link').forEach(link => { link.href = STORE_URL; link.target='_blank'; link.rel='noopener'; });
