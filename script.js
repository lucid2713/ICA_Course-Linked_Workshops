if (window.parent !== window) {
  document.documentElement.classList.add('is-embedded');
}

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.primary-nav');
const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const sections = [...document.querySelectorAll('main section[id]')];

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 12);
}

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '메뉴';
}

function postParentScroll(target) {
  const offset = target.getBoundingClientRect().top + window.scrollY;

  window.parent.postMessage(
    {
      type: 'ica-workshop-scroll',
      offset,
    },
    'https://culture.snu.ac.kr'
  );
}

function requestParentScroll(link, event) {
  const selector = link.getAttribute('href');
  const target = selector?.startsWith('#') ? document.querySelector(selector) : null;

  if (!target || window.parent === window) return false;

  event.preventDefault();
  postParentScroll(target);

  window.history.replaceState(null, '', selector);
  return true;
}

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '닫기' : '메뉴';
});

navLinks.forEach((link) =>
  link.addEventListener('click', (event) => {
    requestParentScroll(link, event);
    closeMenu();
  })
);

window.addEventListener('message', (event) => {
  if (event.origin !== 'https://culture.snu.ac.kr') return;

  const targetSelector = event.data?.target;
  const target =
    event.data?.type === 'ica-workshop-scroll-to' &&
    typeof targetSelector === 'string' &&
    targetSelector.startsWith('#')
      ? document.querySelector(targetSelector)
      : null;

  if (target) postParentScroll(target);
});

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', isCurrent);
      });
    });
  },
  { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));
